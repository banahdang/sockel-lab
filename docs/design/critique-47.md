# Critique 47: student, degree show in May, own money, phone

Basis: static screenshots only. Collapsed sections, error states, the state after a date is entered and the page after sending were not visible. Positions on the 390 order page are y-pixels in 04-order-full-390.png (page is 4312 px long).

## 1. Where this student stalls (ranked by effect on finishing)

**1. The real total is unknown, and the way to a known total is a small link.**
- Where: 04-order-full-390, freight row (y ~840) and "Delivery or collection" (y ~2400). "Delivery" is preselected. "Show the total for collection near Malmö too" is a checkbox under the address box.
- Why: "5 313 kr + unknown" is not a budget. Collection is the only route with a total she can know today, and asking for both prices is the safest choice. Both are buried.
- Fix: three equal choices, and delete the checkbox:
  - "Deliver to me: freight priced in the quote"
  - "Collect near Malmö: 5 313 kr, no freight"
  - "Not sure: quote both"
- Under them: "You see the full total before you approve. If freight is too much, say no. It costs nothing."
- For private buyers with no choice made, preselect "Not sure: quote both".

**2. "Will it be ready for my show?" is answered too late.**
- Where: 04-order-full-390. The date field is at y ~3120, after name, address, carry-in and receiving hours. The box at y ~950 answers another question: "Not before 31 January 2027".
- Why: she knows one thing, her opening day in May. If that fails, the rest of the form is wasted effort. 02-students promises that the date gives "the last day to approve", but she cannot find where.
- Fix: put the date field inside the timing box in the summary, and remove it from the form. Label: "When does your show open?" Empty state: "About 5 weeks from approved drawings, plus delivery." Filled state: "Approve the drawings by [date]. This is a plan; the quote confirms it." Add the choice "I don't know the date yet".

**3. Nothing says when the quote comes.**
- Where: 04-order-full-390, "What happens next" (y ~3680), step 1: "We send a written quote with freight and dates."
- Why: with a fixed opening day, silence after sending is the likeliest reason to go looking for an e-mail address. The footnote then says there is none.
- Fix: the owner must decide a reply time; do not invent one. Then: "1. We e-mail you a quote within [n] working days." Until it is decided: "1. We e-mail you a quote with freight and dates. You do nothing until then."

**4. The cancellation message ends on the frightening half.**
- Where: 04-order-full-390, private box (y ~1870-2130) and the mandatory bold checkbox above Send (y ~3950).
- Why: the last thing read before Send is "cannot be returned". "The quote states any exception", twice, makes her wonder whether this plinth is one. The expanded landing text (02-students-1280) says unchanged suggested sizes may differ. Her 300 × 300 × 900 is offered by the site itself, yet it is not among the "Common sizes" (03-config-1280). She cannot tell which rule applies.
- Fix: decide whether 300 × 300 × 900 is a suggested size and show the matching text only. Checkbox: "I can cancel free until I approve the drawings. After that, made-to-measure pieces cannot be returned." Move the exception into "All terms for private buyers". Have the final wording legally checked.
- If the law allows it, ask for this tick at approval, not at the quote request. Sending binds her to nothing.

**5. Before the form there is a wall of things meant for someone else.**
- Where: 04-order-full-390, y ~480-1660: seven product links, VAT switch, weight, load note, order sheet, PDF, CAD, more files, terms. The form starts at y ~1675.
- Why: over a third of the page is spent before the first question. "Order sheet for approval", "for whoever has to say yes" and "CAD" tell her this is a procurement tool. The sticky "Fill in your details" helps, but only if she trusts it to skip nothing important.
- Fix for Private: item, total, date box, form. Put all files in one closed row after Send: "Save or print this order".

**6. A quote request asks for full delivery logistics.**
- Where: 04-order-full-390, y ~2540-3050: full address, three carry-in levels, a free-text field for receiving hours.
- Why: she may not know the drop-off point in January for a show in May. The help text says freight is quoted from the postcode, so a full address looks like commitment.
- Fix: ask for "Postcode" only (numeric keypad), with "Street address comes later, when you approve." This needs an address step on the approval page. Keep carry-in as one closed row: "To the street door (standard). Change". Replace the free text with "Weekdays, daytime" / "Contact me to agree a time", also asked at approval.

**7. The configurator does not tell her she is already finished.**
- Where: 03-config-390. The size and price are right, but the scene, logo row and seven product types fill the screen. 03-config-full-390 then runs through thickness, sets, object height and nesting rules.
- Why: a first-timer will scroll about 2 000 px looking for a required step. There is none.
- Fix: for the private link, one line under "Podium": "Ready to order: 300 × 300 × 900 mm, 18 mm, unfinished. Change anything below, or add it now." Collapse the product types to "Podium. Change type".

**8. The first price she sees leaves out delivery.**
- Where: 01-landing-390, link under the button: "5 313 kr incl. VAT". 03-config-390, sticky bar: "Estimated price, incl. 25% VAT". "Delivery not included" first appears in small grey text at the bottom of 03-config-full-390.
- Why: finding the extra cost on the order page feels like a trick, and she leaves there.
- Fix: landing: "Paying yourself? A 300 × 300 × 900 mm plinth is 5 313 kr incl. VAT. Collect it, or add delivery →". Sticky bar: "Incl. VAT, before delivery".

**9. Load is a dead end that asks for typing.**
- Where: 03-config-full-390 (below the price) and 04-order-full-390 (y ~1080-1140): "Not load tested yet... The answer can be no. Go to that field".
- Why: a student with a light ceramic reads a warning that may not concern her; one with a cast concrete piece has to hunt in "More choices".
- Fix: one picker in the form, "What goes on it?": "Light, I can lift it with one hand" / "Heavy: about [__] kg" / "Don't know yet". Show the no-test text only after "Heavy" or "Don't know yet". Do not imply that "Light" is approved: "We have no load figure yet. The quote confirms."

**10. "No e-mail address or phone number" is the last thing on the page.**
- Where: 04-order-full-390, below Send (y ~4180).
- Why: honest, but it reads as "nobody is there" at the moment of sending. "Questions? Write them under Notes" also sends her back up.
- Fix: put it at Notes: "Questions? Write them here. The quote answers each one." Below Send: "The seller's name and contact details are in the quote, before you approve anything." Add tappable questions above Notes: "Can I pay in parts?" / "Can it arrive earlier?" / "Can I collect it?"

Small bug: 04-order-full-1280 shows "Unit price 5 312,50 kr" beside "5 313 kr". Two plinths will be 10 625, not 2 × 5 313. Show one rounding rule for private buyers.

## 2. Cut list (Private only)

1. All file buttons and their explanation on the order page: order sheet, PDF, CAD, SVG, spreadsheet. One closed row after Send.
2. The excl./incl. VAT switch, on both pages. Show "of which VAT 1 063 kr".
3. The seven "Add another piece" links. The quantity stepper covers "one or two plinths"; the header link covers the rest.
4. "Production time: Usual / Faster if possible". Show it only when the date entered is too tight. In December for May it only raises a cost question.
5. Configurator reading matter: nesting rule, sets explanation, Drawing (SVG) and CAD (DXF) chips on the phone. Fold away.

## 3. Keep

1. **The private-buyer link under the main button** (01-landing-390). It gives exact size and price incl. VAT, and carries "Private", 18 mm and unfinished through to the order page. Best shortcut on the site.
2. **"Sending the request does not bind you to buy"** with its three steps, directly above Send. Also "Nothing is built or charged before that". These answer her biggest fear in plain words.
3. **The sticky bars**: price, quantity and "Add to order" in the configurator; total and "Fill in your details" on the order page. Price and next step are always in reach. Few required fields and pay-after-delivery also earn trust; keep both.
