import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import { costs, currency } from '../config/pricing'
import { brand } from '../config/site'
import { lowestPriceExVat, normalise, quote } from '../core/quote'
import { loadVatView } from '../core/vatview'
import { LangSwitch, useLang } from '../i18n'
import { products } from '../products'
import { Logo } from './Logo'
import { ProductIcon } from './ProductIcon'

/** The lowest-priced plinth on offer: smallest footprint in the examples, 18 mm, unfinished. */
/** The audiences of the "Who is it for?" tabs (session 30), in the order of the line above the headline. A link to #shops opens that tab. */
const AUDIENCES = ['galleries', 'shops', 'designers', 'students'] as const
type Audience = (typeof AUDIENCES)[number]
const audienceFromHash = (): Audience | null => AUDIENCES.find((a) => window.location.hash === `#${a}`) ?? null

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

/**
 * Session 40 (YJ's note on the front page image): the single photo, which shows wall shelves
 * Sockel does not sell, became a set of slides that turn by themselves. Four are renders of
 * real configurations (made with `?scene=<id>`, each linking to its configurator) and the
 * photo stays as a reference image. The rotation stops on hover, on keyboard focus, with the
 * pause button, in a hidden tab and for people who ask for reduced motion.
 */
const SLIDES = [
  { id: 'gallery', file: 'gallery.jpg', href: '?p=podium&w=400&d=400&h=1100&t=18&f=birch' },
  { id: 'studio', file: 'studio.jpg', href: '?p=table&w=1800&d=800&h=900&t=18&f=birch' },
  { id: 'shop', file: 'shop.jpg', href: '?p=riser&w=300&d=250&h=200&t=18&f=birch' },
  { id: 'bench', file: 'bench.jpg', href: '?p=bench&w=1600&d=400&h=450&t=18&f=birch' },
  // Session 41: the photo of wall shelves Sockel does not sell left the slides; the fifth slide is the
  // dimension drawing of the table in the second slide, the file a designer takes to CAD.
  { id: 'drawing', file: 'drawing.svg', href: '?p=table&w=1800&d=800&h=900&t=18&f=birch' },
] as const
const SLIDE_MS = 6000

function HeroSlides() {
  const { t } = useLang()
  const l = t.landing.slides
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  // Session 41 (second verification of session 40, W1 and W2): the mouse and the keyboard hold the
  // slides separately, and only a mouse holds by hovering. A touch no longer stops them without a word.
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const held = hovered || focused
  // W3: a slide only turns once the next image has arrived, so a slow line never shows a grey panel.
  const [loaded, setLoaded] = useState<boolean[]>(() => SLIDES.map(() => false))
  // Images after the first are only fetched once the slide before them is on screen.
  const [seen, setSeen] = useState(1)
  useEffect(() => setSeen((n) => Math.max(n, Math.min(SLIDES.length, index + 2))), [index])
  const nextReady = loaded[(index + 1) % SLIDES.length]
  useEffect(() => {
    if (!playing || held || !nextReady) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length)
    }, SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [playing, held, nextReady])
  const slide = SLIDES[index]
  return (
    <div
      className="hero-slides"
      role="region"
      aria-roledescription="carousel"
      aria-label={l.label}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Session 42 (X2): only a keyboard focus holds the slides; a click or a tap on a dot leaves focus behind without holding.
      onFocus={(e) => setFocused((e.target as HTMLElement).matches(':focus-visible'))}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
    >
      <div className="hero-slides-stage">
        {SLIDES.map((s, i) =>
          i < seen || i === index ? (
            <img
              key={s.id}
              src={`/slides/${s.file}`}
              alt={i === index ? l.items[s.id].alt : ''}
              aria-hidden={i !== index}
              className={`slide-${s.id}${i === index ? ' on' : ''}${s.id === 'drawing' ? ' whole' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              width={1400}
              height={1700}
              ref={(el) => {
                if (el?.complete && el.naturalWidth > 0 && !loaded[i]) setLoaded((list) => list.map((v, j) => v || j === i))
              }}
              onLoad={() => setLoaded((list) => list.map((v, j) => v || j === i))}
            />
          ) : null,
        )}
      </div>
      <div className="hero-slides-bar">
        <p className="hero-slides-caption" aria-live={playing && !held ? 'off' : 'polite'}>
          <span>{l.items[slide.id].caption}</span>{' '}
          <a href={slide.href} id="slide-link">
            {l.items[slide.id].link} →
          </a>
        </p>
        <div className="hero-slides-controls">
          <button type="button" id="slides-toggle" aria-label={playing ? l.pause : l.play} onClick={() => setPlaying((p) => !p)}>
            {playing ? '❙❙' : '▶'}
          </button>
          {SLIDES.map((s, i) => (
            <button key={s.id} type="button" className={i === index ? 'dot on' : 'dot'} aria-label={l.goTo(i + 1, SLIDES.length)} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}>
              <i />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Landing() {
  const { t } = useLang()
  const money = (n: number) => {
    const v = Math.round(n * 100) / 100
    const digits = Number.isInteger(v) ? 0 : 2
    return new Intl.NumberFormat(currency.locale, { style: 'currency', currency: currency.code, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v)
  }
  const studentPrice = money(quote(normalise({ product: 'podium', width: 300, depth: 300, height: 900, thickness: 18, finish: 'raw', joinery: 'domino' })).priceIncVat)
  // Follows the visitor's earlier excl./incl. VAT choice; excl. VAT when none was made.
  const inc = brand.vatMode !== 'exempt' && loadVatView() === 'inc'
  const [aud, setAud] = useState<Audience>(() => audienceFromHash() ?? 'galleries')
  useEffect(() => {
    document.title = `${brand.name} | ${t.landing.pageTitle}`
  }, [t])
  useEffect(() => {
    const onHash = () => {
      const a = audienceFromHash()
      if (a) setAud(a)
    }
    window.addEventListener('hashchange', onHash)
    // Opened with #shops and the like: the panel is only laid out after the first render.
    const a = audienceFromHash()
    if (a) document.getElementById('for')?.scrollIntoView()
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const pick = (a: Audience) => {
    setAud(a)
    window.history.replaceState(null, '', `#${a}`)
  }
  /** Arrow keys, Home and End move between the tabs, as the tab pattern expects. */
  const tabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = AUDIENCES.indexOf(aud)
    const next = e.key === 'ArrowRight' ? (i + 1) % AUDIENCES.length : e.key === 'ArrowLeft' ? (i + AUDIENCES.length - 1) % AUDIENCES.length : e.key === 'Home' ? 0 : e.key === 'End' ? AUDIENCES.length - 1 : -1
    if (next < 0) return
    e.preventDefault()
    pick(AUDIENCES[next])
    document.getElementById(`tab-${AUDIENCES[next]}`)?.focus()
  }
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
          <p className="hero-cta-private">
            <a href={`?${STUDENT_PLINTH}&vat=inc`} id="hero-private">
              {t.landing.heroPrivate(studentPrice)}
            </a>
          </p>
        </div>
        <HeroSlides />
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

      <section className="service audiences" id="for" aria-labelledby="for-title">
        <h2 id="for-title" className="audiences-title">{t.landing.forTitle}</h2>
        <div className="aud-tabs" role="tablist" aria-labelledby="for-title" onKeyDown={tabKey}>
          {AUDIENCES.map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              id={`tab-${a}`}
              aria-selected={aud === a}
              aria-controls={a}
              tabIndex={aud === a ? 0 : -1}
              className={aud === a ? 'on' : ''}
              onClick={() => pick(a)}
            >
              {t.landing.tabs[a]}
            </button>
          ))}
        </div>

        <div className="students designers" id="galleries" role="tabpanel" aria-labelledby="tab-galleries" hidden={aud !== 'galleries'}>
          <h3>{t.landing.galleryTitle}</h3>
          <p className="designer-text">{t.landing.galleryText}</p>
          <p className="student-links">
            <a className="cta" href="?p=podium&w=400&d=400&h=1000&t=18&f=birch">
              {t.landing.galleryCta}
            </a>{' '}
            <a href={`?${STUDENT_NEST}`}>{t.landing.galleryNest}</a> <a href="?sample">{t.landing.gallerySample}</a>
          </p>
        </div>

        <div className="students designers" id="shops" role="tabpanel" aria-labelledby="tab-shops" hidden={aud !== 'shops'}>
          <h3>{t.landing.shopTitle}</h3>
          <p className="designer-text">{t.landing.shopText}</p>
          <p className="student-links">
            <a className="cta" href="?p=riser&w=400&d=250&h=150&t=18&f=birch">
              {t.landing.shopCta}
            </a>{' '}
            <a href="?p=riser&w=400&d=250&h=150&t=18&f=birch#sets" id="shop-steps">{t.landing.shopSteps}</a> <a href="?p=cube">{t.landing.shopCube}</a> <a href="?p=platform" id="shop-platform">{t.landing.shopPlatform}</a> <a href="?sample">{t.landing.gallerySample}</a>
          </p>
        </div>

        <div className="students designers" id="designers" role="tabpanel" aria-labelledby="tab-designers" hidden={aud !== 'designers'}>
          <h3>{t.landing.designerTitle}</h3>
          <p className="designer-text">{t.landing.designerText}</p>
          <p className="designer-take">{t.landing.designerTake}</p>
          <ul className="designer-list">
            {t.landing.designerList.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="student-links">
            <a className="cta" href="?p=table&w=1800&d=800&h=900&t=18&f=birch">
              {t.landing.designerCta}
            </a>{' '}
            <a href="?p=podium">{t.landing.designerPlinth}</a> <a href="?sample">{t.landing.designerSample}</a>
          </p>
        </div>

        <div className="students" id="students" role="tabpanel" aria-labelledby="tab-students" hidden={aud !== 'students'}>
          <h3>{t.landing.studentTitle}</h3>
          <ul>
            {t.landing.studentLines(studentPrice, brand.leadTimeWeeks).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="student-links">
            <a className="cta" id="student-start" href={`?${STUDENT_PLINTH}&vat=inc&buyer=private&hand=collect`}>
              {t.landing.studentCta}
            </a>{' '}
            <a href={`?${STUDENT_NEST}&vat=inc&buyer=private&hand=collect`}>{t.landing.studentNest}</a>
          </p>
        </div>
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
