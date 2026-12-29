# Critique 56: architecture office, Malmö

Basis: the ten static screenshots. Closed accordions, opened files and off-screen content were not seen. y = pixels from the top of the PNG.

## 1. Problems, most harmful first

1. **No visible way to share the order before sending.** order-1280-en, files area y 2045-2230; order-390-sv, same block. The page says "This order was opened from a link", yet no copy-link control is visible. It first appears on sent-1280-en (y 540), after the colleague or client should have looked.
   *Fix:* put "Copy a link to this order" beside "Order sheet for approval", with "Carries pieces, marks and choices, not your contact details."

2. **The answer page contradicts itself after "collect" is picked.** answer-two-1280-en y 524-848; answer-two-390-sv y 444-868. The bold "Quote total" is still 28 450 kr (delivery), while the box below says "the lower total applies". It also says "Paid by invoice after **delivery**". The button (y 2130) names no amount. On a binding order, that prompts a question.
   *Fix:* before a choice, show both totals with equal weight. After it, show "You approve: 27 250 kr excl. VAT, collection near Malmö". Change to "after collection". Button: "Approve 27 250 kr excl. VAT".

3. **"If approved in time" gives no deadline.** answer-two-1280-en y 757. "Valid until 2027-01-18" is in a different box, and nothing says whether that is the approval date that keeps 12 February.
   *Fix:* "Ready to collect 2027-02-12 if you approve by [date]", using a date from the quote. If the quote has none, say "The quote file states the approval date for this". Show the matching date under each delivery/collect option.

4. **The date section makes one decision feel like four.** order-1280-en, right column y 1800-2640; order-390-sv, same section. Opening date, latest day, exact day, an orange warning, then the two useful chips ("A week before", "Two weeks before"), which come *after* the field they answer. The opening date also appears in the left column (y 1793). "Approved by 22 February" there becomes "before 22 February" on the right, and that date puts the pieces out of the workshop on opening day.
   *Fix:* order it as opening date, then chips plus "Another day", then one result line. Make the left date read-only with "Change". Use "before" everywhere.

5. **Own piece numbers are hard to find on the phone and ambiguous on the laptop.** order-390-sv y 280-1000 shows only "Detaljer och ritning"; nothing mentions marks. On order-1280-en (y 757 and 820) "Add your own number or mark" and "Give each piece its own number" look like rivals.
   *Fix:* on mobile, show "+ Egen märkning" on the card. On desktop, use one entry, "Your piece number", then for quantities above 1 a choice: "Same for all 3" / "One each".

6. **The approval document and CAD file are buried.** order-1280-en y 2045-2230, below grey notes on weight and load. "Order sheet for approval" and "Print or save as PDF" look equal, and only the first is explained. Each line offers only SVG, although the configurator offers DXF. On sent-1280-en the prominent "keep a copy" link (y 484) is a .txt; the order sheet is the last of three buttons (y 2220).
   *Fix:* group under a heading "Files for approval and CAD", directly after the totals: order sheet first, DXF second, page print moved to "More files". Add DXF per line. On the sent page, make the order sheet the first "keep a copy" action.

7. **The VAT basis changes between pages.** Landing: "5 313 kr incl. VAT" (landing-1280-en y 774). Configurator: "7 300 kr excl. VAT" (config-1280-en y 865), with the common-size prices unlabelled. On order-390-sv, line prices have no VAT label and the toggle comes only after all lines. A company comparing sums can be 25% off.
   *Fix:* show both prices on the landing example (about 4 250 kr excl., derived from 25% VAT). Label "Common sizes, excl. VAT". Put the toggle above the first order line.

8. **The approver cannot see what is being approved.** answer-two-1280-en y 693: "8 pieces, as listed in the quote", with no names, sizes or marks.
   *Fix:* list "1 table, 3 podiums, 4 risers" with sizes and marks if the link can carry them. Otherwise name the attachment to open.

## 2. Keep

- **Configurator:** exact millimetre inputs beside sliders, live price, person for scale, and SVG/DXF at the top.
- **Order choices:** "Not sure: quote both", preselected standards, invoice method, copy recipients.
- **Honesty and exits:** "in the quote", "not load tested yet", the non-binding three steps before Send, and "Change" / "Withdraw" after sending.

## 3. Visually broken or untidy

- **sent-1280-en, answer-two-1280-en, y 70:** the header rule stops at x 760 and x 640, though the header continues to the right edge. It is full width on order-1280-en.
- **order-1280-en, y 1590-2015:** left-aligned, right-aligned and indented blocks alternate. Left-align all of it.
- **order-1280-en, y 2300-3693:** the left column is empty while the form continues. Make a compact summary (total, date, files) sticky.
- **Uneven line spacing where a paragraph contains a link:** sent-390-sv y 414-770, sent-1280-en y 454-650, order-1280-en y 757-786. Put links on their own line.
- **config-390-sv, y 319-377:** "CAD (DXF)" wraps to a second row with a stray indent. Give the size its own row.
- **answer-two, both sizes:** "optional" sits on its own line under labels; the order form has it inline.
- **Date fields:** mm/dd/yyyy even on Swedish pages, probably the capture browser's locale. "01/08/2027" is ambiguous, so echo "8 January 2027" beneath.
- **Contrast:** the grey text I sampled measures 4.6:1 or better. No overlapping text found.
- **landing-1280-en, landing-390-sv:** visually fine. Consider naming architects and CAD files in the intro.
