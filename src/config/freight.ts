/**
 * FREIGHT PLACEHOLDERS (session 22) — internal view only, never shown to customers.
 *
 * Public list prices for one domestic pallet sent from Malmö (postcode 21x = DHL Zon 2),
 * from a DHL "Service Point Inrikes Pall" price list valid from 2024-11-01, as republished
 * by ehandel.se. Ex VAT, fuel surcharge NOT included, and no pallet + half-pallet combined
 * rate is published. Whether a sender without a contract gets these prices is unknown.
 * They are here so the internal sheet can show an order of magnitude next to the parcel
 * list; the quote still carries the carrier's written price. Replace when a real quote exists.
 * Source notes: docs/research/freight-22.md.
 */
export const freightPlaceholders = {
  source: 'DHL Service Point Inrikes Pall, list valid from 2024-11-01 (ehandel.se copy), from Zon 2',
  /** Limits of one pallet as published by DHL: footprint and height in mm, weight in kg. */
  pallet: { lengthMm: 1200, widthMm: 800, maxHeightMm: 2200, maxKg: 800 },
  halfPallet: { maxHeightMm: 1500, maxKg: 400 },
  /** Destination groups. Postcode prefixes are examples confirmed in DHL's zone list. */
  zones: [
    { id: 'near', label: 'Zon 1–6, 8 (Skåne 21–23x, Göteborg 41x, Stockholm 11x)', palletKr: 780, halfPalletKr: 429 },
    { id: 'z9', label: 'Zon 9', palletKr: 889, halfPalletKr: 492 },
    { id: 'z7', label: 'Zon 7, 10', palletKr: 902, halfPalletKr: 498 },
    { id: 'z11', label: 'Zon 11', palletKr: 1134, halfPalletKr: 624 },
    { id: 'z12', label: 'Zon 12 (Umeå 90x)', palletKr: 1320, halfPalletKr: 725 },
  ],
} as const

/**
 * DHL Freight's domestic price zones by the first two digits of the Swedish postcode
 * (session 24). Source: "Zonindelning för respektive postnummer",
 * dhl.com/content/dam/dhl/local/se/dhl-freight/documents/pdf/se-freight-price-zones-in-sweden-sv.pdf
 * (read 2026-12-21, no validity date printed). Malmö (20-29) is zone 2. The zone says which
 * row of a price list applies; it is not a price.
 */
export const dhlZones: { zone: number; ranges: [number, number][] }[] = [
  { zone: 1, ranges: [[10, 19]] },
  { zone: 2, ranges: [[20, 29]] },
  { zone: 3, ranges: [[40, 47]] },
  { zone: 4, ranges: [[35, 39], [57, 57], [62, 62]] },
  { zone: 5, ranges: [[30, 34], [50, 52], [55, 56]] },
  { zone: 6, ranges: [[58, 59], [60, 61], [63, 64], [72, 73]] },
  { zone: 7, ranges: [[65, 68]] },
  { zone: 8, ranges: [[53, 54], [69, 71]] },
  { zone: 9, ranges: [[74, 76], [80, 81]] },
  { zone: 10, ranges: [[77, 79]] },
  { zone: 11, ranges: [[82, 89]] },
  { zone: 12, ranges: [[90, 98]] },
]

/** Which placeholder row (above) a zone falls in. */
const placeholderRow: Record<number, (typeof freightPlaceholders.zones)[number]['id']> = {
  1: 'near', 2: 'near', 3: 'near', 4: 'near', 5: 'near', 6: 'near', 8: 'near', 9: 'z9', 7: 'z7', 10: 'z7', 11: 'z11', 12: 'z12',
}

export interface PostcodeZone {
  /** Written the Swedish way: "411 05". */
  postcode: string
  zone: number
  row: (typeof freightPlaceholders.zones)[number]['id']
}

/**
 * Finds a Swedish postcode (five digits, written "41105" or "411 05", optionally after "SE-")
 * in a free-text address and returns its carrier zone. The last match wins, because the
 * postcode stands after the street. null when there is none or the area is in no zone.
 */
export function zoneForAddress(address: string): PostcodeZone | null {
  const found = [...address.matchAll(/(?<!\d)(\d{3}) ?(\d{2})(?!\d)/g)]
  for (const m of found.reverse()) {
    const area = Number(m[1].slice(0, 2))
    const hit = dhlZones.find((z) => z.ranges.some(([a, b]) => area >= a && area <= b))
    if (hit) return { postcode: `${m[1]} ${m[2]}`, zone: hit.zone, row: placeholderRow[hit.zone] }
  }
  return null
}

/**
 * Carrier extras that the order page lets a customer ask for, with DHL Freight's public list
 * prices (list "Gäller från och med 2026-11-01",
 * dhl.com/.../se-freight-price-list-additional-services-sv.pdf, read 2026-12-21). INTERNAL
 * view only: list prices, ex VAT, and whether a sender without a contract gets them is not
 * known. The quote carries the carrier's written price.
 */
export const carrierExtras = [
  { id: 'carryIn', label: 'Inbärning (carry-in), per pallet', text: '280 kr full pallet, 140 kr half pallet' },
  { id: 'carryInPlace', label: 'Inbärning till anvisad plats (to a named place), per consignment', text: '570 kr (1–25 kg) up to 1 385 kr (1 000–2 500 kg)' },
  { id: 'timeWindow', label: 'Tidsbokning leverans (booked delivery window), per consignment', text: '295 kr for a window over 2 hours, 685 kr under 2 hours' },
  { id: 'notify', label: 'Avisering (notice before delivery), per consignment', text: '105–200 kr depending on the service' },
] as const
