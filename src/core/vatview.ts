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
