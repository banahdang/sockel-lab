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
