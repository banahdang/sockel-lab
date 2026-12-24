# Sockel: critique for the architect who designs but does not buy

Based on the six screenshots plus a read of Order.tsx, Configurator.tsx, cart.ts, drawing.ts and i18n.tsx. Nothing was clicked in a running site. Items marked (code) are not visible in the screenshots. Y positions are approximate, in original image pixels.

## Ranked problems

**1. Three podiums cannot get three schedule numbers (blocker)**
- Where: order-1280 y 757-811; order-390 y 842-913. The podium line has quantity 3 and one "+ Add your own mark".
- Why: M-02, M-03 and M-04 need three lines, and nothing on the page splits a line. Going back and adding the same podium only raises the quantity, unless the existing line is already marked (code: `addToOrder`). The user will type "M-02 to M-04", so labels and drawings no longer identify single pieces, or send an email.
- Fix: on lines with quantity above 1, add a text button beside the mark link that replaces the line with N lines of quantity 1 and opens their mark fields. Keep an existing mark on the first line only.
  - EN: "Give each piece its own number" / SV: "Ge varje möbel ett eget nummer"
  - Also rename the mark link. EN: "+ Add your own number or mark" / SV: "+ Lägg till eget nummer eller egen märkning"
  - Watch out: an order link reads at most 40 lines (code: `orderFromLink`) and drops the rest without a message. Do not offer the split if it would pass 40 lines.

**2. The order link, the step this user came for, is hidden and looks minor**
- Where: order-1280 y 1330, order-390 y 1563: a collapsed row in small text, below Print. The dominant path is the invoice form, starting at y 130 at 1280, which this user should not fill in. "Who is ordering?" has no answer for them.
- Why: the landing page promises "send your client one link" (home-1280 y ~3090), but the order page never says it again in the open. They fill in the client's details, or email to ask.
- Fix: move the existing copy button and one sentence out of the collapsed block, directly under the totals and ready date. Put a one-line pointer above "Who is ordering?".
  - Heading EN: "Is someone else placing the order?" / SV: "Är det någon annan som beställer?"
  - Text EN: "Send them the link. It carries the pieces, your marks and the choices. They fill in the invoice details and send the request." / SV: "Skicka länken. Den innehåller möblerna, era märkningar och valen. Mottagaren fyller i fakturauppgifterna och skickar förfrågan."
  - Button: keep "Copy link to this order" / "Kopiera länk till beställningen".
  - Pointer EN: "Not the buyer? Copy the link instead." / SV: "Är du inte beställaren? Kopiera länken i stället."

**3. DXF is hidden while SVG is shown everywhere, so it looks as if there is no CAD file**
- Where: conf-1280 y 38 (top right) and conf-390 y 363 show only "Drawing (SVG)". DXF is inside the closed "Drawings and specification sheet" (conf-390 y ~2135; below the fold at 1280). Order lines offer only "Drawing (SVG)" (order-1280 y 516 and 811); the DXF for the whole order is in the closed block at y 1330.
- Why: for this user DXF is the main file and SVG is second. Seeing only SVG prompts the email "do you have DWG or DXF?".
- Fix: add a "CAD (DXF)" button beside the SVG button in the 3D view; `downloadDrawing('dxf')` already exists. On the order page, place "All drawings for CAD (DXF)" next to "Print or save as PDF", outside the collapsed block. Rename what remains in the block:
  - EN: "More files: order sheet and drawings (SVG)" / SV: "Fler filer: beställningsblad och ritningar (SVG)"
  - 3D-view button EN: "CAD (DXF)" / SV: "CAD (DXF)"

**4. The architect drops out after the client sends**
- Where: order-1280 form y 750-960 (one contact), next steps y ~3280-3400; order-390 y ~3930.
- Why: the quote and the approval drawings go to the client's email only. The person who can check the drawings never sees them, so forwarding and emailing begin at the most critical step. There is no field for a second recipient.
- Fix: one optional field after Phone, submitted with the form and shown in the request copy. The architect's email should not be put in the link; the client types it.
  - Label EN: "Also send the quote and drawings to" / SV: "Skicka även offert och ritningar till"
  - Hint EN: "For example the architect or designer. Only the person ordering can approve." / SV: "Till exempel arkitekten eller formgivaren. Bara beställaren kan godkänna."
  - The last hint sentence is a business rule: the owner should confirm it. The quote routine must also actually use the address.

**5. "Approve today" gives a date nobody can reach**
- Where: order-1280 y 1074-1095; order-390 y 1235-1275; also in the configurator, conf-390 y ~1940 ("Approved today, that would be about 28 January 2027").
- Why: nothing can be approved today: the client must first send, then the quote and drawings must arrive. No text says how long the quote takes. The architect either writes 28 January in the schedule, which is wrong, or emails to ask.
- Fix: state the condition instead of the impossible action.
  - EN: "About 5 weeks from approved drawings. If the drawings are approved on 24 December 2026, the pieces are ready about 28 January 2027. Delivery time is added." / SV: "Cirka 5 veckor från godkända ritningar. Om ritningarna godkänns den 24 december 2026 är möblerna klara omkring den 28 januari 2027. Leveranstiden tillkommer."
  - For collection, drop the last sentence. Keep "The quote confirms the date." / "Offerten bekräftar datumet."
  - Owner decision: a quote reply time. Once decided, add it to next step 1. Do not publish a number before that.

**6. The budget paper lacks freight and time (code)**
- Where: "Download order sheet" inside the closed block, order-1280 y 1330.
- Why: this is the page the architect attaches to the client's budget. Its totals table has subtotal, VAT, total and weight. Freight appears only in a note, and there is no production time, although the single-piece specification sheet has one. The total can be budgeted as final, and "when?" comes back as an email.
- Fix: add two rows to the sheet's totals.
  - EN: "Freight: not included, stated in the quote" / SV: "Frakt: ingår inte, anges i offerten". For collection EN: "Collection near Malmö: no freight" / SV: "Hämtning nära Malmö: ingen frakt" (exists).
  - EN: "Production time: about 5 weeks from approved drawings" / SV: "Produktionstid: cirka 5 veckor från godkända ritningar"

**7. Some of what the architect enters is lost in the link, and one loss changes the order (code)**
- Where: order-1280 "Cable opening" y ~2495, "Heaviest object" y ~2765, Notes y ~3120.
- Why: if they choose a cable opening and write "M-01" as the piece, the link keeps the opening but not the piece. On the client's screen the field is empty, which means every piece. All four could then be quoted with an opening. The heaviest object is also lost, and the hint does not name either field: it lists only contact details, address and notes.
- Fix: carry `cablePieces` (cleaned, max 80 characters, URL-encoded) and the heaviest-object number in the `c=` part. Encode "." and "~" too, because the parser splits on them. Until then, correct the hint:
  - EN: "Not in the link: contact details, address, receiving hours, notes, the heaviest object, and which pieces get a cable opening." / SV: "Följer inte med i länken: kontaktuppgifter, adress, mottagningstider, meddelande, tyngsta föremål och vilka möbler som får kabelöppning."

**8. Correcting a size from the order creates a duplicate (code)**
- Where: "View in 3D", order-1280 y 516 and 811; order-390 y 525 and 913.
- Why: plans change. The only way back to the sizes is "View in 3D". After a change, "Add to order" adds a second line and the old one stays, without its number moved over. The client may receive 5 pieces instead of 4.
- Fix: pass the line index in the link and show "Update the order" in the configurator, replacing that line and keeping its mark and quantity.
  - Link EN: "Change size or finish" / SV: "Ändra mått eller yta"
  - Button EN: "Update the order" / SV: "Uppdatera beställningen"
  - Cheap stopgap, a hint in the configurator when opened from the order. EN: "Adding a changed piece makes a new line. Remove the old one in the order." / SV: "En ändrad möbel läggs till som en ny rad. Ta bort den gamla i beställningen."

## Phone width (390)
- The line price (order-390 y 591 and 979) sits below Remove, last in the block and far from the name. Put it on the name row, as at 1280.
- "Add your own mark" and its grey hint wrap with a wide gap (y 454-483 and 842-871). Put the hint on its own line with normal line height, or hide it at 390.
- The client opening the link on a phone scrolls about 1700 px before the form, and nothing at the top says a form follows. Add an anchor under the "opened from a link" line. EN: "Go to the order form" / SV: "Gå till beställningsformuläret".

## Most effect for least code
1. **No. 2 with the DXF button from no. 3:** move two existing buttons out of the collapsed block, add three short texts and one DXF button in the 3D view. No new logic.
2. **No. 1:** one button and one small list function. It removes the only hard blocker.
3. **No. 5:** a text change only, and it stops a wrong date reaching the client's schedule.

Do no. 7 next: it is less visible, but it is the only one that can silently change what is ordered.
