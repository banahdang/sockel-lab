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

      <section className="inst">
        <h2>{t.landing.instTitle}</h2>
        <ol>
          {t.landing.inst.map((s) => (
            <li key={s.title}>
              <strong>{s.title}.</strong> {s.text}
            </li>
          ))}
        </ol>
      </section>

      <section className="service" id="service">
        <h2>{t.landing.serviceTitle}</h2>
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
      </section>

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

      <section className="service trust" id="settled">
        <h2>{t.landing.trustTitle}</h2>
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
      </section>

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
