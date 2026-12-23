import { useState, type ReactNode } from 'react'
import { costs, currency } from '../config/pricing'
import { brand } from '../config/site'
import { lowestPriceExVat, normalise, quote } from '../core/quote'
import { loadVatView } from '../core/vatview'
import { LangSwitch, useLang } from '../i18n'
import { products } from '../products'
import { Logo } from './Logo'
import { ProductIcon } from './ProductIcon'

/** The lowest-priced plinth on offer: smallest footprint in the examples, 18 mm, unfinished. */
const STUDENT_PLINTH = 'p=podium&w=300&d=300&h=900&t=18&f=raw'
const STUDENT_NEST = 'p=podium&w=500&d=500&h=900&t=18&f=raw'

/** Narrow screens at load: the reference blocks of the first page start folded (session 26). */
const narrow = typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches

/**
 * A block of the first page. On a wide screen it is a plain section. On a phone it is a
 * disclosure that starts closed, unless the address points at it (#service, #settled), so the
 * page is short enough to reach the pieces, the student block and the questions.
 */
function Fold({ id, className, title, hint, children }: { id?: string; className: string; title: string; hint: string; children: ReactNode }) {
  const [open, setOpen] = useState(() => !narrow || (!!id && window.location.hash === `#${id}`))
  if (!narrow)
    return (
      <section className={className} id={id}>
        <h2>{title}</h2>
        {children}
      </section>
    )
  return (
    <section className={`${className} folded`} id={id}>
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>
          <h2>{title}</h2>
          <span className="fold-hint">{open ? '−' : `${hint} +`}</span>
        </summary>
        {children}
      </details>
    </section>
  )
}

export function Landing() {
  const { t } = useLang()
  const studentPrice = new Intl.NumberFormat(currency.locale, { style: 'currency', currency: currency.code, maximumFractionDigits: 0 }).format(
    quote(normalise({ product: 'podium', width: 300, depth: 300, height: 900, thickness: 18, finish: 'raw', joinery: 'domino' })).priceIncVat,
  )
  const money = (n: number) =>
    new Intl.NumberFormat(currency.locale, { style: 'currency', currency: currency.code, maximumFractionDigits: 0 }).format(n)
  // Follows the visitor's earlier excl./incl. VAT choice; excl. VAT when none was made.
  const inc = brand.vatMode !== 'exempt' && loadVatView() === 'inc'
  return (
    <div className="landing">
      <header className="site-head">
        <Logo />
        <nav>
          {products.map((p) => (
            <a key={p.id} href={`?p=${p.id}`}>
              {t.products[p.id].name}
            </a>
          ))}
          <a href="?order">{t.nav.order}</a>
        </nav>
        <LangSwitch />
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{t.landing.audience}</p>
          <h1>{t.landing.headline}</h1>
          <p className="lede">
            <strong>{t.landing.claim}</strong> {t.landing.lede}
          </p>
          <a className="cta" href="#pieces">
            {t.landing.cta}
          </a>
        </div>
        <img src="/hero.jpg" alt={t.landing.heroAlt} />
      </section>

      <section id="pieces" className="pieces">
        <h2>{t.landing.choose}</h2>
        <div className="tiles">
          {products.map((p) => (
            <a key={p.id} className="tile" href={`?p=${p.id}`}>
              <ProductIcon product={p} />
              <span className="tile-name">{t.products[p.id].name}</span>
              <span className="tile-text">{t.products[p.id].tagline}</span>
              <span className="tile-from">
                {t.landing.from(
                  money(lowestPriceExVat(p.id) * (inc ? 1 + costs.vatRate : 1)),
                  brand.vatMode === 'exempt' ? '' : inc ? t.order.vatViewInc : t.order.vatViewEx,
                )}
              </span>
              <span className="tile-go">{t.landing.go}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="steps">
        {t.landing.steps.map((s, i) => (
          <div key={s.title}>
            <span className="step-no">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </section>

      <Fold className="inst" title={t.landing.instTitle} hint={t.landing.foldHint}>
        <ol>
          {t.landing.inst.map((s) => (
            <li key={s.title}>
              <strong>{s.title}.</strong> {s.text}
            </li>
          ))}
        </ol>
      </Fold>

      <Fold className="service" id="service" title={t.landing.serviceTitle} hint={t.landing.foldHint}>
        <div className="service-grid">
          {t.landing.service.map((block) => (
            <div key={block.title}>
              <h3>{block.title}</h3>
              <ul>
                {block.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Fold>

      <section className="service students" id="students">
        <h2>{t.landing.studentTitle}</h2>
        <ul>
          {t.landing.studentLines(studentPrice, brand.leadTimeWeeks).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="student-links">
          <a className="cta" href={`?${STUDENT_PLINTH}&vat=inc`}>
            {t.landing.studentCta}
          </a>{' '}
          <a href={`?${STUDENT_NEST}&vat=inc`}>{t.landing.studentNest}</a>
        </p>
      </section>

      <section className="service students designers" id="galleries">
        <h2>{t.landing.galleryTitle}</h2>
        <p className="designer-text">{t.landing.galleryText}</p>
        <p className="student-links">
          <a className="cta" href="?p=podium&w=400&d=400&h=1000&t=18&f=raw">
            {t.landing.galleryCta}
          </a>{' '}
          <a href={`?${STUDENT_NEST}`}>{t.landing.galleryNest}</a> <a href="?sample">{t.landing.gallerySample}</a>
        </p>
      </section>

      <section className="service students designers" id="designers">
        <h2>{t.landing.designerTitle}</h2>
        <p className="designer-text">{t.landing.designerText}</p>
        <p className="student-links">
          <a className="cta" href="?p=table&w=1200&d=1000&h=450&t=18&f=raw">
            {t.landing.designerCta}
          </a>{' '}
          <a href="?p=podium">{t.landing.designerPlinth}</a>
        </p>
      </section>

      <Fold className="service trust" id="settled" title={t.landing.trustTitle} hint={t.landing.foldHint}>
        <div className="service-grid trust-grid">
          {t.landing.trust.map((block) => (
            <div key={block.title}>
              <h3>{block.title}</h3>
              <ul>
                {block.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Fold>

      <section className="faq">
        <h2>{t.landing.faqTitle}</h2>
        {t.landing.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <footer className="site-foot">
        <span>{brand.name}</span>
        <span>{t.landing.footer}</span>
      </footer>
    </div>
  )
}
