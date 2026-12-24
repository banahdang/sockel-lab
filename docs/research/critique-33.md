# Critique 33: municipal konsthall technician, 6 plinths

Basis: six static screenshots; y values are approximate original-image px. Mobile detail was checked at native size.
Not visible, so not judged: open dropdowns, collapsed FAQ/Terms, hover/error states, the page after sending, and the
desktop configurator below y 900 (that shot is viewport-only; its lower controls were judged from conf-390).
"Missing" below means "not visible in these screenshots". Check collapsed content before building.

## 1. Eight problems, ranked

1. **No power cable option.** conf-390 y 690-1900; order-1280 "More choices" y 2130-2750.
   Two plinths need a cable. No control or text mentions one; "Notes" is the only outlet, so she will email about hole size,
   position and price. Fix, in the configurator after finish: "Cable opening: None (standard) / In the top / In the back at
   the floor / Both", diameter "60 mm", position "centred", price shown. Add: "Opening only. No electrical parts included."

2. **No painted white, and the nearest choice is ambiguous.** conf-390 "Material and finish" y 1690-1890.
   "Birch, white stain" does not say whether grain shows. The advice to buy unfinished and paint it yourself appears only on
   the home page (home-1280 y 3180), not at the choice. Fix: add "Painted white, matt (NCS S 0500-N)" with a price if the
   workshop can do it. If not, write under the swatches: "White stain: the grain stays visible. For solid white, choose
   unfinished and paint it yourself. We do not paint." Offer "primed" if possible.

3. **Nothing on uneven floors or tipping.** conf-390 y 1160-1560; order "More choices".
   The plinth is "open at the base", 400 x 400 x 1000, about 20 kg, in a public room. She cannot tell whether it can be
   levelled, weighted or fixed. Fix: "Base: Straight edge on the floor (standard) / Adjustable feet, 0-10 mm", with price and
   whether height includes the feet. Add one line on whether ballast can go inside or it can be fixed to the floor.

4. **Extras apply to the whole order, not to a piece.** order-1280 y 2180-2750 against the lines at y 290-830.
   Assembly, edges, load and matching are set once for all six. She needs a cable in two, perhaps two of the four
   identical plinths. The only per-line field is "Add your own mark", and nothing shows how to split 4 into 2 + 2.
   Fix: put build options on the piece and list them on its order line. Add "Split this line" or "Duplicate and change".
   Keep only delivery, deadline and invoice at order level.

5. **Peppol is hidden behind a PDF default, and the reference is optional and vague.** order-1280 y 400-680.
   The dropdown shows "PDF by email"; whether Peppol is inside cannot be seen. "Your reference or PO number" merges two codes
   she may both have. Fix: visible buttons "Peppol e-invoice / PDF by email / Supplier portal". On Peppol: replace the invoice
   email with "Peppol ID (e.g. 0007:organisation number)", make organisation number required, and split into "Invoice reference
   code (Er referens)" and "PO number (optional)". Hint: "Without the code your invoice may be rejected."

6. **She cannot tell whether March is safe, and the site contradicts itself.** order-1280 y 1470-2090; conf-390 y 2190-2260.
   Home "Not yet" (y 3650) says lead time is only stated in the quote; the configurator and order page say about 5 weeks and
   28 January 2027. Quote time is "a few days", and transport time is absent. Fix: one timeline, reacting to her date:
   "Quote within X working days > you approve > 5 weeks > transport X days. For 1 March, approve by [date]."
   Use the same statement on home. State whether holidays are counted: 28 January is exactly 5 weeks from 24 December.

7. **No freight figure, so she has no total to get approved.** order-1280 totals y 870-1170, address y 1060-1170.
   31 700 kr excl. VAT omits freight, with no range. The address hint promises only a "carrier zone". She must request a
   quote just to learn the budget. Fix: a postcode field by the totals and "Estimated freight to 000 00: X-Y kr excl. VAT".
   If no rates exist, give a ceiling or say "Quote with freight within X working days; the request is not binding."
   Also bold the excl. VAT total when that toggle is on: now "Total, incl. VAT 39 625" dominates regardless.

8. **What happens after "Send order request" is unclear, and approval sounds like email.** order-1280 y 2960-3040; home y 1900-2390.
   The button says "order"; the text says quote, then drawings, then approval. Nothing says how she approves or whether she is
   committed. Fix: button "Send request (not binding)", and below it: "1. You get a quote and drawings within X working days.
   2. Approve or ask for changes on your order page, no email needed. 3. Production starts." Build that page if it is absent.

## 2. Layout at 390 px

1. **Form is long and the send button far away.** order-390 y 1600-3800, before "More choices" is opened. Group into numbered
   steps: 1 Contact, 2 Invoice, 3 Delivery, 4 Date, with completed steps collapsed.
2. **Extras are easy to miss.** order-390 y 3460: one closed row, "More choices", directly before Notes. Name the
   consequence: "Feet, cable, edges, packing: standard chosen. Change". Better, move build options to the configurator.
3. **Order-line actions wrap badly.** order-390 y 480-590: View in 3D sits beside the stepper, Drawing and Remove fall below,
   then the line price comes last. Put the price beside "Podium" and the three links on one row.
4. **Carrier choice is cramped.** order-390 y 2760-2850: three columns with text on up to four lines. Stack full width.
5. **Home headings collide.** home-390 y 2800-2870 and 3380-3450: "Who is it for?" and "Questions" sit tight under collapsed
   rows and read as their content. Add about 48 px above. (The price bar over the size cards in conf-390 y 840-900 is probably
   a full-page capture artefact of a sticky bar; check on a phone.)

## 3. Keep

1. Exact mm input beside sliders, common sizes with prices, and a price that is visible with its VAT basis.
2. The loading-dock default with a plain explanation, plus the receiving-hours field. It answers her delivery case exactly.
3. Honest limits: no load figure without a test, indicative prices, "Nothing is built before you approve the drawings".
