import { useEffect, useMemo, useState } from 'react'
import { costs, currency, finishes, joinery, sheet, thicknesses } from '../config/pricing'
import { brand } from '../config/site'
import { addToOrder, loadOrder, loadOrderDraft, replaceLine, saveOrder, saveOrderDraft } from '../core/cart'
import { defaultDesign, normalise, objectPosition, quote } from '../core/quote'
import { addSetToOrder, NEST_CLEARANCE_MM, nestingMinHeight, nestingMinOuter, setsFor, type DesignSet } from '../core/sets'
import { useVatView } from '../core/vatview'
import type { Design, Range } from '../core/types'
import { specSheetHtml } from '../core/documents'
import { designObj, dimensionDrawingDxf, dimensionDrawingSvg } from '../core/drawing'
import { designFromQuery, designToQuery } from '../core/url'
import { LangSwitch, useLang } from '../i18n'
import { productById, products } from '../products'
import { Logo } from './Logo'
import { FIGURES, Viewer, type FigureId } from './Viewer'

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

/**
 * Lets the visitor enter how tall the exhibited object is and shows where its
 * middle and top end up above the floor. Plain arithmetic, no recommendation.
 */
function ObjectHeight({ plinthHeight }: { plinthHeight: number }) {
  const { t } = useLang()
  const [draft, setDraft] = useState('')
  const n = Number(draft)
  const ok = draft.trim() !== '' && Number.isFinite(n) && n > 0 && n <= 3000
  const pos = ok ? objectPosition(plinthHeight, n) : null
  return (
    <div className="object-height">
      <label>
        <span>{t.config.objectHeight}</span>
        <input
          inputMode="numeric"
          value={draft}
          placeholder="mm"
          onChange={(e) => setDraft(e.target.value)}
          aria-label={t.config.inMm(t.config.objectHeight)}
        />
      </label>
      <p className="muted small" aria-live="polite">
        {pos ? t.config.objectResult(pos.centreMm, pos.topMm) : t.config.objectHint(plinthHeight)}
      </p>
    </div>
  )
}

/**
 * Session 68 (critique 67 no. 7, critique 68 no. 2): the weight of the object is asked where the piece is sized.
 * It is the same value as "Heaviest object" on the order page (kept for the tab in the order draft), so it arrives there filled in.
 */
function LoadField() {
  const { t } = useLang()
  const [kg, setKg] = useState(() => (typeof window === 'undefined' ? '' : loadOrderDraft().heaviest))
  const set = (raw: string) => {
    const v = raw.replace(/[^\d]/g, '').slice(0, 4)
    setKg(v)
    saveOrderDraft({ ...loadOrderDraft(), heaviest: v })
  }
  return (
    <div className="load-field" id="config-load">
      <label>
        <span>{t.config.loadField}</span>
        <input id="config-load-kg" inputMode="numeric" autoComplete="off" value={kg} placeholder="kg" onChange={(e) => set(e.target.value)} aria-describedby="config-load-hint" />
      </label>
      <p className="muted small" id="config-load-hint" aria-live="polite">
        {Number(kg) > 0 ? t.config.loadFieldKept(kg) : t.config.loadFieldHint}
      </p>
    </div>
  )
}

function DimensionInput(props: { label: string; value: number; range: Range; onChange: (v: number) => void }) {
  const { label, value, range, onChange } = props
  const { t } = useLang()
  // The text box holds whatever is being typed; it is clamped when the user leaves it.
  const [draft, setDraft] = useState(String(value))
  useEffect(() => setDraft(String(value)), [value])
  const commit = () => {
    const n = Number(draft)
    if (draft.trim() === '' || !Number.isFinite(n)) setDraft(String(value))
    else onChange(n)
  }

  return (
    <label className="dim">
      <span className="dim-head">
        <span>{label}</span>
        <span className="dim-value">
          <input
            inputMode="numeric"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            aria-label={t.config.inMm(label)}
          />
          mm
        </span>
      </span>
      <input
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
      <span className="dim-range">
        <span>{range.min}</span>
        <span>{range.max}</span>
      </span>
    </label>
  )
}

/**
 * `?internal` in the URL adds what the customer does not see: the joinery
 * choice, the cost breakdown and the cut list.
 */
const internal = new URLSearchParams(window.location.search).has('internal')
const exempt = brand.vatMode === 'exempt'

// Read when the module loads: the address is rewritten without its hash as soon as the design is known.
const cameForSets = typeof window !== 'undefined' && window.location.hash === '#sets'

export function Configurator() {
  const { t, lang } = useLang()
  const [design, setDesign] = useState<Design>(() => designFromQuery(window.location.search))
  /** Session 39: `&line=N` (from "Change in 3D" on the order page) names the order line this view changes. Null when absent or when the order has no such line. */
  const [lineIndex] = useState<number | null>(() => {
    const n = Number(new URLSearchParams(window.location.search).get('line'))
    return Number.isInteger(n) && n >= 1 && n <= loadOrder().length ? n - 1 : null
  })
  /** Session 40: the line as it stood when this view opened. Changing a line means the same product: after a switch to another product tab the view adds, it does not overwrite a podium with a bench. */
  const [lineWas] = useState<Design | null>(() => (lineIndex !== null ? (loadOrder()[lineIndex]?.design ?? null) : null))
  const [copied, setCopied] = useState(false)
  // Session 65 (critique 65, no. 9): a riser stands on a counter or in a shop window, so it opens without the person beside it and fills the view.
  // The choice stays with the visitor once a figure button has been pressed.
  const [figurePick, setFigurePick] = useState<FigureId | null | undefined>(undefined)
  const figure: FigureId | null = figurePick !== undefined ? figurePick : design.product === 'riser' ? null : 'man'
  const setFigure = (f: FigureId | null) => setFigurePick(f)
  const product = productById(design.product)
  const editLine = lineIndex !== null && lineWas !== null && lineWas.product === design.product ? lineIndex : null
  /** "Add as a new line instead" only once something differs from the line: the same design added again merges into the line and only raises its quantity. */
  const lineChanged = lineWas !== null && designToQuery(lineWas) !== designToQuery(design)
  const q = useMemo(() => quote(design), [design])
  const [vatView, setVatView] = useVatView()
  const showInc = !exempt && vatView === 'inc'
  const shown = (exVat: number) => money(showInc ? exVat * (1 + costs.vatRate) : exVat)
  /** The same size in the lowest-priced make: 18 mm, unfinished. */
  const lowest = useMemo(() => quote({ ...design, finish: 'raw', thickness: 18 }), [design])
  const finish = finishes.find((f) => f.id === design.finish)!

  useEffect(() => {
    window.history.replaceState(null, '', `?${designToQuery(design)}${editLine !== null ? `&line=${editLine + 1}` : ''}${internal ? '&internal' : ''}`)
    document.title = `${t.products[product.id].name} | ${brand.name}`
  }, [design, product.id, t])

  const update = (patch: Partial<Design>) => setDesign((d) => normalise({ ...d, ...patch }))

  // Session 27: how many of this design to add (a shop wants six of the same, not six clicks).
  const [qty, setQty] = useState(() => (editLine !== null ? (loadOrder()[editLine]?.qty ?? 1) : 1))
  const setQtySafe = (n: number) => setQty(Math.min(99, Math.max(1, Math.round(n) || 1)))

  const addAndReview = () => {
    saveOrder(addToOrder(loadOrder(), design, qty))
    window.location.assign('?order')
  }
  /** Session 39: opened from a line of the order, the main button changes that line instead of adding a second one. */
  const updateAndReview = () => {
    if (editLine === null) return
    const now = loadOrder()
    // The line can be gone (removed in another tab) or be another piece by now: then this is a new line, never a silent loss.
    const same = now[editLine] && lineWas && designToQuery(now[editLine].design) === designToQuery(lineWas)
    saveOrder(same ? replaceLine(now, editLine, design, qty) : addToOrder(now, design, qty))
    window.location.assign('?order')
  }

  const addSetAndReview = (set: DesignSet) => {
    saveOrder(addSetToOrder(loadOrder(), set, qty))
    window.location.assign('?order')
  }

  const setsBlock = editLine === null && setsFor(design).length > 0 && (
            <div className="presets sets" id="sets">
              <h2>{t.config.sets}</h2>
              <div className="preset-list">
                {setsFor(design).map((s) => (
                  <button key={s.id} onClick={() => addSetAndReview(s)}>
                    <b>
                      {s.id === 'nest'
                        ? t.config.nestName(s.designs.map((n) => `${n.width} × ${n.depth} × ${n.height}`).join(' / '))
                        : t.config.setName[s.id](design.width, design.depth, design.height)}
                    </b>
                    <span>{qty > 1 ? `${t.config.setTimes(qty, qty * s.designs.length)}: ` : ''}{t.finishes[design.finish]} · {shown(s.priceExVat * qty)}</span>
                    {/* Session 60 (critique 60, no. 1): the button says that it adds to the order (the size buttons above it only change the size). */}
                    <em className="set-adds">{t.config.setAdds(s.designs.length)}</em>
                  </button>
                ))}
              </div>
              <p className="muted small">{product.id === 'riser' ? t.config.setsHintRiser : t.config.setsHint}</p>
              {product.id === 'riser' && <p className="muted small" id="sets-other">{t.config.setsOther}</p>}
              {product.id === 'podium' && (
                <p className="muted small nest-hint">
                  {setsFor(design).some((s) => s.id === 'nest')
                    ? t.config.nestHint(NEST_CLEARANCE_MM)
                    : t.config.nestUnavailable(nestingMinOuter(design.thickness), nestingMinHeight(design.thickness, product.ranges.height.min))}
                </p>
              )}
            </div>
          )

  const downloadDrawing = (format: 'svg' | 'dxf' | 'obj' = 'svg') => {
    const name = t.products[product.id].name
    const labels = {
      title: `${brand.name} · ${name} ${design.width} × ${design.depth} × ${design.height} mm`,
      ...t.config.drawingViews,
      footer: t.config.drawingFooter(design.thickness, t.finishes[design.finish]),
    }
    const text = format === 'obj' ? designObj(design, labels.title) : format === 'dxf' ? dimensionDrawingDxf(design, labels) : dimensionDrawingSvg(design, labels)
    const url = URL.createObjectURL(new Blob([text], { type: format === 'obj' ? 'model/obj' : format === 'dxf' ? 'application/dxf' : 'image/svg+xml' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `sockel-${product.id}-${design.width}x${design.depth}x${design.height}.${format}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadSpec = () => {
    const name = t.products[product.id].name
    const sizes = `${design.width} × ${design.depth} × ${design.height} mm`
    const drawing = dimensionDrawingSvg(design, {
      title: `${brand.name} · ${name} ${sizes}`,
      ...t.config.drawingViews,
      footer: t.config.drawingFooter(design.thickness, t.finishes[design.finish]),
    })
    const s = t.config.spec
    const rows: [string, string][] = [
      [s.sizes, sizes],
      [s.material, s.materialValue(design.thickness)],
      [s.finish, t.finishes[design.finish]],
      [s.weight, s.weightValue(Math.round(q.weightKg))],
    ]
    if (exempt) rows.push([s.price, money(q.priceExVat)])
    else rows.push([s.priceEx, money(q.priceExVat)], [s.priceInc(costs.vatRate * 100), money(q.priceIncVat)])
    rows.push([s.time, t.config.leadTime(brand.leadTimeWeeks)])
    if (product.id === 'platform') rows.push([t.order.useLabel, t.order.floorNote])
    if (product.id === 'cube') rows.push([t.order.useLabel, t.order.cubeNote])
    const html = specSheetHtml(drawing, {
      heading: `${brand.name} · ${s.heading}`,
      title: `${name} ${sizes}`,
      rows,
      notes: s.notes,
      linkLabel: s.link,
      link: `${window.location.origin}${window.location.pathname}?${designToQuery(design)}`,
      dated: s.dated(new Date().toLocaleDateString(lang === 'sv' ? 'sv-SE' : 'en-GB', { dateStyle: 'long' })),
    })
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `sockel-${product.id}-${design.width}x${design.depth}x${design.height}-spec.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?${designToQuery(design)}`
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.prompt(t.config.copyPrompt, link)
    }
  }

  // Session 46 (critique 45, no. 8): on a phone the 3D view gives room back once the controls are scrolled.
  // Two thresholds, so the change in height cannot flip the state back and forth.
  const [compact, setCompact] = useState(false)
  // Session 47 (verification 46, G7): a link ending in #sets lands on the sets once the page has its height (on a phone they sat below the screen).
  useEffect(() => {
    if (!cameForSets) return
    const id = window.setTimeout(() => document.getElementById('sets')?.scrollIntoView({ block: 'start' }), 150)
    return () => window.clearTimeout(id)
  }, [])
  useEffect(() => {
    // The browser keeps the content in place when the view shrinks, so the scroll position drops by the
    // difference; the "on" threshold sits that far above the "off" one.
    const onScroll = () => {
      const delta = Math.round(window.innerHeight * 0.46) - 240
      setCompact((was) => (delta <= 0 ? false : window.scrollY > delta + 80 ? true : window.scrollY < 24 ? false : was))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={compact ? 'app compact' : 'app'}>
      <aside className="panel">
        <header>
          <div className="panel-top">
            <Logo back />
            <LangSwitch />
          </div>
          <nav className="tabs" aria-label="Product">
            {products.map((p) => (
              <button
                key={p.id}
                className={p.id === product.id ? 'on' : ''}
                aria-pressed={p.id === product.id}
                onClick={() => {
                  // Leaving the product of the line being changed: the line's quantity does not follow to another piece.
                  if (lineWas && p.id !== design.product && design.product === lineWas.product) setQty(1)
                  setDesign((d) => ({
                    ...defaultDesign(p.id),
                    thickness: d.thickness,
                    finish: d.finish,
                    joinery: d.joinery,
                  }))
                }}
              >
                {t.products[p.id].name}
              </button>
            ))}
          </nav>
          <h1>{t.products[product.id].name}</h1>
          <p className="muted">{t.products[product.id].tagline}</p>
          {/* Session 51 (critique 50, no. 5): what the cube is not for stands under its name, above the price, not as the last sentence of the panel. */}
          {product.id === 'cube' && <p className="use-note" id="cube-use-note">{t.order.cubeNote}</p>}
        </header>

        <section>
          {product.presets && (
            <div className="presets">
              <h2>{t.config.presets}</h2>
              <div className="preset-list">
                {product.presets.map((p) => {
                  const on = p.width === design.width && p.depth === design.depth && p.height === design.height
                  return (
                    <button
                      key={`${p.width}-${p.depth}-${p.height}`}
                      className={on ? 'on' : ''}
                      aria-pressed={on}
                      onClick={() => update(p)}
                    >
                      <b>
                        {p.width} × {p.depth} × {p.height}
                      </b>
                      <span>{shown(quote({ ...design, ...p }).priceExVat)}</span>
                    </button>
                  )
                })}
              </div>
              <p className="muted small">{t.config.presetsHint}</p>
            </div>
          )}
          {product.id === 'riser' && setsBlock}
          <DimensionInput
            label={product.id === 'podium' || product.id === 'cabinet' || product.id === 'cube' || product.id === 'riser' || product.id === 'platform' ? t.config.width : t.config.length}
            value={design.width}
            range={product.ranges.width}
            onChange={(width) => update({ width })}
          />
          <DimensionInput
            label={t.config.depth}
            value={design.depth}
            range={product.ranges.depth}
            onChange={(depth) => update({ depth })}
          />
          <DimensionInput
            label={t.config.height}
            value={design.height}
            range={product.ranges.height}
            onChange={(height) => update({ height })}
          />
          <p className="muted small measure-hint">{t.config.measure}</p>
          <p className="muted small">{t.config.outOfRange}</p>
          {product.id === 'podium' && <ObjectHeight plinthHeight={design.height} />}
          {product.id !== 'riser' && setsBlock}
        </section>

        <section>
          <h2>{t.config.thickness}</h2>
          <div className="choices">
            {thicknesses.map((t) => (
              <button
                key={t.mm}
                className={t.mm === design.thickness ? 'on' : ''}
                aria-pressed={t.mm === design.thickness}
                onClick={() => update({ thickness: t.mm })}
              >
                {t.mm} mm
              </button>
            ))}
          </div>

          <h2>{t.config.finish}</h2>
          <div className="swatches">
            {finishes.map((f) => (
              <button
                key={f.id}
                className={f.id === design.finish ? 'on' : ''}
                onClick={() => update({ finish: f.id })}
                aria-pressed={f.id === design.finish}
              >
                <i style={{ background: f.color }} />
                {t.finishes[f.id]}
              </button>
            ))}
          </div>
          {design.finish === 'raw' ? <p className="muted small">{t.config.rawHint}</p> : <p className="muted small" id="finish-note">{t.config.finishNote}</p>}
          <p className="small sample-link">
            <a href={`?sample=${design.finish}`}>{t.sample.configLink}</a>
          </p>
        </section>

        <section className="price">
          {!exempt && (
            <div className="vat-view" role="group" aria-label={t.order.vatView}>
              <span>{t.order.vatView}</span>
              <button type="button" className={showInc ? '' : 'on'} aria-pressed={!showInc} onClick={() => setVatView('ex')}>
                {t.order.vatViewEx}
              </button>
              <button type="button" className={showInc ? 'on' : ''} aria-pressed={showInc} onClick={() => setVatView('inc')}>
                {t.order.vatViewInc}
              </button>
            </div>
          )}
          <p className="muted small">
            {exempt ? t.config.priceLabelExempt : showInc ? t.config.priceLabelInc(costs.vatRate * 100) : t.config.priceLabel}
          </p>
          <p className="total">{shown(q.priceExVat)}</p>
          {qty > 1 && <p className="muted small config-total-each" id="total-qty">{t.config.totalQty(qty, shown(q.priceExVat * qty))}</p>}
          <p className="muted small">
            {exempt
              ? t.config.priceExempt
              : showInc
                ? t.config.priceEx(money(q.priceExVat))
                : t.config.priceIncl(money(q.priceIncVat), costs.vatRate * 100)}
          </p>
          {lowest.priceExVat < q.priceExVat && (
            <p className="small lowest">
              <button type="button" className="link" onClick={() => update({ finish: 'raw', thickness: 18 })}>
                {t.config.lowest(shown(lowest.priceExVat))}
              </button>
            </p>
          )}
          <p className="muted small price-includes">{t.config.includes}</p>
          {/* Session 44: the one question the site cannot answer is said where the piece is sized, not 4,000 px into the order form. */}
          <LoadField />
          <p className="muted small">{t.config.weight(Math.round(q.weightKg))}</p>
          <p className="muted small">
            {t.config.leadTime(brand.leadTimeWeeks)}
          </p>
          <p className="demo">{t.config.demo}</p>
          <div className="qty-row">
            <label htmlFor="config-qty">{t.config.qty}</label>
            <div className="qty">
              <button type="button" onClick={() => setQtySafe(qty - 1)} disabled={qty <= 1} aria-label={t.config.qtyLess}>
                −
              </button>
              <input
                id="config-qty"
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                value={qty}
                onChange={(e) => setQtySafe(Number(e.target.value))}
              />
              <button type="button" onClick={() => setQtySafe(qty + 1)} disabled={qty >= 99} aria-label={t.config.qtyMore}>
                +
              </button>
            </div>
          </div>
          {editLine !== null ? (
            <>
              <button className="primary" id="update-line" onClick={updateAndReview}>
                {t.config.updateLine(editLine + 1)}
              </button>
              {lineChanged && (
                <button className="secondary" id="add-instead" onClick={addAndReview}>
                  {t.config.addInstead}
                </button>
              )}
            </>
          ) : (
            <button className="primary" onClick={addAndReview}>
              {qty > 1 ? t.config.addMany(qty) : t.config.add}
            </button>
          )}
          <details className="downloads">
            <summary>{t.config.downloads}</summary>
            <button className="secondary" onClick={() => downloadDrawing('svg')}>
              {t.config.drawing}
            </button>
            <button className="secondary drawing-dxf" onClick={() => downloadDrawing('dxf')}>
              {t.config.drawingDxf}
            </button>
            <button className="secondary model-obj" title={t.config.modelObjHint} onClick={() => downloadDrawing('obj')}>
              {t.config.modelObj}
            </button>
            <button className="secondary spec-sheet" onClick={downloadSpec}>
              {t.config.spec.button}
            </button>
            <p className="muted small spec-hint">{t.config.spec.hint}</p>
          </details>
          <button className="secondary" onClick={copyLink}>
            {copied ? t.config.copied : t.config.copy}
          </button>
        </section>

        {internal && (
          <section className="internal">
            <p className="internal-tag">Internal view</p>
            <h2>Joinery</h2>
            <div className="choices">
              {joinery.map((j) => (
                <button
                  key={j.id}
                  className={j.id === design.joinery ? 'on' : ''}
                  onClick={() => update({ joinery: j.id })}
                >
                  {j.label}
                </button>
              ))}
            </div>

            <h2>Cost breakdown</h2>
            <table>
              <tbody>
                {q.lines.map((l) => (
                  <tr key={l.label}>
                    <td>{l.label}</td>
                    <td className="num">{money(l.amount)}</td>
                  </tr>
                ))}
                <tr className="sum">
                  <td>Production cost</td>
                  <td className="num">{money(q.cost)}</td>
                </tr>
              </tbody>
            </table>

            <h2>Cut list</h2>
            <table>
              <thead>
                <tr>
                  <th>Part</th>
                  <th className="num">Qty</th>
                  <th className="num">Size (mm)</th>
                </tr>
              </thead>
              <tbody>
                {q.cutList.map((p) => (
                  <tr key={`${p.name}-${p.lengthMm}-${p.widthMm}`}>
                    <td>{p.name}</td>
                    <td className="num">{p.qty}</td>
                    <td className="num">
                      {p.lengthMm} × {p.widthMm} × {p.thicknessMm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted small">
              {q.areaM2.toFixed(2)} m² of panel · about {q.sheetsNeeded}{' '}
              {q.sheetsNeeded === 1 ? 'sheet' : 'sheets'} of {sheet.widthMm} × {sheet.lengthMm} mm · roughly{' '}
              {q.weightKg.toFixed(1)} kg
            </p>
          </section>
        )}

        {q.assembly.notes.length > 0 && (
          <section>
            {q.assembly.notes.map((n) => (
              <p key={n.id} className="note">
                {t.notes(n)}
              </p>
            ))}
          </section>
        )}
      </aside>

      {/* Phones: the price and the order button stay in view while the sizes are set. */}
      <div className="buybar">
        <span>
          <strong id="buybar-total">{shown(q.priceExVat * qty)}</strong>
          <small>{qty > 1 ? `${t.config.qtyShort(qty)} · ` : ''}{exempt ? t.config.priceLabelExempt : showInc ? t.config.priceLabelInc(costs.vatRate * 100) : t.config.priceLabel}</small>
        </span>
        {/* Session 40: the quantity is in the bar too, so six of the same is not one tap on "Add" and five trips back. */}
        <span className="qty-stepper buybar-qty" role="group" aria-label={t.config.qty}>
          <button type="button" onClick={() => setQtySafe(qty - 1)} disabled={qty <= 1} aria-label={t.config.qtyLess}>
            −
          </button>
          <b id="buybar-qty" aria-live="polite">{qty}</b>
          <button type="button" onClick={() => setQtySafe(qty + 1)} disabled={qty >= 99} aria-label={t.config.qtyMore}>
            +
          </button>
        </span>
        <button className="primary" onClick={editLine !== null ? updateAndReview : addAndReview}>
          {editLine !== null ? t.config.updateLine(editLine + 1) : qty > 1 ? t.config.addMany(qty) : t.config.add}
        </button>
      </div>

      <main className="stage">
        <Viewer panels={q.assembly.panels} color={finish.color} grain={finish.grain} figure={figure} />
        <div className="figure-pick" role="group" aria-label={t.config.figure}>
          <span>{t.config.figure}</span>
          {(Object.keys(FIGURES) as FigureId[]).map((id) => (
            <button key={id} className={figure === id ? 'on' : ''} aria-pressed={figure === id} onClick={() => setFigure(id)}>
              {t.config[id]}
            </button>
          ))}
          <button className={figure === null ? 'on' : ''} aria-pressed={figure === null} onClick={() => setFigure(null)}>
            {t.config.none}
          </button>
        </div>
        <p className="readout">
          {design.width} × {design.depth} × {design.height} mm
          <button type="button" className="readout-drawing" onClick={() => downloadDrawing('svg')} aria-label={t.config.drawing}>
            {t.config.drawingShort}
          </button>
          <button type="button" className="readout-drawing readout-dxf" onClick={() => downloadDrawing('dxf')} aria-label={t.config.drawingDxf}>
            {t.config.drawingDxfShort}
          </button>
        </p>
        <p className="hint">{t.config.hint}</p>
      </main>
    </div>
  )
}
