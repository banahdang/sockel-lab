# Critique 40: small shop owner, Malmö

Positions are approximate, in page px. "Code" means read in source, not visible in the screenshots.

## 1. Obstacles, most damaging first

**1. Quantity is missing where she buys (configurator).** The 390 sticky bar offers "1 950 kr / Add to order" at once; "Quantity" sits at y≈2270. She adds one riser, not six. At 1280×900, price, quantity and button are all below the fold of the left panel.
Fix: show the bar at every width, with − 1 + and the line total.
EN: "6 × 1 950 kr = 11 700 kr excl. VAT" / "Add 6 to order"
SV: "6 × 1 950 kr = 11 700 kr exkl. moms" / "Lägg till 6 i beställningen"

**2. On the phone the form starts at y≈2550 of 5275 (order).** "Go to the order form" appears only when an order was opened from a link (code), so she never gets it.
Fix: a sticky bar on every phone order, and move all file buttons after Send.
EN: "24 750 kr excl. VAT · Fill in your details"
SV: "24 750 kr exkl. moms · Fyll i uppgifter"

**3. Three products mean three trips (order).** Each "Add to order" opens the full order page; the only way on is the small header link "Add another piece", back to the landing tiles.
Fix: six product buttons directly under the last line, linking straight to each configurator.
EN: "Add another piece: Podium · Display cube · …"
SV: "Lägg till en möbel till: Podium · Displaykub · …"

**4. The button sounds like buying (order).** "Send order request" stands beside "Order summary" and is followed by "Order received". "Does not bind you to buy" is in a separate box.
EN button: "Ask for a written quote". Under it: "Not binding. You approve or decline the quote."
SV: "Be om skriftlig offert". "Inte bindande. Ni godkänner offerten eller tackar nej."
Replace "Order received" with "Request received" / "Förfrågan mottagen".

**5. Collection is found too late (order).** "Delivery" is preselected and requires an address. "Collection near Malmö (no freight)" comes after eight fields, at y≈3730 on 390. Until then her total says "before freight".
Fix: put the choice above the totals, with neither option preselected; require a choice.
EN: "How do you get the pieces?" "Collect near Malmö, 0 kr" / "Delivery, freight in the quote"
SV: "Hur får ni möblerna?" "Hämta nära Malmö, 0 kr" / "Leverans, frakt i offerten"

**6. The form is written for public buyers (order).** It shows "Your reference or PO number", "Public sector: choose E-invoice (Peppol)…", "Supplier portal" and "Also send the quote and drawings to". It also requires two addresses, "Email address for invoices" and "Email".
Fix: with PDF selected, show company, name and email. Fold the rest.
EN: "Send the invoice to the same email" (ticked); fold: "Reference, PO number or e-invoice"
SV: "Skicka fakturan till samma e-postadress"; "Referens, inköpsordernummer eller e-faktura"

**7. The cheaper version is not shown for the whole order.** "Lowest price for this size: unfinished…" is per piece only. By the site's formula her order is 24 750 kr oiled, 22 950 kr unfinished.
Fix: one calculated line below the total, with undo.
EN: "All pieces unfinished: 22 950 kr, 1 800 kr less. Change"
SV: "Alla möbler obehandlade: 22 950 kr, 1 800 kr lägre. Ändra"
Also, "Design a riser" under Shops opens an *unfinished* riser (code: `f=raw`). Open it in clear oil, the default elsewhere.

**8. The first screen is not for her (landing).** "A better standard for exhibitions." sits beside a library corner with wall shelves and poufs Sockel does not sell. The Shops tab is at y≈2850 on 390, and Galleries opens first. Check that `hero.jpg` is an own render.
Fix: hero render of risers, cube and podium; link under the CTA to `#shops`.
EN: "Display furniture for shops, galleries and exhibitions." / "For shops: counter, shelf and window"
SV: "Displaymöbler för butiker, gallerier och utställningar." / "För butiker: disk, hylla och skyltfönster"

**Also**
- The cube opens 350 mm deep (code), not 400. Default to 400, or label it "400 × 350 × 400".
- Swedish still says "du/din": "Designa din", "Behöver du ett mått", "Din förfrågan".

## 2. Cut list

1. "+ Add your own number or mark" and "Give each piece its own number": one fold per order.
2. "Drawing (SVG)" per line, "All drawings for CAD (DXF)", "More files": one "Files" fold.
3. "Drawing (SVG)" and "CAD (DXF)" pills over the 3D view.
4. "Not the buyer? Copy the link…": duplicates "Is someone else placing the order?".
5. Grey weight and handling paragraphs: keep "About 50 kg in all. Largest piece 400 × 400 × 1000 mm." / "Cirka 50 kg totalt. Största möbeln 400 × 400 × 1000 mm." Move the load sentence, unabridged, to the load field.
6. "Latest delivery day, or delivery on an exact day": hide when collecting.
7. "Production time": merge with the date question.
8. "How ordering works for institutions": fold on desktop.

## 3. The `?answer` page

**Show first, read-only:** quote number, valid-until date, lines, total excl. and incl. VAT, "Collection: 0 kr", collection place and week, ready date, payment days, permitted deviation, drawings readable on a phone, seller details. If a value is missing, disable approval and say why.

**Fields:** name (required), email (prefilled), invoice email (prefilled, editable), message (optional).

**Choices, none preselected:**
- EN "Approve the quote and drawings: 24 750 kr excl. VAT" / SV "Godkänn offert och ritningar: 24 750 kr exkl. moms"
- EN "Approve without the options I untick" / SV "Godkänn utan de tillval som avmarkeras". Show each option's price and recalculate live. Hide this choice when there are no priced options, as in her order.
- EN "Decline, at no cost" / SV "Tacka nej, utan kostnad". Reason optional.

Add a text link, "Ask for a change first" / "Be om en ändring först".

**Beside the button:** EN "Approval is binding. Production starts from these drawings. The invoice comes after collection." / SV "Godkännandet är bindande. Tillverkningen utgår från dessa ritningar. Fakturan kommer efter hämtningen."

**Confirmations**
- Approved. EN: "Quote [number] approved on [date] by [name]: [total] excl. VAT. Next: we tell you when the pieces are ready and agree a collection time. The PDF invoice goes to [email] after collection." SV: "Offert [nummer] godkändes [datum] av [namn]: [summa] exkl. moms. Nästa steg: vi meddelar när möblerna är klara och bokar en hämtningstid. PDF-fakturan skickas till [e-post] efter hämtningen."
- Without options: add EN "Not included: [options]." SV "Ingår inte: [tillval]."
- Declined. EN: "Quote [number] declined. Nothing will be built or invoiced." SV: "Offert [nummer] är avböjd. Inget tillverkas eller faktureras."

Offer "Save a copy" / "Spara en kopia". Do not promise an email unless one is sent. On failure, keep the input and say that nothing was registered.

## 4. Accessibility and phone width

1. **Contrast.** "(position number, room or name)", order 390, y≈490: #6b6b6b at 75% opacity is about 3.2:1; small text needs 4.5:1. Remove the opacity. Unselected buttons have #e4e4e4 borders, about 1.3:1.
2. **Tap targets.** Order − / + are 34×34 px (y≈575). EN/SV is about 25 px high (y≈35). "Drawing (SVG)" and "Remove" are bare text lines (y≈610), with Remove beside a download. Make them 44 px high and separate Remove.
3. **Labels and state.** Code: product tabs, thickness and person-for-scale buttons show selection by colour only; add `aria-pressed`. "Who is ordering?" and "Delivery or collection" button groups lack a group label. Form inputs are 15 px, which makes iPhone Safari zoom on focus; use 16 px.
