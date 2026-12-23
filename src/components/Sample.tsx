import { useEffect, useState, type FormEvent } from 'react'
import { brand } from '../config/site'
import { finishes, type FinishId } from '../config/pricing'
import { sampleRef, sampleRequestText } from '../core/documents'
import { LangSwitch, useLang } from '../i18n'
import { Logo } from './Logo'

/**
 * `?sample` (session 29): ask for finish samples without designing or ordering anything.
 * `?sample=white` arrives with that finish ticked (the configurator links here with the
 * finish being looked at). Price and postage are not on the site (config/options.ts
 * `sampleOption.priceKr` is null), so the page promises a reply and nothing else.
 */
const preset = new URLSearchParams(window.location.search).get('sample')

export function Sample() {
  const { t, lang } = useLang()
  const s = t.sample
  const [wanted, setWanted] = useState<FinishId[]>(finishes.some((f) => f.id === preset) ? [preset as FinishId] : [])
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed'>('editing')
  const [missing, setMissing] = useState(false)
  useEffect(() => {
    document.title = `${s.heading} | ${brand.name}`
  }, [s])
  const [sent, setSent] = useState<{ ref: string; wanted: FinishId[] } | null>(null)
  const toggle = (id: FinishId) => {
    setMissing(false)
    setWanted((list) => (list.includes(id) ? list.filter((f) => f !== id) : [...list, id]))
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // A name or an address of spaces only is nothing to post a sample to.
    const typed = new FormData(event.currentTarget)
    for (const field of ['name', 'postalAddress']) {
      if (String(typed.get(field) ?? '').trim() === '') {
        event.currentTarget.querySelector<HTMLElement>(`[name=${field}]`)?.focus()
        return
      }
    }
    if (wanted.length === 0) {
      setMissing(true)
      // Take the keyboard to the first tick box: the message is announced, and the fix is one key away (session 30).
      event.currentTarget.querySelector<HTMLElement>('.sample-finish input')?.focus()
      return
    }
    const ref = sampleRef(new Date().toISOString().slice(0, 10), Math.random().toString(36).slice(2, 6))
    const body = new URLSearchParams()
    for (const [key, value] of new FormData(event.currentTarget).entries()) body.set(key, String(value))
    body.set('form-name', 'sample')
    body.set('sampleRef', ref)
    body.set('language', lang)
    // English labels for the person who packs the samples, whatever language the page was in.
    body.set('finishes', wanted.map((id) => finishes.find((f) => f.id === id)!.label).join('; '))
    setStatus('sending')
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setSent({ ref, wanted })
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
        <a href="/#pieces">{s.backLink}</a>
      </nav>
      <LangSwitch />
    </header>
  )

  if (sent) {
    const names = sent.wanted.map((id) => t.finishes[id])
    const copy = () => {
      const url = URL.createObjectURL(new Blob([sampleRequestText(sent.ref, names, { head: s.copyHead, finishes: s.copyFinishes, next: s.copyNext })], { type: 'text/plain' }))
      const a = document.createElement('a')
      a.href = url
      a.download = `sockel-${sent.ref}.txt`
      a.click()
      URL.revokeObjectURL(url)
    }
    return (
      <div className="order">
        {header}
        <main className="order-done sample-done">
          <p className="eyebrow">{s.eyebrow}</p>
          <h1 role="status">{s.doneHeading}</h1>
          <p className="lede">{s.doneText(sent.ref)}</p>
          <p>{s.doneAsked}:</p>
          <ul>
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p>
            <button type="button" className="link" onClick={copy} id="sample-copy">
              {s.doneCopy}
            </button>
          </p>
          <a className="cta" href="/#pieces">
            {s.back}
          </a>
        </main>
      </div>
    )
  }

  return (
    <div className="order">
      {header}
      <main className="order-done sample-page">
        <p className="eyebrow">{s.eyebrow}</p>
        <h1>{s.heading}</h1>
        <p className="lede">{s.lede}</p>
        <form className="sample-form" onSubmit={submit}>
          <fieldset aria-describedby={missing ? 'sample-missing' : undefined}>
            <legend>{s.which}</legend>
            {finishes.map((f) => (
              <label key={f.id} className="sample-finish">
                <input type="checkbox" checked={wanted.includes(f.id)} onChange={() => toggle(f.id)} />
                <i style={{ background: f.color }} aria-hidden="true" />
                {t.finishes[f.id]}
              </label>
            ))}
            {missing && (
              <p className="field-error" id="sample-missing" role="alert">
                {s.pickOne}
              </p>
            )}
          </fieldset>
          <label>
            {s.name}
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            {s.organisation} <span className="opt">{s.optional}</span>
            <input name="organisation" autoComplete="organization" />
          </label>
          <label>
            {s.email}
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            {s.address}
            <textarea name="postalAddress" rows={3} required autoComplete="street-address" />
            <span className="field-hint">{s.addressHint}</span>
          </label>
          <label>
            {s.notes} <span className="opt">{s.optional}</span>
            <textarea name="notes" rows={2} />
          </label>
          <p className="hp" hidden>
            <input name="website" tabIndex={-1} autoComplete="off" />
          </p>
          <button type="submit" className="cta" disabled={status === 'sending'}>
            {status === 'sending' ? s.sending : s.send}
          </button>
          {status === 'failed' && (
            <p className="field-error" role="alert">
              {s.failed}
            </p>
          )}
        </form>
      </main>
    </div>
  )
}
