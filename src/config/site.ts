/** Brand name and settings that are the same in every language. Copy lives in src/i18n.tsx. */
export const brand = {
  name: 'Sockel',
  /** Usual production time from approved drawings. Placeholder until the workshop confirms. */
  leadTimeWeeks: 5,
  /**
   * How VAT is shown. 'registered': prices are ex VAT and 25 % is added (the seller is
   * VAT-registered). 'exempt': the seller uses the small-turnover exemption
   * (omsättning under 120 000 kr), no VAT is charged, and the price shown is the price paid.
   * Undecided as of 2026-12: see docs/PLAN.md section 7.
   */
  vatMode: 'registered' as 'registered' | 'exempt',
  /**
   * How many days a printed quote summary stays valid. null = not decided yet (YJ decides),
   * and the printout then says the price is confirmed with the drawings instead of giving a date.
   */
  quoteValidDays: null as number | null,
}
