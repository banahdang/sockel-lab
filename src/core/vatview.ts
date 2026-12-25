import { useEffect, useState } from 'react'

/**
 * Whether prices are shown excl. or incl. VAT (session 21). One choice for the whole site, kept
 * in this browser: a student or a shop owner sets it once on the first page and every price
 * follows, an institution never has to touch it. null = not chosen (pages use their default).
 */
export type VatView = 'ex' | 'inc'
const KEY = 'sockel-vat-view'

export function loadVatView(): VatView | null {
  try {
    const v = window.localStorage.getItem(KEY)
    return v === 'ex' || v === 'inc' ? v : null
  } catch {
    return null
  }
}

export function useVatView(): [VatView | null, (v: VatView) => void] {
  const [view, setView] = useState<VatView | null>(() => {
    // `?vat=inc` in a link (the student block on the first page uses it) sets the choice.
    const q = new URLSearchParams(window.location.search).get('vat')
    return q === 'ex' || q === 'inc' ? q : loadVatView()
  })
  useEffect(() => {
    if (view === null) return
    try {
      window.localStorage.setItem(KEY, view)
    } catch {
      // Without storage the choice still holds for this page view.
    }
  }, [view])
  return [view, setView]
}

/**
 * Who is buying (session 37): "private" is kept for this browser tab, so a student who came in through
 * the Students tab (`?buyer=private`), reloads, or opens a classmate's order link does not start as an organisation.
 */
export type BuyerType = 'organisation' | 'private'
const BUYER_KEY = 'sockel-buyer'

export function loadBuyer(search: string = typeof window === 'undefined' ? '' : window.location.search): BuyerType {
  const q = new URLSearchParams(search).get('buyer')
  if (q === 'private' || q === 'organisation') return q
  try {
    return window.sessionStorage.getItem(BUYER_KEY) === 'private' ? 'private' : 'organisation'
  } catch {
    return 'organisation'
  }
}

export function saveBuyer(b: BuyerType): void {
  try {
    window.sessionStorage.setItem(BUYER_KEY, b)
  } catch {
    // Without storage the choice still holds for this page view.
  }
}

/** Called once when the app starts: a `?buyer=private` on any page is remembered for the tab. */
export function rememberBuyerFromLink(): void {
  if (typeof window === 'undefined') return
  const q = new URLSearchParams(window.location.search).get('buyer')
  if (q === 'private' || q === 'organisation') saveBuyer(q)
}
