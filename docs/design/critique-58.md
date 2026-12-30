# Critique 58: municipal art hall technician, 9 pieces, opening in about three months

Read: all eight screenshots, all legible. y = pixels from the top of the full-page PNG.
Limits: config-1280 shows only the first 844 px. Collapsed sections, the approval sheet itself and validation messages are not visible, so they are not judged.
The order-page fields are empty in the captures; the sent pages show what one submitted request looks like.

## 1. Problems, most harmful first

1. **The sent page says nothing about dates.** sent-1280 y 1160-1470; sent-390 y 1250-1610.
   There is no opening date, latest delivery day or "quote wanted by" line, not even "not given". "The quote will answer" lists only freight. The screenshots do not show whether dates were left empty or dropped. Either way the technician cannot see that the opening is at risk, and would e-mail.
   Fix: always print a "Dates" block: "Opening: [date] / Latest delivery: [date] / Quote wanted by: [date]". For empties: "No date given. Add one" linked to Change the request. Add "Production and delivery dates" to "The quote will answer".

2. **A public body can send the invoice choice that the page itself says is not accepted.** order-1280 y 476-612; order-390 y 3027-3180; result on sent-1280 y 1218.
   The hint says public sector should choose E-invoice and that PDF is normally refused, yet PDF is preselected. The request for "Exempelstads konsthall" went through as "PDF by email" with no remark. By the page's own words the invoice is likely to be refused and the technician must write.
   Fix: preselect nothing for "Company or organisation" and require one click, with "Not sure: ask me in the quote" as a choice. Repeat on the sent page: "Invoice: PDF by email. Public sector? Change to e-invoice".

3. **Bench seating is left unanswered by default, and disappears after sending.** order-1280 y 2657-2744; order-390 y 5121-5277; absent on sent-1280 y 1286-1470.
   "Not decided" is preselected and small grey text says the quote then does not cover seating. The landing page calls the bench a "Seat" (landing-1280 y 1279). The sent page mentions neither the choice nor the gap, so two benches may arrive that visitors may not use.
   Fix: put the question on the bench row in the order list, with nothing preselected. If left open, print on the sent page: "Benches: use not decided. The quote does not answer for seating. Change".

4. **The approval document is offered before the details it should contain.** order-390 y 2228-2340 (form starts at y 2664); order-1280 y 2397-2470 (left column, while the form runs to y 3315).
   It promises "the dates you filled in", but on the phone nothing except one date can be filled in by then. The manager could get a sheet without organisation, reference, delivery address or dates.
   Fix: repeat the button directly above "Send request for a quote": "Need approval first? Get the order sheet with what you filled in". At the upper place add "Fill in the form first to include reference, address and dates".

5. **No way to reach anyone, and no word on when the quote comes.** order-1280 y 3400-3455; sent-1280 y 454-484 and y 1530-1720; sent-390 y 414-464.
   The order page admits there is no e-mail or phone until the quote. The sent page says no automatic e-mail comes, but not how long to wait or what to do if nothing arrives.
   Fix: if no reply time is decided, say so: "We cannot promise a day for the quote yet." Echo the wished day if given. Add "A question now? Use Change the request and write it under Notes", because the sent page drops that advice.

6. **The loading dock is not a choice.** order-1280 y 1453-1580; order-390 y 4041-4240; sent-1280 y 1362.
   The selected button says "To the street door (standard)"; the dock is only in grey help text. The sent page then states "Unloaded at the street door" under an address containing "Lastkajen". The technician must ask which is true.
   Fix: split it into "Loading dock" and "Street door", or relabel "Street door or loading dock (standard)". Use the same words on the sent page.

7. **The date is asked twice and the timing facts are scattered.** order-1280 y 2081-2225 (left) and y 1787-2340 (right); order-390 y 1840-2010 and y 4460-4770.
   "Opening or date needed" and "Opening date or date needed" are two fields; nothing says they are the same one. The useful sentence (about 5 weeks, not before 3 February 2027) is far from the form's date field.
   Fix: keep one field, in the form, with that sentence directly below it. On the left show only "Opening: not given. Add date". After a date is chosen, show the latest day to approve the drawings.

8. **The sent page is a poor record for the manager.** sent-1280 y 780-1470; sent-390 y 875-1610.
   Only "51 000 kr excl. VAT" is shown, although the order page had VAT and 63 750 kr incl. VAT. A missing PO/reference is not mentioned. The approval sheet is a plain link at y 524, the same weight as the .txt, and repeated as a button only at y 1998.
   Fix: print excl. VAT, VAT and incl. VAT, "before freight". Print "Your reference: not given. Add". Make the approval sheet the one black button at the top, in place of "Back to start" (y 2174).

## 2. Keep

- Non-binding wording and the three steps directly above the send button (order-1280 y 3020-3190).
- Plain limits: no load test, "the answer can be no", floor plinth not a stage or step (order-1280 y 1527, y 2283).
- Second recipient for the quote, naming the manager and who may approve (order-1280 y 911-1000).
- "Change the request" and "Withdraw the request" with their consequences, high on the sent page (sent-1280 y 658-734).

## 3. Broken or untidy

- sent-1280 y 70: the header rule stops at about x 760; the right 40 % of the page is blank all the way down.
- sent-390 y 490: a lone full stop sits on its own line after "Ladda ner en kopia (.txt)". sent-1280 y 484: dangling "·" at line end.
- sent-1280 y 440-690, sent-390 y 405-840: uneven line spacing inside paragraphs wherever a link is inline; help text switches between small and body size.
- order-1280 y 290-400 and y 648-760: the 400x400x1000 and 600x600x800 podiums have pixel-identical thumbnails; same on order-390 y 290 and y 540. Looks like a wrong size.
- order-1280 y 2238-2320, order-390 y 2010-2135: right-aligned grey paragraphs with ragged left edges and a gap before the last line. Left-align.
- order-1280 y 1947-1990, order-390 y 1662-1731: freight links wrap with a trailing "·" and a large gap.
- order-1280 y 253-263: the "opened from a link" note almost touches the rule below. Same on order-390 y 251-260.
- order-1280 y 2436-2445, order-390 y 2284-2293: help text is tight under the approval button.
- order-1280 y 2650-3521: empty left column next to the longest part of the form; the total is out of sight there.
- order-1280 y 680: contact name, e-mail and phone follow the invoice choices with no heading; the checkbox at y 634 refers to an e-mail not yet asked for. Add "Contact" and move it above the invoice block.
- order-390 y 4528, 4868 and y 1985: dates show mm/dd/yyyy on the Swedish page. Probably the capture browser's locale; check with a Swedish one.
- Unselected choice buttons have a very faint outline (order-1280 y 151, sent-1280 y 1040): measured 1.27:1 on white, while grey text measures 5.1-5.3:1 and is fine.
- config-390 y 318-376: the size label and drawing chips cover the foot of the plinth, and "CAD (DXF)" wraps to an offset second row.
- landing-390 y 3096-3135 and y 3666-3715: collapsed headings sit tight on the next heading; y 3553: "Be om ett ytprov först" is indented out of line.
- landing-1280 y 1770-2170: the seventh product card stands alone in a three-column row.
- Black bars across order-390 y 792-843 and the bar on config-390 y 727-843 cover content; most likely sticky bars caught by full-page capture, not a defect.
