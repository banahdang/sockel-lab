import { useEffect, useRef, useState, type FormEvent } from 'react'
import { brand } from '../config/site'
import { costs } from '../config/pricing'
import { answerFromLink, cleanPieces, parseQuoteNumber, quoteReplyJson, quoteReplyText, todayInSweden, type QuoteReplyKind } from '../core/documents'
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

type SentAnswer = { quote: string; kind: QuoteReplyKind; name: string; message: string; organisation?: string; reference?: string; peppolId?: string; day?: string }
/** Session 43: the answer stays for the tab, so a reload shows what was answered instead of an empty form for the same quote. */
const ANSWER_KEY = 'sockel-answer-sent-v1'
function loadSentAnswer(): SentAnswer | null {
  try {
    const v = JSON.parse(window.sessionStorage.getItem(ANSWER_KEY) ?? 'null') as SentAnswer | null
    if (!v || typeof v !== 'object' || typeof v.quote !== 'string' || !parseQuoteNumber(v.quote)) return null
    if (!['approve', 'without', 'change', 'decline'].includes(v.kind)) return null
    // Only for the quote this page was opened for.
    return linked.quote !== '' && v.quote === linked.quote ? v : null
  } catch {
    return null
  }
}
function saveSentAnswer(v: SentAnswer | null) {
  try {
    if (v) window.sessionStorage.setItem(ANSWER_KEY, JSON.stringify(v))
    else window.sessionStorage.removeItem(ANSWER_KEY)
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
  const setSent = (v: SentAnswer | null) => {
    saveSentAnswer(v)
    setSentState(v)
    setFresh(v !== null)
  }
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
  const kr = (n: number) => {
    const v = Math.round(n * 100) / 100
    return `${v.toLocaleString('sv-SE', Number.isInteger(v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0|\u202f/g, ' ')} kr`
  }
  const totalText = total === null ? null : linked.priceInc ? a.totalInc(kr(total * (1 + costs.vatRate))) : a.totalEx(kr(total), kr(total * (1 + costs.vatRate)))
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
    const reference = withIds ? cleanPieces(String(typed.get('reference') ?? '')) : ''
    const peppolId = withIds ? cleanPieces(String(typed.get('peppolId') ?? '')) : ''
    body.set('reference', reference)
    body.set('peppolId', peppolId)
    body.set('answerRecord', quoteReplyJson({ quote: parsed.number, answer: kind, day: today, name, totalExVatKr: total, message: said, ...(reference ? { reference } : {}), ...(peppolId ? { peppolId } : {}) }))
    if (kind === 'approve') body.delete('message')
    setStatus('sending')
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setSent({ quote: parsed.number, kind, name, message: said, organisation: String(typed.get('organisation') ?? '').trim(), reference, peppolId, day: today })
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
          ...(sent.kind === 'approve' && total !== null ? ([[a.copyTotal, linked.priceInc ? a.copyTotalInc(kr(total * (1 + costs.vatRate))) : a.copyTotalEx(kr(total), kr(total * (1 + costs.vatRate)))]] as [string, string][]) : []),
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
          {sent.kind === 'approve' && totalText && <p id="answer-done-total">{totalText}</p>}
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
              {until && <span> {expired ? a.expired(until) : a.validUntil(until)}</span>}
            </p>
          )}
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
            <input name="name" required autoComplete="name" aria-invalid={problem === 'name' || undefined} onChange={() => problem === 'name' && setProblem(null)} />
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
            <input name="organisation" autoComplete="organization" />
          </label>
          {kind === 'approve' && !linked.priceInc && (
            <>
              <label>
                {a.reference} <span className="opt">{a.optional}</span>
                <input name="reference" id="answer-reference" maxLength={80} autoComplete="off" aria-describedby="answer-reference-hint" />
                <span className="field-hint" id="answer-reference-hint">{a.referenceHint}</span>
              </label>
              <label>
                {a.peppol} <span className="opt">{a.optional}</span>
                <input name="peppolId" id="answer-peppol" maxLength={80} autoComplete="off" placeholder="0007:2120000000" />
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
