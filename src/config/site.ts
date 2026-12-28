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
  /**
   * Periods when production may stand still (session 23). PLACEHOLDER, not the workshop's own
   * weeks: ISO weeks 28-31 of 2027, the span Swedish press gives for the general summer
   * holiday (docs/OPS.md section 5). Replace with the workshop's written closure weeks; the
   * order page then warns for the real dates. Dates are inclusive, YYYY-MM-DD.
   */
  productionPauses: [{ from: '2027-07-12', to: '2027-08-08', confirmed: false }] as { from: string; to: string; confirmed: boolean }[],
  /**
   * Terms a buyer asks for before sending a request (session 25): an architecture or design
   * office wants them in writing. All three are YJ's or the workshop's to set, so they are
   * null until then and the site says "stated in the quote" instead of a number.
   *   paymentDays   days net on the invoice (the customer's payment term)
   *   toleranceMm   permitted deviation on an outer size, plus or minus, agreed with the workshop
   *                 (questionnaire item 8)
   * `quoteValidDays` above is the third.
   */
  paymentDays: null as number | null,
  /**
   * Working days the carrier needs from the workshop to the customer's door (session 50). The carrier's
   * to give, so null until then: a delivery is then never called "in time" on the order page, only
   * "leaves the workshop by". With a number, the approval day is counted back from the receiving day
   * less these days and the green verdict returns.
   */
  transitWorkingDays: null as number | null,
  toleranceMm: null as number | null,
  /**
   * Who the seller is (session 27). A private buyer has to be told this before ordering
   * (lagen om distansavtal 2 kap. 2 §: name, organisation number, address, phone, e-mail).
   * The business is not registered yet, so every field is null and the order page says the
   * details are given in the quote. Fill all five in and the order page, the sent page, the
   * customer's copy and the order sheet show them at once. Never put invented values here.
   */
  seller: { name: null, orgNumber: null, address: null, phone: null, email: null } as {
    name: string | null
    orgNumber: string | null
    address: string | null
    phone: string | null
    email: string | null
  },
}

/** The seller's details as one line, or null while any of the five is missing. */
export function sellerLine(s: typeof brand.seller = brand.seller): string | null {
  if (!s.name || !s.orgNumber || !s.address || !s.phone || !s.email) return null
  return `${s.name}, ${s.orgNumber}, ${s.address}, ${s.phone}, ${s.email}`
}
