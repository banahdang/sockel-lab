import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { costs, currency, finishes } from '../config/pricing'
import { accessOptions, isCarryIn, cableOptions, cableSizes, edgeOptions, invoiceOptions, packingOptions, placementOptions, speedOptions, type AccessId, type CableId, type EdgeId, type InvoiceId, type PackingId, type PlacementId, type SpeedId } from '../config/options'
import { brand, sellerLine } from '../config/site'
import { carrierExtras, freightPlaceholders, zoneForAddress } from '../config/freight'
import { loadContactDraft, saveContactDraft, emptyContactDraft, loadSentReceipt, saveSentReceipt, setAsideOrder, loadAside, saveAside, blankOnly, emptyOrderDraft, loadOrderDraft, saveOrderDraft, loadReplaces, saveReplaces, loadInvoiceDraft, saveInvoiceDraft, choicesFromLink, clearChoices, loadChoices, loadOrder, loadReceivingHours, loadCablePieces, saveCablePieces, MARK_MAX, LINK_MAX_LINES, canSplitLine, splitLine, addHeightVariant, noteFromLink, noteToLink, loadProject, saveProject, cleanProject, PROJECT_MAX, saveChoices, saveReceivingHours, setMark, orderFromLink, orderLinkQuery, saveOrder, loadLastRef, saveLastRef, loadBelongs, saveBelongs, type LinkChoices, type OrderItem, type InvoiceDraft } from '../core/cart'
import { readRequestPaste, pieceScheduleCsv, withdrawalNoteJson, readWithdrawalNote, isPublicBodyNumber, orgNumberDigits, recordLanguage, applyQuoteReply, readQuoteReply, quoteDayWarnings, invoiceRowsTsv, cleanPieces, dueDate, markPaid, reminderText, todayInSweden, recordOverview, recordStages, cutListCsv, currentQuoteNumber, emptyQuoteAnswers, approvalSoonLimit, handoverReceiptHtml, invoiceDraftHtml, peppolFromOrgNumber, pricedExtras, jobSheetFromRecord, manualReasons, markApproved, markInvoiced, markQuoted, markStage, nextQuoteRevision, recordItems, orderRecordJson, orderSheetHtml, pricedReasons, quoteDraftHtml, quoteHtml, quoteMissing, quoteNumber, quoteTotalExVat, readOrderRecord, recordProgress, requestCopyText, workInstruction, workshopCeilings, type ManualReason, type OrderChoices, type OrderRecord, type QuoteAnswers } from '../core/documents'
import { dimensionDrawingSvg, orderDrawingDxf, orderDrawingSvg, orderObj } from '../core/drawing'
import { cabinetShelves } from '../products/cabinet'
import { normalise, quote } from '../core/quote'
import { approveBy, leaveBy, workingDayBefore, neededBy, pauseWithin, readyFrom, swedishNonWorkingDays, workingDaysBetween } from '../core/schedule'
import { handlingSummary, orderRecordLines, orderWeightKg } from '../core/sets'
import { designToQuery } from '../core/url'
import { loadBuyer, saveBuyer, useVatView } from '../core/vatview'
import { duDict } from '../core/du'
import { workOrder } from '../core/workorder'
import { dictFor, LangSwitch, useLang, type Lang } from '../i18n'
import { productById, products } from '../products'
import { Logo } from './Logo'
import { ProductIcon } from './ProductIcon'

// Session 60: an amount with öre (a price incl. VAT, such as 6 312,50 kr) is shown exactly, not rounded to the krona.
const money = (amount: number) => {
  const v = Math.round(amount * 100) / 100
  const digits = Number.isInteger(v) ? 0 : 2
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(v)
}

type CustomerType = 'organisation' | 'private'

/** `?order&internal` adds the workshop sheet: every part of the order and the sheets to buy. English only. */
const internal = new URLSearchParams(window.location.search).has('internal')
/** `?order&items=…` carries a whole order (session 23). Read once; the link then wins over what this browser had stored. */
const linked = orderFromLink(window.location.search)
/** Session 28: the choices a link carries (collection, packing, dates...). Standard choices when the page was not opened from a link. */
const linkedChoices = linked ? choicesFromLink(window.location.search) : loadChoices()
// Session 41: the project name, the heaviest object and the cable pieces a designer put in the link.
const linkedNote = linked ? noteFromLink(window.location.search) : null
// Session 42: what this browser had in its own order before a link replaced it.
const asideAtLoad = linked ? setAsideOrder(loadOrder(), linked, loadAside()) : []
if (asideAtLoad.length > 0) saveAside(asideAtLoad)
// Session 52 (verification 52, V1): a link opened while a sent request was being changed moves that reference to its own key,
// so the unanswered question survives a reload or a visit to another page and is never read as "replaces".
const ASK_KEY = 'sockel-replace-ask-v1'
const SKIP_KEY = 'sockel-sample-skip-v1'
const ssGet = (k: string) => { try { return window.sessionStorage.getItem(k) ?? '' } catch { return '' } }
const ssSet = (k: string, v: string) => { try { if (v === '') window.sessionStorage.removeItem(k); else window.sessionStorage.setItem(k, v) } catch { /* no storage */ } }
if (linked && loadReplaces() !== '') {
  ssSet(ASK_KEY, loadReplaces())
  saveReplaces(null)
}
const linkedHasChoices = linked !== null && new URLSearchParams(window.location.search).has('c')

/** Hands a generated text file to the browser as a download. */
function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * Internal (session 29): open an order record, the .json from this view or the `orderRecord`
 * field of a received request, and see which stage it is at and make the quote draft from it.
 * Nothing is uploaded: the file is read in this browser. English only.
 */
/**
 * Session 30. The blanks of the quote draft as fields. When every one is filled, the customer's
 * quote (English or Swedish) and the record with `dates.quoted` come out as files; until then the
 * buttons are off and the open blanks are listed. No field has a default value.
 */
function QuoteForm({ record, answers, set, num, quoteLang, setQuoteLang }: { record: OrderRecord; answers: QuoteAnswers; set: (p: Partial<QuoteAnswers>) => void; num: (v: string) => number | null; quoteLang: Lang; setQuoteLang: (l: Lang) => void }) {
  const today = todayInSweden()
  const missing = quoteMissing(record, answers, today, sellerLine())
  const revision = nextQuoteRevision(record) ?? 1
  const number = quoteNumber(record.ref, revision)
  const isPrivate = record.choices.customer === 'private'
  const d = dictFor(quoteLang)
  return (
    <div className="quote-form">
      <h3>{revision > 1 ? `Fill in the revised quote (Q${revision} replaces Q${revision - 1})` : 'Fill in the quote'}</h3>
      <label>
        Customer name and address (from the request; filled in when the whole request was pasted)
        <textarea rows={3} id="q-customer" value={answers.customer} onChange={(e) => set({ customer: e.target.value })} />
      </label>
      {record.openQuestions.map((q) =>
        pricedReasons.includes(q) ? (
          <label key={q}>
            {q}: kr ex VAT (0 = included)
            <input type="number" min={0} step={1} id={`q-amount-${q}`} value={answers.amounts[q] ?? ''} onChange={(e) => set({ amounts: { ...answers.amounts, [q]: num(e.target.value) } })} />
          </label>
        ) : (
          <label key={q}>
            {q}: answer in one sentence
            <input type="text" id={`q-words-${q}`} value={answers.words[q] ?? ''} onChange={(e) => set({ words: { ...answers.words, [q]: e.target.value } })} />
          </label>
        ),
      )}
      <label>
        Ready date
        <input type="date" id="q-ready" value={answers.readyDate} onChange={(e) => set({ readyDate: e.target.value })} />
      </label>
      <label>
        Quote valid until
        <input type="date" id="q-valid" value={answers.validUntil} onChange={(e) => set({ validUntil: e.target.value })} />
      </label>
      {isPrivate ? (
        <>
          <label>
            How the private buyer pays
            <input type="text" id="q-paytext" value={answers.paymentText} onChange={(e) => set({ paymentText: e.target.value })} />
          </label>
          <label>
            Right of withdrawal for this order
            <input type="text" id="q-withdrawal" value={answers.withdrawal} onChange={(e) => set({ withdrawal: e.target.value })} />
          </label>
        </>
      ) : (
        <label>
          Payment days net
          <input type="number" min={0} step={1} id="q-paydays" value={answers.paymentDays ?? ''} onChange={(e) => set({ paymentDays: num(e.target.value) })} />
        </label>
      )}
      <label>
        Permitted deviation on outer sizes, ± mm
        <input type="number" min={0} step={0.5} id="q-tolerance" value={answers.toleranceMm ?? ''} onChange={(e) => set({ toleranceMm: num(e.target.value) })} />
      </label>
      <div className="choices" role="group" aria-label="Language of the quote">
        {(['en', 'sv'] as Lang[]).map((l) => (
          <button key={l} type="button" className={quoteLang === l ? 'on' : ''} aria-pressed={quoteLang === l} onClick={() => setQuoteLang(l)}>
            Quote in {l === 'en' ? 'English' : 'Swedish'}
          </button>
        ))}
      </div>
      <p className={missing.length ? 'field-error' : 'muted small'} id="quote-missing" role="status">
        {missing.length ? `Still blank (${missing.length}): ${missing.join(' · ')}` : `Nothing blank. Total ${money(quoteTotalExVat(record, answers))} ex VAT.${sellerLine() ? '' : ' The seller is not registered, so the file is marked as a specimen.'}`}
      </p>
      {quoteDayWarnings(answers, readyFrom(answers.validUntil, brand.leadTimeWeeks), brand.productionPauses).map((w) => (
        <p className="warn" id={w.startsWith('Approved') ? 'quote-days-warn' : 'quote-pause-warn'} role="status" key={w}>{w}</p>
      ))}
      <p>
        <button
          type="button"
          id="quote-final"
          disabled={missing.length > 0}
          onClick={() => {
            const html = quoteHtml(record, answers, { vatRate: costs.vatRate, seller: sellerLine(), todayIso: today, lang: quoteLang, revision, siteUrl: `${window.location.origin}${window.location.pathname}`, names: { product: (id) => d.products[id]?.name ?? id, finish: (id) => (d.finishes as Record<string, string>)[id] ?? id } })
            if (typeof html === 'string') download(`sockel-quote-${number}.html`, html, 'text/html')
          }}
        >
          Download customer quote{number ? ` ${number}` : ''}
        </button>{' '}
        <button type="button" id="record-quoted" disabled={missing.length > 0} onClick={() => download(`sockel-order-${record.ref}-quoted${revision > 1 ? `-Q${revision}` : ''}.json`, `${JSON.stringify(markQuoted(record, today, revision, answers), null, 2)}\n`, 'application/json')}>
          Download record marked as quoted
        </button>
      </p>
    </div>
  )
}

/**
 * Session 32. After the approval: the workshop reports the pieces ready, the customer signs for
 * them, the invoice draft comes from the same record. One step is shown at a time, the next one.
 */
function AfterApproval({ record }: { record: OrderRecord }) {
  const today = todayInSweden()
  const [day, setDay] = useState('')
  const [customer, setCustomer] = useState('')
  // Session 44: the reference the customer gave in the request or with the approval is already in the record; nobody retypes it.
  const [reference, setReference] = useState(() => cleanPieces(typeof record.choices.reference === 'string' ? record.choices.reference : ''))
  const [invNo, setInvNo] = useState('')
  const [lang, setLang] = useState<Lang>(() => recordLanguage(record))
  const save = (r: OrderRecord, tag: string) => download(`sockel-order-${r.ref}-${tag}.json`, `${JSON.stringify(r, null, 2)}\n`, 'application/json')
  if (record.dates.paid)
    return (
      <p id="stage-done" role="status">
        Paid {record.dates.paid.slice(0, 10)}
        {record.invoiceNumber ? ` (invoice ${record.invoiceNumber})` : ''}. This order is closed: keep the file with the year's accounts.
      </p>
    )
  if (record.dates.invoiced) {
    const due = dueDate(record)
    const paid = markPaid(record, day, today)
    const okPaid = !('error' in paid)
    return (
      <div id="paid-form">
        <p id="stage-done" role="status">
          Invoiced {record.dates.invoiced.slice(0, 10)}
          {record.invoiceNumber ? ` as ${record.invoiceNumber}` : ''}.{' '}
          {due === null ? 'The due date is as stated in the quote.' : due < today ? <strong id="overdue">Due {due}: overdue. Send a reminder from the accounting program.</strong> : `Due ${due}.`}
        </p>
        {due !== null && due < today && (
          <p id="reminder">
            {(['en', 'sv'] as const).map((l) => (
              <button
                type="button"
                key={l}
                id={`reminder-${l}`}
                onClick={() => {
                  const t = reminderText(record, l, today)
                  if (typeof t === 'string') download(`sockel-reminder-${record.ref}-${l}.txt`, t, 'text/plain')
                }}
              >
                Reminder text ({l === 'en' ? 'English' : 'Swedish'}, .txt)
              </button>
            ))}{' '}
            <span className="muted small reminder-note">A first reminder without a fee: a reminder fee (at most 60 kr) may be charged only if it was agreed when the order was made, and the quote does not agree one.</span>
          </p>
        )}
        <h3>Record the payment</h3>
        <label>
          Day the money arrived (from the bank or the accounting program)
          <input type="date" id="p-date" min={record.dates.invoiced.slice(0, 10)} max={today} value={day} onChange={(e) => setDay(e.target.value)} />
        </label>
        <p className={okPaid ? 'muted small' : 'field-error'} id="paid-status" role="status">
          {okPaid ? 'Ready to record. The amount stays in the accounting program.' : paid.error}
        </p>
        <p>
          <button type="button" id="record-paid" disabled={!okPaid} onClick={() => okPaid && save(paid, 'paid')}>
            Download record marked as paid
          </button>
        </p>
      </div>
    )
  }
  if (!record.dates.handedOver) {
    const stage = record.dates.ready ? 'handedOver' : 'ready'
    const result = markStage(record, stage, day, today)
    const ok = !('error' in result)
    const items = recordItems(record)
    const c = { customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'pdf', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '', ...record.choices, ref: record.ref } as OrderChoices
    return (
      <div className="stage-form" id={`stage-${stage}`}>
        <h3>{stage === 'ready' ? 'Record that the workshop reports the pieces ready' : 'Record the handover'}</h3>
        {stage === 'handedOver' && !('error' in items) && (
          <p>
            <button type="button" id="record-receipt" onClick={() => download(`sockel-handover-receipt-${record.ref}.html`, handoverReceiptHtml(items, c), 'text/html')}>
              Download handover receipt {record.ref}
            </button>
          </p>
        )}
        <label>
          {stage === 'ready' ? 'Day the workshop reported the pieces ready, in writing' : 'Day the customer or the carrier signed for the pieces'}
          <input type="date" id="s-date" max={today} value={day} onChange={(e) => setDay(e.target.value)} />
        </label>
        <p className={ok ? 'muted small' : 'field-error'} id="stage-status" role="status">
          {ok ? (stage === 'ready' ? 'Ready to record. Next: the handover receipt.' : 'Ready to record. Next: the invoice draft.') : result.error}
        </p>
        <p>
          <button type="button" id="record-stage" disabled={!ok} onClick={() => ok && save(result, stage === 'ready' ? 'ready' : 'handed-over')}>
            Download record marked as {stage === 'ready' ? 'ready' : 'handed over'}
          </button>
        </p>
      </div>
    )
  }
  const [rowsCopied, setRowsCopied] = useState(false)
  const d = dictFor(lang)
  const draft = invoiceDraftHtml(record, { customer, reference, invoiceNumber: invNo, invoiceDate: day, vatRate: costs.vatRate, seller: sellerLine(), todayIso: today, lang, names: { product: (id) => d.products[id]?.name ?? id, finish: (id) => (d.finishes as Record<string, string>)[id] ?? id } })
  const invoiced = markInvoiced(record, day, invNo, today)
  return (
    <div className="stage-form" id="stage-invoice">
      <h3>Handed over {record.dates.handedOver.slice(0, 10)}: invoice draft</h3>
      <label>
        Customer name and invoice address (from the quote)
        <textarea rows={3} id="i-customer" value={customer} onChange={(e) => setCustomer(e.target.value)} />
      </label>
      <label>
        Customer's reference or PO number (filled from the record when the request or the approval gave one)
        <input type="text" id="i-reference" value={reference} autoComplete="off" onChange={(e) => setReference(e.target.value)} />
      </label>
      <div className="choices" role="group" aria-label="Language of the invoice draft">
        {(['en', 'sv'] as Lang[]).map((l) => (
          <button key={l} type="button" className={lang === l ? 'on' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>
            Draft in {l === 'en' ? 'English' : 'Swedish'}
          </button>
        ))}
      </div>
      <p className={typeof draft === 'string' ? 'muted small' : 'field-error'} id="invoice-status" role="status">
        {typeof draft === 'string' ? `Ready. ${money(record.quote!.totalExVatKr)} ex VAT, as in quote ${record.approvedQuote ?? ''}.` : draft.error}
      </p>
      <p>
        <button type="button" id="invoice-draft" disabled={typeof draft !== 'string'} onClick={() => typeof draft === 'string' && download(`sockel-invoice-draft-${record.ref}.html`, draft, 'text/html')}>
          Download invoice draft {record.ref}
        </button>{' '}
        <button
          type="button"
          id="invoice-rows"
          disabled={typeof draft !== 'string'}
          onClick={async () => {
            const rows = invoiceRowsTsv(record, { vatRate: costs.vatRate, lang, names: { product: (id) => d.products[id]?.name ?? id, finish: (id) => (d.finishes as Record<string, string>)[id] ?? id } })
            if (typeof rows !== 'string') return
            try {
              await navigator.clipboard.writeText(rows)
              setRowsCopied(true)
              setTimeout(() => setRowsCopied(false), 1800)
            } catch {
              download(`sockel-invoice-rows-${record.ref}.tsv`, rows, 'text/tab-separated-values')
            }
          }}
        >
          {rowsCopied ? 'Rows copied' : 'Copy the rows for the accounting program'}
        </button>
      </p>
      <p className="muted small" id="invoice-rows-note">
        Tab-separated: description, quantity, unit price ex VAT, VAT %. Paste into the invoice rows of the accounting program or a spreadsheet. The programs looked at (Fortnox, Spiris, Bokio) do not import customer invoices from a file in their basic plans, so the invoice itself is made there.
      </p>
      <label>
        Invoice number given by the accounting program
        <input type="text" id="i-number" value={invNo} autoComplete="off" onChange={(e) => setInvNo(e.target.value)} />
      </label>
      <label>
        Invoice date (the draft uses it; today when left empty)
        <input type="date" id="i-date" max={today} value={day} onChange={(e) => setDay(e.target.value)} />
      </label>
      <p className={'error' in invoiced ? 'field-error' : 'muted small'} id="invoiced-status" role="status">
        {'error' in invoiced ? invoiced.error : 'Ready to record.'}
      </p>
      <p>
        <button type="button" id="record-invoiced" disabled={'error' in invoiced} onClick={() => !('error' in invoiced) && save(invoiced, 'invoiced')}>
          Download record marked as invoiced
        </button>
      </p>
    </div>
  )
}

/**
 * Session 31. After the quote: record the customer's written approval (day and the quote number
 * they accepted), then the workshop's job sheet and cutting list come from the same record.
 */
function ApprovalForm({ record }: { record: OrderRecord }) {
  const today = todayInSweden()
  const [day, setDay] = useState('')
  const [accepted, setAccepted] = useState('')
  const [answerText, setAnswerText] = useState('')
  const inForce = currentQuoteNumber(record)
  if (!inForce) return null
  if (record.dates.approved) {
    const sheet = jobSheetFromRecord(record)
    const items = recordItems(record)
    return (
      <div className="quote-form" id="approved-docs">
        <h3>Approved {record.dates.approved.slice(0, 10)}: documents for the workshop</h3>
        {typeof sheet !== 'string' ? (
          <p className="field-error" role="alert">
            {sheet.error}
          </p>
        ) : (
          <p>
            <button type="button" id="record-jobsheet" onClick={() => download(`sockel-job-sheet-${record.ref}.txt`, sheet, 'text/plain')}>
              Download job sheet {record.ref}
            </button>{' '}
            <button type="button" id="record-cutlist" onClick={() => !('error' in items) && download(`sockel-cut-list-${record.ref}.csv`, cutListCsv(items), 'text/csv')}>
              Download cutting list (CSV)
            </button>
          </p>
        )}
        <p className="muted small">Made from this record, priced again with today's site and refused if a price differs. The delivery address is not in the record: take it from the request.</p>
        <AfterApproval key={`${record.ref}-${record.status}`} record={record} />
      </div>
    )
  }
  // Session 40: an answer given on the site (?answer) is pasted here and approves on its own terms; the two fields below remain for an approval that came in a letter or an e-mail.
  const reply = answerText.trim() === '' ? null : readQuoteReply(answerText)
  const result = reply && !('error' in reply) ? applyQuoteReply(record, reply, today) : reply ? reply : markApproved(record, day, accepted, today)
  const ok = !('error' in result)
  return (
    <div className="quote-form" id="approval-form">
      <h3>Record the customer's approval</h3>
      <label>
        Answer given on the site: paste the answerRecord field of the "answer" submission
        <textarea id="a-answer" rows={3} value={answerText} spellCheck={false} onChange={(e) => setAnswerText(e.target.value)} />
      </label>
      <p className="muted small">Or, for an approval that came in writing another way:</p>
      <label>
        Day the customer accepted in writing
        <input type="date" id="a-date" max={today} value={day} onChange={(e) => setDay(e.target.value)} />
      </label>
      <label>
        Quote number in the customer's reply (the quote in force is {inForce})
        <input type="text" id="a-quote" value={accepted} autoComplete="off" onChange={(e) => setAccepted(e.target.value)} />
      </label>
      <p className={ok ? 'muted small' : 'field-error'} id="approval-status" role="status">
        {ok ? `Ready. The job sheet can be made from the approved record.${reply && !('error' in reply) && (reply.reference || reply.peppolId) ? ` Given with the approval: ${[reply.reference ? `reference ${reply.reference}` : '', reply.peppolId ? `Peppol ID ${reply.peppolId}` : ''].filter(Boolean).join(', ')} (kept in the record).` : ''}` : result.error}
      </p>
      <p>
        <button type="button" id="record-approved" disabled={!ok} onClick={() => ok && download(`sockel-order-${record.ref}-approved.json`, `${JSON.stringify(result, null, 2)}\n`, 'application/json')}>
          Download record marked as approved
        </button>
      </p>
    </div>
  )
}

/**
 * Session 33. Several record files at once: which order waits for what. Nothing is stored;
 * the files stay where the seller keeps them (docs/AUTOMATION.md section 10).
 */
function RecordOverview() {
  const [files, setFiles] = useState<{ name: string; text: string }[]>([])
  const today = todayInSweden()
  const view = recordOverview(files, today)
  const waits = recordStages.map((s) => [s, view.waiting[s] ?? 0] as const).filter(([, n]) => n > 0)
  return (
    <section className="internal record-desk" id="record-overview">
      <p className="internal-tag">Internal view · all orders</p>
      <h2>Overview of several order records</h2>
      <label>
        Record files (.json), as many as you like{' '}
        <input
          type="file"
          multiple
          accept=".json,application/json"
          id="overview-files"
          onChange={(e) => Promise.all(Array.from(e.target.files ?? []).map(async (f) => ({ name: f.name, text: await f.text() }))).then(setFiles)}
        />
      </label>
      {files.length === 0 ? (
        <p className="muted small">Choose the latest file of each order. Each row shows the step the order waits for; an invoice past its due date is marked. Nothing is uploaded or stored.</p>
      ) : (
        <div role="status">
          <p id="overview-count">
            {view.rows.length} {view.rows.length === 1 ? 'order' : 'orders'}
            {waits.length > 0 && ` · waiting for: ${waits.map(([s, n]) => `${s} ${n}`).join(', ')}`}
            {view.waiting.closed ? ` · closed ${view.waiting.closed}` : ''}
            {view.waiting.replaced ? ` · replaced by the customer ${view.waiting.replaced}` : ''}
            {view.waiting.withdrawn ? ` · withdrawn by the customer ${view.waiting.withdrawn}` : ''}
          </p>
          {view.conflicts.map((c) => (
            <p key={c} className="field-error overview-conflict" role="alert">{c}</p>
          ))}
          {view.withdrawals.map((w) => (
            <p key={w.ref} className={w.quoted ? 'field-error' : 'warn'} role={w.quoted ? 'alert' : undefined} id={`withdrawn-${w.ref}`}>
              {w.ref} was withdrawn by the customer: {w.quoted ? 'it already has a quote. That quote no longer holds; write nothing more for it.' : w.present ? 'do not quote it.' : 'its file is not among these. Drop it where it is kept; do not quote it.'}
            </p>
          ))}
          {/* Session 51: a changed request says which one to drop, so nobody quotes the old one. */}
          {view.toDrop.map((d, i) => (
            <p key={`${d.old}-${d.by}`} className={d.quoted ? 'field-error' : 'warn'} role={d.quoted ? 'alert' : undefined} id={view.toDrop.findIndex((x) => x.old === d.old) === i ? `drop-${d.old}` : `drop-${d.old}-${d.by}`}>
              {d.by} replaces {d.old}: {d.quoted ? `${d.old} already has a quote. Tell the customer that quote no longer holds, then drop it.` : d.present ? `drop ${d.old}, do not quote it.` : `the file of ${d.old} is not among these. Drop it where it is kept; do not quote it.`}
            </p>
          ))}
          {view.rows.length > 0 && (
            <div className="overview-scroll">
              <table className="overview-table">
                <thead>
                  <tr>
                    <th scope="col">Order</th>
                    <th scope="col">Last step</th>
                    <th scope="col">Waits for</th>
                    <th scope="col" className="num">
                      kr ex VAT
                    </th>
                    <th scope="col">Due</th>
                  </tr>
                </thead>
                <tbody>
                  {view.rows.map((r) => (
                    <tr key={r.ref} className={r.overdue ? 'overdue' : r.replacedBy !== '' || r.withdrawn ? 'replaced' : ''}>
                      <th scope="row">{r.ref}</th>
                      <td data-label="Last step">
                        {r.lastStage} {r.lastDate}
                      </td>
                      <td data-label="Waits for">{r.withdrawn ? 'nothing: withdrawn by the customer' : r.replacedBy !== '' ? `nothing: replaced by ${r.replacedBy}` : (r.next ?? 'closed')}</td>
                      <td className="num" data-label="kr ex VAT">
                        {money(r.totalExVatKr)}
                      </td>
                      <td data-label="Due">{r.due === null ? '–' : r.overdue ? `${r.due} overdue` : r.due}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {view.refused.map((x) => (
            <p key={x.file} className="field-error" role="alert">
              {x.file}: {x.error}
            </p>
          ))}
        </div>
      )}
    </section>
  )
}

function RecordDesk() {
  const [record, setRecord] = useState<OrderRecord | null>(null)
  const [error, setError] = useState('')
  // Session 49: once the payment days and the tolerance are agreed and set in site.ts, the quote form starts with them.
  const startAnswers = (): QuoteAnswers => ({ ...emptyQuoteAnswers(), paymentDays: brand.paymentDays, toleranceMm: brand.toleranceMm })
  const [answers, setAnswers] = useState<QuoteAnswers>(startAnswers)
  const [quoteLang, setQuoteLang] = useState<Lang>('en')
  const set = (patch: Partial<QuoteAnswers>) => setAnswers((a) => ({ ...a, ...patch }))
  const num = (v: string) => (v.trim() === '' || !Number.isFinite(Number(v)) ? null : Number(v))
  const load = (text: string) => {
    setAnswers(startAnswers())
    // Session 53: a withdrawal's note is not a record to quote; say what it is instead of "not a record".
    // Verification 58 (Z3): a whole pasted withdrawal request is read like the note alone.
    const w = readWithdrawalNote(text) ?? readWithdrawalNote(readRequestPaste(text).recordText)
    if (w !== null) {
      setRecord(null)
      setError(`This is the customer's withdrawal of ${w}, not an order record. Write no quote for ${w}; if one has gone out, it no longer holds.`)
      return
    }
    // Session 58: the whole received request can be pasted; the record is found in it and the customer block is filled from its fields.
    const req = readRequestPaste(text)
    const r = readOrderRecord(req.recordText)
    if (!('error' in r) && req.customer !== '') setAnswers({ ...startAnswers(), customer: req.customer })
    if ('error' in r) {
      setRecord(null)
      setError(r.error)
    } else {
      setRecord(r)
      setError('')
      // Session 48: the quote starts in the language the customer wrote in, so nobody has to remember to switch it.
      setQuoteLang(recordLanguage(r))
    }
  }
  const progress = record ? recordProgress(record) : null
  const number = record ? quoteNumber(record.ref) : null
  return (
    <section className="internal record-desk">
      <p className="internal-tag">Internal view · order record</p>
      <h2>Open an order record</h2>
      <label>
        Record file (.json){' '}
        <input type="file" accept=".json,application/json" id="record-file" onChange={(e) => e.target.files?.[0]?.text().then(load)} />
      </label>
      <label>
        Or paste the orderRecord field, or the whole received request (the customer block is then filled in)
        <textarea rows={3} id="record-paste" onChange={(e) => e.target.value.trim() !== '' && load(e.target.value)} />
      </label>
      {error !== '' && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      {record && progress && (
        <div className="record-view" role="status">
          <p>
            <strong>{record.ref}</strong> · {record.lines.reduce((n, l) => n + l.qty, 0)} pcs on {record.lines.length} {record.lines.length === 1 ? 'line' : 'lines'} · {money(record.totalExVatKr)} ex VAT ·{' '}
            {record.standardOrder ? 'standard choices only' : `open questions: ${record.openQuestions.join(', ')}`}
          </p>
          {typeof record.choices.replaces === 'string' && record.choices.replaces !== '' && record.choices.replaces !== record.ref && (
            <p className="warn" id="record-replaces">This request replaces {record.choices.replaces}, changed by the customer before the quote. Drop {record.choices.replaces}; do not quote it.</p>
          )}
          {typeof record.choices.quoteBy === 'string' && record.choices.quoteBy !== '' && !record.dates.quoted && (
            <p className={record.choices.quoteBy < isoDate(new Date()) ? 'warn' : 'muted'} id="record-quote-by">The customer asks for the quote by {record.choices.quoteBy} (a wish, nothing was promised){record.choices.quoteBy < isoDate(new Date()) ? ': that day has passed.' : '.'}</p>
          )}
          <ol className="record-stages">
            {progress.stages.map((st) => (
              <li key={st.id} className={st.date ? 'reached' : st.id === progress.next ? 'next' : ''}>
                {st.id}: {st.date ? st.date.slice(0, 10) : st.id === progress.next ? 'next' : 'not yet'}
              </li>
            ))}
          </ol>
          <p>
            <button
              type="button"
              id="quote-draft"
              onClick={() =>
                download(
                  `sockel-quote-draft-${number ?? record.ref.replace(/[^A-Za-z0-9-]/g, '')}.html`,
                  quoteDraftHtml(record, { vatRate: costs.vatRate, seller: sellerLine(), todayIso: todayInSweden() }),
                  'text/html',
                )
              }
            >
              Download quote draft{number ? ` ${number}` : ' (no number: record never sent)'}
            </button>
          </p>
          <p className="muted small">The draft fills in what the record knows and leaves a blank for everything the workshop, the carrier or the seller sets.</p>
          {!record.dates.approved && <QuoteForm record={record} answers={answers} set={set} num={num} quoteLang={quoteLang} setQuoteLang={setQuoteLang} />}
          <ApprovalForm key={`${record.ref}-${record.dates.approved ?? record.dates.quoted ?? ''}`} record={record} />
        </div>
      )}
    </section>
  )
}

function WorkSheet({ items, choices, reasons }: { items: OrderItem[]; choices: OrderChoices; reasons: ManualReason[] }) {
  const w = workOrder(items)
  const pct = (share: number) => `${(share * 100).toFixed(1)} %`
  const zone = choices.handover === 'deliver' ? zoneForAddress(choices.address ?? '') : null
  return (
    <section className="internal worksheet">
      <p className="internal-tag">Internal view · workshop sheet</p>
      <p>
        <button type="button" className="secondary" onClick={() => download('sockel-job-sheet.txt', workInstruction(items, choices), 'text/plain')}>
          Download job sheet (.txt)
        </button>{' '}
        <button type="button" className="secondary" onClick={() => download('sockel-cut-list.csv', cutListCsv(items), 'text/csv')}>
          Download cutting list (.csv)
        </button>{' '}
        <button
          type="button"
          className="secondary"
          onClick={() => download(`sockel-${choices.ref.startsWith('SK-') ? choices.ref : 'draft'}-record.json`, orderRecordJson(items, choices, reasons, new Date().toISOString()), 'application/json')}
        >
          Download order record (.json)
        </button>{' '}
        <button
          type="button"
          className="secondary"
          onClick={() => download(`sockel-${choices.ref.startsWith('SK-') ? choices.ref : 'draft'}-receipt.html`, handoverReceiptHtml(items, choices), 'text/html')}
        >
          Download handover receipt (.html)
        </button>
      </p>
      <p>
        {reasons.length === 0
          ? 'Standard choices only: nothing in this order needs a question to the workshop, the carrier or YJ.'
          : `Needs a person (${reasons.length}): ${reasons.join(', ')}.`}
      </p>
      <p>
        {w.pieces} pieces · {w.panels} panels · {w.fixings} fixings · about {Math.round(w.weightKg)} kg
      </p>
      <table>
        <thead>
          <tr>
            <th>Piece</th>
            <th>Part</th>
            <th className="num">Length</th>
            <th className="num">Width</th>
            <th className="num">Thick.</th>
            <th className="num">Qty</th>
            <th>Face grain</th>
          </tr>
        </thead>
        <tbody>
          {w.parts.map((p) => (
            <tr key={`${p.piece}|${p.name}|${p.thicknessMm}`}>
              <td>{p.piece}</td>
              <td>{p.name}</td>
              <td className="num">{p.lengthMm}</td>
              <td className="num">{p.widthMm}</td>
              <td className="num">{p.thicknessMm}</td>
              <td className="num">{p.qty}</td>
              <td>along the {p.lengthMm} mm side</td>
            </tr>
          ))}
        </tbody>
      </table>
      {w.sheets.map((s) => (
        <p key={s.thicknessMm}>
          {s.thicknessMm} mm: {s.areaM2.toFixed(2)} m² net · {s.sheetsNested} sheets laid out in rows ({s.sheetsByArea} by
          area) · {pct(s.yield)} of the sheets used · {money(s.sheetCost)} to buy whole
          {s.sheetsPieceMatched > s.sheetsNested &&
            ` · ${s.sheetsPieceMatched} sheets if every piece must come out of a single sheet`}
        </p>
      ))}
      <p>
        Cost as priced {money(w.cost)} ({pct(1 - w.cost / w.priceExVat)} margin) · with whole sheets{' '}
        {money(w.costWholeSheets)} ({pct(1 - w.costWholeSheets / w.priceExVat)} margin)
      </p>
      <table className="ceilings">
        <thead>
          <tr>
            <th>Margin kept</th>
            <th className="num">Workshop ceiling (work, ex VAT)</th>
          </tr>
        </thead>
        <tbody>
          {workshopCeilings(items).map((c) => (
            <tr key={c.margin}>
              <td>{pct(c.margin)}</td>
              <td className="num">{money(c.ceilingKr)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted small">
        Ceiling = order price × (1 − margin) − whole sheets bought by Sockel. The most the workshop's total for this order can be.
      </p>
      <p className="muted small">
        Grain runs along each part's length. Layout allows 4 mm per cut and 10 mm trimmed off each sheet edge:
        assumptions, not the workshop's figures.
      </p>
      <h3>Cutting standard to agree with the workshop (draft)</h3>
      <ul className="small">
        <li>Face grain runs along the length given for each part: vertical on walls, front to back on tops.</li>
        <li>Parts of one piece may come from different sheets. No grain or colour matching between faces unless the order says so.</li>
        <li>BB/BB as graded: plugs and colour variation are accepted. Put the better face outwards.</li>
        <li>If the workshop needs more sheets than this layout, it says so before cutting and sends its own layout.</li>
      </ul>
      <h3>Freight</h3>
      <ul className="small">
        {w.parcels.map((p) => (
          <li key={p.piece}>
            {p.qty} × {p.piece}: {p.widthMm} × {p.depthMm} × {p.heightMm} mm, about {Math.round(p.weightKg)} kg each
          </li>
        ))}
        <li>Total about {Math.round(w.weightKg)} kg before packaging and pallets.</li>
      </ul>
      <p className="small freight-zone">
        {choices.handover !== 'deliver'
          ? 'Collection: no freight.'
          : zone
            ? `Delivery postcode ${zone.postcode}: DHL price zone ${zone.zone} of 12 (Malmö is zone 2). The matching row below is marked.`
            : 'No Swedish postcode in the delivery address yet: the zone cannot be read.'}
      </p>
      <table className="ceilings freight-placeholders">
        <thead>
          <tr>
            <th>Destination from Malmö (placeholder, not a quote)</th>
            <th className="num">1 pallet</th>
            <th className="num">Half pallet</th>
          </tr>
        </thead>
        <tbody>
          {freightPlaceholders.zones.map((z) => (
            <tr key={z.id} className={zone?.row === z.id ? 'zone-hit' : undefined}>
              <td>{zone?.row === z.id ? '→ ' : ''}{z.label}</td>
              <td className="num">{money(z.palletKr)}</td>
              <td className="num">{money(z.halfPalletKr)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted small">
        {freightPlaceholders.source}. Ex VAT, fuel surcharge not included, no combined rate for pallet + half pallet, and
        it is not known whether a sender without a contract gets these prices. Pallet {freightPlaceholders.pallet.lengthMm} ×{' '}
        {freightPlaceholders.pallet.widthMm} mm, height to {freightPlaceholders.pallet.maxHeightMm} mm (half pallet{' '}
        {freightPlaceholders.halfPallet.maxHeightMm} mm incl. the pallet). The quote carries the carrier's written price.
      </p>
      <h3>Carrier extras the customer can ask for (public list prices, not a quote)</h3>
      <ul className="small carrier-extras">
        {carrierExtras.map((e) => (
          <li key={e.id}>
            {e.label}: {e.text}
          </li>
        ))}
        <li>DHL Freight list valid from 2026-11-01, ex VAT. Not known whether a sender without a contract gets these prices.</li>
      </ul>
    </section>
  )
}

const isoDate = (d: Date) => d.toISOString().slice(0, 10)

/** One line of plain text per item, for the order record and the notification email. */
function describe(item: OrderItem, link: string): string {
  const d = item.design
  const finish = finishes.find((f) => f.id === d.finish)!.label
  const unit = quote(d).priceExVat
  return (
    `${item.mark ? `[${item.mark}] ` : ''}${item.qty} x ${productById(d.product).name}, ${d.width} x ${d.depth} x ${d.height} mm, ` +
    `${d.thickness} mm, ${finish}, ${unit} ${currency.code} each ${brand.vatMode === 'exempt' ? '(no VAT charged)' : 'ex VAT'}\n${link}`
  )
}

export function Order() {
  const { t, lang } = useLang()
  const [customer, setCustomer] = useState<CustomerType>(() => loadBuyer())
  // Session 67 (student walk): Swedish says "du" to one private person. The order texts are written with "ni"; a private buyer gets the same texts in the "du" form.
  const o = useMemo(() => (lang === 'sv' && customer === 'private' ? duDict(t.order) : t.order), [lang, customer, t])
  const [items, setItems] = useState<OrderItem[]>(() => linked ?? loadOrder())
  // Session 32: the mark field is folded behind a button per line; lines whose field the customer opened (a line with a mark is always open).
  const [markOpen, setMarkOpen] = useState<number[]>([])
  const [linkCopied, setLinkCopied] = useState(false)
  const [removedNote, setRemovedNote] = useState('')
  /** Session 63: the line whose "another height" field is open, and what is typed in it. */
  const [heightRaw, setHeightRaw] = useState<{ index: number; value: string; sig: string } | null>(null)
  /** Verification 63: the note about the added line sits on that line (it used to sit above the list, so the page jumped to the top). */
  const [heightNote, setHeightNote] = useState<{ index: number; key: string; text: string } | null>(null)
  /** Session 63: the required fields that are still empty, read from the form itself, for the box on an order opened from a link. */
  const [missing, setMissing] = useState<{ name: string; label: string }[]>([])
  // Verification 63: a field counts as left while the browser calls it invalid (an empty field, an unticked box, "bad" as an e-mail), and
  // ticking a box (which changes no React state) is seen too.
  const readMissing = () => {
    const list: { name: string; label: string }[] = []
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('form.order-form [required]').forEach((el) => {
      if (el.validity.valid || !el.name || list.some((m) => m.name === el.name)) return
      list.push({ name: el.name, label: (el.closest('label')?.firstChild?.textContent ?? el.name).trim() || el.name })
    })
    setMissing((old) => (old.map((m) => m.name).join('|') === list.map((m) => m.name).join('|') ? old : list))
  }
  useEffect(readMissing)
  useEffect(() => {
    document.addEventListener('change', readMissing)
    return () => document.removeEventListener('change', readMissing)
  }, [])
  const [contact, setContact] = useState(loadContactDraft)
  useEffect(() => saveContactDraft(contact), [contact])
  const [project, setProject] = useState(() => (linkedNote ? linkedNote.project : loadProject()))
  useEffect(() => saveProject(project), [project])
  /** Session 61 (critique 61, no. 7): the name a link brought can be put back after "Remove the name". */
  const [projectWas, setProjectWas] = useState('')
  const [verdictCopied, setVerdictCopied] = useState(false)
  // Session 41: the finishes before "all unfinished instead", so one tap puts them back.
  const [rawUndo, setRawUndo] = useState<OrderItem['design']['finish'][] | null>(null)
  const [sameFinishDone, setSameFinishDone] = useState<{ finish: OrderItem['design']['finish']; before: OrderItem['design']['finish'][]; sig: string } | null>(null)
  // Verification 60b (N1): an undo of finishes is offered only while the lines are the same lines (nothing split, removed, added or resized since).
  const linesSig = (list: OrderItem[]) => list.map((it) => [it.design.product, it.design.width, it.design.depth, it.design.height, it.design.thickness, it.qty, it.mark ?? ''].join('.')).join('~')
  const [rawUndoSig, setRawUndoSig] = useState('')
  const [sameFinishPick, setSameFinishPick] = useState<OrderItem['design']['finish'] | ''>('')
  // Session 41: on a phone the form starts some 2,700 px down; a bar with the sum leads there until it is reached.
  const [formReached, setFormReached] = useState(false)
  useEffect(() => {
    const check = () => {
      const top = document.getElementById('order-form-top')?.getBoundingClientRect().top
      if (top !== undefined && top < window.innerHeight - 40) setFormReached(true)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  useEffect(() => {
    // Drop `items=` from the address so a reload keeps later edits instead of the link's list.
    if (!linked) return
    const q = new URLSearchParams(window.location.search)
    q.delete('items')
    q.delete('c')
    for (const k of ['pn', 'kg', 'cp', 'qb', 'tr']) q.delete(k)
    window.history.replaceState(null, '', `${window.location.pathname}?${q.toString().replace(/=(&|$)/g, '$1')}`)
  }, [])
  const [messageCopied, setMessageCopied] = useState(false)
  const orderLinkNow = () => `${window.location.origin}${window.location.pathname}?${orderLinkQuery(items, linkChoices())}${noteToLink({ project, heaviest: draft.heaviest, cablePieces: cable === 'none' ? '' : cablePieces, quoteBy: draft.quoteBy, travel: draft.travel })}${customer === 'private' ? '&buyer=private' : ''}`
  // Session 62 (critique 61, no. 3; student walk): the link with its words. Every line with its label and price, so a class can split the sum without asking.
  const copyLinkMessage = async () => {
    const link = orderLinkNow()
    const inc = customer === 'private' || showInc
    const show = (exVat: number) => money(inc ? exVat * (1 + costs.vatRate) : exVat)
    const MAX = 12
    // Verification 62: the link carries at most LINK_MAX_LINES lines, so the message does not promise more; a collected order has no freight to speak of.
    const inLink = Math.min(lines.length, LINK_MAX_LINES)
    const collect = handover === 'collect'
    const rows = lines.slice(0, MAX).map((l) => `- ${l.item.mark?.trim() ? `${l.item.mark.trim()}: ` : ''}${l.item.qty} × ${t.products[l.item.design.product].name} ${l.item.design.width} × ${l.item.design.depth} × ${l.item.design.height} mm, ${t.finishes[l.item.design.finish]}, ${show(l.unit * l.item.qty)}`)
    if (inLink > MAX) rows.push(o.linkMessageMore(inLink - MAX))
    const pieces = items.reduce((n, it) => n + it.qty, 0)
    const total = `${show(subtotal)} ${collect ? (inc ? o.messageIncCollect : o.messageExCollect) : inc ? o.messageInc : o.messageEx}`
    const text = customer === 'private' ? o.linkMessageTogether(pieces, total, rows.join('\n'), link, collect) : o.linkMessageHandoff(project, pieces, total, rows.join('\n'), link, collect)
    try {
      await navigator.clipboard.writeText(text)
      setMessageCopied(true)
      setTimeout(() => setMessageCopied(false), 1800)
    } catch {
      window.prompt(t.config.copyPrompt, text)
    }
  }
  const copyOrderLink = async () => {
    const link = orderLinkNow()
    try {
      await navigator.clipboard.writeText(link)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 1800)
    } catch {
      window.prompt(t.config.copyPrompt, link)
    }
  }
  const labelsFor = (d: OrderItem['design'], prefix = '') => ({
    title: `${prefix}${t.products[d.product].name} ${d.width} × ${d.depth} × ${d.height} mm`,
    ...t.config.drawingViews,
    footer: t.config.drawingFooter(d.thickness, t.finishes[d.finish]),
  })
  const allDrawings = (list: OrderItem[], ref = '') =>
    download(
      `sockel-drawings${ref ? `-${ref}` : ''}.svg`,
      orderDrawingSvg(
        list.map((it, i) => ({ design: it.design, labels: labelsFor(it.design, `${it.mark ? `${it.mark} · ` : ''}${o.drawingLine(i + 1, it.qty)} `) })),
        o.allDrawingsTitle(list.reduce((n, it) => n + it.qty, 0)) + (ref ? ` · ${ref}` : ''),
      ),
      'image/svg+xml',
    )
  const allDrawingsDxf = (list: OrderItem[], ref = '') =>
    download(
      `sockel-drawings${ref ? `-${ref}` : ''}.dxf`,
      orderDrawingDxf(list.map((it, i) => ({ design: it.design, labels: labelsFor(it.design, `${it.mark ? `${it.mark} · ` : ''}${o.drawingLine(i + 1, it.qty)} `) }))),
      'application/dxf',
    )
  // Session 27: the seller's details, or the sentence that says where they will be given.
  const sellerText = (() => {
    const line = sellerLine()
    return line ? o.sellerIs(line) : o.sellerPending
  })()
  // Session 43 (session 42 verification, D1): after sending, the fields are emptied, so the sheet takes these values from the receipt.
  type SheetMeta = { project: string; organisation: string; reference: string; heaviest: string; cablePieces: string }
  const orderSheet = (list: OrderItem[], inc: boolean, isPrivate: boolean, ref = '', lc: LinkChoices = linkChoices(), meta: SheetMeta = { project, organisation: invoiceDraft.organisation, reference: invoiceDraft.reference, heaviest: draft.heaviest, cablePieces: cable === 'none' ? '' : cablePieces }) => {
    const count = list.reduce((n, it) => n + it.qty, 0)
    const sub = list.reduce((n, it) => n + quote(it.design).priceExVat * it.qty, 0)
    const show = (exVat: number) => money(inc ? exVat * (1 + costs.vatRate) : exVat)
    const s = o.sheet
    const totals: [string, string][] = exempt
      ? [[s.totalExempt, money(sub)]]
      : [
          [s.subtotal, money(sub)],
          [s.vat(costs.vatRate * 100), money(sub * costs.vatRate)],
          [s.total, money(sub * (1 + costs.vatRate))],
        ]
    totals.push(lc.handover === 'collect' ? s.collect : s.freight)
    const sheetExtras = pricedExtras(lc)
    if (sheetExtras.length > 0) totals.push([o.alsoPriced, sheetExtras.map((e) => { if (e !== 'cable' || !lc.cable || lc.cable === 'none') return o.extraNames[e]; const full = o.doneChoice.cable(lc.cable, cleanPieces(meta.cablePieces)); return full.charAt(0).toLowerCase() + full.slice(1) }).join('; ')])
    totals.push([s.lead[0], s.lead[1](brand.leadTimeWeeks)])
    totals.push([s.weight, s.weightValue(Math.round(orderWeightKg(list)))])
    // Session 45 (verification 44, F3): the warning goes with the paper that gets approved, not only the configurator.
    if (list.some((it) => it.design.product === 'platform')) totals.push([t.products.platform.name, o.floorNote])
    if (list.some((it) => it.design.product === 'cube')) totals.push([t.products.cube.name, o.cubeNote])
    const columns: [string, string, string, string] = [
      s.columns[0],
      s.columns[1],
      `${s.columns[2]}${exempt ? '' : inc ? ` (${o.vatViewInc})` : ` (${o.vatViewEx})`}`,
      s.columns[3],
    ]
    download(
      `sockel-order${ref ? `-${ref}` : ''}-sheet.html`,
      orderSheetHtml(
        // Up to three lines: one drawing at a common scale. More: one drawing per line, so the printout breaks between them.
        list.length > 3
          ? list.map((it, i) => dimensionDrawingSvg(it.design, labelsFor(it.design, `${it.mark ? `${it.mark} · ` : ''}${o.drawingLine(i + 1, it.qty)} `)))
          : orderDrawingSvg(
              list.map((it, i) => ({ design: it.design, labels: labelsFor(it.design, `${it.mark ? `${it.mark} · ` : ''}${o.drawingLine(i + 1, it.qty)} `) })),
              o.allDrawingsTitle(count) + (ref ? ` · ${ref}` : ''),
            ),
        {
          heading: `${brand.name} · ${s.heading}`,
          title: (meta.project.trim() ? `${meta.project.trim()} · ` : '') + s.title(count) + (ref ? ` · ${ref}` : ''),
          columns,
          lines: list.map((it) => {
            const d = it.design
            const q = quote(d)
            return {
              name: `${t.products[d.product].name} ${d.width} × ${d.depth} × ${d.height} mm`,
              detail: `${s.detail(d.thickness, t.finishes[d.finish], Math.round(q.weightKg))}${it.mark ? ` · ${o.markShort}: ${it.mark}` : ''}`,
              qty: it.qty,
              unit: show(q.priceExVat),
              amount: show(q.priceExVat * it.qty),
            }
          }),
          totals,
          sections: [
            // Session 39 (session 38 verification, defect 8): whoever approves sees for whom and for when.
            {
              title: isPrivate ? s.requestWhen : s.request,
              lines: [
                ...(!isPrivate && meta.organisation.trim() ? [s.requestOrg(meta.organisation.trim())] : []),
                ...(!isPrivate && meta.reference.trim() ? [s.requestRef(meta.reference.trim())] : []),
                ...(lc.deadline !== '' ? [o.doneChoice.opening(longDate(lc.deadline))] : []),
                ...(lc.receiveBy !== '' ? [(lc.exactDay ? o.doneExactDay : lc.handover === 'collect' ? o.doneChoice.collectBy : o.doneChoice.receiveBy)(longDate(lc.receiveBy))] : []),
                // Session 48 (verification 45, G6): the sheet that gets approved says that two totals were asked for.
                ...(lc.handover === 'deliver' && lc.bothTotals ? [o.doneBothTotals] : []),
                // Session 65 (verification 64): the sheet that gets approved says how far the carrier brings the pieces, and that they come assembled or flat.
                ...(lc.handover !== 'collect' ? [o.doneAccess[lc.access ?? 'kerb']] : []),
                o.doneChoice.packing[lc.packing],
              ],
            },
            { title: s.terms, lines: o.terms(!isPrivate, brand.paymentDays, brand.toleranceMm, brand.quoteValidDays) },
            { title: o.consumerTitle, lines: isPrivate ? o.consumer : [] },
            { title: s.seller, lines: [sellerLine() ?? o.sellerPending] },
            // Session 41: a place to say yes on the sheet itself, for the client a designer sends it to.
            { title: s.approveTitle, lines: [s.approveLine(lc.handover === 'collect'), s.approveNot] },
          ],
          notes: s.notes,
          linkLabel: s.link,
          link: `${window.location.origin}${window.location.pathname}?${orderLinkQuery(list, lc)}${noteToLink({ project: meta.project, heaviest: meta.heaviest, cablePieces: meta.cablePieces })}`,
          dated: s.dated(new Date().toLocaleDateString(lang === 'sv' ? 'sv-SE' : 'en-GB', { dateStyle: 'long' })),
        },
      ),
      'text/html',
    )
  }
  // Session 41: the line's drawing carries the mark, as the hint beside the mark field says.
  const drawing = (d: OrderItem['design'], mark = '') =>
    download(
      `sockel-${d.product}-${d.width}x${d.depth}x${d.height}${mark ? `-${mark.replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '')}` : ''}.svg`,
      dimensionDrawingSvg(d, {
        title: `${brand.name} · ${mark ? `${mark} · ` : ''}${t.products[d.product].name} ${d.width} × ${d.depth} × ${d.height} mm`,
        ...t.config.drawingViews,
        footer: t.config.drawingFooter(d.thickness, t.finishes[d.finish]),
      }),
      'image/svg+xml',
    )
  useEffect(() => {
    saveBuyer(customer)
    // Session 38 (session 37 verification, defect 2): the tab remembers the choice, so a `buyer=` left in the address must not win over it on a reload.
    const q = new URLSearchParams(window.location.search)
    if (q.has('buyer')) {
      q.delete('buyer')
      window.history.replaceState(null, '', `${window.location.pathname}?${q.toString().replace(/=(&|$)/g, '$1')}`)
    }
  }, [customer])
  // Session 25: the optional choices fold away on a narrow screen (the form was 2 850 px long at 390).
  const [moreOpen, setMoreOpen] = useState(
    // Session 39: folded at every width (at 1280 the open block alone was about 865 px); open only when something in it is already chosen.
    () => typeof window === 'undefined' || loadOrderDraft().heaviest !== '' || loadOrderDraft().heaviestOn !== '' || linkedChoices.placement !== 'unknown' || linkedChoices.packing !== 'assembled' || linkedChoices.edges !== 'eased' || linkedChoices.matched || linkedChoices.sample || linkedChoices.cable !== 'none' || linkedChoices.feet,
  )
  const [handover, setHandover] = useState<'deliver' | 'collect'>(linkedChoices.handover)
  const [deadline, setDeadline] = useState(linkedChoices.deadline)
  const [receiveBy, setReceiveBy] = useState(linkedChoices.receiveBy)
  const [matched, setMatched] = useState(linkedChoices.matched)
  const [packing, setPacking] = useState<PackingId>(linkedChoices.packing)
  const [edges, setEdges] = useState<EdgeId>(linkedChoices.edges)
  const [cable, setCable] = useState<CableId>(linkedChoices.cable)
  const [cablePieces, setCablePieces] = useState(() => (linkedNote ? linkedNote.cablePieces : loadCablePieces()))
  useEffect(() => saveCablePieces(cablePieces), [cablePieces])
  const [feet, setFeet] = useState(linkedChoices.feet)
  const [access, setAccess] = useState<AccessId>(linkedChoices.access)
  // Verification 67 (D3): a private buyer has no loading dock, so a dock chosen as a company (or carried by a link) falls back to the street door.
  useEffect(() => {
    if (customer === 'private' && access === 'dock') setAccess('kerb')
  }, [customer, access])
  // Verification 67 (D2): once the door field has been typed in it stays, so emptying it does not take the field (and the focus) away.
  const [doorTouched, setDoorTouched] = useState(false)
  const address = contact.address
  const setAddress = (v: string) => setContact((c) => ({ ...c, address: v }))
  const [speed, setSpeed] = useState<SpeedId>(linkedChoices.speed)
  const [exactDay, setExactDay] = useState(linkedChoices.exactDay)
  // Session 45: "show the total for collection too", so delivery or collection can be chosen in the quote with both figures in hand.
  // Session 47 (verification 46, G1): kept by what the line is, not by its number, so removing a line above does not open another one.
  const [lineOpen, setLineOpen] = useState<string[]>([])
  // Session 48 (verification 47, H2): two lines with the same content open and close apart: the key counts the identical lines before it.
  const lineKeyIn = (list: OrderItem[], it: OrderItem) => {
    const base = `${designToQuery(it.design)}|${it.mark ?? ''}`
    const at = list.indexOf(it)
    const before = list.slice(0, at < 0 ? 0 : at).filter((x) => `${designToQuery(x.design)}|${x.mark ?? ''}` === base).length
    return `${base}#${before}`
  }
  const lineKey = (it: OrderItem) => lineKeyIn(items, it)
  const [bothTotals, setBothTotals] = useState(linkedChoices.bothTotals)
  // Session 50 (critique 50, no. 1): a sent request opened again to be changed; the new one names the one it replaces.
  // Session 52 (verification 51, D2): an order opened from a link while a sent request was being changed does not replace it silently: the page asks.
  const [replaces, setReplaces] = useState(loadReplaces)
  const [replaceAsk, setReplaceAskState] = useState(() => (/^SK-[0-9A-Z-]+$/.test(ssGet(ASK_KEY)) ? ssGet(ASK_KEY) : ''))
  const setReplaceAsk = (v: string) => { ssSet(ASK_KEY, v); setReplaceAskState(v) }
  // Session 52 (verification 51, D1): withdrawing the old request from the emptied order.
  const [emptyWithdraw, setEmptyWithdraw] = useState<'idle' | 'sending' | 'failed' | 'done'>('idle')
  const [emptyWithdrawn, setEmptyWithdrawnState] = useState(() => { try { const v = window.sessionStorage.getItem('sockel-empty-withdrawn-v1') ?? ''; return /^SK-\d{8}-[A-Z0-9]{4}$/.test(v) ? v : '' } catch { return '' } })
  // Session 53 (verification 52, V5): the line that says a request is withdrawn stays over a reload, until pieces are added again.
  const setEmptyWithdrawn = (ref: string) => { try { if (ref) window.sessionStorage.setItem('sockel-empty-withdrawn-v1', ref); else window.sessionStorage.removeItem('sockel-empty-withdrawn-v1') } catch { /* page view only */ } setEmptyWithdrawnState(ref) }
  // Session 52: with more than one finish in the order, the customer says which finishes the sample is of.
  // Verification 52, V3: kept for the tab, so an unticked finish stays unticked over a reload or a change of the request.
  const [sampleSkip, setSampleSkipState] = useState<string[]>(() => ssGet(SKIP_KEY).split(',').filter((f) => /^[a-z]+$/.test(f)))
  const setSampleSkip = (f: (sk: string[]) => string[]) => setSampleSkipState((sk) => { const next = f(sk); ssSet(SKIP_KEY, next.join(',')); return next })
  const contactSnap = useRef<ReturnType<typeof emptyContactDraft> | null>(null)
  const [withdraw, setWithdraw] = useState<'idle' | 'ask' | 'sending' | 'failed'>('idle')
  // Session 49: the invoice address of a company that collects (no delivery address is asked then), or one that differs from the delivery address.
  // Session 50 (verification 49, E3): both are kept with the other contact fields, so a reload does not empty them.
  const invoiceAddress = contact.invoiceAddress
  const setInvoiceAddress = (v: string) => setContact((c) => ({ ...c, invoiceAddress: v }))
  const invoiceAddressDiffers = contact.invoiceAddressDiffers
  const setInvoiceAddressDiffers = (v: boolean) => setContact((c) => ({ ...c, invoiceAddressDiffers: v }))
  // Session 45: a request sent earlier from this tab; a forgotten piece can be tied to it instead of becoming an unconnected order.
  const [lastRef] = useState(loadLastRef)
  // Session 48 (verification 45, G2): an unticked "belongs with" stays unticked over a reload, so a separate order is not tied by accident.
  const [belongs, setBelongsState] = useState(() => loadBelongs(lastRef))
  const setBelongs = (v: boolean) => { saveBelongs(lastRef, v); setBelongsState(v) }
  // Session 51 (verification 50, F1, F9): giving up the change must not leave the new request tied to the old one
  // ("quote both together" would order the same pieces twice), and the keyboard stays in the form.
  const [keptNote, setKeptNote] = useState('')
  const stopReplacing = () => {
    if (lastRef === replaces) setBelongs(false)
    setKeptNote(replaces)
    saveReplaces(null)
    setReplaces('')
    requestAnimationFrame(() => document.getElementById('order-form-top')?.focus())
  }
  // Session 35: the invoice block is kept for the tab (method, the text per method, organisation, number, reference).
  const [invoiceDraft, setInvoiceDraft] = useState(loadInvoiceDraft)
  useEffect(() => saveInvoiceDraft(invoiceDraft), [invoiceDraft])
  const invoice: InvoiceId = invoiceDraft.method
  const invoiceSame = invoiceDraft.same
  const setInvoiceSame = (same: boolean) => setInvoiceDraft((d) => ({ ...d, same }))
  const setInvoice = (method: InvoiceId) => setInvoiceDraft((d) => ({ ...d, method, picked: true, auto: false }))
  // Session 53 (critique 53, no. 2): a public body's number sets the invoice to Peppol unless the customer has chosen a method by hand; one press goes back.
  const setOrgNumber = (v: string) => setInvoiceDraft((d) => {
    const pub = isPublicBodyNumber(v)
    if (pub && !d.picked && d.method === 'email') return { ...d, orgNumber: v, method: 'peppol', auto: true }
    if (!pub && d.auto) return { ...d, orgNumber: v, method: 'email', auto: false }
    return { ...d, orgNumber: v }
  })
  const setInvoiceTo = (text: string) => setInvoiceDraft((d) => ({ ...d, to: { ...d.to, [d.method]: text } }))
  // Session 54 (verification 53, W1): the format check reads the number the way the public-body check does ("212 000-1124", a long dash, 16…, SE…01),
  // so a number that switched the invoice to Peppol can never be the thing that stops the form.
  /** What is wrong with the organisation number, or '' (only asked for under Peppol, where the field is required). */
  const orgNumberProblem = (v: string, required: boolean): string => (!required || v === '' ? '' : blankOnly(v) ? o.blankOnly : orgNumberDigits(v) === '' ? o.orgNumberFormat : '')
  useEffect(() => {
    const el = document.getElementById('org-number')
    if (el instanceof HTMLInputElement) el.setCustomValidity(orgNumberProblem(invoiceDraft.orgNumber, invoice === 'peppol'))
  })
  /** A required field holding only spaces passes the browser's check: mark it invalid (session 34 verification, defect 1). */
  const guardBlank = (el: EventTarget | null) => {
    if (el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && ['text', 'email', 'tel'].includes(el.type))) {
      // Session 54 (verification 54, D1): the send button runs this over every field, so the organisation number keeps its own format check here too.
      el.setCustomValidity(el.id === 'org-number' ? orgNumberProblem(el.value, el.required) : el.required && blankOnly(el.value) ? o.blankOnly : '')
    }
  }
  const [placement, setPlacement] = useState<PlacementId>(linkedChoices.placement)
  const [sample, setSample] = useState(linkedChoices.sample)
  // Session 38: notes, the heaviest object and the way in are kept for the tab (they were lost on a trip to the 3D view).
  const [draft, setDraft] = useState(() => (linkedNote ? { ...loadOrderDraft(), heaviest: linkedNote.heaviest, heaviestOn: linkedNote.heaviest === '' ? '' : loadOrderDraft().heaviestOn, quoteBy: linkedNote.quoteBy ?? '', travel: linkedNote.travel ?? '' } : loadOrderDraft()))
  useEffect(() => saveOrderDraft(draft), [draft])
  const heaviest = draft.heaviest
  const setHeaviest = (v: string) => setDraft((d) => ({ ...d, heaviest: v }))
  const notes = draft.notes
  const setNotes = (v: string) => setDraft((d) => ({ ...d, notes: v }))
  const [receivingHours, setReceivingHours] = useState(loadReceivingHours)
  useEffect(() => saveReceivingHours(receivingHours), [receivingHours])
  /** Session 30: the latest day and the exact-day tick are folded on a phone-length form; open when either is already set (a link, a reload). */
  const [dateMoreOpen, setDateMoreOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 900 || linkedChoices.receiveBy !== '' || !!linkedChoices.exactDay)
  /** What an order link carries besides the pieces: the choices as they stand now. */
  function linkChoices(): LinkChoices {
    return { handover, packing, edges, cable, feet, access, speed, exactDay: handover === 'deliver' && exactDay, bothTotals: handover === 'deliver' && bothTotals, sample, matched, placement, deadline, receiveBy }
  }
  // Kept for this tab, so a reload or a trip to the 3D view does not reset what was chosen.
  useEffect(() => saveChoices(linkChoices()), [handover, packing, edges, cable, feet, access, speed, exactDay, bothTotals, sample, matched, placement, deadline, receiveBy])
  /** Session 49: the narrowest door or lift on the way in, as the customer measured it. No standard door width is assumed. */
  // Session 50 (verification 49, E7): only a whole number of millimetres from 300 to 5000 is compared; anything else gets a line under the field and does not block sending.
  // Session 51 (verification 50, F7): " 800 ", "800 mm" and "1 200" are read as millimetres; "80 cm" is offered as 800 mm like a bare 80.
  const narrowestKey = draft.narrowest.trim().toLowerCase().replace(/\s+/g, '')
  const narrowestDigits = narrowestKey.replace(/(mm|millimeter|millimetre|millimetres|millimetrar)$/, '')
  const narrowestMm = /^\d+$/.test(narrowestDigits) && Number(narrowestDigits) >= 300 && Number(narrowestDigits) <= 5000 ? Number(narrowestDigits) : null
  const narrowestFromCm = /^\d{1,3}cm$/.test(narrowestKey) && Number(narrowestKey.slice(0, -2)) >= 30 && Number(narrowestKey.slice(0, -2)) <= 500 ? Number(narrowestKey.slice(0, -2)) * 10 : /^\d+$/.test(narrowestKey) && Number(narrowestKey) >= 30 && Number(narrowestKey) <= 299 ? Number(narrowestKey) * 10 : null
  const narrowestBad = draft.narrowest.trim() !== '' && narrowestMm === null
  const tooWide = narrowestMm === null || packing === 'flat' ? [] : items.filter((it) => Math.min(it.design.width, it.design.depth, it.design.height) >= narrowestMm)
  const changedCount = [packing !== 'assembled', edges !== 'eased', cable !== 'none', feet, Number(heaviest) > 0, matched, sample].filter(Boolean).length
  const termLines = o.terms(customer === 'organisation', brand.paymentDays, brand.toleranceMm, brand.quoteValidDays)
  /** null = follow the customer type: private buyers see prices incl. VAT, organisations excl. */
  const [vatView, setVatView] = useVatView()
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed'>('editing')
  type Sent = { ref: string; items: OrderItem[]; total: number; inc: boolean; choices: OrderChoices; reasons: ManualReason[]; copyTo: string; email?: string; approveBy?: string; /** Session 43: what the administration asks about, and what the order sheet needs after the fields are emptied. Absent in a receipt kept from before. */ admin?: { project: string; organisation: string; orgNumber: string; reference: string; invoice: string; invoiceTo: string; address: string; invoiceAddress?: string; narrowestRaw?: string; notes: string; heaviest: string; cablePieces: string; /** Session 51: the whole invoice block and the receiving hours as typed, so a request opened again to be changed has them back. */ invoiceDraft?: InvoiceDraft; receivingHours?: string }; /** Session 51: the customer withdrew the request on the sent page. */ withdrawn?: boolean }
  // Session 42: the receipt of the last request comes back after a reload, as long as no new order has been started.
  const [sent, setSentState] = useState<Sent | null>(() => (linked || loadOrder().length > 0 ? null : loadSentReceipt<Sent>()))
  const setSent = (v: Sent | null) => {
    saveSentReceipt(v)
    setSentState(v)
  }
  useEffect(() => {
    if (!sent && items.length > 0) saveSentReceipt(null)
  }, [sent, items.length])
  const [justSent, setJustSent] = useState(false)
  useEffect(() => {
    if (justSent) document.getElementById('order-done-heading')?.focus()
  }, [justSent])
  const [aside, setAside] = useState<OrderItem[]>(() => (linked ? asideAtLoad : loadAside()))
  useEffect(() => saveAside(aside), [aside])

  useEffect(() => {
    document.title = `${o.title} | ${brand.name}`
  }, [o.title])
  useEffect(() => saveOrder(items), [items])
  // Session 52 (verification 51, D1): an emptied order keeps the request it was changing (session 51 dropped it silently,
  // which left the old request alive without a word). The empty page says so and offers to withdraw or keep it.
  // Verification 52, V1 (K): the linked order emptied before the question was answered: the empty page asks about the old request instead.
  useEffect(() => {
    if (items.length === 0 && replaceAsk !== '') {
      saveReplaces(replaceAsk)
      setReplaces(replaceAsk)
      setReplaceAsk('')
    }
  }, [items.length, replaceAsk])
  const withdrawOld = async (ref: string) => {
    setEmptyWithdraw('sending')
    const body = new URLSearchParams()
    body.set('form-name', 'order')
    body.set('orderRef', ref)
    body.set('language', lang)
    body.set('replaces', `${ref}: WITHDRAWN by the customer before the quote. Drop that request; nothing replaces it.`)
    body.set('items', `none: withdrawal of ${ref}`)
    body.set('jobSheet', `WITHDRAWAL of ${ref}. No quote is to be written.`)
    body.set('orderRecord', withdrawalNoteJson(ref, new Date().toISOString()))
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      if (loadLastRef() === ref) saveLastRef(null)
      saveReplaces(null)
      setReplaces('')
      setEmptyWithdrawn(ref)
      setEmptyWithdraw('done')
      requestAnimationFrame(() => document.getElementById('empty-withdrawn')?.focus())
    } catch {
      setEmptyWithdraw('failed')
      requestAnimationFrame(() => document.getElementById('empty-withdraw')?.focus())
    }
  }

  const orderFinishes = [...new Set(items.map((it) => it.design.finish as string))]
  const sampleFinishes = sample && orderFinishes.length > 1 ? orderFinishes.filter((f) => !sampleSkip.includes(f)) : []
  const lines = useMemo(
    () =>
      items.map((item) => {
        const q = quote(item.design)
        return { item, unit: q.priceExVat, weightKg: Math.round(q.weightKg) }
      }),
    [items],
  )
  const handling = useMemo(() => handlingSummary(items), [items])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (items.length > 0 && emptyWithdrawn !== '') setEmptyWithdrawn('') }, [items.length])
  const benchCount = useMemo(() => items.filter((it) => it.design.product === 'bench').reduce((n, it) => n + it.qty, 0), [items])
  const subtotal = lines.reduce((sum, l) => sum + l.unit * l.item.qty, 0)
  // Session 41: what the same order costs with no finish at all, for the buyer who stops at the price.
  const rawTotal = items.reduce((sum, it) => sum + quote({ ...it.design, finish: 'raw' }).priceExVat * it.qty, 0)
  const vat = subtotal * costs.vatRate

  const today = new Date()
  const earliest = new Date(today.getTime() + brand.leadTimeWeeks * 7 * 24 * 3600 * 1000)
  const longDate = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString(dateLocale, { dateStyle: 'long', timeZone: 'UTC' })
  const neededRaw = neededBy(deadline, receiveBy)
  // Session 50 (E1): with the carrier's days known, a delivery is counted back from the day the pieces have to leave the workshop.
  const needed = handover === 'deliver' && receiveBy !== '' && neededRaw === receiveBy && brand.transitWorkingDays !== null ? leaveBy(receiveBy, brand.transitWorkingDays) : neededRaw
  /** Session 49 (verification 48, D7): while the year is typed on a keyboard the field passes through 0002, 0020, 0202; no verdict until it is a year. */
  const yearTyping = (deadline !== '' && deadline < '2000-01-01') || (receiveBy !== '' && receiveBy < '2000-01-01')
  const pastDate = !yearTyping && ((deadline !== '' && deadline < isoDate(today)) || (receiveBy !== '' && receiveBy < isoDate(today)))
  const tight = !pastDate && needed !== '' && (handover === 'deliver' ? needed <= isoDate(earliest) : needed < isoDate(earliest))
  /** Session 39 (session 38 verification, defect 3): the day works on paper, but the approval day is within a week and the quote has to come first. */
  const approvalSoon = needed !== '' && !tight && approveBy(needed, brand.leadTimeWeeks) <= approvalSoonLimit(isoDate(today))
  /** Session 38: a delivery with an opening date but no latest receiving day is counted to the day the pieces leave the workshop. */
  const openingOnly = handover === 'deliver' && deadline !== '' && receiveBy === ''
  /** Session 50 (verification 49, E5): a collection counted to the opening day itself leaves no day for collecting and setting up. */
  const collectOpeningOnly = handover === 'collect' && deadline !== '' && receiveBy === ''
  /** Session 68: the one date given is the last day to receive (or collect), not an opening. */
  const receiveOnly = deadline === '' && receiveBy !== ''
  /** Session 50 (E1): for a delivery the receiving day is the day the pieces leave the workshop until the carrier's days are known (site.ts). */
  const transitKnown = brand.transitWorkingDays !== null
  const leavesOnly = handover === 'deliver' && receiveBy !== '' && !transitKnown
  /** Session 39: an exact delivery day without its date was sent as "no" without a word. Now the date is required while the box is ticked. */
  const exactNeedsDate = handover === 'deliver' && exactDay && receiveBy === ''
  const exactOnDayOff = handover === 'deliver' && exactDay && receiveBy !== '' && ([0, 6].includes(new Date(`${receiveBy}T00:00:00Z`).getUTCDay()) || swedishNonWorkingDays(Number(receiveBy.slice(0, 4))).includes(receiveBy))
  const receiveAfterOpening = deadline !== '' && receiveBy !== '' && receiveBy > deadline
  // Session 51 (verification 50, F10): collecting on the opening day itself leaves no day to set up; said in words, not shown as green.
  const collectSameDay = handover === 'collect' && deadline !== '' && receiveBy === deadline
  const installDays = deadline !== '' && receiveBy !== '' ? workingDaysBetween(receiveBy, deadline) : 0
  const dateLocale = lang === 'sv' ? 'sv-SE' : 'en-GB'
  const exempt = brand.vatMode === 'exempt'
  const pause = needed !== '' ? pauseWithin(isoDate(today), needed, brand.productionPauses) : null
  const zone = handover === 'deliver' ? zoneForAddress(address) : null
  const readyIfToday = readyFrom(isoDate(today), brand.leadTimeWeeks)
  // Session 43 (D2): a day that has passed gets no approval day beside its warning.
  const approval = needed !== '' && !tight && !pastDate ? approveBy(needed, brand.leadTimeWeeks) : ''
  /** Session 54: a quote day that has passed is shown as such and not sent. */
  // Session 55 (verification 54, D5): while a year is being typed (0002, 0020, 0202) the field is not yet a day, so nothing is said about it.
  // Session 57 (verification 56, X2): a day more than two years ahead (2999, or 20270 read as a year) is as much a slip as 0202.
  // Session 58 (verification 57, Y1): year and month-day from the same reading of today.
  const quoteByFar = `${Number(isoDate(today).slice(0, 4)) + 2}-${isoDate(today).slice(5)}`
  const quoteByTooFar = draft.quoteBy.length === 10 && draft.quoteBy > quoteByFar && /^2\d{3}-/.test(draft.quoteBy)
  const quoteByTyping = draft.quoteBy !== '' && (draft.quoteBy < '2000-01-01' || draft.quoteBy.length !== 10 || draft.quoteBy > quoteByFar)
  const quoteByOk = draft.quoteBy !== '' && !quoteByTyping && draft.quoteBy >= isoDate(today)
  const [quoteByStop, setQuoteByStop] = useState(false)
  /** Session 43 (D8): a past latest day blocked the send button from inside a closed group. */
  const receivePast = receiveBy !== '' && receiveBy < isoDate(today)
  const showInc = !exempt && (vatView ?? (customer === 'private' ? 'inc' : 'ex')) === 'inc'
  /** Session 39 (session 38 verification, defect 4): the consumer notice says incl. VAT, so the amount a private buyer agrees to is incl. VAT whatever the price view. */
  const sendInc = !exempt && (customer === 'private' || showInc)
  const shown = (exVat: number) => money(showInc ? exVat * (1 + costs.vatRate) : exVat)
  /** A unit price incl. VAT can end in .50: show the öre then, so unit × quantity equals the line (session 37 verification, defect 8). */
  const shownUnit = (exVat: number) => {
    const v = showInc ? exVat * (1 + costs.vatRate) : exVat
    return Number.isInteger(v) ? money(v) : new Intl.NumberFormat(currency.locale, { style: 'currency', currency: currency.code, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v)
  }
  const extras = pricedExtras({ handover, access, exactDay, receiveBy, speed, packing, edges, matched, cable, feet, sample })
  const choicesFor = (ref: string): OrderChoices => ({
    ref,
    customer,
    handover,
    packing,
    edges,
    cable,
    cablePieces: cable === 'none' ? '' : cleanPieces(cablePieces),
    feet,
    access,
    speed,
    exactDay: handover === 'deliver' && exactDay,
    bothTotals: handover === 'deliver' && bothTotals,
    belongsWith: lastRef !== '' && belongs && lastRef !== replaces && lastRef !== replaceAsk ? lastRef : '',
    ...(replaces !== '' ? { replaces } : {}),
    ...((handover === 'collect' || bothTotals) && draft.collectionTimes.trim() !== '' ? { collectionTimes: cleanPieces(draft.collectionTimes, 120) } : {}),
    address: handover === 'deliver' ? address : '',
    receivingHours: handover === 'deliver' ? receivingHours.trim() : '',
    invoice,
    placement,
    sample,
    ...(sampleFinishes.length > 0 ? { sampleFinishes } : {}),
    matched,
    heaviestObjectKg: Number(heaviest) > 0 ? Number(heaviest) : null,
    heaviestOn: Number(heaviest) > 0 ? draft.heaviestOn.trim() : '',
    ...(benchCount > 0 && (draft.benchUse === 'seat' || draft.benchUse === 'objects') ? { benchUse: draft.benchUse as 'seat' | 'objects' } : {}),
    ...(quoteByOk ? { quoteBy: draft.quoteBy } : {}),
    ...(draft.travel === 'packaging' || draft.travel === 'flat' ? { travel: draft.travel as 'packaging' | 'flat' } : {}),
    ...(Number(heaviest) > 0 && (draft.ifUnsuitable === 'stronger' || draft.ifUnsuitable === 'leaveOut') ? { ifUnsuitable: draft.ifUnsuitable as 'stronger' | 'leaveOut' } : {}),
    // Only while the field is on screen: a text typed for carry-in is not sent once the standard street-door delivery is chosen again.
    accessDetails: handover === 'deliver' && isCarryIn(access) ? draft.accessDetails.trim() : '',
    ...(narrowestMm !== null ? { narrowestMm } : {}),
    deadline,
    receiveBy,
    notes,
    ...(customer === 'organisation' && invoiceDraft.reference.trim() !== '' ? { reference: cleanPieces(invoiceDraft.reference) } : {}),
    ...(project.trim() !== '' ? { project: cleanPieces(project) } : {}),
    ...(customer === 'organisation' && invoice === 'peppol' && invoiceDraft.to.peppol.trim() === '' ? { peppolMissing: true } : {}),
    language: lang,
  })
  const reasonsFor = (c: OrderChoices) => manualReasons(c, isoDate(today), brand.leadTimeWeeks, brand.productionPauses, items.map((it) => it.design), brand.transitWorkingDays)

  const setQty = (index: number, qty: number) =>
    setItems((list) => list.map((it, i) => (i === index ? { ...it, qty: Math.min(99, Math.max(1, qty)) } : it)))
  // Verification 63 (high): the open height field belongs to the list as it was when it opened; removing, splitting or restoring a line closes it instead of moving it to another piece.
  const heightOpen = heightRaw && heightRaw.sig === linesSig(items) ? heightRaw : null
  /** Session 63: adds the same piece in the typed height as a new line below; the note says which line, and the focus goes to it. */
  const addHeight = (index: number) => {
    const it = items[index]
    const typed = heightOpen?.index === index && heightOpen.value.trim() !== '' ? Number(heightOpen.value) : NaN
    if (!it || !Number.isFinite(typed)) return
    const next = addHeightVariant(items, index, typed)
    if (next === items) return
    const nd = next[index + 1].design
    setItems(next)
    setRawUndo(null)
    setMarkOpen((list) => list.map((i) => (i > index ? i + 1 : i)))
    setHeightRaw(null)
    setHeightNote({ index: index + 1, key: designToQuery(nd), text: o.heightAdded(`1 × ${t.products[nd.product].name} ${nd.width} × ${nd.depth} × ${nd.height}`) })
    requestAnimationFrame(() => document.getElementById('height-added')?.focus())
  }
  const closeHeight = (index: number) => {
    setHeightRaw(null)
    requestAnimationFrame(() => document.getElementById(`height-add-${index + 1}`)?.focus())
  }
  /** Session 36: one line of N becomes N lines of one, each with its mark field open. */
  const split = (index: number) => {
    const n = items[index]?.qty ?? 1
    if (!canSplitLine(items, index)) return
    setItems((list) => splitLine(list, index))
    setRawUndo(null)
    setMarkOpen((list) => [...list.filter((i) => i !== index).map((i) => (i > index ? i + n - 1 : i)), ...Array.from({ length: n }, (_, k) => index + k)])
    requestAnimationFrame(() => document.querySelector<HTMLInputElement>(`input[name="mark-${index + 1}"]`)?.focus())
  }
  const [removedUndo, setRemovedUndo] = useState<{ item: OrderItem; index: number; sig: string } | null>(null)
  const [removedRestored, setRemovedRestored] = useState(false)
  const undoRemove = () => {
    if (!removedUndo) return
    const at = Math.min(removedUndo.index, items.length)
    setItems((list) => [...list.slice(0, at), removedUndo.item, ...list.slice(at)])
    // Session 62 (verification 61): an open, still empty label field stays with its own line when a line comes back above it.
    setMarkOpen((list) => list.map((i) => (i >= at ? i + 1 : i)))
    setRemovedUndo(null)
    setRemovedRestored(true)
    setRawUndo(null)
    requestAnimationFrame(() => document.getElementById('line-removed')?.focus())
  }
  const remove = (index: number) => {
    const gone = items[index]
    // Session 43: the keyboard used to fall to the page body after a line was removed, with no word that it was gone.
    if (gone) setRemovedNote(`${gone.mark?.trim() ? `${gone.mark.trim()}, ` : ''}${gone.qty} × ${t.products[gone.design.product].name} ${gone.design.width} × ${gone.design.depth} × ${gone.design.height}`)
    // Session 61 (critique 61, no. 9): a removed line can be put back in its place while the other lines are the lines that were left.
    setRemovedRestored(false)
    if (gone) setRemovedUndo({ item: gone, index, sig: linesSig(items.filter((_, i) => i !== index)) })
    requestAnimationFrame(() => document.getElementById('line-removed')?.focus())
    // Session 49 (verification 48, D3): the count in the key moves up when an identical line above is removed, so the open lines are keyed again.
    const wasOpen = items.map((it) => lineOpen.includes(lineKey(it)))
    const rest = items.filter((_, i) => i !== index)
    setLineOpen(rest.filter((_, j) => wasOpen[j >= index ? j + 1 : j]).map((it) => lineKeyIn(rest, it)))
    setItems((list) => list.filter((_, i) => i !== index))
    setRawUndo(null)
    setMarkOpen((list) => list.filter((i) => i !== index).map((i) => (i > index ? i - 1 : i)))
  }

  // Session 66: the reference stays in the open for an e-invoice or a public body (they need it on the invoice); otherwise it folds away with the other rarely used fields.
  const referenceInFold = customer === 'organisation' && invoice !== 'peppol' && !isPublicBodyNumber(invoiceDraft.orgNumber)
  const specialCount = [referenceInFold && invoiceDraft.reference.trim() !== '', customer === 'organisation' && contact.copyTo.trim() !== '', draft.quoteBy !== '', draft.travel !== ''].filter(Boolean).length
  const [specialOpen, setSpecialOpen] = useState(() => specialCount > 0)
  const referenceField = (
              <label>
                {o.reference} <span className="opt">{o.optional}</span>
                <input name="reference" value={invoiceDraft.reference} onChange={(e) => setInvoiceDraft((d) => ({ ...d, reference: e.target.value }))} />
                <span className="field-hint" id="reference-hint">{invoice === 'peppol' ? o.referenceHintPeppol : o.referenceHint}</span>
              </label>
  )

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Session 56 (verification 55, V3): a day with a year such as 0202 is not sent off as "no special day" without a word.
    if (quoteByTyping) {
      setQuoteByStop(true)
      const field = document.getElementById('quote-by')
      field?.closest('details')?.setAttribute('open', '')
      field?.focus()
      return
    }
    const form = new FormData(event.currentTarget)
    const ref = `SK-${isoDate(today).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    const base = `${window.location.origin}${window.location.pathname}`
    const body = new URLSearchParams()
    for (const [key, value] of form.entries()) body.set(key, String(value))
    body.set('form-name', 'order')
    if (project.trim() !== '') body.set('project', project.trim())
    // Session 41: "same e-mail" for the invoice saves typing the address twice.
    if (customer === 'organisation' && invoice === 'email' && invoiceSame) body.set('invoiceTo', String(form.get('email') ?? ''))
    body.set('customerType', customer)
    body.set('handover', handover)
    body.set('orderRef', ref)
    body.set('language', lang)
    body.set('items', items.map((it) => describe(it, `${base}?${designToQuery(it.design)}&internal`)).join('\n\n'))
    body.set('weightKg', String(orderWeightKg(items)))
    body.set(
      'lineValues',
      orderRecordLines(items)
        .map((l) => `line ${l.line}: ${l.qty} x ${l.unit} = ${l.total} ${currency.code}`)
        .join('; '),
    )
    body.set('matched', matched ? 'requested, price in the quote' : 'no (standard appearance)')
    const choices = choicesFor(ref)
    const reasons = reasonsFor(choices)
    body.set('packing', packing)
    body.set('deliveryAccess', handover === 'deliver' ? (access === 'kerb' ? 'street door (standard)' : access === 'dock' ? 'loading dock (standard)' : `${access}, price in the quote`) : 'n/a (collection)')
    body.set('deliveryZone', handover !== 'deliver' ? 'n/a (collection)' : zone ? `postcode ${zone.postcode}, DHL zone ${zone.zone}` : 'no Swedish postcode found in the address')
    body.set('speed', speed === 'rush' ? 'faster than usual requested, date and price in the quote' : 'usual')
    body.set('receivingHours', handover === 'deliver' && receivingHours.trim() !== '' ? receivingHours.trim() : 'not given')
    body.set('exactDeliveryDay', handover === 'deliver' && exactDay && receiveBy !== '' ? `yes, ${receiveBy}` : 'no')
    body.set('ifNotSuitable', Number(heaviest) > 0 ? (draft.ifUnsuitable === 'stronger' ? 'quote a stronger version too' : draft.ifUnsuitable === 'leaveOut' ? 'leave that piece out' : 'ask me in the quote (standard)') : 'n/a (no weight given)')
    body.set('benchUse', benchCount === 0 ? 'n/a (no bench)' : draft.benchUse === 'seat' ? 'visitors sit on them: answer yes or no in the quote' : draft.benchUse === 'objects' ? 'objects only, nobody sits on them' : 'not stated')
    body.set('quoteWantedBy', quoteByOk ? `${draft.quoteBy} (the customer's wish, nothing was promised)` : 'no special day')
    body.set('travelAgain', draft.travel === 'packaging' ? 'yes: quote packaging that can be used again' : draft.travel === 'flat' ? 'yes: quote reusable packaging and the pieces flat-packed too' : 'no')
    body.set('totalForCollectionToo', handover === 'deliver' && bothTotals ? 'yes: state both totals in the quote' : 'no')
    body.set('belongsWith', lastRef !== '' && belongs && lastRef !== replaces && lastRef !== replaceAsk ? `${lastRef}: quote both together, one freight line` : 'none')
    body.set('replaces', replaces !== '' ? `${replaces}: changed by the customer before the quote, drop that request` : 'none')
    body.set('collectionTimes', (handover === 'collect' || bothTotals) && draft.collectionTimes.trim() !== '' ? draft.collectionTimes.trim() : 'not given')
    if (narrowestBad) body.set('narrowestRaw', `not compared: "${draft.narrowest.trim()}" is outside 300-5000 mm`)
    body.set('edges', edges === 'eased' ? 'eased (standard)' : `${edges}, price in the quote`)
    body.set('cableOpening', cable === 'none' ? 'none (standard)' : `${cable === 'hole' ? 'hole in the top only' : cable === 'top' ? 'notch at the floor and hole in the top' : 'notch at the floor'}, ${cleanPieces(cablePieces) || 'every piece'}, price in the quote`)
    body.set('adjustableFeet', feet ? 'requested, price in the quote' : 'no (standard)')
    body.set('invoiceMethod', customer === 'organisation' ? invoice : 'n/a (private)')
    if (customer === 'organisation' && invoice === 'peppol' && invoiceDraft.to.peppol.trim() === '') body.set('invoiceTo', 'Peppol ID missing: ask for it in the quote')
    body.set('placement', placement)
    body.set('sample', sample ? (sampleFinishes.length > 0 ? `requested: ${sampleFinishes.map((f) => dictFor('en').finishes[f] ?? f).join('; ')}. Price in the quote` : 'requested, price in the quote') : 'no')
    body.set('consumerNotice', customer === 'private' ? 'shown and acknowledged' : 'n/a (organisation)')
    body.set('manualReasons', reasons.length === 0 ? 'none (standard choices only)' : reasons.join(', '))
    body.set('jobSheet', workInstruction(items, choices))
    if (handling) {
      body.set(
        'handling',
        `${handling.pieces} pcs; largest footprint ${handling.largestBase.width}x${handling.largestBase.depth} (h ${handling.largestBase.height}); tallest ${handling.tallest.height}; heaviest ${handling.heaviestKg} kg`,
      )
    }
    body.set('totalExVat', `${subtotal} ${currency.code}`)
    // Session 28: the machine-readable record travels with the request, so a later step (order store, job sheet, invoice) is filled from it instead of being retyped. No contact details in it.
    body.set('orderRecord', orderRecordJson(items, choices, reasons, new Date().toISOString()))

    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const org = customer === 'organisation'
      setSent({ ref, items, total: subtotal, inc: showInc, choices, reasons, copyTo: org ? String(form.get('copyTo') ?? '').trim() : '', email: String(form.get('email') ?? '').trim(), approveBy: approval, admin: { project: project.trim(), organisation: org ? invoiceDraft.organisation.trim() : '', orgNumber: org ? invoiceDraft.orgNumber.trim() : '', reference: org ? invoiceDraft.reference.trim() : '', invoice: org ? invoice : '', invoiceTo: org ? (invoice === 'email' && invoiceSame ? String(form.get('email') ?? '').trim() : invoiceDraft.to[invoice].trim()) : '', address: handover === 'deliver' ? address.trim() : '', invoiceAddress: org && (handover === 'collect' || invoiceAddressDiffers) ? invoiceAddress.trim() : '', notes: notes.trim(), narrowestRaw: narrowestBad ? draft.narrowest.trim() : '', heaviest: draft.heaviest, cablePieces: cable === 'none' ? '' : cablePieces, invoiceDraft: org ? invoiceDraft : undefined, receivingHours: handover === 'deliver' ? receivingHours : '' } })
      setJustSent(true)
      saveLastRef(ref)
      contactSnap.current = contact
      saveReplaces(null)
      setReplaces('')
      setReplaceAsk('')
      ssSet(SKIP_KEY, '')
      setContact(emptyContactDraft())
      // Session 43 (D6): pieces set aside are not thrown away by sending; they are offered again on the empty order.
      setItems([])
      setRemovedNote('')
      setProject('')
      setCablePieces('')
      clearChoices()
      setDraft(emptyOrderDraft())
      saveCablePieces('')
      setStatus('editing')
      window.scrollTo(0, 0)
    } catch {
      setStatus('failed')
    }
  }

  const header = (
    <header className="site-head">
      <Logo />
      <nav>
        <a href="/#pieces">{t.nav.addAnother}</a>
      </nav>
      <LangSwitch />
    </header>
  )

  const asideNote = aside.length > 0 && (
    <p className="aside-note no-print" id="aside-note" role="status">
      {o.asideText(aside.reduce((n, it) => n + it.qty, 0))}{' '}
      <button type="button" className="linklike" id="aside-add" onClick={() => {
          setItems((list) => [...list, ...aside])
          setRawUndo(null)
          setRemovedNote('')
          setAside([])
        }}>
        {o.asideAdd}
      </button>{' '}
      <button type="button" className="linklike" id="aside-drop" onClick={() => setAside([])}>
        {o.asideDrop}
      </button>
    </p>
  )

  const vanLines = (list: OrderItem[]): string[] => {
    const h = handlingSummary(list)
    return h ? [o.weightTotal(orderWeightKg(list)), o.handling(h.pieces, `${h.largestBase.width} × ${h.largestBase.depth}`, h.largestBase.height, h.tallest.height, `${h.tallest.width} × ${h.tallest.depth}`, h.heaviestKg)] : []
  }

  if (sent) {
    const c = sent.choices
    const ad = sent.admin
    const withdrawSent = async () => {
      setWithdraw('sending')
      const body = new URLSearchParams()
      body.set('form-name', 'order')
      body.set('orderRef', sent.ref)
      body.set('language', lang)
      body.set('customerType', c.customer)
      if (sent.email) body.set('email', sent.email)
      body.set('replaces', `${sent.ref}: WITHDRAWN by the customer before the quote. Drop that request; nothing replaces it.`)
      body.set('items', `none: withdrawal of ${sent.ref}`)
      body.set('jobSheet', `WITHDRAWAL of ${sent.ref}. No quote is to be written.`)
      body.set('orderRecord', withdrawalNoteJson(sent.ref, new Date().toISOString()))
      try {
        const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        if (loadLastRef() === sent.ref) saveLastRef(null)
        setSent({ ...sent, withdrawn: true })
        setWithdraw('idle')
        requestAnimationFrame(() => document.getElementById('order-done-heading')?.focus())
      } catch {
        setWithdraw('failed')
        requestAnimationFrame(() => document.getElementById('done-withdraw-btn')?.focus())
      }
    }
    if (sent.withdrawn)
      return (
        <div className="order">
          {header}
          <main className="order-done">
            <p className="eyebrow">{o.doneEyebrow}</p>
            <h1 id="order-done-heading" tabIndex={-1}>{o.withdrawnHeading}</h1>
            <p className="lede" role="status" id="withdrawn-line">{o.withdrawnLine(sent.ref)}</p>
            <p>{o.withdrawnNext}</p>
            <p className="no-print">
              <button type="button" className="ghost" id="withdrawn-again" onClick={() => { saveOrder(sent.items); saveSentReceipt(null); window.location.assign(`?order&lang=${lang}`) }}>
                {o.withdrawnAgain}
              </button>{' '}
              <a className="linklike" href={`?lang=${lang}`}>{o.withdrawnHome}</a>
            </p>
          </main>
        </div>
      )
    const changeSent = () => {
      // The text fields come back from what was sent; contact details only if this page view still has them.
      if (contactSnap.current) saveContactDraft(contactSnap.current)
      saveOrderDraft({ notes: c.notes, heaviest: c.heaviestObjectKg ? String(c.heaviestObjectKg) : '', heaviestOn: c.heaviestOn ?? '', accessDetails: c.accessDetails ?? '', ifUnsuitable: c.ifUnsuitable ?? '', narrowest: c.narrowestMm ? String(c.narrowestMm) : (ad?.narrowestRaw ?? '').slice(0, 24), collectionTimes: c.collectionTimes ?? '', benchUse: c.benchUse ?? '', quoteBy: c.quoteBy ?? '', travel: c.travel ?? '' })
      // Session 51 (verification 50, F2, F5, F6, F8): the pieces and choices go back through the tab's own storage, not through a link,
      // so nothing is cut at 40 lines, the page does not say it was opened from a link, and the invoice block, the reference,
      // the project, the receiving hours and the cable pieces come back as they were sent.
      saveOrder(sent.items)
      saveChoices({ handover: c.handover, packing: c.packing, edges: c.edges ?? 'eased', access: c.access ?? 'kerb', speed: c.speed ?? 'usual', cable: c.cable ?? 'none', feet: !!c.feet, exactDay: !!c.exactDay, bothTotals: !!c.bothTotals, sample: c.sample, matched: c.matched, placement: c.placement, deadline: c.deadline, receiveBy: c.receiveBy })
      // Session 54 (verification 53, W2): whether the method was the customer's own pick or the form's switch comes back as it was sent, so a corrected number still moves it.
      if (ad?.invoiceDraft) saveInvoiceDraft({ ...ad.invoiceDraft })
      saveReceivingHours(ad?.receivingHours ?? c.receivingHours ?? '')
      saveCablePieces(ad?.cablePieces ?? c.cablePieces ?? '')
      saveProject(ad?.project ?? '')
      // A request that belonged with an earlier one still belongs with it after the change.
      if (c.belongsWith) {
        saveLastRef(c.belongsWith)
        saveBelongs(c.belongsWith, true)
      }
      ssSet(SKIP_KEY, c.sampleFinishes?.length ? [...new Set(sent.items.map((it) => it.design.finish as string))].filter((f) => !c.sampleFinishes!.includes(f)).join(',') : '')
      ssSet(ASK_KEY, '')
      saveReplaces(sent.ref)
      saveSentReceipt(null)
      window.location.assign(`?order&lang=${lang}`)
    }
    const adminLines = ad
      ? [
          ...(ad.project ? [o.doneAdmin.project(ad.project)] : []),
          ...(ad.organisation ? [o.doneAdmin.orderedBy(ad.organisation, ad.orgNumber)] : []),
          ...(ad.reference ? [o.doneAdmin.reference(ad.reference)] : sent.choices.customer === 'private' ? [] : [o.doneNoReference]),
          ...(ad.invoice ? [o.doneAdmin.invoice(o.invoiceOpts[ad.invoice] ?? ad.invoice, ad.invoiceTo, ad.invoice === 'peppol')] : []),
          ...(ad.invoiceAddress ? [o.doneAdmin.invoiceAddress(ad.invoiceAddress.replace(/\s*\n\s*/g, ', '))] : []),
          ...(ad.address ? [o.doneAdmin.deliverTo(ad.address.replace(/\s*\n\s*/g, ', '))] : []),
          ...(ad.notes ? [o.doneAdmin.notes(ad.notes)] : []),
        ]
      : []
    const sheetMeta = ad ? { project: ad.project, organisation: ad.organisation, reference: ad.reference, heaviest: ad.heaviest, cablePieces: ad.cablePieces } : undefined
    const downloadSheet = () =>
      orderSheet(sent.items, sent.inc, sent.choices.customer === 'private', sent.ref, {
                handover: sent.choices.handover,
                packing: sent.choices.packing,
                edges: sent.choices.edges ?? 'eased',
                cable: sent.choices.cable ?? 'none',
                feet: !!sent.choices.feet,
                access: sent.choices.access ?? 'kerb',
                speed: sent.choices.speed ?? 'usual',
                exactDay: !!sent.choices.exactDay,
                bothTotals: !!sent.choices.bothTotals,
                sample: sent.choices.sample,
                matched: sent.choices.matched,
                placement: sent.choices.placement,
                deadline: sent.choices.deadline,
                receiveBy: sent.choices.receiveBy,
              }, sheetMeta)
    // Session 59 (critique 58, no. 8): a company reads the amount it budgets (excl. VAT) and the amount it pays (incl. VAT) on one line.
    const doneIncAmount = (() => {
      const v = sent.total * (1 + costs.vatRate)
      return Number.isInteger(v) ? money(v) : new Intl.NumberFormat(currency.locale, { style: 'currency', currency: currency.code, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v)
    })()
    const donePieces = sent.items.reduce((n, i) => n + i.qty, 0)
    const doneTotalLine = exempt
      ? o.doneCountExempt(donePieces, money(sent.total))
      : sent.inc && sent.choices.customer === 'private'
        ? o.doneCountInc(donePieces, doneIncAmount)
        : o.doneCountBoth(donePieces, money(sent.total), doneIncAmount, sent.choices.handover === 'deliver')
    const doneBenches = sent.items.filter((i) => i.design.product === 'bench').reduce((n, i) => n + i.qty, 0)
    const downloadCopy = () =>
      download(
        `sockel-${sent.ref}.txt`,
        requestCopyText(
          [
            ...o.copyHead(sent.ref, today.toLocaleDateString(dateLocale, { dateStyle: 'long' })),
            doneTotalLine,
          ],
          [
            {
              title: o.doneRequest,
              lines: sent.items.map((it) => {
                const d = it.design
                return `${it.mark ? `[${it.mark}] ` : ''}${it.qty} × ${t.products[d.product].name}, ${d.width} × ${d.depth} × ${d.height} mm, ${d.thickness} mm, ${t.finishes[d.finish]}: ${money(quote(d).priceExVat * it.qty * (sent.inc ? 1 + costs.vatRate : 1))}`
              }),
            },
            { title: o.doneAdminTitle, lines: adminLines },
            {
              title: o.doneChoices,
              lines: [
                o.doneChoice.handover[c.handover],
                ...(c.handover === 'deliver' ? [o.doneAccess[c.access ?? 'kerb']] : []),
                ...(c.handover === 'deliver' && c.bothTotals ? [o.doneBothTotals] : []),
                ...(c.belongsWith ? [o.doneBelongs(c.belongsWith)] : []),
                ...(c.replaces ? [o.doneReplaces(c.replaces)] : []),
                ...(c.collectionTimes ? [o.doneChoice.collectionTimes(c.collectionTimes)] : []),
                ...(ad?.narrowestRaw ? [o.narrowestNotChecked(ad.narrowestRaw)] : []),
                ...(c.handover === 'collect' || c.bothTotals ? vanLines(sent.items) : []),
                o.doneChoice.packing[c.packing],
                o.doneChoice.edges[c.edges ?? 'eased'],
                ...(c.cable && c.cable !== 'none' ? [o.doneChoice.cable(c.cable, c.cablePieces ?? '')] : []),
                ...(c.feet ? [o.doneChoice.feet] : []),
                ...(c.matched ? [o.doneChoice.matched] : []),
                ...(c.sample ? [c.sampleFinishes?.length ? `${o.doneChoice.sample}: ${c.sampleFinishes.map((f) => t.finishes[f] ?? f).join('; ')}` : o.doneChoice.sample] : []),
                ...(c.deadline !== '' ? [o.doneChoice.opening(longDate(c.deadline))] : []),
                ...(c.receiveBy !== '' ? [(c.exactDay ? o.doneExactDay : c.handover === 'collect' ? o.doneChoice.collectBy : o.doneChoice.receiveBy)(longDate(c.receiveBy))] : []),
                ...(c.speed === 'rush' ? [o.doneRush] : []),
                ...(c.heaviestObjectKg !== null ? [o.doneChoice.heaviest(String(c.heaviestObjectKg))] : []),
                ...(c.heaviestOn ? [o.doneChoice.heaviestOn(c.heaviestOn)] : []),
                ...(c.ifUnsuitable ? [o.doneChoice.ifUnsuitable[c.ifUnsuitable]] : []),
                ...(c.benchUse ? [o.doneChoice.benchUse[c.benchUse]] : []),
                ...(c.quoteBy ? [o.doneChoice.quoteBy(longDate(c.quoteBy))] : []),
                ...(c.travel ? [o.doneChoice.travel[c.travel]] : []),
                ...(c.receivingHours ? [o.doneChoice.receivingHours(c.receivingHours)] : []),
                ...(c.accessDetails ? [o.doneChoice.accessDetails(c.accessDetails)] : []),
                ...(c.narrowestMm ? [o.doneChoice.narrowest(c.narrowestMm)] : []),
                ...(sent.copyTo ? [o.doneCopyTo(sent.copyTo)] : []),
              ],
            },
            { title: o.doneOpen, lines: sent.reasons.length === 0 ? [o.doneOpenNone] : sent.reasons.map((r) => o.reasons[r]) },
            { title: o.doneNextTitle, lines: o.doneNext },
            { title: o.arrivalTitle, lines: c.handover === 'deliver' ? o.arrival : [] },
            { title: o.consumerTitle, lines: c.customer === 'private' ? [...o.consumer, sellerText, o.consumerAcked] : [] },
          ],
          [o.copyFoot],
        ),
        'text/plain;charset=utf-8',
      )
    return (
      <div className="order">
        {header}
        <main className="order-done">
          <p className="eyebrow">{o.doneEyebrow}</p>
          <h1 id="order-done-heading" tabIndex={-1}>{o.doneHeading}</h1>
          <p className="lede" role="status">
            {o.doneBefore} <strong>{sent.ref}</strong>. {o.doneAfter}
          </p>
          {/* Session 65 (critique 65, no. 8): the one thing to know first. */}
          <p id="done-nothing-to-do"><strong>{o.doneNothingToDo(c.customer === 'private')}</strong></p>
          {/* Session 42: where the quote goes, that no automatic e-mail comes, and the copy at the top. */}
          <p id="done-email">
            {sent.email ? <>{o.doneEmailBefore} <strong>{sent.email}</strong>. </> : null}{o.doneNoAutoMail}{' '}
            <button type="button" className="linklike no-print" id="done-copy-top" onClick={downloadCopy}>
              {o.copy}
            </button>
            {' '}
            {/* Session 58 (verification 57, Y2): the dot stays with the second link on screen and is not printed. */}
            <span className="no-print done-top-second">
              <span aria-hidden="true">· </span>
              <button type="button" className="linklike" id="done-sheet-top" onClick={downloadSheet}>
                {o.sheet.button}
              </button>
            </span>
          </p>
          {/* Session 54 (critique 53, no. 4): the pieces on another device without an e-mail. No name, address or status travels in the link. */}
          <p id="done-link" className="no-print">
            <button type="button" className="linklike" id="done-link-btn" aria-live="polite" onClick={async () => {
                const c = sent.choices
                const link = `${window.location.origin}${window.location.pathname}?${orderLinkQuery(sent.items, { handover: c.handover, packing: c.packing, edges: c.edges ?? 'eased', access: c.access ?? 'kerb', speed: c.speed ?? 'usual', cable: c.cable ?? 'none', feet: !!c.feet, exactDay: !!c.exactDay, bothTotals: !!c.bothTotals, sample: c.sample, matched: c.matched, placement: c.placement, deadline: c.deadline, receiveBy: c.receiveBy })}${noteToLink({ project: c.project ?? '', heaviest: c.heaviestObjectKg ? String(c.heaviestObjectKg) : '', cablePieces: (c.cable ?? 'none') === 'none' ? '' : c.cablePieces ?? '', quoteBy: c.quoteBy ?? '', travel: c.travel ?? '' })}${customer === 'private' ? '&buyer=private' : ''}`
                try {
                  await navigator.clipboard.writeText(link)
                  setLinkCopied(true)
                  setTimeout(() => setLinkCopied(false), 1800)
                } catch {
                  window.prompt(t.config.copyPrompt, link)
                }
              }}>
              {linkCopied ? o.orderLinkCopied : o.doneLink}
            </button>{' '}
            <span className="muted small">{o.doneLinkHint}</span>
          </p>
          {/* Session 55 (verification 54, D2): a link reads a limited number of lines; a longer request says so instead of opening short. */}
          {sent.items.length > LINK_MAX_LINES && <p className="warn no-print" id="done-link-cut" role="status">{o.linkCut(sent.items.length, LINK_MAX_LINES)}</p>}
          {/* Session 50 (critique 50, no. 1): a mistake seen after sending can be put right without an e-mail: the pieces and choices open again and the new request names this one. */}
          <p id="done-change" className="no-print">
            <button type="button" className="linklike" id="done-change-btn" disabled={withdraw === 'sending'} onClick={changeSent}>
              {o.doneChange}
            </button>{' '}
            <span className="muted">{o.doneChangeHint(sent.ref)}</span>
          </p>
          {/* Session 51 (critique 50, no. 1, the rest): the request can be withdrawn here before the quote, with one confirmation and no e-mail. */}
          <p id="done-withdraw" className="no-print">
            {withdraw === 'idle' || withdraw === 'failed' ? (
              <>
                <button type="button" className="linklike" id="done-withdraw-btn" onClick={() => { setWithdraw('ask'); requestAnimationFrame(() => document.getElementById('done-withdraw-yes')?.focus()) }}>
                  {o.withdraw}
                </button>{' '}
                <span className="muted">{o.withdrawHint}</span>
                {withdraw === 'failed' && <span className="field-error" role="alert"> {o.withdrawFailed}</span>}
              </>
            ) : (
              <span role="group" aria-label={o.withdraw}>
                <strong>{o.withdrawAsk(sent.ref)}</strong>{' '}
                <button type="button" className="ghost" id="done-withdraw-yes" disabled={withdraw === 'sending'} onClick={withdrawSent}>
                  {withdraw === 'sending' ? o.withdrawSending : o.withdrawYes}
                </button>{' '}
                <button type="button" className="linklike" id="done-withdraw-no" disabled={withdraw === 'sending'} onClick={() => { setWithdraw('idle'); requestAnimationFrame(() => document.getElementById('done-withdraw-btn')?.focus()) }}>
                  {o.withdrawNo}
                </button>
              </span>
            )}
          </p>
          {sent.approveBy ? <p id="done-approve-by">{o.doneApproveBy(new Date(`${sent.approveBy}T00:00:00Z`).toLocaleDateString(dateLocale, { dateStyle: 'long', timeZone: 'UTC' }), sent.choices.handover === 'deliver')}</p> : null}
          {sent.approveBy && sent.choices.handover === 'deliver' && sent.choices.deadline !== '' && sent.choices.receiveBy === '' && <p className="warn" id="done-opening-only">{o.doneOpeningOnly}</p>}
          {/* Session 54 (verification 53, W6): an opening date nearer than the making time gave no approval day and so no word at all. */}
          {!sent.approveBy && sent.choices.handover === 'deliver' && sent.choices.deadline !== '' && sent.choices.receiveBy === '' && <p className="warn" id="done-opening-tight">{o.doneOpeningTight(brand.leadTimeWeeks)}</p>}
          <p id="done-total">{doneTotalLine}</p>
          <section className="done-block">
            <h2>{o.doneRequest}</h2>
            <ol className="done-lines">
              {sent.items.map((it, i) => {
                const d = it.design
                return (
                  <li key={`${i}|${designToQuery(d)}`}>
                    {it.mark ? `[${it.mark}] ` : ''}
                    {it.qty} × {t.products[d.product].name}, {d.width} × {d.depth} × {d.height} mm, {d.thickness} mm,{' '}
                    {t.finishes[d.finish]}: {money(quote(d).priceExVat * it.qty * (sent.inc ? 1 + costs.vatRate : 1))}{' '}
                    <button type="button" className="link no-print" onClick={() => drawing(d, it.mark ?? '')}>
                      {o.drawing}
                    </button>
                  </li>
                )
              })}
            </ol>
            <button type="button" className="secondary no-print all-drawings" onClick={() => allDrawings(sent.items, sent.ref)}>
              {o.allDrawings}
            </button>
            <button type="button" className="secondary no-print all-drawings all-drawings-dxf" onClick={() => allDrawingsDxf(sent.items, sent.ref)}>
              {o.allDrawingsDxf}
            </button>
            {adminLines.length > 0 && (
              <div id="done-admin">
                <h2>{o.doneAdminTitle}</h2>
                <ul>
                  {adminLines.map((line) => (
                    <li key={line} id={line === o.doneNoReference ? "done-no-reference" : undefined}>{line}</li>
                  ))}
                </ul>
              </div>
            )}
            <h2>{o.doneChoices}</h2>
            <ul>
              <li>{o.doneChoice.handover[sent.choices.handover]}</li>
              <li>{o.doneChoice.packing[sent.choices.packing]}</li>
              {sent.choices.handover === 'deliver' && <li>{o.doneAccess[sent.choices.access ?? 'kerb']}</li>}
              {sent.choices.handover === 'deliver' && sent.choices.bothTotals && <li id="done-both-totals">{o.doneBothTotals}</li>}
              {sent.choices.belongsWith && <li id="done-belongs">{o.doneBelongs(sent.choices.belongsWith)}</li>}
              {sent.choices.replaces && <li id="done-replaces">{o.doneReplaces(sent.choices.replaces)}</li>}
              {sent.choices.collectionTimes && <li id="done-collection-times">{o.doneChoice.collectionTimes(sent.choices.collectionTimes)}</li>}
              {(sent.choices.handover === 'collect' || sent.choices.bothTotals) && vanLines(sent.items).map((line, i) => <li key={line} id={i === 0 ? 'done-van' : undefined}>{line}</li>)}
              <li>{o.doneChoice.edges[sent.choices.edges ?? 'eased']}</li>
              {sent.choices.cable && sent.choices.cable !== 'none' && <li>{o.doneChoice.cable(sent.choices.cable, sent.choices.cablePieces ?? '')}</li>}
              {sent.choices.feet && <li>{o.doneChoice.feet}</li>}
              {sent.choices.matched && <li>{o.doneChoice.matched}</li>}
              {sent.choices.sample && <li id="done-sample">{o.doneChoice.sample}{sent.choices.sampleFinishes?.length ? `: ${sent.choices.sampleFinishes.map((f) => t.finishes[f] ?? f).join('; ')}` : ''}</li>}
              {sent.choices.deadline !== '' && <li>{o.doneChoice.opening(longDate(sent.choices.deadline))}</li>}
              {/* Session 58 (critique 58, no. 1): no day given is said, so nobody wonders whether a day was dropped. */}
              {sent.choices.deadline === '' && sent.choices.receiveBy === '' && <li id="done-no-dates">{o.doneNoDates}</li>}
              {sent.choices.receiveBy !== '' && <li>{(sent.choices.exactDay ? o.doneExactDay : sent.choices.handover === 'collect' ? o.doneChoice.collectBy : o.doneChoice.receiveBy)(longDate(sent.choices.receiveBy))}</li>}
              {sent.choices.speed === 'rush' && <li>{o.doneRush}</li>}
              {sent.choices.heaviestObjectKg !== null && <li>{o.doneChoice.heaviest(String(sent.choices.heaviestObjectKg))}</li>}
              {sent.choices.heaviestOn && <li id="done-heaviest-on">{o.doneChoice.heaviestOn(sent.choices.heaviestOn)}</li>}
              {sent.choices.ifUnsuitable && <li id="done-if-unsuitable">{o.doneChoice.ifUnsuitable[sent.choices.ifUnsuitable]}</li>}
              {sent.choices.benchUse && <li id="done-bench-use">{o.doneChoice.benchUse[sent.choices.benchUse]}</li>}
              {/* Session 59 (critique 58, no. 3): a bench whose use was left open is said, so nobody reads the quote as a yes to seating. */}
              {!sent.choices.benchUse && doneBenches > 0 && <li id="done-bench-open">{o.doneBenchOpen(doneBenches)}</li>}
              {sent.choices.quoteBy && <li id="done-quote-by">{o.doneChoice.quoteBy(longDate(sent.choices.quoteBy))}</li>}
              {sent.choices.travel && <li id="done-travel">{o.doneChoice.travel[sent.choices.travel]}</li>}
              {sent.choices.receivingHours && <li>{o.doneChoice.receivingHours(sent.choices.receivingHours)}</li>}
              {sent.choices.narrowestMm && <li id="done-narrowest">{o.doneChoice.narrowest(sent.choices.narrowestMm)}</li>}
              {ad?.narrowestRaw && <li id="done-narrowest-raw">{o.narrowestNotChecked(ad.narrowestRaw)}</li>}
              {sent.choices.accessDetails && <li id="done-access-details">{o.doneChoice.accessDetails(sent.choices.accessDetails)}</li>}
              {sent.copyTo && <li id="done-copy-to">{o.doneCopyTo(sent.copyTo)}</li>}
            </ul>
            <h2>{o.doneOpen}</h2>
            {sent.reasons.length === 0 ? (
              <p>{o.doneOpenNone}</p>
            ) : (
              <ul>
                {sent.reasons.map((r) => (
                  <li key={r}>{o.reasons[r]}</li>
                ))}
              </ul>
            )}
            <h2>{o.doneNextTitle}</h2>
            <ol>
              {o.doneNext.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            {sent.choices.handover === 'deliver' && (
              <div className="done-arrival" id="done-arrival">
                <h2>{o.arrivalTitle}</h2>
                <ul>
                  {o.arrival.map((line) => (
                    <li key={line} id={line === o.doneNoReference ? "done-no-reference" : undefined}>{line}</li>
                  ))}
                </ul>
              </div>
            )}
            {sent.choices.customer === 'private' && (
              <details className="done-consumer">
                <summary>{o.consumerTitle}</summary>
                <ul>
                  {[...o.consumer, sellerText, o.consumerAcked].map((line) => (
                    <li key={line} id={line === o.doneNoReference ? "done-no-reference" : undefined}>{line}</li>
                  ))}
                </ul>
              </details>
            )}
            <p className="muted small">{o.doneKeep}</p>
          </section>
          {/* Session 57 (critique 56, no. 6): the sheet someone else signs comes first; the plain-text copy last. */}
          <button type="button" className="secondary no-print order-sheet" id="done-sheet" onClick={downloadSheet}>
            {o.sheet.button}
          </button>{' '}
          <button type="button" className="secondary no-print" onClick={() => window.print()}>
            {o.print}
          </button>{' '}
          <button type="button" className="secondary no-print" id="done-copy-bottom" onClick={downloadCopy}>
            {o.copy}
          </button>{' '}
          <a className="cta no-print" href="/" onClick={() => saveSentReceipt(null)}>
            {o.back}
          </a>
          <p className="small no-print">
            <button type="button" className="linklike" id="done-new" onClick={() => setSent(null)}>
              {o.doneNew}
            </button>
          </p>
        </main>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="order">
        {header}
        <main className="order-done">
          <p className="eyebrow">{o.eyebrow}</p>
          <h1>{o.emptyHeading}</h1>
          <p className="lede">{o.emptyText}</p>
          {replaces !== '' && (
            <div className="replaces-line" id="empty-replaces" role="status">
              <p>{o.emptyReplaces(replaces)}</p>
              <p>
                <button type="button" className="ghost" id="empty-withdraw" disabled={emptyWithdraw === 'sending'} onClick={() => withdrawOld(replaces)}>
                  {emptyWithdraw === 'sending' ? o.withdrawSending : o.emptyWithdraw(replaces)}
                </button>{' '}
                <button type="button" className="linklike" id="empty-keep" disabled={emptyWithdraw === 'sending'} onClick={() => { stopReplacing(); requestAnimationFrame(() => document.getElementById('empty-kept')?.focus()) }}>
                  {o.emptyKeep(replaces)}
                </button>
              </p>
              {emptyWithdraw === 'failed' && <p className="field-error" role="alert">{o.withdrawFailed}</p>}
            </div>
          )}
          {emptyWithdrawn !== '' && <p className="replaces-line" id="empty-withdrawn" role="status" tabIndex={-1}>{o.withdrawnLine(emptyWithdrawn)}</p>}
          {keptNote !== '' && replaces === '' && <p className="muted small" id="empty-kept" role="status" tabIndex={-1}>{o.emptyKept(keptNote)}</p>}
          {removedNote !== '' && <p className="muted small" id="line-removed" role="status" tabIndex={-1}>{removedRestored ? o.lineRestored(removedNote) : o.lineRemoved(removedNote)}{removedUndo && removedUndo.sig === linesSig(items) && <>{' '}<button type="button" className="linklike no-print" id="line-removed-undo" onClick={undoRemove}>{o.lineRemovedUndo}</button></>}</p>}
          {asideNote}
          <a className="cta" href="/#pieces">
            {o.choose}
          </a>
          <p className="small empty-sample">
            <a href="?sample">{t.sample.orderLink}</a>
          </p>
          {internal && <RecordDesk />}
          {internal && <RecordOverview />}
        </main>
      </div>
    )
  }

  return (
    <div className="order">
      <a className="skip-link no-print" href="#order-form-top">{o.skipToForm}</a>
      {header}
      <main className="order-grid">
        <section className="order-items">
          <p className="eyebrow">{o.eyebrow}</p>
          <h1>{o.heading}</h1>
          {asideNote}
          {removedNote !== '' && <p className="muted small" id="line-removed" role="status" tabIndex={-1}>{removedRestored ? o.lineRestored(removedNote) : o.lineRemoved(removedNote)}{removedUndo && removedUndo.sig === linesSig(items) && <>{' '}<button type="button" className="linklike no-print" id="line-removed-undo" onClick={undoRemove}>{o.lineRemovedUndo}</button></>}</p>}
          {replaces !== '' && items.length > 0 && (
            <p className="replaces-line no-print" id="replaces-top" role="status" tabIndex={-1}>
              {o.replacesTop(replaces)}{' '}
              <a href="#order-form-top" className="goto-form">{o.gotoForm}</a>
            </p>
          )}
          {replaceAsk !== '' && (
            <div className="replaces-line no-print" id="replaces-ask" role="group" aria-label={o.replaceAsk(replaceAsk)}>
              <p>{o.replaceAsk(replaceAsk)}</p>
              <p>
                <button type="button" className="ghost" id="replaces-ask-yes" onClick={() => { saveReplaces(replaceAsk); setReplaces(replaceAsk); setReplaceAsk(''); requestAnimationFrame(() => document.getElementById('replaces-top')?.focus()) }}>
                  {o.replaceAskYes(replaceAsk)}
                </button>{' '}
                <button type="button" className="ghost" id="replaces-ask-no" onClick={() => { if (lastRef === replaceAsk) setBelongs(false); saveReplaces(null); setKeptNote(replaceAsk); setReplaceAsk(''); requestAnimationFrame(() => document.getElementById('replaces-kept')?.focus()) }}>
                  {o.replaceAskNo(replaceAsk)}
                </button>
              </p>
            </div>
          )}
          {keptNote !== '' && replaces === '' && replaceAsk === '' && <p className="muted small no-print" id="replaces-kept" role="status" tabIndex={-1}>{o.emptyKept(keptNote)}</p>}
          {linked && <p className="muted small link-loaded" role="status">{project !== '' && <><strong id="link-project">{o.orderLinkProject(project)}</strong> <button type="button" className="linklike no-print" id="link-project-clear" onClick={() => { setProjectWas(project); setProject(''); requestAnimationFrame(() => document.getElementById('link-project-undo')?.focus()) }}>{o.orderLinkProjectClear}</button>{' '}</>}{project === '' && projectWas !== '' && <><span id="link-project-removed">{o.orderLinkProjectRemoved}</span> <button type="button" className="linklike no-print" id="link-project-undo" onClick={() => { setProject(projectWas); setProjectWas(''); requestAnimationFrame(() => document.getElementById('link-project-clear')?.focus()) }}>{o.undo}</button>{' '}</>}{o.orderLinkLoaded}{linkedHasChoices ? ` ${o.orderLinkLoadedChoices}` : ''}{' '}<a href="#order-form-top" className="goto-form no-print">{o.gotoForm}</a></p>}
          {/* Session 63 (critique 61, no. 2): what the link already carried and which required fields are still empty, each a jump to its field. */}
          {linked && (
            <ul className="muted small link-status no-print" id="link-status">
              <li id="link-came">{o.linkCame(linked.reduce((n, it) => n + it.qty, 0), linked.length, linked.filter((it) => it.mark).length)}</li>
              <li id="link-left">
                {missing.length === 0 ? o.linkNothingLeft : (
                  <>
                    {o.linkLeft}{' '}
                    {missing.map((m, i) => (
                      <span key={m.name}>
                        {i > 0 ? ', ' : ''}
                        <button type="button" className="linklike" onClick={() => {
                            const el = document.querySelector<HTMLElement>(`form.order-form [name="${m.name}"]`)
                            el?.closest('details')?.setAttribute('open', '')
                            el?.focus()
                          }}>
                          {o.linkLeftNames[m.name] ?? m.label}
                        </button>
                      </span>
                    ))}
                    .
                  </>
                )}
              </li>
            </ul>
          )}
          <p className="print-only quote-meta">
            {o.printMeta(today.toLocaleDateString(dateLocale, { dateStyle: 'long' }))}{' '}
            {brand.quoteValidDays === null
              ? o.printNoValidity
              : o.printValid(
                  new Date(today.getTime() + brand.quoteValidDays * 24 * 3600 * 1000).toLocaleDateString(dateLocale, {
                    dateStyle: 'long',
                  }),
                )}
          </p>

          {lines.map(({ item, unit, weightKg }, index) => {
            const d = item.design
            const product = productById(d.product)
            const finish = finishes.find((f) => f.id === d.finish)!
            // Session 44: line buttons name their piece, so a list of five "Remove" buttons is not five identical words to a screen reader.
            const pieceName = `${t.products[product.id].name} ${d.width} × ${d.depth} × ${d.height}`
            const heightRange = product.ranges.height
            // Session 63: the design the open "another height" field would add; null while empty, not a number, or the same height.
            const heightTyped = heightOpen?.index === index && heightOpen.value.trim() !== '' ? Number(heightOpen.value) : NaN
            const heightFit = Number.isFinite(heightTyped) ? normalise({ ...d, height: heightTyped }) : null
            const heightDesign = heightFit && heightFit.height !== d.height ? heightFit : null
            return (
              <article key={`${index}|${designToQuery(d)}`} className={`order-item${lineOpen.includes(lineKey(item)) || item.mark || markOpen.includes(index) ? ' line-open' : ''}`}>
                <a className="order-thumb" href={`?${designToQuery(d)}&line=${index + 1}`} aria-label={t.products[product.id].name}>
                  <ProductIcon product={product} />
                </a>
                <div className="order-spec" id={`line-spec-${index + 1}`}>
                  <h2>
                    <span className="print-only line-no">{o.lineNo(index + 1)} </span>
                    {t.products[product.id].name}
                  </h2>
                  <dl>
                    <dt>{o.size}</dt>
                    <dd>
                      {d.width} × {d.depth} × {d.height} mm
                    </dd>
                    <dt className="line-detail">{o.plywood}</dt>
                    <dd className="line-detail">{d.thickness} mm</dd>
                    <dt>{o.finish}</dt>
                    <dd>{t.finishes[finish.id]}</dd>
                    <dt className="line-detail">{exempt ? o.unit : showInc ? o.unitInc : o.unitEx}</dt>
                    <dd className="line-detail">{shownUnit(unit)}</dd>
                    <dt className="line-detail">{o.weight}</dt>
                    <dd className="line-detail">{o.weightEach(weightKg)}</dd>
                    {d.product === 'platform' && (
                      <>
                        <dt>{o.useLabel}</dt>
                        <dd id={`floor-note-${index + 1}`}>{o.floorNote}</dd>
                      </>
                    )}
                    {d.product === 'cube' && (
                      <>
                        <dt>{o.useLabel}</dt>
                        <dd id={`cube-note-${index + 1}`}>{o.cubeNote}</dd>
                      </>
                    )}
                    {d.product === 'cabinet' && (
                      <>
                        <dt>{o.shelves}</dt>
                        <dd id={`shelves-${index + 1}`}>{o.shelvesValue(cabinetShelves(d.height, d.thickness).count, cabinetShelves(d.height, d.thickness).clearMm)}</dd>
                      </>
                    )}
                  </dl>
                  {item.mark || markOpen.includes(index) ? (
                    <label className="line-mark">
                      <span>
                        {o.mark} <span className="opt">{o.optional}</span>
                      </span>
                      <input
                        type="text"
                        name={`mark-${index + 1}`}
                        maxLength={MARK_MAX}
                        value={item.mark ?? ''}
                        placeholder={o.markExample}
                        aria-describedby={markOpen.includes(index) ? `mark-hint-${Math.min(...markOpen) + 1}` : undefined}
                        onFocus={() => setMarkOpen((list) => (list.includes(index) ? list : [...list, index]))}
                        onChange={(e) => setItems((list) => setMark(list, index, e.target.value))}
                      />
                      {markOpen.includes(index) && Math.min(...markOpen) === index && (
                        <span className="field-hint" id={`mark-hint-${index + 1}`}>
                          {o.markHint}
                        </span>
                      )}
                      {item.mark && item.qty > 1 && (
                        <span className="field-hint" id={`mark-all-${index + 1}`}>
                          {o.markAll(item.qty, item.mark)}
                        </span>
                      )}
                    </label>
                  ) : (
                    <p className="mark-add line-detail">
                      <button type="button" className="linklike" id={`mark-add-${index + 1}`} onClick={() => {
                          setMarkOpen((list) => [...list, index])
                          // Focus once, on opening: `autoFocus` moved the focus again whenever a line was removed (session 32 verification).
                          requestAnimationFrame(() => document.querySelector<HTMLInputElement>(`input[name="mark-${index + 1}"]`)?.focus())
                        }}>
                        + {o.markAdd}
                      </button>{' '}
                      <span className="opt">({o.markAddHint})</span>
                    </p>
                  )}
                  {item.qty > 1 && canSplitLine(items, index) && (
                    <p className="mark-add split-line no-print line-detail">
                      <button type="button" className="linklike" id={`split-${index + 1}`} onClick={() => split(index)}>
                        {o.splitLine}
                      </button>
                    </p>
                  )}
                  {heightNote && heightNote.index === index && heightNote.key === designToQuery(d) && <p className="muted small no-print height-added" id="height-added" role="status" tabIndex={-1}>{heightNote.text}</p>}
                  {/* Session 63: the same piece in another height, as a new line right below. */}
                  {heightOpen?.index === index ? (
                    <div className="height-add line-detail no-print" id={`height-form-${index + 1}`} onKeyDown={(e) => { if (e.key === 'Escape') closeHeight(index) }}>
                      <label>
                        <span>{o.heightLabel}</span>
                        <input type="number" inputMode="numeric" id={`height-input-${index + 1}`} min={heightRange.min} max={heightRange.max} step={heightRange.step} value={heightOpen.value} aria-describedby={`height-hint-${index + 1}`}
                          onChange={(e) => setHeightRaw({ index, value: e.target.value, sig: linesSig(items) })}
                          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addHeight(index) } }} />
                      </label>{' '}
                      <button type="button" className="secondary" id={`height-do-${index + 1}`} disabled={heightDesign === null} onClick={() => addHeight(index)}>
                        {o.heightAddDo}
                      </button>{' '}
                      <button type="button" className="linklike" id={`height-cancel-${index + 1}`} onClick={() => closeHeight(index)}>
                        {o.heightCancel}
                      </button>
                      <span className="field-hint" id={`height-hint-${index + 1}`} aria-live="polite">
                        {o.heightRange(heightRange.min, heightRange.max, heightRange.step)}{' '}
                        {heightOpen.value.trim() === '' ? '' : heightDesign === null ? (heightFit && heightTyped !== d.height ? o.heightSameFitted(heightFit.height) : o.heightSame) : heightTyped !== heightDesign.height ? o.heightFitted(heightDesign.height, shown(quote(heightDesign).priceExVat)) : o.heightPrice(heightDesign.height, shown(quote(heightDesign).priceExVat))}
                      </span>
                    </div>
                  ) : (
                    <p className="mark-add height-add-open no-print line-detail">
                      <button type="button" className="linklike" id={`height-add-${index + 1}`} onClick={() => {
                          setHeightRaw({ index, value: '', sig: linesSig(items) })
                          setHeightNote(null)
                          requestAnimationFrame(() => document.getElementById(`height-input-${index + 1}`)?.focus())
                        }}>
                        + {o.heightAdd}
                      </button>
                    </p>
                  )}
                  {/* Session 46 (critique 45, no. 9): on a phone a line shows name, size, finish, quantity and price; the rest opens here. */}
                  {/* Session 47 (G2, G3): a line that is open anyway (it has a mark) has no button; the button names its piece and points at the line. */}
                  {/* Session 48 (verification 47, H5): a line opened for a mark that was left empty can be closed again. */}
                  {!item.mark && (
                    <p className="line-more no-print">
                      <button type="button" className="linklike" id={`line-more-${index + 1}`} aria-expanded={lineOpen.includes(lineKey(item)) || markOpen.includes(index)} aria-controls={`line-spec-${index + 1}`} aria-label={`${lineOpen.includes(lineKey(item)) || markOpen.includes(index) ? o.lineLess : o.lineMore}: ${pieceName}`} onClick={() => {
                          const key = lineKey(item)
                          if (lineOpen.includes(key) || markOpen.includes(index)) {
                            setLineOpen((list) => list.filter((n) => n !== key))
                            setMarkOpen((list) => list.filter((n) => n !== index))
                          } else setLineOpen((list) => [...list, key])
                        }}>
                        {lineOpen.includes(lineKey(item)) || markOpen.includes(index) ? o.lineLess : o.lineMore}
                      </button>
                    </p>
                  )}
                  <div className="order-actions">
                    <span className="qty">
                      <button type="button" onClick={() => setQty(index, item.qty - 1)} aria-label={`${o.fewer}: ${pieceName}`}>
                        −
                      </button>
                      <span aria-label={o.qty}>{item.qty}</span>
                      <button type="button" onClick={() => setQty(index, item.qty + 1)} aria-label={`${o.more}: ${pieceName}`}>
                        +
                      </button>
                    </span>
                    <a href={`?${designToQuery(d)}&line=${index + 1}`}>{o.view}</a>
                    <button type="button" className="link line-detail" onClick={() => drawing(d, item.mark ?? '')}>
                      {o.drawing}
                    </button>
                    <button type="button" className="link" aria-label={`${o.remove}: ${pieceName}`} onClick={() => remove(index)}>
                      {o.remove}
                    </button>
                  </div>
                </div>
                <p className="order-line">{shown(unit * item.qty)}</p>
              </article>
            )
          })}

          {/* Session 40: the next piece is one tap from the last line, not a trip over the front page. */}
          <p className="add-more no-print" id="add-more">
            {o.addMore}{' '}
            {products.map((p) => (
              <a key={p.id} href={`?p=${p.id}`}>
                {t.products[p.id].name}
              </a>
            ))}
          </p>

          {!exempt && (
            <div className="vat-view no-print" role="group" aria-label={o.vatView}>
              <span>{o.vatView}</span>
              <button type="button" className={showInc ? '' : 'on'} aria-pressed={!showInc} onClick={() => setVatView('ex')}>
                {o.vatViewEx}
              </button>
              <button type="button" className={showInc ? 'on' : ''} aria-pressed={showInc} onClick={() => setVatView('inc')}>
                {o.vatViewInc}
              </button>
            </div>
          )}
          <table className="order-total">
            <tbody>
              <tr className={!exempt && !showInc ? 'sum' : ''}>
                <td>{!exempt && !showInc && handover === 'deliver' ? o.subtotalBeforeFreight : o.subtotal}</td>
                <td className="num">{money(subtotal)}</td>
              </tr>
              {!exempt && (
                <tr>
                  <td>{o.vat(costs.vatRate * 100)}</td>
                  <td className="num">{money(vat)}</td>
                </tr>
              )}
              <tr className={exempt || showInc ? 'sum' : ''} id="total-row">
                <td>{exempt ? o.totalExempt : handover === 'deliver' ? o.totalBeforeFreight : o.total}</td>
                <td className="num">{money(exempt ? subtotal : subtotal + vat)}</td>
              </tr>
              {/* Session 35: freight is a row of the sum, so the total above is not read as the final amount. */}
              <tr id="freight-row" className="freight-row">
                <td id="freight-label" tabIndex={-1}>
                  {handover === 'deliver' ? (bothTotals ? o.freightRowBoth : o.freightRow) : o.collectRow}
                  {/* Session 48 (verification 47, H3): with "quote both" chosen the row says so and no link silently switches to collection. */}
                  {handover === 'deliver' && !bothTotals && (
                    <>
                      {' '}
                      <button type="button" className="linklike no-print" id="collect-instead" onClick={() => {
                          setHandover('collect')
                          // Session 41 (V8): the button disappears; the focus stays on the row it changed.
                          requestAnimationFrame(() => document.getElementById('freight-label')?.focus())
                        }}>
                        {o.collectInstead}
                      </button>
                      {/* Session 49 (critique 49, no. 5): the answer for someone who has not decided is next to the sum too. */}
                      {' · '}
                      <button type="button" className="linklike no-print" id="both-instead" onClick={() => {
                          setBothTotals(true)
                          requestAnimationFrame(() => document.getElementById('freight-label')?.focus())
                        }}>
                        {o.bothInstead}
                      </button>
                    </>
                  )}
                </td>
                <td className="num" id="freight-value">{handover === 'deliver' ? (bothTotals ? o.freightRowValueBoth : o.freightRowValue) : money(0)}</td>
              </tr>
              {extras.length > 0 && (
                <tr id="also-row" className="freight-row also-row">
                  <td>{o.alsoPriced}</td>
                  <td className="num">{extras.map((e) => o.extraNames[e]).join(', ')}</td>
                </tr>
              )}
            </tbody>
          </table>
          {/* Session 60 (critique 60, no. 2): pieces that came in through different links can have different finishes without the customer having chosen so.
              Verification 60: the choice is applied with a button (an arrow key in the list changes nothing by itself), it can be put back, and its message goes when the finishes change again. */}
          {(() => {
            const mixed = new Set(items.map((it) => it.design.finish)).size > 1
            const done = sameFinishDone !== null && sameFinishDone.sig === linesSig(items) && items.every((it) => it.design.finish === sameFinishDone.finish) ? sameFinishDone : null
            if (!mixed && !done) return null
            // Session 65 (critique 63 no. 8, critique 65): mixed finishes are usually chosen on purpose, so the offer to change them all is one closed row.
            const body = (
              <>
                <span role="status">{mixed ? o.mixedFinishes : o.sameFinishDone(t.finishes[done!.finish])}</span>{' '}
                {done && !mixed ? (
                  <button type="button" className="linklike" id="same-finish-undo" onClick={() => {
                      setItems((list) => list.map((it, i) => ({ ...it, design: { ...it.design, finish: done.before[i] } })))
                      setSameFinishDone(null)
                      // Verification 65: the list is inside a closed row again after undoing, so the row's heading takes the focus.
                      requestAnimationFrame(() => (document.getElementById('same-finish-summary') ?? document.getElementById('same-finish-select'))?.focus())
                    }}>
                    {o.allRawUndo}
                  </button>
                ) : (
                  <>
                    <label>
                      {/* Verification 65: the closed row's heading already says it; the list is named for screen readers. */}
                      <span className="visually-hidden">{o.sameFinish}</span>
                      <select id="same-finish-select" value={sameFinishPick} onChange={(e) => setSameFinishPick(e.target.value as OrderItem['design']['finish'] | '')}>
                        <option value="">{o.sameFinishChoose}</option>
                        {finishes.map((f) => (
                          <option key={f.id} value={f.id}>{t.finishes[f.id]}</option>
                        ))}
                      </select>
                    </label>{' '}
                    <button type="button" className="linklike" id="same-finish-apply" disabled={sameFinishPick === ''} onClick={() => {
                        if (sameFinishPick === '') return
                        const f = sameFinishPick
                        setSameFinishDone({ finish: f, before: items.map((it) => it.design.finish), sig: linesSig(items) })
                        setRawUndo(null)
                        setItems((list) => list.map((it) => ({ ...it, design: { ...it.design, finish: f } })))
                        setSameFinishPick('')
                        requestAnimationFrame(() => document.getElementById('same-finish-undo')?.focus())
                      }}>
                      {o.allRawApply}
                    </button>
                  </>
                )}
              </>
            )
            return mixed ? (
              <details className="same-finish-fold no-print" id="same-finish-fold">
                <summary id="same-finish-summary">{o.sameFinishFold}</summary>
                <p className="all-raw same-finish" id="same-finish">{body}</p>
              </details>
            ) : (
              <p className="all-raw same-finish no-print" id="same-finish">{body}</p>
            )
          })()}
          {rawUndo && rawUndoSig === linesSig(items) && items.every((it) => it.design.finish === 'raw') ? (
            <p className="all-raw no-print" id="all-raw-done" role="status">
              {o.allRawDone}{' '}
              <button type="button" className="linklike" id="all-raw-undo" onClick={() => {
                  setItems((list) => list.map((it, i) => ({ ...it, design: { ...it.design, finish: rawUndo[i] } })))
                  setRawUndo(null)
                }}>
                {o.allRawUndo}
              </button>
            </p>
          ) : (
            rawTotal < subtotal && (
              <p className="all-raw no-print" id="all-raw">
                {o.allRaw(`${shown(rawTotal)}${exempt ? '' : ` ${showInc ? o.vatViewInc : o.vatViewEx}`}`)}{' '}
                <button type="button" className="linklike" id="all-raw-apply" onClick={() => {
                    setRawUndo(items.map((it) => it.design.finish))
                    setRawUndoSig(linesSig(items))
                    setSameFinishDone(null)
                    setItems((list) => list.map((it) => ({ ...it, design: { ...it.design, finish: 'raw' } })))
                  }}>
                  {o.allRawApply}
                </button>
              </p>
            )
          )}
          <p className="ready-strip" id="ready-strip">{o.readyStrip(longDate(readyIfToday), handover === 'collect', longDate(isoDate(today)), brand.leadTimeWeeks, speed === 'rush')}</p>
          {/* Session 48 (critique 47, no. 2): "is it in time for our opening?" is answered next to the total, not far down the form. Same value as the date field in the form. */}
          <p className="strip-date no-print" id="strip-date">
            <label htmlFor="strip-deadline">{o.stripDate}</label>
            <input id="strip-deadline" type="date" min={isoDate(today)} value={receiveOnly ? receiveBy : deadline} onChange={(e) => (receiveOnly ? setReceiveBy(e.target.value) : setDeadline(e.target.value))} />
            {/* Session 68 (critique 67 no. 2, critique 68 no. 3): the page asked "Is that day an opening?" and gave no way to answer. One press says what the day is. */}
            {(openingOnly || collectOpeningOnly || receiveOnly) && !yearTyping && (
              <span className="strip-kind" id="strip-kind" role="group" aria-label={o.stripKindTitle}>
                <button type="button" id="strip-kind-opening" aria-pressed={!receiveOnly} className={!receiveOnly ? 'on' : ''} onClick={() => {
                    if (!receiveOnly) return
                    setDeadline(receiveBy)
                    setReceiveBy('')
                  }}>
                  {o.stripKindOpening}
                </button>
                <button type="button" id="strip-kind-receive" aria-pressed={receiveOnly} className={receiveOnly ? 'on' : ''} onClick={() => {
                    if (receiveOnly) return
                    setReceiveBy(deadline)
                    setDeadline('')
                    setDateMoreOpen(true)
                  }}>
                  {o.stripKindReceive(handover === 'collect')}
                </button>
              </span>
            )}
            {/* Session 49 (verification 48, D1, D2, D7; critique 49, no. 2): the verdict is green only when a receiving day is known and the approval day is more than a week off. A year still being typed gets no verdict. */}
            {needed !== '' && !yearTyping && (
              <span id="strip-verdict" role="status" className={pastDate || receiveAfterOpening || tight || approvalSoon ? 'strip-warn' : openingOnly || leavesOnly || collectSameDay ? 'strip-note' : 'strip-ok'}>
                {pastDate
                  ? o.pastDateOf(receiveBy !== '' && receiveBy < isoDate(today) ? 'receive' : 'opening', longDate(receiveBy !== '' && receiveBy < isoDate(today) ? receiveBy : deadline), handover === 'collect')
                  : receiveAfterOpening
                    ? o.stripReceiveAfterOpening(longDate(receiveBy), longDate(deadline), handover === 'collect')
                  : tight
                    ? o.stripTight(brand.leadTimeWeeks, receiveBy !== '' ? longDate(needed) : '')
                    : approval === ''
                      ? ''
                      : approvalSoon
                        ? o.stripSoon(longDate(approval))
                        : openingOnly
                          ? o.stripOpeningOnly(longDate(approval))
                          : collectOpeningOnly
                            ? o.stripCollectOpeningOnly(longDate(deadline), longDate(approval))
                          : leavesOnly
                            ? o.stripLeaves(longDate(receiveBy), longDate(approval))
                          : receiveBy !== ''
                            ? `${o.stripOkFor(longDate(neededRaw), longDate(approval))}${collectSameDay ? ` ${o.stripSameDay}` : ''}`
                            : o.stripOk(longDate(approval))}
                {(openingOnly || collectOpeningOnly) && !pastDate && !tight && (
                  <>
                    {' '}
                    <button type="button" className="linklike" id="strip-add-receive" onClick={() => {
                        setDateMoreOpen(true)
                        // Session 50: for a collection the group is closed until this click, so wait for it to open before moving the focus.
                        window.setTimeout(() => {
                          const el = document.querySelector<HTMLInputElement>('form [name="receiveBy"]')
                          el?.scrollIntoView({ block: 'center' })
                          el?.focus()
                        }, 80)
                      }}>
                      {collectOpeningOnly ? o.stripAddCollect : o.stripAddReceive}
                    </button>
                  </>
                )}
              </span>
            )}
            {/* Session 61 (critique 61, no. 1): the answer about the date in words that can be passed on to a client or a colleague. */}
            {/* Verification 61: not offered where the verdict speaks to the person at the form ("choose … in the form", "Is that day an opening?"). */}
            {needed !== '' && !yearTyping && !pastDate && !receiveAfterOpening && !tight && approval !== '' && !approvalSoon && !collectOpeningOnly && (
              <button type="button" className="linklike" id="strip-copy" aria-live="polite" onClick={async () => {
                  const text = `${document.getElementById('ready-strip')?.textContent ?? ''} ${(document.getElementById('strip-verdict')?.firstChild?.textContent ?? '').trim()}`.trim()
                  try {
                    await navigator.clipboard.writeText(text)
                    setVerdictCopied(true)
                    setTimeout(() => setVerdictCopied(false), 1800)
                  } catch {
                    window.prompt(t.config.copyPrompt, text)
                  }
                }}>
                {verdictCopied ? o.stripCopied : o.stripCopy}
              </button>
            )}
          </p>
          <p className="muted small weight-line">{o.weightTotal(orderWeightKg(items))}</p>
          {/* Session 46 (critique 45, cut 2): the sizes matter when the customer loads a van, so only for collection. */}
          {handling && (handover === 'collect' || bothTotals) && (
            <p className="muted small weight-line handling-line">
              {o.handling(
                handling.pieces,
                `${handling.largestBase.width} × ${handling.largestBase.depth}`,
                handling.largestBase.height,
                handling.tallest.height,
                `${handling.tallest.width} × ${handling.tallest.depth}`,
                handling.heaviestKg,
              )}
            </p>
          )}
          {/* Session 65 (critique 65, no. 2): "does it come assembled?" is answered beside the total, not only inside a closed group. */}
          <p className="muted small weight-line" id="assembled-line">
            {o.assembledLine[packing]}{' '}
            {packing === 'assembled' && (
              <button type="button" className="linklike no-print" id="assembled-goto" onClick={() => {
                  setMoreOpen(true)
                  requestAnimationFrame(() => {
                    const el = document.getElementById('packing-choices')
                    el?.scrollIntoView({ block: 'center' })
                    el?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true })
                  })
                }}>
                {o.assembledChange}
              </button>
            )}
            {/* Session 66 (verification 65, no. 5): one press back to the standard, beside the line that says flat-packed is chosen. */}
            {packing === 'flat' && (
              <button type="button" className="linklike no-print" id="assembled-back" onClick={() => {
                  setPacking('assembled')
                  requestAnimationFrame(() => document.getElementById('assembled-goto')?.focus())
                }}>
                {o.assembledBack}
              </button>
            )}
          </p>
          <p className="muted small weight-line load-line" id="load-line">
            {Number(heaviest) > 0 ? o.loadLineGiven(heaviest) : o.loadLine}{' '}
            <button type="button" className="linklike no-print" id="load-goto" onClick={() => {
                setMoreOpen(true)
                requestAnimationFrame(() => {
                  const el = document.querySelector<HTMLInputElement>('[name=heaviestObjectKg]')
                  el?.scrollIntoView({ block: 'center' })
                  el?.focus({ preventScroll: true })
                })
              }}>
              {Number(heaviest) > 0 ? o.loadChange : o.loadGoto}
            </button>
          </p>
          <p className="demo">{handover === 'collect' ? o.demoCollect : o.demo}</p>
          {(deadline !== '' || receiveBy !== '') && (
            <div className="print-only print-look print-dates">
              <h3>{o.printDates}</h3>
              <ul>
                {deadline !== '' && <li>{o.printOpening(longDate(deadline))}</li>}
                {receiveBy !== '' && <li>{o.printReceiveBy(longDate(receiveBy))}</li>}
                <li>{o.printDatesNote}</li>
              </ul>
            </div>
          )}
          <div className="print-only print-look">
            <h3>{o.printHandover}</h3>
            <ul>
              {(handover === 'deliver' ? o.printDeliver : o.printCollect(packing === 'flat')).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="print-only print-look">
            <h3>{o.printLook}</h3>
            <ul>
              {o.printLookLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              {matched && <li>{o.printMatched}</li>}
              {cable !== 'none' && <li>{o.doneChoice.cable(cable, cleanPieces(cablePieces))}</li>}
              {feet && <li>{o.doneChoice.feet}</li>}
            </ul>
          </div>
          {customer === 'private' ? (
            <details className="handoff handoff-together no-print" id="handoff">
              <summary>{o.togetherTitle}</summary>
              <p>{o.togetherText}</p>
              <button type="button" className="secondary order-link" onClick={copyOrderLink} aria-live="polite">
                {linkCopied ? o.orderLinkCopied : o.orderLink}
              </button>
              <button type="button" className="secondary order-link-message" id="order-link-message" onClick={copyLinkMessage} aria-live="polite" aria-describedby="order-link-message-hint">
                {messageCopied ? o.linkMessageCopied : o.linkMessage}
              </button>
              <p className="muted small" id="order-link-message-hint">{o.linkMessageHint}</p>
              {items.length > LINK_MAX_LINES && <p className="warn order-link-cut" role="status">{o.linkCutBefore(items.length, LINK_MAX_LINES)}</p>}
            </details>
          ) : (
            // Session 61 (critique 61, no. 7): an order opened from a link can be sent on too (it used to lose the block until a reload).
            <details className="handoff handoff-together no-print" id="handoff">
              <summary>{linked ? o.handoffTitleLinked : o.handoffTitle}</summary>
              <p>{o.handoffText}</p>
              <label className="project-name">
                <span>
                  {o.projectName} <span className="opt">{o.optional}</span>
                </span>
                <input type="text" id="project-name" maxLength={PROJECT_MAX} autoComplete="off" value={project} onChange={(e) => { setProjectWas(''); setProject(cleanProject(e.target.value)) }} />
                <span className="field-hint">{o.projectHint}</span>
              </label>
              <button type="button" className="secondary order-link" onClick={copyOrderLink} aria-live="polite">
                {linkCopied ? o.orderLinkCopied : o.orderLink}
              </button>
              <button type="button" className="secondary order-link-message" id="order-link-message" onClick={copyLinkMessage} aria-live="polite" aria-describedby="order-link-message-hint">
                {messageCopied ? o.linkMessageCopied : o.linkMessage}
              </button>
              <p className="muted small" id="order-link-message-hint">{o.linkMessageHint}</p>
              {items.length > LINK_MAX_LINES && <p className="warn order-link-cut" role="status">{o.linkCutBefore(items.length, LINK_MAX_LINES)}</p>}
              <p className="muted small">{o.orderLinkHint}</p>
            </details>
          )}
          {/* Session 38: the sheet a manager approves from comes first; the SVG drawings fold away. */}
          <button type="button" className="secondary no-print order-sheet" id="order-sheet" onClick={() => orderSheet(items, showInc, customer === 'private')}>
            {o.sheet.button}
          </button>
          <p className="muted small no-print sheet-hint">{o.sheet.hint}</p>
          <details className="order-downloads no-print" id="order-downloads">
            <summary>{o.downloadsTitle}</summary>
          {/* Session 66 (critique 65, no. 7): printing and the CAD file sit with the other files; the order sheet stays the one button in the open. */}
          <button type="button" className="secondary no-print" onClick={() => window.print()}>
            {o.print}
          </button>
          <button type="button" className="secondary no-print all-drawings all-drawings-dxf" id="order-dxf" onClick={() => allDrawingsDxf(items)}>
            {o.allDrawingsDxf}
          </button>
          <button type="button" className="secondary no-print all-drawings" onClick={() => allDrawings(items)}>
            {o.allDrawings}
          </button>
          <p className="muted small no-print drawings-hint">{o.drawingsHint}</p>
          {/* Session 62 (critique 61, no. 5): the whole order as one 3D model, each piece a group named with the customer's label. */}
          <button type="button" className="secondary no-print" id="order-obj" aria-describedby="order-obj-hint" onClick={() => download('sockel-order.obj', orderObj(items.map((it) => ({ design: it.design, qty: it.qty, name: it.mark?.trim() || t.products[it.design.product].name })), o.orderObjTitle(items.reduce((n, it) => n + it.qty, 0))), 'model/obj')}>
            {o.orderObj}
          </button>
          <p className="muted small no-print" id="order-obj-hint">{o.orderObjHint}</p>
          {/* Session 46: a designer copies the pieces into a furniture schedule; the rows come as a file instead of being retyped. */}
          <button type="button" className="secondary no-print" id="piece-list" onClick={() => download('sockel-pieces.csv', pieceScheduleCsv(items, t.finishes, Object.fromEntries(products.map((p) => [p.id, t.products[p.id].name])), lang), 'text/csv')}>
            {o.pieceList}
          </button>
          <p className="muted small no-print" id="piece-list-hint">{o.pieceListHint}</p>
          </details>
          <details className="terms no-print">
            <summary>{o.termsTitle}</summary>
            <ul>
              {termLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
          <div className="print-only print-look print-terms">
            <h3>{o.termsPrint}</h3>
            <ul>
              {termLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          {internal && <WorkSheet items={items} choices={choicesFor('(not sent yet)')} reasons={reasonsFor(choicesFor(''))} />}
          {internal && <RecordDesk />}
          {internal && <RecordOverview />}
        </section>

        {!formReached && items.length > 0 && (
          <a className="fill-bar no-print" id="fill-bar" href="#order-form-top" onClick={() => setFormReached(true)}>
            <strong>{shown(subtotal)}{exempt ? '' : ` ${showInc ? o.vatViewInc : o.vatViewEx}`}</strong>
            <span>{o.fillBar} ↓</span>
          </a>
        )}
        <form className="order-form" onSubmit={submit} onInput={(e) => guardBlank(e.target)}>
          <h2 id="order-form-top" tabIndex={-1}>{o.who}</h2>
          {/* Session 48 (verification 45, G3): under the heading, so the skip link does not jump past a ticked box. */}
          {lastRef !== '' && lastRef !== replaces && lastRef !== replaceAsk && (
            <label className="check same-line belongs-line" id="belongs-line">
              <input type="checkbox" id="belongs-with" checked={belongs} onChange={(e) => setBelongs(e.target.checked)} />
              <span>{o.belongsWith(lastRef)}</span>
            </label>
          )}
          {replaces !== '' && (
            <p className="replaces-line" id="replaces-line" role="status">
              {o.replacesLine(replaces)}{' '}
              <button type="button" className="linklike" id="replaces-cancel" onClick={stopReplacing}>
                {o.replacesCancel}
              </button>
            </p>
          )}
          <div className="choices">
            <button type="button" className={customer === 'organisation' ? 'on' : ''} aria-pressed={customer === 'organisation'} onClick={() => setCustomer('organisation')}>
              {o.organisation}
            </button>
            <button type="button" className={customer === 'private' ? 'on' : ''} aria-pressed={customer === 'private'} onClick={() => setCustomer('private')}>
              {o.private}
            </button>
          </div>
          {/* Session 60 (critique 60, no. 6): a sole trader is told which of the two she is. */}
          {customer === 'organisation' && <p className="field-hint" id="sole-trader-hint">{o.soleTrader}</p>}
          {/* Session 39: the organisation's line repeated the three steps above the send button, so only the private buyer's payment sentence is left. */}
          {customer === 'private' && <p className="muted small">{o.privateNote}</p>}
          {customer === 'private' && (
            <div className="consumer-note">
              <h3>{o.consumerTitle}</h3>
              <ul id="consumer-short">
                {o.consumerShort.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <details id="consumer-full">
                <summary>{o.consumerMore}</summary>
                <ul>
                  {o.consumer.map((line) => (
                    <li key={line} id={line === o.doneNoReference ? "done-no-reference" : undefined}>{line}</li>
                  ))}
                  <li className="seller-line">{sellerText}</li>
                </ul>
              </details>
            </div>
          )}

          {/* Honeypot: hidden from people, filled in by bots. */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

          {customer === 'organisation' && (
            <>
              <label>
                {o.organisation}
                <input name="organisation" required autoComplete="organization" value={invoiceDraft.organisation} onChange={(e) => setInvoiceDraft((d) => ({ ...d, organisation: e.target.value }))} />
              </label>
              <label>
                {o.orgNumber} {invoice !== 'peppol' && <span className="opt">{o.optional}</span>}
                <input name="orgNumber" id="org-number" aria-describedby={invoice !== 'peppol' && isPublicBodyNumber(invoiceDraft.orgNumber) ? 'public-body-hint' : undefined} required={invoice === 'peppol'} title={invoice === 'peppol' ? o.orgNumberFormat : undefined} value={invoiceDraft.orgNumber} onChange={(e) => setOrgNumber(e.target.value)} />
              </label>
              {/* Session 48: a number that starts with 2 is a public body (state, municipality, region); they take e-invoices only. One press instead of a returned invoice.
                  Session 49 (verification 48, D4, D5): outside the label so the field keeps its short name; the focus goes to the invoice choice that was switched on. */}
              {invoice !== 'peppol' && isPublicBodyNumber(invoiceDraft.orgNumber) && (
                <p className="field-hint after-field" id="public-body-hint" role="status">
                  {o.publicBody}{' '}
                  <button type="button" className="linklike" id="public-body-peppol" onClick={() => {
                      setInvoice('peppol')
                      requestAnimationFrame(() => document.getElementById('invoice-peppol')?.focus())
                    }}>
                    {o.publicBodySwitch}
                  </button>
                </p>
              )}
              {invoice === 'peppol' && invoiceDraft.auto && (
                <p className="field-hint after-field" id="public-body-auto" role="status">
                  {o.publicBodyAuto}{' '}
                  <button type="button" className="linklike" id="public-body-undo" onClick={() => {
                      setInvoiceDraft((d) => ({ ...d, method: 'email', picked: true, auto: false }))
                      requestAnimationFrame(() => document.getElementById('invoice-email')?.focus())
                    }}>
                    {o.publicBodyUndo}
                  </button>
                </p>
              )}
              {!referenceInFold && referenceField}
              <div className="invoice-how" role="group" aria-labelledby="invoice-how-title">
                <p className="group-title" id="invoice-how-title">
                  {o.invoiceHow}
                </p>
                {/* Session 54 (gallery owner walk): a company whose number says it is not a public body is not told about the public sector. */}
                {orgNumberDigits(invoiceDraft.orgNumber) !== '' && !isPublicBodyNumber(invoiceDraft.orgNumber) ? null : <p className="field-hint public-hint" id="public-hint">{invoice === 'peppol' ? o.publicHint : <>{o.publicSectorShort}{' '}<button type="button" className="linklike" id="public-sector-peppol" onClick={() => { setInvoice('peppol'); requestAnimationFrame(() => document.getElementById('invoice-peppol')?.focus()) }}>{o.publicBodySwitch}</button></>}</p>}
                <div className="choices choices-4">
                  {invoiceOptions.map((id) => (
                    <button type="button" key={id} id={`invoice-${id}`} className={invoice === id ? 'on' : ''} aria-pressed={invoice === id} onClick={() => setInvoice(id)}>
                      {o.invoiceOpts[id]}
                    </button>
                  ))}
                </div>
              </div>
              {invoice === 'email' && (
                <label className="check invoice-same">
                  <input type="checkbox" id="invoice-same" checked={invoiceSame} onChange={(e) => setInvoiceSame(e.target.checked)} />
                  <span>{o.invoiceSame}</span>
                </label>
              )}
              {!(invoice === 'email' && invoiceSame) && (
              <label>
                {o.invoiceToBy[invoice]} {invoice === 'peppol' && <span className="opt">{o.optional}</span>}
                {invoice === 'peppol' || invoice === 'email' ? (
                  <input name="invoiceTo" id="invoice-to" key={invoice} required={invoice === 'email'} type={invoice === 'email' ? 'email' : 'text'} autoComplete={invoice === 'email' ? 'email' : 'off'} placeholder={invoice === 'peppol' ? '0007:5560000000' : undefined} value={invoiceDraft.to[invoice]} onChange={(e) => setInvoiceTo(e.target.value)} />
                ) : (
                  <textarea name="invoiceTo" id="invoice-to" key={invoice} rows={2} required value={invoiceDraft.to[invoice]} onChange={(e) => setInvoiceTo(e.target.value)} />
                )}
                <span className="field-hint" id="invoice-hint">
                  {o.invoiceHint[invoice]}
                </span>
              </label>
              )}
              {invoice === 'peppol' && peppolFromOrgNumber(invoiceDraft.orgNumber) !== '' && invoiceDraft.to.peppol.trim() !== peppolFromOrgNumber(invoiceDraft.orgNumber) && (
                <p className="peppol-fill">
                  <button type="button" className="linklike" id="peppol-fill" onClick={() => setInvoiceTo(peppolFromOrgNumber(invoiceDraft.orgNumber))}>
                    {o.peppolUse(peppolFromOrgNumber(invoiceDraft.orgNumber))}
                  </button>
                </p>
              )}
            </>
          )}

          <label>
            {customer === 'private' ? o.contactPrivate : o.contact}
            <input name="name" required autoComplete="name" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} />
          </label>
          <label>
            {o.email}
            <input name="email" type="email" required autoComplete="email" value={contact.email} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} />
          </label>
          <label>
            {o.phone} <span className="opt">{o.optional}</span>
            <input name="phone" type="tel" autoComplete="tel" value={contact.phone} onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))} />
          </label>
          <h2 id="handover-title">{o.handover}</h2>
          <div className="choices" id="handover-choices" role="group" aria-labelledby="handover-title">
            <button type="button" id="handover-deliver" className={handover === 'deliver' && !bothTotals ? 'on' : ''} aria-pressed={handover === 'deliver' && !bothTotals} onClick={() => { setHandover('deliver'); setBothTotals(false) }}>
              {o.deliver}
            </button>
            <button type="button" id="handover-collect" className={handover === 'collect' ? 'on' : ''} aria-pressed={handover === 'collect'} onClick={() => setHandover('collect')}>
              {o.collectBtn}
            </button>
            {/* Session 47 (critique 47, no. 1): "quote both" is a third choice next to the two, not a tick under the address. */}
            <button type="button" id="handover-both" className={handover === 'deliver' && bothTotals ? 'on' : ''} aria-pressed={handover === 'deliver' && bothTotals} onClick={() => { setHandover('deliver'); setBothTotals(true) }}>
              {o.bothBtn}
            </button>
          </div>
          <p className="muted small" id="handover-note">{handover === 'collect' ? o.collectNote(packing === 'flat') : bothTotals ? o.bothNote : o.deliverNote}</p>
          {/* Session 50 (critique 50, nos. 4 and 8): for a collection, the figures for the van next to the choice, and when the customer can come. */}
          {(handover === 'collect' || bothTotals) && handling && (
            <p className="van-line" id="van-line">{vanLines(items).join(' ')}</p>
          )}
          {(handover === 'collect' || bothTotals) && (
            <>
              <label htmlFor="collection-times">{o.collectionTimes} <span className="opt">{o.optional}</span></label>
              <input id="collection-times" type="text" maxLength={120} aria-describedby="collection-times-hint" value={draft.collectionTimes} onChange={(e) => setDraft((d) => ({ ...d, collectionTimes: e.target.value }))} />
              <p className="field-hint below" id="collection-times-hint">{o.collectionTimesHint}</p>
            </>
          )}
          {/* Session 67 (critique 67, no. 8): a private person who collects is not asked about the door on the way in. The field stays when a width is already typed or came with a link. */}
          {!(customer === 'private' && handover === 'collect' && draft.narrowest.trim() === '' && !doorTouched) && (<>
          {/* Session 49 (benchmark 48): the narrowest opening on the way in, compared with the pieces as they are built. Optional; nothing is assumed when it is empty. */}
          <label className="narrowest" htmlFor="narrowest-mm">
            {o.narrowest} <span className="opt">{o.optional}</span>
          </label>
          {/* Session 50 (verification 49, E7, E9): the hint is outside the label, and a value outside 300 to 5000 mm is explained under the field instead of blocking the send button. Only a usable value is sent. */}
          <input className="narrowest-input" id="narrowest-mm" type="text" inputMode="numeric" value={draft.narrowest} aria-describedby={narrowestBad ? 'narrowest-range narrowest-hint' : 'narrowest-hint'} aria-invalid={narrowestBad || undefined} onChange={(e) => { setDoorTouched(true); setDraft((d) => ({ ...d, narrowest: e.target.value.slice(0, 24) })) }} />
          {narrowestMm !== null && <input type="hidden" name="narrowestMm" value={narrowestMm} />}
          <p className="field-hint below" id="narrowest-hint">{o.narrowestHint}</p>
          {narrowestBad && (
            <p className="warn" id="narrowest-range" role="status">
              {/* Session 50 (critique 50, no. 6): a figure that reads as centimetres is put right with one press; otherwise the request says it was not compared. */}
              {narrowestFromCm !== null ? (
                <>
                  {o.narrowestCm(draft.narrowest.trim())}{' '}
                  <button type="button" className="linklike" id="narrowest-use-mm" onClick={() => { setDraft((d) => ({ ...d, narrowest: String(narrowestFromCm) })); document.getElementById('narrowest-mm')?.focus() }}>
                    {o.narrowestUseMm(narrowestFromCm)}
                  </button>{' '}
                </>
              ) : null}
              {o.narrowestRange}
            </p>
          )}
          {narrowestMm !== null && (
            <p className={tooWide.length > 0 ? 'warn' : 'muted small'} id="narrowest-verdict" role="status">
              {tooWide.length > 0
                ? o.narrowestTooWide(tooWide.map((it) => `${t.products[it.design.product].name} ${it.design.width} × ${it.design.depth} × ${it.design.height}`).join('; '), narrowestMm)
                : packing === 'flat'
                  ? o.narrowestFlat
                  : o.narrowestOk(narrowestMm)}
            </p>
          )}
          </>)}
          {customer === 'organisation' && handover === 'deliver' && (
            <label className="check" id="invoice-address-differs-line">
              <input type="checkbox" id="invoice-address-differs" checked={invoiceAddressDiffers} onChange={(e) => setInvoiceAddressDiffers(e.target.checked)} />
              <span>{o.invoiceAddressDiffers}</span>
            </label>
          )}
          {customer === 'organisation' && (handover === 'collect' || invoiceAddressDiffers) && (
            <>
              <label htmlFor="invoice-address">{o.invoiceAddress}</label>
              <textarea name="invoiceAddress" id="invoice-address" rows={2} required autoComplete="street-address" aria-describedby="invoice-address-hint" value={invoiceAddress} onChange={(e) => setInvoiceAddress(e.target.value)} />
              <p className="field-hint below" id="invoice-address-hint">{o.invoiceAddressHint}</p>
            </>
          )}
          {handover === 'deliver' && (
            <label>
              {o.delivery}
              <textarea name="deliveryAddress" rows={2} required autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} />
              <span className="field-hint zone-note" aria-live="polite">
                {zone ? o.zoneFound(zone.postcode, zone.zone) : address.trim() === '' ? o.zoneAsk : o.zoneMissing}
              </span>
            </label>
          )}
          {handover === 'deliver' && (
            <>
              <h3 className="sub-choice">{o.access}</h3>
              <div className="choices choices-stack" id="access-choices" role="group" aria-label={o.access}>
                {accessOptions.filter((a) => a.id !== 'dock' || customer !== 'private').map((a) => (
                  <button key={a.id} type="button" className={access === a.id ? 'on' : ''} aria-pressed={access === a.id} onClick={() => setAccess(a.id)}>
                    {o.accessOpts[a.id]}
                  </button>
                ))}
              </div>
              <p className="muted small">{o.accessNote[access]}</p>
              {handling && <p className="muted small" id="access-weight">{o.accessWeight(handling.pieces, Math.round(orderWeightKg(items)), handling.heaviestKg)}</p>}
              {isCarryIn(access) && (
                <label className="access-details">
                  {o.accessDetails} <span className="opt">{o.optional}</span>
                  <textarea name="accessDetails" id="access-details" rows={2} maxLength={300} value={draft.accessDetails} onChange={(e) => setDraft((d) => ({ ...d, accessDetails: e.target.value }))} />
                  <span className="field-hint">{o.accessDetailsHint(handling ? `${handling.largestBase.width} × ${handling.largestBase.depth}` : '', handling ? handling.largestBase.height : 0)}</span>
                </label>
              )}
              <label className="receiving-hours">
                {o.receivingHours} <span className="opt">{o.optional}</span>
                <input name="receivingHours" type="text" maxLength={120} value={receivingHours} onChange={(e) => setReceivingHours(e.target.value)} />
                <span className="field-hint">{o.receivingHoursHint}</span>
              </label>
            </>
          )}


          <h2>{o.deadline}</h2>
          <label>
            {o.deadlineField} <span className="opt">{o.optional}</span>
            <input
              name="deadline"
              type="date"
              min={isoDate(today)}
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </label>
          <details className="date-more" open={dateMoreOpen || openingOnly || exactNeedsDate || receivePast} onToggle={(e) => {
            const el = e.currentTarget as HTMLDetailsElement
            // Session 40: while the exact-day box is ticked with no day, the required field must stay on screen, or the send button is blocked with nothing to see.
            if (!el.open && (exactNeedsDate || receivePast)) el.open = true
            else setDateMoreOpen(el.open)
          }}>
            <summary id="date-more-title">{handover === 'collect' ? o.dateMoreCollect : o.dateMore}</summary>
          <label>
            {handover === 'collect' ? o.receiveByFieldCollect : o.receiveByField} <span className="opt">{o.optional}</span>
            <input
              name="receiveBy"
              id="receive-by"
              type="date"
              min={isoDate(today)}
              value={receiveBy}
              required={exactNeedsDate}
              aria-describedby={exactNeedsDate ? 'exact-day-hint' : undefined}
              onChange={(e) => setReceiveBy(e.target.value)}
            />
            <span className="field-hint">{o.receiveByHint}</span>
          </label>
          {handover === 'deliver' && (
            <>
              <label className="check exact-day">
                <input type="checkbox" checked={exactDay} onChange={(e) => setExactDay(e.target.checked)} />
                <span>
                  {o.exactDay} <span className="opt">{o.optional}</span>
                </span>
              </label>
              <p className={exactNeedsDate ? 'warn' : 'field-hint matched-hint'} id="exact-day-hint">{exactNeedsDate ? o.exactDayNeedsDate : o.exactDayHint}</p>
              {exactOnDayOff && <p className="warn" id="exact-day-off">{o.exactDayOff}</p>}
            </>
          )}
          </details>
          {openingOnly && <p className="warn" id="opening-only">{o.openingOnly}</p>}
          {/* Session 53 (critique 53, no. 1): one press fills the latest receiving day, so a request is not sent counted to the opening day itself. */}
          {openingOnly && (() => {
            const picks = [7, 14].map((n) => ({ n, iso: workingDayBefore(deadline, n) })).filter((x) => x.iso > isoDate(today) && x.iso >= readyFrom(isoDate(today), brand.leadTimeWeeks))
            if (picks.length === 0) return null
            return (
              <div className="receive-quick" id="receive-quick" role="group" aria-label={o.receiveQuickTitle}>
                <span className="receive-quick-title">{o.receiveQuickTitle}</span>
                {picks.map(({ n, iso }) => (
                  <button key={n} type="button" id={`receive-quick-${n}`} onClick={() => {
                      setDateMoreOpen(true)
                      setReceiveBy(iso)
                      requestAnimationFrame(() => document.getElementById('receive-by')?.focus())
                    }}>
                    {o.receiveQuick(n / 7, new Date(`${iso}T00:00:00Z`).toLocaleDateString(dateLocale, { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' }))}
                  </button>
                ))}
              </div>
            )
          })()}
          {receiveAfterOpening && <p className="warn">{o.receiveAfterOpening}</p>}
          {installDays > 0 && <p className="muted small">{o.installDays(installDays)}</p>}
          {pastDate && <p className="warn" id="past-date" role="alert">{o.pastDateOf(receivePast ? 'receive' : 'opening', longDate(receivePast ? receiveBy : deadline), handover === 'collect')}</p>}
          <p className={tight ? 'warn' : 'muted small'}>
            {tight ? o.tight(brand.leadTimeWeeks) : o.usual(brand.leadTimeWeeks)}
          </p>
          <h3 className="sub-choice">{o.speed}</h3>
          <div className="choices" role="group" aria-label={o.speed}>
            {speedOptions.map((sp) => (
              <button key={sp.id} type="button" className={speed === sp.id ? 'on' : ''} aria-pressed={speed === sp.id} onClick={() => setSpeed(sp.id)}>
                {o.speedOpts[sp.id](brand.leadTimeWeeks)}
              </button>
            ))}
          </div>
          <p className="muted small">{o.speedNote[speed]}</p>
          {pause && <p className="warn pause-note">{o.pauseNote(longDate(pause.from), longDate(pause.to))}</p>}
          {approval && (
            <p className={approvalSoon ? 'warn' : 'muted small'} id="approve-by">
              {o.approveBy(new Date(`${approval}T00:00:00Z`).toLocaleDateString(dateLocale, { dateStyle: 'long', timeZone: 'UTC' }), brand.leadTimeWeeks, handover === 'deliver')}
              {approvalSoon && ` ${o.approvalSoon}`}
            </p>
          )}


          {/* Session 53 (critique 53, no. 3): a bench is the one piece people may sit on. The page asks, in the open, instead of leaving it to a kg field for "objects". */}
          {benchCount > 0 && (
            <div className="bench-use" role="group" aria-labelledby="bench-use-title">
              <h3 className="sub-choice" id="bench-use-title">{o.benchUse(benchCount)}</h3>
              <div className="choices choices-stack" id="bench-use-choices">
                {(['seat', 'objects', ''] as const).map((id) => (
                  <button key={id || 'open'} type="button" id={`bench-use-${id || 'open'}`} className={draft.benchUse === id ? 'on' : ''} aria-pressed={draft.benchUse === id} onClick={() => setDraft((d) => ({ ...d, benchUse: id }))}>
                    {o.benchUseOpts[id || 'open']}
                  </button>
                ))}
              </div>
              <p className="muted small" id="bench-use-note" role="status">{o.benchUseNote[(draft.benchUse || 'open') as 'seat' | 'objects' | 'open']}</p>
            </div>
          )}

          {/* Session 66 (critique 65, no. 1): what only a larger organisation or an unusual order fills in sits in one closed group, so a small buyer meets the required fields only. */}
          <details className="special-cases" id="special-cases" open={specialOpen || (draft.quoteBy !== '' && !quoteByOk && !quoteByTyping)} onToggle={(e) => {
              const el = e.currentTarget as HTMLDetailsElement
              // Verification 66: a quote day already gone keeps the group open, so its warning cannot be folded out of sight.
              if (!el.open && draft.quoteBy !== '' && !quoteByOk && !quoteByTyping) el.open = true
              else setSpecialOpen(el.open)
            }} onInvalid={() => setSpecialOpen(true)}>
            <summary id="special-cases-summary">
              <span className="more-title">{customer === 'organisation' ? o.specialTitleOrg : o.specialTitlePrivate}</span>
              <span className="more-hint" id="special-cases-hint">{specialCount > 0 ? o.specialFilled(specialCount) : referenceInFold ? o.specialHint : customer === 'organisation' ? o.specialHintNoRef : o.specialHintPrivate}</span>
            </summary>
            {referenceInFold && referenceField}
          {customer === 'organisation' && (
            <label>
              {o.copyTo} <span className="opt">{o.optional}</span>
              <input name="copyTo" type="email" id="copy-to" autoComplete="off" aria-describedby="copy-to-hint" value={contact.copyTo} onChange={(e) => setContact((c) => ({ ...c, copyTo: e.target.value }))} />
              <span className="field-hint" id="copy-to-hint">
                {o.copyToHint}
              </span>
            </label>
          )}
          {/* Session 54 (critique 53, no. 4): no reply time can be promised yet, so the customer says by when the quote is wanted. */}
          <h3 className="sub-choice" id="quote-by-title">{o.quoteByTitle}</h3>
          <label>
            {o.quoteByField} <span className="opt">{o.optional}</span>
            <input type="date" id="quote-by" aria-describedby="quote-by-hint" value={draft.quoteBy} onChange={(e) => { setQuoteByStop(false); setDraft((d) => ({ ...d, quoteBy: e.target.value })) }} />
          </label>
          {draft.quoteBy !== '' && !quoteByOk && !quoteByTyping ? <p className="warn" id="quote-by-past" role="status">{o.quoteByPast}</p> : null}
          {quoteByTyping && quoteByStop ? <p className="field-error" id="quote-by-year" role="alert">{quoteByTooFar ? o.quoteByFar : o.quoteByYear}</p> : null}
          {quoteByOk && approval !== '' && draft.quoteBy > approval ? <p className="warn" id="quote-by-late" role="status">{o.quoteByLate(new Date(`${approval}T00:00:00Z`).toLocaleDateString(dateLocale, { dateStyle: 'long', timeZone: 'UTC' }))}</p> : null}
          {/* Session 55 (verification 54, D4): without an approve-by day (a tight or undated order) a quote wanted after the day the pieces are needed still gets a word. */}
          {quoteByOk && approval === '' && needed !== '' && !pastDate && !yearTyping && draft.quoteBy > needed ? <p className="warn" id="quote-by-after" role="status">{o.quoteByAfter(new Date(`${needed}T00:00:00Z`).toLocaleDateString(dateLocale, { dateStyle: 'long', timeZone: 'UTC' }))}</p> : null}
          <p className="field-hint" id="quote-by-hint">{o.quoteByHint}</p>
          {/* Session 54 (critique 54, no. 8): pieces that go on to a fair or another venue: asked in the open, answered in the quote. */}
          <div className="bench-use" id="travel-block">
            <h3 className="sub-choice" id="travel-title">{o.travel}</h3>
            <div className="choices" id="travel-choices" role="group" aria-labelledby="travel-title">
              {(['', 'packaging', 'flat'] as const).map((id) => (
                <button key={id || 'no'} type="button" id={`travel-${id || 'no'}`} className={draft.travel === id ? 'on' : ''} aria-pressed={draft.travel === id} onClick={() => setDraft((d) => ({ ...d, travel: id }))}>
                  {o.travelOpts[id || 'no']}
                </button>
              ))}
            </div>
            <p className="muted small" id="travel-note" role="status">{o.travelNote[(draft.travel || 'no') as 'no' | 'packaging' | 'flat']}</p>
          </div>
          </details>

          <details className="more-choices" open={moreOpen} onToggle={(e) => setMoreOpen((e.currentTarget as HTMLDetailsElement).open)}>
            <summary>
              <span className="more-title">{o.moreChoices}</span>
              <span className="more-hint">{changedCount > 0 ? o.moreChoicesChanged(changedCount) : o.moreChoicesHint}</span>
            </summary>
          <h3 className="sub-choice">{o.packing}</h3>
          <div className="choices" id="packing-choices">
            {packingOptions.map((p) => (
              <button key={p.id} type="button" className={packing === p.id ? 'on' : ''} aria-pressed={packing === p.id} onClick={() => setPacking(p.id)}>
                {o.packingOpts[p.id]}
              </button>
            ))}
          </div>
          <p className="muted small">{o.packingNote[packing]}</p>

          <h3 className="sub-choice">{o.edges}</h3>
          <div className="choices">
            {edgeOptions.map((e) => (
              <button key={e.id} type="button" className={edges === e.id ? 'on' : ''} aria-pressed={edges === e.id} onClick={() => setEdges(e.id)}>
                {o.edgeOpts[e.id]}
              </button>
            ))}
          </div>
          <p className="muted small">{o.edgeNote[edges]}</p>

          <h3 className="sub-choice" id="cable-title">{o.cable}</h3>
          <div className="choices" role="group" aria-labelledby="cable-title">
            {cableOptions.map((c) => (
              <button key={c.id} type="button" id={`cable-${c.id}`} className={cable === c.id ? 'on' : ''} aria-pressed={cable === c.id} onClick={() => setCable(c.id)}>
                {o.cableOpts[c.id]}
              </button>
            ))}
          </div>
          <p className="muted small" id="cable-note">{o.cableNote[cable](cableSizes.notchWidthMm, cableSizes.notchHeightMm, cableSizes.holeDiameterMm)}</p>
          {cable !== 'none' && (
            <label>
              {o.cablePieces} <span className="opt">{o.optional}</span>
              <input type="text" id="cable-pieces" name="cablePieces" maxLength={80} autoComplete="off" value={cablePieces} onChange={(e) => setCablePieces(e.target.value)} />
              <span className="field-hint">{o.cablePiecesHint}</span>
            </label>
          )}

          <label className="check">
            <input type="checkbox" id="feet" checked={feet} onChange={(e) => setFeet(e.target.checked)} />
            <span>
              {o.feet} <span className="opt">{o.optional}</span>
            </span>
          </label>
          <p className="field-hint matched-hint">{o.feetHint}</p>

          <label>
            {o.heaviestObject} <span className="opt">{o.optional}</span>
            <input
              name="heaviestObjectKg"
              type="number"
              min={0}
              max={2000}
              step={1}
              inputMode="numeric"
              value={heaviest}
              onChange={(e) => setHeaviest(e.target.value)}
            />
            <span className="field-hint">{o.heaviestObjectHint}</span>
          </label>
          {Number(heaviest) > 0 && (
            <label>
              {o.heaviestOn} <span className="opt">{o.optional}</span>
              <input name="heaviestOn" id="heaviest-on" type="text" maxLength={200} autoComplete="off" value={draft.heaviestOn} onChange={(e) => setDraft((d) => ({ ...d, heaviestOn: e.target.value }))} />
              <span className="field-hint">{o.heaviestOnHint}</span>
            </label>
          )}
          {Number(heaviest) > 0 && (
            <label>
              {o.ifUnsuitable}
              <select id="if-unsuitable" value={draft.ifUnsuitable} onChange={(e) => setDraft((d) => ({ ...d, ifUnsuitable: e.target.value }))}>
                <option value="">{o.ifUnsuitableOpts.ask}</option>
                <option value="stronger">{o.ifUnsuitableOpts.stronger}</option>
                <option value="leaveOut">{o.ifUnsuitableOpts.leaveOut}</option>
              </select>
            </label>
          )}
          {Number(heaviest) > 0 && (
            <label>
              {o.placement}
              <select value={placement} onChange={(e) => setPlacement(e.target.value as PlacementId)}>
                {placementOptions.map((id) => (
                  <option key={id} value={id}>
                    {o.placementOpts[id]}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="check">
            <input type="checkbox" checked={matched} onChange={(e) => setMatched(e.target.checked)} />
            <span>
              {o.matched} <span className="opt">{o.optional}</span>
            </span>
          </label>
          <p className="field-hint matched-hint">{o.matchedHint}</p>

          <label className="check">
            <input type="checkbox" checked={sample} onChange={(e) => setSample(e.target.checked)} />
            <span>
              {o.sample} <span className="opt">{o.optional}</span>
            </span>
          </label>
          <p className="field-hint matched-hint">
            {o.sampleHint} <a href="?sample">{t.sample.orderLink}</a>
          </p>
          {sample && orderFinishes.length > 1 && (
            <fieldset className="sample-finishes" id="sample-finishes">
              <legend>{o.sampleWhich}</legend>
              {orderFinishes.map((f) => (
                <label className="check" key={f}>
                  <input type="checkbox" id={`sample-finish-${f}`} checked={!sampleSkip.includes(f)} onChange={(e) => setSampleSkip((sk) => (e.target.checked ? sk.filter((x) => x !== f) : [...sk, f]))} />
                  <span>{t.finishes[f] ?? f}</span>
                </label>
              ))}
              {sampleFinishes.length === 0 && <p className="field-hint" id="sample-none" role="status">{o.sampleNone}</p>}
            </fieldset>
          )}
          </details>

          <label>
            {o.notes} <span className="opt">{o.optional}</span>
            <textarea name="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
            <span className="field-hint">{o.notesHint}</span>
          </label>

          {status === 'failed' && (
            <p className="warn" role="alert">
              {o.failed}
            </p>
          )}
          <div className="not-binding" id="not-binding">
            <p>{o.notBinding}</p>
            <ol id="next-steps">
              {o.nextSteps(handover === 'collect').map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <p className="send-total" id="send-total">
            {o.sendTotal(money(exempt ? subtotal : sendInc ? subtotal + vat : subtotal), exempt ? 'none' : sendInc ? 'inc' : 'ex', handover === 'collect')}
          </p>
          {customer === 'private' && (
            <label className="check consumer-ack">
              <input type="checkbox" name="consumerAck" id="consumer-ack" required />
              <span>{o.consumerAck}</span>
            </label>
          )}
          {/* Session 58 (critique 58, no. 4): the sheet for whoever has to say yes, offered again where the form is filled in. */}
          <p className="muted small no-print" id="sheet-before-send">
            {o.sheetBeforeSend}{' '}
            <button type="button" className="linklike" id="order-sheet-send" onClick={() => orderSheet(items, showInc, customer === 'private')}>
              {o.sheet.button}
            </button>
          </p>
          <button className="primary" disabled={status === 'sending'} onClick={(e) => Array.from(e.currentTarget.form?.elements ?? []).forEach(guardBlank)}>
            {status === 'sending' ? o.sending : o.send}
          </button>
          <p className="muted small">
            {o.privacy} {o.privacyTab}
          </p>
          <p className="muted small" id="questions-line">
            {o.questions}
          </p>
        </form>
      </main>
    </div>
  )
}
