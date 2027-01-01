# Critique 68: technician at a municipal konsthall

Case: 6 podiums 400×400×1000, 2 benches, 1 cabinet. Opening Sat 20 March 2027, today 1 January 2027.
File names are in `w68/`; y = pixels from the top of that tile. I also looked at `order-390-sv.png` (the page as it opens at 390). I saw screenshots only: not the order sheet itself, the sent state or error states.

## Short answers to the persona's questions
1. **In time?** The data for an answer is there, but it is worded as a "no" (problem 1).
2. **40 kg on a podium?** Honest, but the question is hidden and asked too late (problem 2).
3. **What do I give my manager?** A sheet exists, but not which of the two approvals it is for (problem 4).

## Problems, most harmful first

### 1. The timing answer reads as "too late" when there is time
- **Where:** `order-filled-1280-en-t1.png`, left, y 385–590; `order-filled-390-sv-t1.png`, y 0–190.
- **Experience:** The box says "Not before 5 February" (earliest the pieces can leave the workshop). Just below: "Approving the drawings on 5 February 2027 would be too late" (latest approval). Same date, two opposite meanings. A skimming reader takes away "too late", although five weeks remain for quote, approval and freight.
- **Fix:** Once a date is typed, replace the grey box with one verdict. Lead with the conclusion, then the one action.
  - EN: **"There is room, if you approve the drawings before 5 February."** "Counted back from Fri 12 March with about 5 weeks in the workshop. The carrier's days come off that too, so approve as early as you can. The quote gives the last day."
  - SV: **"Det finns utrymme, om ni godkänner ritningarna före den 5 februari."** "Räknat bakåt från fre 12 mars med cirka 5 veckor i verkstaden. Även fraktdagarna ska rymmas, så godkänn så tidigt ni kan. Offerten anger sista dagen."
  - If the latest approval date is near or past, lead with "Tight: …" / "Snävt: …" or "Not with the usual production time." / "Inte med vanlig produktionstid." and put the "Faster if possible" choice right there.

### 2. "Can it carry 40 kg?" is hidden and asked in the wrong place (open point b: agree)
- **Where:** `conf-390-sv-t1.png`, y 617–672; `order-filled-1280-en-t1.png`, left, y 735–765 (small grey, right-aligned); field in `order-filled-1280-en-t2.png`, right, y 885, normally inside closed "More choices", between adjustable feet and grain matching.
- **Experience:** This can stop the purchase, yet it is filed with the cosmetic options. The configurator sends me to another page, which sends me to a closed group. "The answer can be no" leaves me without a next step.
- **Fix:**
  - **Configurator:** put the weight next to "Föremålets höjd (valfritt)" (`conf-390-sv-t0.png`, y 1280), where I am already describing the object. Carry it to the order line. EN "Object's weight (optional) … kg" / SV "Föremålets vikt (valfritt) … kg".
  - **Order page:** show the same value on the podium and bench lines, next to "+ Add a label". EN "+ Something heavy on it? Give the weight" / SV "+ Ska något tungt stå på den? Ange vikten". After entry: EN "Heaviest object: 40 kg. The quote answers yes or no." / SV "Tyngsta föremål: 40 kg. Offerten svarar ja eller nej."
  - **Once a weight is given, one follow-up.** EN "If the standard build is not enough: [Quote a stronger build] [Just tell me]" / SV "Om standardutförandet inte räcker: [Offerera ett starkare utförande] [Meddela mig bara]".
  - Remove the field from "More choices" and the grey paragraph by the total. Keep "No load test has been done, so we give no figure in kg." as the hint.

### 3. One date question exists twice, with a third date behind it (open point a: agree)
- **Where:** `order-filled-1280-en-t1.png`, left, y 510, and right, y 475–830; `order-filled-390-sv-t1.png`, y 77, and again in `t3`, y 715–1230.
- **Experience:** I typed the opening date by the total, then meet it again in the form with a second date in a box titled "Day the installation starts (latest delivery day), or delivery on an exact day": three ideas in one heading. The left side then says "You want the pieces by 12 March" beside a field showing 20 March. "Not an answer yet…" feels like a penalty for answering.
- **Fix:** One date, one place, and an immediate answer.
  1. Field: EN "Which date matters?" / SV "Vilket datum gäller?"
  2. Two buttons under it: EN "It is the opening" / "It is the last day we can receive" · SV "Det är öppningen" / "Det är sista dagen vi kan ta emot". Preselect the opening.
  3. If opening, assume a week and say so, never "Not an answer yet". EN "We count on the pieces being with you by Fri 12 March, a week before. [Same week] [2 weeks before] [Other day]" / SV "Vi räknar med att möblerna är hos er senast fre 12 mars, en vecka före. [Samma vecka] [2 veckor före] [Annan dag]".
  4. "Must arrive on exactly that day" becomes a plain checkbox below, outside any box.
  - Put the editable control at the **top of the form** and remove the one in the order summary. By the total show only the result: EN "With you by Fri 12 March · Change" / SV "Hos er senast fre 12 mars · Ändra". At 390 this also takes a block out of the summary.

### 4. Two approvals are mixed up, so I don't know what to hand my manager
- **Where:** `order-filled-1280-en-t1.png`, left, y 1230–1275, and right, y 1320–1408; `order-filled-1280-en-t3.png`, y 135–165.
- **Experience:** The sheet is "for approval … before the request is sent", yet sending is free and the price lacks freight. A manager approves an amount, so they need the quote. Elsewhere a copy can go to "the manager who approves", followed by "Only the person ordering can approve". Is the manager approving or not?
- **Fix:** Name the two moments at the send button, and move the copy-to field there from "For larger organisations".
  - EN: **"Does a manager have to approve?"** "**Now:** [Order sheet (PDF)], estimated price without freight. **With the quote:** final price with freight. Send a copy to: [e-mail, optional]. Your manager decides internally; you then press approve."
  - SV: **"Måste en chef godkänna?"** "**Nu:** [Beställningsblad (PDF)], uppskattat pris utan frakt. **Med offerten:** slutligt pris med frakt. Skicka kopia till: [e-post, valfritt]. Chefen beslutar internt, sedan trycker ni på godkänn."
  - Rename the button EN "Order sheet for your manager (PDF)" / SV "Beställningsblad till chefen (PDF)". Keep one prominent button, at the end of the form, where the sheet has the dates and reference.

### 5. The quote deadline that decides everything is hidden
- **Where:** `order-filled-1280-en-t1.png`, right, y 1433 to `t2`, y 50, in the normally closed "For larger organisations and special cases".
- **Experience:** My date depends on when I can approve, which depends on when the quote arrives. The page says "First comes the quote" but not that I may state when I need it.
- **Fix:** Move "Quote wanted by" directly under the timing verdict, still optional.
  - EN: "When do you need the quote, to have time to decide before 5 February? (optional) Your wish, not a promised day."
  - SV: "När behöver ni offerten för att hinna besluta före den 5 februari? (valfritt) Ert önskemål, inget utlovat datum."

### 6. The invoice part starts wrong for a municipality and the reference comes too late
- **Where:** `order-1280-en.png` as it opens (right column: "PDF by email" selected, reference only in the closed group); `order-filled-1280-en-t0.png`, right, y 403–505 and 689–880.
- **Experience:** The default is the one option the hint says my sector normally does not accept. The reference code, without which my invoice gets returned, is invisible until something makes it appear, and then *above* the invoice choice, where I have already scrolled past. The Peppol field has five lines of explanation, then a link that solves it.
- **Fix:**
  - Offer EN "Company / Public sector / Private" · SV "Företag / Offentlig sektor / Privatperson". Public sector preselects E-invoice; the other invoice options stay.
  - Order: organisation number → invoice type → Peppol ID → reference, all together.
  - Label: EN "Reference code for the invoice" / SV "Referenskod till fakturan". Hint: EN "Don't have it yet? Send anyway and give it when you approve the quote." / SV "Saknas den? Skicka ändå och ange den när ni godkänner offerten." (only if the approval page can take it).
  - Prefill 0007:2120000000 in the field, editable: EN "Filled in from your organisation number. Change it if you use a GLN." / SV "Ifyllt från organisationsnumret. Ändra om ni använder GLN."

### 7. At 390 the form begins about 2,450 px down (open point c: partly agree)
- **Where:** `order-390-sv.png`, form starts at about y 2450 of 5653; before it, files, terms and forwarding (`order-filled-390-sv-t1.png` and `t2` to y 437).
- **Experience:** The black bar "Fyll i uppgifter ↓" and the top link already rescue me, so this is less serious than it looks. The harm is what scrolling visitors pass: about nine side topics after the total (unfinished price, weight, flat-pack, load, indicative price, forwarding, sheet, more files, terms).
- **Fix:** At 390 the order is: lines → total with the one-line date result → form → send → "Files, terms and sharing" / "Filer, villkor och delning" as one closed group after the send button. Keep the black bar. Make "Lägg till en möbel till" one link instead of three rows of seven; the header already has the same link.

### 8. The notes under the total are unreadable as a group
- **Where:** `order-filled-1280-en-t1.png`, left, y 240–830; `order-filled-390-sv-t1.png`, y 240–500.
- **Experience:** Grey, small, right-aligned multi-line text with uneven line gaps, between left-aligned items. "Prices are indicative" and "freight is separate" appear here, in the total table, in Terms and above the send button. I skip it all, including the load notice.
- **Fix:** Left-align everything and keep three one-liners; drop the amber box.
  - EN "About 187 kg in all, without packaging" · "Delivered assembled. Flat-packed instead?" · "Prices are indicative; the quote confirms them with freight."
  - SV "Cirka 187 kg totalt, utan emballage" · "Levereras monterade. Platt paket i stället?" · "Priserna är preliminära; offerten bekräftar dem med frakt."
  - Move "All pieces unfinished instead: 43 750 kr" up under the subtotal, as it concerns price.

### 9. The delivery part asks for carrier details before the essentials
- **Where:** `order-filled-1280-en-t0.png`, right, y 1311–1500, to `t1`, y 408; `order-filled-390-sv-t3.png`, y 0–680.
- **Experience:** I must pass the narrowest door in mm and an invoice-address checkbox before the address, the only required field here. The konsthall has a loading dock, and the preselected "street door" means I would carry 187 kg in.
- **Fix:** Address first, then "How far should the carrier bring the pieces?", then the optional items. Show the door width only when a "Carried indoors" option is chosen; otherwise a link: EN "+ Narrow door or lift on the way in?" / SV "+ Smal dörr eller hiss på vägen in?". Move the invoice-address checkbox to the invoice part. State the consequence on the button: EN "To the street door: you carry in" / SV "Till porten: ni bär in själva".

### 10. "What are the benches for?" defaults to an answer nobody wants
- **Where:** `order-filled-1280-en-t1.png`, right, y 1122–1210; `order-filled-390-sv-t3.png`, y 1437–1600.
- **Experience:** "Not decided" is preselected, with a small grey "Left open, the quote does not answer for seating". In a konsthall visitors will sit on them. I miss this and get a quote that is silent on the one thing benches are for.
- **Fix:** Move it to the bench line, with no preselection. EN "Will visitors sit on it? [Yes] [No, objects only] [Not decided]" / SV "Ska besökare sitta på den? [Ja] [Nej, bara föremål] [Inte bestämt]". Left blank, it does not block sending; the check before sending says: EN "Benches: seating not answered, so the quote will not cover it. Answer now" / SV "Bänkar: sittplats är inte besvarad, så offerten tar inte upp det. Svara nu".

## The three open points
| Point | Verdict | Solution |
|---|---|---|
| (a) Date in two places, "Not an answer yet" | Agree | One field plus "opening / last day we can receive", with a stated, changeable one-week assumption (3) and a verdict that leads with the conclusion (1) |
| (b) Weight hidden in "More choices" | Agree, higher priority than (a)'s duplication | Ask beside the object height in the configurator, show it on the order line (2) |
| (c) Form far down at 390 | Partly: the black bar already solves reaching it | Move files, terms and sharing below the send button (7) |

If only three things are done: reword the verdict (1), move the weight question (2), merge the dates (3).

## Works well: do not change
1. **"Common sizes" with prices** (`conf-1280-en-t0.png`, y 365–490): my exact podium is one click away, and typing millimetres works too.
2. **"Left for you to fill in: …" with links**, updated as I type (`order-filled-1280-en-t0.png`, y 296), and the black bar with the total at 390.
3. **The three "What happens next" steps and "does not bind you to buy"** just above the send button, with "invoice after delivery, no advance payment" in Terms.
4. **The honest load statement.** "Not load tested, so we give no figure" is more credible to a technician than a vague "sturdy". Move it, don't soften it.
5. **Quick choice "A week before (Fri 12 March)" and "5 working days between receiving and opening"**: that is how an installation is planned. Keep both in the merged date model.

## Check
- Dates show as mm/dd/yyyy, also in Swedish (`order-filled-390-sv-t1.png`, y 77). This is probably the test browser's locale, not the site. Writing the chosen date in words ("lör 20 mars 2027") next to the field removes the doubt either way.
