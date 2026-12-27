# Critique 45: ceramics shop, Göteborg

Walked at 1280×800 (EN) and 390×844 (SV); POST intercepted. Ordered 3 risers + 4 cubes: 21 200 kr ex VAT.

## 1. Where the shop owner gets stuck

**1. A forgotten piece becomes a second, unconnected order.** `/?order` after sending, 1280, `after-sent-add-1280.png`. I sent, then added a table: a new order holding only the table (6 050 kr), empty contact fields, no mention of the first reference. She retypes everything and risks two freights.
*Fix:* when a sent request exists in the tab, keep contact and delivery details, and put a removable line above the form that is also sent as a field:
- EN: "Belongs with SK-…: quote both together, with one freight line." [Remove]
- SV: "Hör ihop med SK-…: offerera båda tillsammans, med en fraktrad." [Ta bort]

**2. The riser set silently ignores quantity.** `/?p=riser`, both widths, `set-1280.png`, `set-sv-390.png`. Quantity set to 2, then "Three levels": the order has 1 + 1 + 1, not 2 + 2 + 2. Six risers is exactly her order.
*Fix:* multiply the set by the quantity, and show it on the button:
- EN: "Add 2 sets (6 risers): 11 600 kr"
- SV: "Lägg till 2 set (6 bryggor): 11 600 kr"

**3. The steps cannot be seen or adjusted.** `/?p=riser`, 1280, `riser-1280.png`. The set is below the fold (y 944), looks like a size preset, but clicking it adds and leaves for the order page. The 3D view shows one riser on the floor beside a 175 cm man. Set heights are fixed at 100/150/200.
*Fix:* move Sets directly under Common sizes, use the button text from no. 2, and add:
- EN: "Other heights? Set the height and add risers one by one."
- SV: "Andra höjder? Ställ in höjden och lägg till en brygga i taget."

**4. "The answer can be no", and then what?** `/?order`, More choices, `load12-en-1280.png`. She enters 12 kg and can say nothing about what happens if the build does not suit it. That costs another round.
*Fix:* a select, shown once a weight is entered:
- EN: "If the piece does not suit the weight:" "Quote a stronger version too" / "Leave that piece out" / "Ask me in the quote (standard)"
- SV: "Om möbeln inte passar för vikten:" "Offerera även ett starkare utförande" / "Ta bort den möbeln" / "Fråga mig i offerten (standard)"

**5. She must choose delivery or collection before knowing freight.** `/?order`, 1280, `filled-en-1280.png`. Total cost is her main question; the form allows only one option. The postcode answer, "carrier zone 3 of 12, counted from Malmö in zone 2", tells her nothing.
*Fix:* a checkbox under Delivery, and replace the zone sentence:
- EN: "Show the total for collection near Malmö too, so I can choose in the quote." / "Postcode 411 19 noted. The quote states the freight price."
- SV: "Visa även totalen vid hämtning nära Malmö, så väljer jag i offerten." / "Postnummer 411 19 är noterat. Fraktpriset står i offerten."

**6. The timing gives a date she cannot get.** `/?p=cube`, `cube4-1280.png`: "Approved today, that would be about 31 January 2027." There is no quote to approve yet. The first page lists lead time as "Not yet" settled, while the configurator says five weeks. Nothing says when the quote comes.
*Fix:* delete the "Approved today" sentence in the configurator. On the first page:
- EN: "Lead time: planned at about 5 weeks from approved drawings; the quote confirms it."
- SV: "Leveranstid: planerad produktion cirka 5 veckor från godkända ritningar; offerten bekräftar."

  Beside the date on the order page, add an optional date field:
- EN: "I need the quote no later than"
- SV: "Jag behöver offerten senast"

**7. The date field speaks to museums.** `/?order`, both widths. "Exhibition opening or date needed". After 20 March is entered, an amber box asks for a second date in a second field.
*Fix:* swap the order: "Latest day you can receive the pieces" first and visible, the opening date under the fold. Relabel the opening date:
- EN: "Opening or reopening date"
- SV: "Öppning eller nyöppning"

**8. On a phone, only 340 of 844 px is usable in the configurator.** `/?p=riser`, 390, `set-sv-390.png`. The 3D view holds 387 px and the bar 117 px. *Fix:* cap the view at 240 px once the panel scrolls.

**9. A long phone order page.** `/?order`, 390 SV, `order-sv-390.png`: 5 841 px, first field at 3 227 px. Each riser takes about 377 px. *Fix:* collapse each line to name, size, finish, quantity, price; the rest under EN "Details and drawing" / SV "Detaljer och ritning".

## 2. Do not touch

1. Company + PDF by e-mail + same address are preselected; organisation number, PO and phone are optional.
2. "Add 4 to order" with the live total, 15 400 kr, in the bar.
3. The sent page: reference, all choices, what the quote will answer, and the approve-by date (13 February for 20 March).

## 3. Keyboard and contrast

- Order is logical and focus rings are visible, but "Add to order" is Tab stop 36 at 1280.
- The price bar covers focused controls. At 1280: Height slider, white stain, grey stain, "Lowest price" (`key-1280-27.png`: grey stain is focused, invisible). At 390: all four sizes, the set, the VAT buttons, quantity. *Fix:* `scroll-padding-bottom: 80px` on `.panel` at 1280; about 130 px on the page scroller at 390.
- Grey text #6b6b6b on white is 5.3:1: passes.
- Links in the Shops tab, "Ask for a sample" and "Add another piece" are browser-default blue; use ink.

## 4. Cut or shorten

1. Shops text: drop the quantity, invoice and receiving-hours sentences.
2. "7 pieces. Largest footprint…": show only for collection.
3. "Indicative prices…" box: repeats the text above Send.
4. DXF and SVG buttons on the order page: one "Drawings" fold.
5. "Public sector: choose E-invoice…": drop it; label the button "E-invoice (Peppol), public sector" / "E-faktura (Peppol), offentlig sektor".
