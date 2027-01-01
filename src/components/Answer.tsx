import { useEffect, useRef, useState, type FormEvent } from 'react'
import { brand } from '../config/site'
import { costs } from '../config/pricing'
import { answerFromLink, answerSummaryFromLink, cleanPieces, parseQuoteNumber, quoteReplyJson, quoteReplyText, todayInSweden, type QuoteReplyKind } from '../core/documents'
import { LangSwitch, useLang } from '../i18n'
import { Logo } from './Logo'

/**
 * `?answer=<quote number>` (session 40): the customer answers a quote on the site instead of
 * writing an e-mail. The quote file links here with its number, total and last day of validity.
 * Four answers: approve as quoted, approve without something (which asks for a revised quote,
 * because leaving an option out can change other lines), ask for a change, or decline.
 * Nothing is stored in the browser; the answer goes to the same intake as an order request,
 * with a small record (`answerRecord`) the internal view reads to mark the order approved.
 */
const linked = answerFromLink(window.location.search)
// Session 55 (critique 54, no. 1): what the quote says besides its total, as far as the link carries it.
const linkedSummary = linked.totalExVatKr === null ? null : answerSummaryFromLink(window.location.search, todayInSweden())

type SentAnswer = { quote: string; kind: QuoteReplyKind; name: string; message: string; organisation?: string; reference?: string; peppolId?: string; day?: string; /** Session 44 (E3): the total the customer saw when answering, not whatever a later address carries. */ total?: number | null; inc?: boolean; /** Session 46: for a quote with two totals, the one approved. */ handover?: 'deliver' | 'collect' }
/**
 * Session 43: the answer stays for the tab, so a reload shows what was answered instead of an empty form for the same quote.
 * Session 44 (E2, E4): kept per quote number, so answering a second quote does not drop the first, and an answer
 * to a number typed by hand (no number in the address) comes back on a reload as the last one sent.
 */
const ANSWER_KEY = 'sockel-answer-sent-v2'
type SentStore = { last: string; byQuote: Record<string, SentAnswer> }
function readStore(): SentStore {
  try {
    const v = JSON.parse(window.sessionStorage.getItem(ANSWER_KEY) ?? 'null') as SentStore | null
    if (!v || typeof v !== 'object' || typeof v.byQuote !== 'object' || v.byQuote === null) return { last: '', byQuote: {} }
    const byQuote: Record<string, SentAnswer> = {}
    for (const [k, a] of Object.entries(v.byQuote)) {
      if (a && typeof a === 'object' && typeof a.quote === 'string' && a.quote === k && parseQuoteNumber(a.quote) && ['approve', 'without', 'change', 'decline'].includes(a.kind)) byQuote[k] = a
    }
    return { last: typeof v.last === 'string' && byQuote[v.last] ? v.last : '', byQuote }
  } catch {
    return { last: '', byQuote: {} }
  }
}
function loadSentAnswer(): SentAnswer | null {
  const store = readStore()
  // For the quote this page was opened for; without a number in the address, the last answer sent from this tab.
  return (linked.quote !== '' ? store.byQuote[linked.quote] : store.byQuote[store.last]) ?? null
}
function saveSentAnswer(v: SentAnswer) {
  try {
    const store = readStore()
    store.byQuote[v.quote] = v
    store.last = v.quote
    window.sessionStorage.setItem(ANSWER_KEY, JSON.stringify(store))
  } catch {
    // Without storage the page still shows the answer until it is left.
  }
}

export function Answer() {
  const { t, lang } = useLang()
  const a = t.answer
  const today = todayInSweden()
  const [quote, setQuote] = useState(linked.quote)
  const [kind, setKind] = useState<QuoteReplyKind | null>(null)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed'>('editing')
  const [problem, setProblem] = useState<'kind' | 'quote' | 'name' | 'message' | null>(null)
  // Session 41 (V8): after sending, the keyboard and a screen reader land on the result, not on the page top.
  const doneRef = useRef<HTMLHeadingElement>(null)
  const [sent, setSentState] = useState<SentAnswer | null>(loadSentAnswer)
  const [fresh, setFresh] = useState(false)
  const setSent = (v: SentAnswer) => {
    saveSentAnswer(v)
    setSentState(v)
    setFresh(true)
  }
  // Session 44 (E5): the two fields under an approval keep what was typed while another answer is tried.
  const [reference, setReference] = useState('')
  const [peppol, setPeppol] = useState('')
  // Session 46: a quote with two totals asks which one is approved, here instead of in a message.
  const [handoverPick, setHandoverPick] = useState<'' | 'deliver' | 'collect'>('')
  const [again, setAgain] = useState(false)
  // Session 45 (verification 44, F4, F5): the earlier answer stays stored until a new one is sent, can be kept after all, and lends its name and organisation.
  const [earlier, setEarlier] = useState<SentAnswer | null>(null)
  const againRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (again) againRef.current?.focus()
  }, [again])
  useEffect(() => {
    document.title = `${a.heading} | ${brand.name}`
  }, [a])
  useEffect(() => {
    if (sent && fresh) doneRef.current?.focus()
  }, [sent, fresh])

  const parsed = parseQuoteNumber(quote)
  // The total is only shown for the quote the link was made for: a retyped number keeps no borrowed figure.
  const total = parsed && parsed.number === linked.quote ? linked.totalExVatKr : null
  const until = parsed && parsed.number === linked.quote ? linked.validUntil : null
  const expired = until !== null && until < today
  const collectTotal = total !== null && parsed && parsed.number === linked.quote ? linked.collectTotalExVatKr : null
  const kr = (n: number) => {
    const v = Math.round(n * 100) / 100
    return `${v.toLocaleString('sv-SE', Number.isInteger(v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0|\u202f| /g, '\u00a0')}\u00a0kr`
  }
  const totalText = total === null ? null : linked.priceInc ? a.totalInc(kr(total * (1 + costs.vatRate))) : a.totalEx(kr(total), kr(total * (1 + costs.vatRate)))
  // Only for the quote the link was made for, like the total.
  // Session 56 (verification 55, V5): an expired quote promises nothing, so its reminder is not shown.
  const summary = total !== null && !expired ? linkedSummary : null
  // Session 57 (verification 56, X1): the valid-until day is only named as the day to approve by when it comes before the ready day.
  const approveByDay = summary !== null && until !== null && until < summary.readyDate ? until : null
  // Session 56 (V1): on a quote with two totals the reminder follows the choice made below.
  const twoTotals = collectTotal !== null && total !== null
  const summaryCollects = summary !== null && (summary.handover === 'collect' || (twoTotals && kind === 'approve' && handoverPick === 'collect'))
  const needsMessage = kind === 'without' || kind === 'change'

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!parsed) {
      setProblem('quote')
      form.querySelector<HTMLElement>('#answer-quote')?.focus()
      return
    }
    if (kind === null || (kind === 'approve' && expired)) {
      setProblem('kind')
      form.querySelector<HTMLElement>('input[name=answer]:not(:disabled)')?.focus()
      return
    }
    const typed = new FormData(form)
    const name = String(typed.get('name') ?? '').trim()
    if (name === '') {
      // Session 41 (V5): a name of spaces only used to stop the form without a word.
      setProblem('name')
      form.querySelector<HTMLElement>('[name=name]')?.focus()
      return
    }
    // Text typed under another answer does not travel with a plain approval.
    const said = kind === 'approve' ? '' : message.trim()
    if (needsMessage && said === '') {
      setProblem('message')
      form.querySelector<HTMLElement>('[name=message]')?.focus()
      return
    }
    const body = new URLSearchParams()
    for (const [key, value] of typed.entries()) body.set(key, String(value))
    body.set('form-name', 'answer')
    body.set('quote', parsed.number)
    body.set('answer', kind)
    body.set('language', lang)
    body.set('totalExVat', total === null ? '' : String(total))
    body.set('validUntil', until ?? '')
    // Session 43: a PO number or a Peppol ID that exists only after the internal decision is given here, not in an e-mail.
    const withIds = kind === 'approve' && !linked.priceInc
    const sentReference = withIds ? cleanPieces(reference) : ''
    const peppolId = withIds ? cleanPieces(peppol) : ''
    body.set('reference', sentReference)
    body.set('peppolId', peppolId)
    const chosen = kind === 'approve' && collectTotal !== null && handoverPick !== '' ? handoverPick : undefined
    body.set('handover', chosen === undefined ? '' : chosen === 'collect' ? `collect near Malmö (total ex VAT ${collectTotal} kr)` : `delivery (total ex VAT ${total} kr)`)
    body.set('answerRecord', quoteReplyJson({ quote: parsed.number, answer: kind, day: today, name, totalExVatKr: total, message: said, ...(sentReference ? { reference: sentReference } : {}), ...(peppolId ? { peppolId } : {}), ...(chosen ? { handover: chosen, collectTotalExVatKr: collectTotal } : {}) }))
    if (kind === 'approve') body.delete('message')
    setStatus('sending')
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setSent({ quote: parsed.number, kind, name, message: said, organisation: String(typed.get('organisation') ?? '').trim(), reference: sentReference, peppolId, day: today, total: chosen === 'collect' ? collectTotal : total, inc: linked.priceInc, ...(chosen ? { handover: chosen } : {}) })
      setAgain(false)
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
        <a href="/#pieces">{a.backLink}</a>
      </nav>
      <LangSwitch />
    </header>
  )

  if (sent) {
    // The figures of the answer itself; an answer stored before session 44 falls back to the address.
    const sentTotal = sent.total !== undefined ? sent.total : total
    const sentInc = sent.inc !== undefined ? sent.inc : linked.priceInc
    const sentTotalText = sentTotal === null ? null : sentInc ? a.totalInc(kr(sentTotal * (1 + costs.vatRate))) : a.totalEx(kr(sentTotal), kr(sentTotal * (1 + costs.vatRate)))
    const copy = () => {
      const text = quoteReplyText(
        a.copyHead,
        [
          [a.quoteNumber, sent.quote],
          [a.copyAnswer, a.kinds[sent.kind].short],
          [a.copyDay, sent.day ?? today],
          [a.name, sent.name],
          [a.organisation, sent.organisation ?? ''],
          [a.referenceShort, sent.reference ?? ''],
          [a.peppolShort, sent.peppolId ?? ''],
          [a.handoverShort, sent.kind === 'approve' && sent.handover ? a.handoverDone[sent.handover] : ''],
          ...(sent.kind === 'approve' && sentTotal !== null ? ([[a.copyTotal, sentInc ? a.copyTotalInc(kr(sentTotal * (1 + costs.vatRate))) : a.copyTotalEx(kr(sentTotal), kr(sentTotal * (1 + costs.vatRate)))]] as [string, string][]) : []),
          [a.kinds[sent.kind].messageLabel ?? a.message, sent.message],
        ],
        [a.kinds[sent.kind].done(sent.quote), a.copyNoMail],
      )
      const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `sockel-answer-${sent.quote}.txt`
      link.click()
      URL.revokeObjectURL(url)
    }
    return (
      <div className="order">
        {header}
        <main className="order-done sample-done answer-done">
          <p className="eyebrow">{a.eyebrow}</p>
          <h1 role="status" id="answer-done" tabIndex={-1} ref={doneRef}>{a.kinds[sent.kind].doneHeading}</h1>
          <p className="lede">{a.kinds[sent.kind].done(sent.quote)}</p>
          {sent.kind === 'approve' && sent.handover && <p id="answer-done-handover">{a.handoverDone[sent.handover]}</p>}
          {sent.kind === 'approve' && sentTotalText && <p id="answer-done-total">{sentTotalText}</p>}
          {sent.message && (
            <p id="answer-done-message">
              {a.kinds[sent.kind].messageLabel ?? a.message}: {sent.message}
            </p>
          )}
          {(sent.reference || sent.peppolId) && (
            <p id="answer-done-ids">
              {[sent.reference ? `${a.referenceShort}: ${sent.reference}` : '', sent.peppolId ? `${a.peppolShort}: ${sent.peppolId}` : ''].filter(Boolean).join(' · ')}
            </p>
          )}
          <p className="muted small">{a.doneNoMail}</p>
          <p>
            <button type="button" className="link" onClick={copy} id="answer-copy">
              {a.doneCopy}
            </button>
          </p>
          <p className="muted small" id="answer-again-line">
            {a.againText}{' '}
            <button
              type="button"
              className="link"
              id="answer-again"
              onClick={() => {
                setEarlier(sent)
                setQuote(sent.quote)
                setKind(null)
                setMessage('')
                setReference(sent.reference ?? '')
                setPeppol(sent.peppolId ?? '')
                setSentState(null)
                setFresh(false)
                setAgain(true)
              }}
            >
              {a.againButton}
            </button>
          </p>
        </main>
      </div>
    )
  }

  return (
    <div className="order">
      {header}
      <main className="order-done sample-page answer-page">
        <p className="eyebrow">{a.eyebrow}</p>
        <h1>{a.heading}</h1>
        <p className="lede">{a.lede}</p>
        {again && (
          <p className="warn" id="answer-again-note" role="status" tabIndex={-1} ref={againRef}>
            {a.againNote}{' '}
            {earlier && (
              <button
                type="button"
                className="link"
                id="answer-keep"
                onClick={() => {
                  setSentState(earlier)
                  setEarlier(null)
                  setAgain(false)
                  // Session 48 (verification 45, G5): the focus follows to the result instead of falling to the page.
                  setFresh(true)
                }}
              >
                {a.againKeep}
              </button>
            )}
          </p>
        )}
        <form className="sample-form answer-form" onSubmit={submit} noValidate={false}>
          <label>
            {a.quoteNumber}
            <input
              id="answer-quote"
              name="quote"
              required
              value={quote}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="SK-20270115-AB12-Q1"
              pattern="\s*[Ss][Kk]-[0-9]{8}-[A-Za-z0-9]{4}-[Qq][1-9][0-9]?\s*"
              title={a.quoteBad}
              aria-describedby="answer-quote-hint"
              aria-invalid={problem === 'quote' || undefined}
              onChange={(e) => {
                setQuote(e.target.value)
                setProblem(null)
              }}
            />
            <span className={problem === 'quote' ? 'field-error' : 'field-hint'} id="answer-quote-hint" role={problem === 'quote' ? 'alert' : undefined}>
              {problem === 'quote' ? a.quoteBad : a.quoteHint}
            </span>
          </label>
          {totalText && (
            <p className="answer-total" id="answer-total">
              <strong>{totalText}</strong>
              {/* Session 48 (verification 47, H1): amounts and the date do not break at the end of a line on a phone. */}
              {until && <span> {(expired ? a.expired(until) : a.validUntil(until)).split(until).flatMap((part, i) => (i === 0 ? [part] : [<span key={i} className="nowrap">{until}</span>, part]))}</span>}
              {/* Session 47 (verification 46, G6): a quote with two totals shows both at the top, not only the delivery one. */}
              {collectTotal !== null && total !== null && (
                <span id="answer-total-collect">
                  <br />
                  {linked.priceInc ? a.totalCollectInc(kr(collectTotal * (1 + costs.vatRate))) : a.totalCollectEx(kr(collectTotal), kr(collectTotal * (1 + costs.vatRate)))}
                </span>
              )}
            </p>
          )}
          {summary && (
            <div className="answer-summary" id="answer-summary">
              <h2>{a.summaryTitle}</h2>
              <ul>
                {/* Session 66: the project name and the kinds of pieces, so the page says which order this is, not only how many pieces. */}
                {summary.project && <li id="answer-summary-project">{a.summaryProject(summary.project)}</li>}
                <li id="answer-summary-pieces">
                  {summary.kinds ? a.summaryKinds(summary.pieces, summary.kinds.map((k) => `${k.qty} × ${t.products[k.product]?.name ?? k.product}`).join(', ')) : a.summaryPieces(summary.pieces)}
                </li>
                <li id="answer-summary-handover">
                  {summary.handover === 'collect'
                    ? a.summaryCollect
                    : summaryCollects
                      ? a.summaryCollectPicked
                    : summary.freightExVatKr === null
                      ? a.summaryDeliver
                      : summary.freightExVatKr === 0
                        ? a.summaryFreightIncluded
                        : a.summaryFreight(linked.priceInc ? kr(summary.freightExVatKr * (1 + costs.vatRate)) : kr(summary.freightExVatKr), linked.priceInc)}
                </li>
                {twoTotals && summary.handover !== 'collect' && !summaryCollects && <li id="answer-summary-either">{a.summaryEither}</li>}
                <li id="answer-summary-ready">
                  {(summaryCollects ? a.summaryReadyCollect(summary.readyDate, approveByDay) : a.summaryReady(summary.readyDate, approveByDay)).split(/(\d{4}-\d{2}-\d{2})/).map((part, i) => (i % 2 === 1 ? <span key={i} className="nowrap">{part}</span> : part))}
                </li>
                {summary.paymentDays !== null && <li id="answer-summary-pay">{a.summaryPay(summary.paymentDays, summaryCollects)}</li>}
              </ul>
              <p className="muted small">{a.summaryNote}</p>
            </div>
          )}
          {/* Session 61 (critique 61, no. 4): the person who answers is often not the person who drew the pieces. */}
          <p className="muted small" id="answer-designer-check">{a.designerCheck}</p>
          <fieldset aria-describedby={problem === 'kind' ? 'answer-missing' : undefined}>
            <legend>{a.which}</legend>
            {(['approve', 'without', 'change', 'decline'] as QuoteReplyKind[]).map((k) => (
              <label key={k} className="sample-finish answer-kind">
                <input
                  type="radio"
                  required
                  name="answer"
                  value={k}
                  checked={kind === k}
                  disabled={k === 'approve' && expired}
                  onChange={() => {
                    setKind(k)
                    setProblem(null)
                  }}
                />
                <span>
                  {a.kinds[k].label}
                  <small>{k === 'approve' && expired ? a.expiredApprove : a.kinds[k].hint}</small>
                </span>
              </label>
            ))}
            {problem === 'kind' && (
              <p className="field-error" id="answer-missing" role="alert">
                {a.pickOne}
              </p>
            )}
          </fieldset>
          {/* Session 54 (critique 54, no. 4): the choice the totals box points to sits directly under the answer, not after the contact fields. */}
          {kind === 'approve' && collectTotal !== null && total !== null && (
            <fieldset id="answer-handover">
              <legend>{a.handoverWhich}</legend>
              {(['deliver', 'collect'] as const).map((h) => {
                const n = h === 'deliver' ? total : collectTotal
                return (
                  <label key={h} className="sample-finish answer-kind">
                    <input type="radio" required name="handoverPick" value={h} checked={handoverPick === h} onChange={() => setHandoverPick(h)} />
                    <span>
                      {a.handoverOpts[h]}
                      <small>{linked.priceInc ? a.copyTotalInc(kr(n * (1 + costs.vatRate))) : a.copyTotalEx(kr(n), kr(n * (1 + costs.vatRate)))}</small>
                    </span>
                  </label>
                )
              })}
            </fieldset>
          )}
          {needsMessage && (
            <label>
              {a.kinds[kind!].messageLabel}
              <textarea name="message" rows={3} required value={message} aria-invalid={problem === 'message' || undefined} onChange={(e) => { setMessage(e.target.value); setProblem(null) }} />
              {problem === 'message' && (
                <span className="field-error" id="answer-blank-message" role="alert">
                  {a.blankOnly}
                </span>
              )}
            </label>
          )}
          {kind === 'decline' && (
            <label>
              {a.kinds.decline.messageLabel} <span className="opt">{a.optional}</span>
              <textarea name="message" rows={2} value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
          )}
          <label>
            {a.name}
            <input name="name" required autoComplete="name" defaultValue={earlier?.name ?? ''} aria-invalid={problem === 'name' || undefined} onChange={() => problem === 'name' && setProblem(null)} />
            {problem === 'name' && (
              <span className="field-error" id="answer-blank-name" role="alert">
                {a.blankOnly}
              </span>
            )}
          </label>
          <label>
            {a.email}
            <input name="email" type="email" required autoComplete="email" />
            <span className="field-hint">{a.emailHint}</span>
          </label>
          <label>
            {a.organisation} <span className="opt">{a.optional}</span>
            <input name="organisation" autoComplete="organization" defaultValue={earlier?.organisation ?? ''} />
          </label>
          {kind === 'approve' && !linked.priceInc && (
            <>
              <label>
                {a.reference} <span className="opt">{a.optional}</span>
                <input name="reference" id="answer-reference" maxLength={80} autoComplete="off" aria-describedby="answer-reference-hint" value={reference} onChange={(e) => setReference(e.target.value)} />
                <span className="field-hint" id="answer-reference-hint">{a.referenceHint}</span>
              </label>
              <label>
                {a.peppol} <span className="opt">{a.optional}</span>
                <input name="peppolId" id="answer-peppol" maxLength={80} autoComplete="off" placeholder="0007:2120000000" value={peppol} onChange={(e) => setPeppol(e.target.value)} />
              </label>
            </>
          )}
          {kind === 'approve' && (
            <>
              <label className="sample-finish answer-may">
                <input type="checkbox" name="mayOrder" value="yes" required />
                <span>{a.mayOrder}</span>
              </label>
              <p className="warn" id="answer-binding">{a.binding}</p>
            </>
          )}
          {/* Session 56 (critique 56, no. 2): with two totals, the one being approved is named next to the button. */}
          {kind === 'approve' && twoTotals && handoverPick !== '' && (
            <p id="answer-approving" role="status">
              <strong>{a.approving(((n: number) => (linked.priceInc ? a.copyTotalInc(kr(n * (1 + costs.vatRate))) : a.copyTotalEx(kr(n), kr(n * (1 + costs.vatRate)))))(handoverPick === 'collect' ? collectTotal! : total!), handoverPick === 'collect')}</strong>
            </p>
          )}
          {/* Honeypot: people never see or fill this field. */}
          <p hidden>
            <input name="website" tabIndex={-1} autoComplete="off" />
          </p>
          {status === 'failed' && (
            <p className="field-error" role="alert">
              {a.failed}
            </p>
          )}
          <button type="submit" className="cta" id="answer-send" disabled={status === 'sending'}>
            {status === 'sending' ? a.sending : kind ? a.kinds[kind].send : a.send}
          </button>
        </form>
      </main>
    </div>
  )
}
