# Critique 38: exhibition technician at a municipal konsthall

Order walked: 6 podiums 400×400×1000, 2 benches 1500×400×450, 1 table 1800×900×750, clear oil, delivered.

Evidence: "seen" = visible in the screenshots. "code" = read in the source. Nothing was clicked; the sent page, the print output and the order sheet were judged from code only. y values are approximate, on the full-page PNGs.

Note: the brief says "clear lacquer". The site offers clear **oil** and stains, no lacquer. The configurator's `finishNote` (Configurator.tsx 334) covers paint but not lacquer. One added sentence is in "Small extras".

## Ranked problems

### 1. An opening date is accepted even when the pieces cannot arrive in time
**Where:** order-1280 right column, "When do you need it?" y 1725–2160; order-390 y 4280–4460. Code: Order.tsx 886–895 and 1627; documents.ts 77–78.

**What happens:** The technician enters only the opening. The page counts back 5 weeks from the opening itself, although the strip on the left (y 1480) says "Delivery time is added". Example from the screenshot date: opening 29 January 2027. `tight` is `needed < earliest`, so it stays false. The page says approval is needed by 25 December 2026 "at the latest", which is the day the pieces leave the workshop on opening day. `manualReasons` does not add "tight" either, so the sent page does not list the date as an open question. On a phone the field that would fix it ("Latest day you can receive the pieces") is folded.

**Why it matters:** It is the one mistake here that can cost an exhibition. A careful technician will write to ask "is that at your door or ours?".

**Fix (no new lead-time value):**
- When `handover === 'deliver'`, `deadline` is set and `receiveBy` is empty, open the `date-more` block and show, in the `warn` style:
  - EN: "This counts to the day the pieces leave the workshop. Delivery and installation come after that. Fill in the latest day you can receive the pieces, so the quote plans for your door and not for the opening."
  - SV: "Det här räknas till dagen då möblerna lämnar verkstaden. Leverans och installation kommer efter det. Fyll i sista dag ni kan ta emot möblerna, så planerar offerten för mottagandet och inte för öppningen."
- Replace the approval line for deliveries:
  - EN: "With about 5 weeks of production, the drawings must be approved before {date}. How many days before depends on the delivery time, which the quote gives."
  - SV: "Med cirka 5 veckors tillverkning måste ritningarna godkännas före den {date}. Hur många dagar före beror på leveranstiden, som anges i offerten."
- For deliveries make the comparison `needed <= isoDate(earliest)`, in both `tight` and `manualReasons`. That catches only the same-day case; the warning covers the rest.

### 2. The document for the manager is folded away, and neither document names the extras
**Where:** order-1280 left, y 1935–2025. "Print or save as PDF" and "All drawings for CAD (DXF)" are prominent; the order sheet sits inside "More files". Code: Order.tsx 739–799, 1370–1388, 1407–1423.

**What happens:** The order sheet is the right attachment for a purchase request: lines, totals, terms, drawings, link. The visible PDF button prints a summary without drawings. Neither lists carry-in, exact-day delivery, faster production, rounded edges or a sample. The print does name matching, cable opening and feet. The order sheet names none of them. The totals table has the same gap: pick "Carried indoors" and nothing in the sum changes.

**Why it matters:** The manager approves 61 625 kr "before freight", then the quote arrives with more lines. A second approval round, and e-mail about what was included.

**Fix:**
- Swap positions: order sheet as the first button, DXF into the fold.
  - EN "Order sheet for approval (with drawings)" / SV "Beställningsblad för godkännande (med ritningar)"
  - Fold title: EN "More files: drawings for CAD (DXF) and SVG" / SV "Fler filer: ritningar för CAD (DXF) och SVG"
- Below the freight row, on the page and in the sheet totals, add one row when any priced option is chosen. `reasonsFor()` and `pricedReasons` already know which.
  - EN "Also priced in the quote" + "carrying in, exact delivery day" / SV "Prissätts också i offerten" + "inbärning, exakt leveransdag"
  - Short labels: carrying in / inbärning; exact delivery day / exakt leveransdag; faster production / snabbare tillverkning; edges / kanter; matching / matchning; cable opening / kabelöppning; feet / fötter; sample / ytprov; flat-packed / platt paket.

### 3. A municipality is defaulted to an invoice it cannot accept, and Peppol then stops the form
**Where:** order-1280 right, y 580–800; order-390 y 3000–3220. Code: Order.tsx 1494–1525; `invoiceHint.peppol`.

**What happens:** "PDF by email" is preselected and its hint says nothing about public buyers. The project's own notes (docs/OPS.md, PLAN.md) record that suppliers to the public sector must send a structured e-invoice (lag 2018:1277) and that PDF does not count. If the technician does choose Peppol, the ID is required and the hint says "Your finance office knows which". The form cannot be sent until someone answers. The reference stays "optional", though it is what routes a municipal invoice.

**Why it matters:** Either a wrong invoice route or an internal e-mail before sending.

**Fix:**
- One line directly above the four buttons:
  - EN "Municipality, region or state? Choose E-invoice (Peppol). A PDF is normally not accepted."
  - SV "Kommun, region eller statlig myndighet? Välj E-faktura (Peppol). PDF godtas normalt inte."
- Under the Peppol field, when the organisation number has 10 digits, a link button that fills in `0007:` + the digits:
  - EN "Use 0007:{number} (check with your finance office if you use a GLN)" / SV "Använd 0007:{nummer} (stäm av med ekonomiavdelningen om ni använder GLN)"
- Make the Peppol ID optional, so it can be opted out of:
  - EN "Don't know it? Leave this empty. The quote will ask for it, and it is only needed for the invoice." / SV "Vet ni inte? Lämna tomt. Offerten frågar efter det, och det behövs först till fakturan."
  - Record "Peppol ID missing" in the request so the quote does ask.
- When Peppol is chosen, change the reference hint:
  - EN "Public buyers usually need a reference code on the invoice (often a code for a person or unit). Add it here if you have it." / SV "Offentliga köpare behöver oftast en referenskod på fakturan (ofta en kod för person eller enhet). Ange den här om ni har den."

### 4. Load: one number for nine different pieces, hidden on the phone
**Where:** order-1280 right, y 2920–3030, between adjustable feet and grain matching. order-390 y 4610–4670: only the word "load" in a fold title. Code: Order.tsx 1696–1721.

**What happens:** The technician has a sculpture for one plinth, books on the table and people on the benches. The field takes one number and never asks which piece. The benches are not mentioned on the order page at all; the "provisional until load-tested" note exists only in the configurator and on the landing page.

**Why it matters:** The answer in the quote would be about an unknown piece. That guarantees a question back. On the phone the technician may order without seeing that nothing is load tested.

**Fix (no figures):**
- Add a text field under the kg field, shown when a weight is entered. `name="heaviestOn"` travels with the form post without extra code; also add it to `workInstruction` and the sent page.
  - EN "Which piece does it stand on?" hint "For example 'one of the 400 × 400 × 1000' or your mark. Other heavy objects: list them here too."
  - SV "Vilken möbel ska det stå på?" hint "Till exempel ”en av 400 × 400 × 1000” eller er märkning. Skriv även andra tunga föremål här."
- One line in the left column under the weight lines, visible on every width:
  - EN "Not load tested yet, benches included. Tell us the heaviest object under More choices and the quote answers. The answer can be no."
  - SV "Inte belastningsprovat än, det gäller även bänkarna. Ange det tyngsta föremålet under Fler val så svarar offerten. Svaret kan bli nej."

### 5. Carry-in does not say to where, or collect what the carrier needs
**Where:** order-1280 right, y 1435–1690; order-390 y 3880–4240. Code: Order.tsx 1569–1586; `accessNote`.

**What happens:**
- "Carried indoors, ground floor" does not say whether that means inside the door or into the gallery.
- Only the stairs/lift choice asks for floor, lift and door, and it sends the reader to Notes, about 1 800 px further down at 1280.
- The table is delivered assembled at 1800 × 900 × 750 mm and about 41 kg, so the door width matters on the ground floor too.
- No field asks who receives the goods; phone is optional with no reason given.

**Why it matters:** The carrier will need these answers, so the quote cannot be finished without a question back.

**Fix:** When access is not `kerb`, show one field right under the buttons (`name="accessDetails"`):
- EN "Where should the pieces end up, and what is the narrowest way in?" hint "Room and floor, narrowest door, lift size, steps. Your largest piece is 1800 × 900 mm, 750 mm high." (values from `handling`)
- SV "Var ska möblerna stå, och hur ser vägen in ut?" hint "Rum och våning, smalaste dörr, hissens mått, trappsteg. Er största möbel är 1800 × 900 mm, höjd 750 mm."
- Remove "Write … under Notes" from `accessNote.upstairs`.
- Extend `receivingHoursHint`: EN "Add a name and phone number if someone other than you receives it." / SV "Skriv även namn och telefonnummer om någon annan än du tar emot."

### 6. Opening "View in 3D" silently empties half the form
**Where:** links in each line, order-1280 y 579, 937 and 1232; "Add another piece" in the header. Code: Order.tsx 827, 844, 857 (`address`, `heaviest`, `notes` are plain state); 1531–1544 (name, email, phone, copyTo are uncontrolled).

**What happens:** The technician fills in the form, opens a piece to check it, and returns. Invoice details, dates and choices are kept. Address, contact, notes and the heaviest object are gone, with no message. The required ones stop the form; notes and the heaviest object do not.

**Why it matters:** The load question or "a size outside the limits" can disappear from the request unnoticed. That is a wrong order. This is the likely path, because the site tells people to put special sizes in Notes.

**Fix:** Keep `address`, `heaviest`, `notes`, name, email, phone and copyTo in sessionStorage for the tab, the way `loadInvoiceDraft`/`saveInvoiceDraft` already does, and clear them in `clearChoices()`. No copy needed. If time is short, do `notes` and `heaviest` first.

### 7. The landing page puts the invoice before production
**Where:** landing-1280 "How ordering works for institutions", y 2310–2380, steps 5 and 6. Folded on the phone. Code: i18n.tsx 33–34 and 704–705.

**What happens:** Step 5 is Invoice, step 6 is Production and delivery. The text inside step 5 says "invoiced after delivery", and the order page says build, hand over, then invoice.

**Why it matters:** A manager skimming the numbered list reads it as payment in advance, which a municipality will question.

**Fix:** Swap the two array entries in both languages. Also add to the delivery step, since step 03 "We build" promises "delivered ready to use":
- EN "Delivery is to the street door or loading dock; carrying in can be added." / SV "Leverans sker till port eller lastkaj; inbärning kan läggas till."

### 8. The date strip starts from a day that cannot happen
**Where:** order-1280 left, y 1477–1570; order-390 y 1690–1800; configurator price block, conf-390 y 2250–2290.

**What happens:** "If the drawings are approved on 25 December 2026, the pieces are ready about 29 January 2027." The drawings do not exist until the quote has come, and the manager has to approve too. The strip also ignores the opening date entered in the other column.

**Why it matters:** The technician copies "29 January" into the purchase request. It is the earliest imaginable date, not a plan.

**Fix (no new value):**
- EN "About 5 weeks from the day you approve the drawings, plus delivery. Not before {date}, even if you could approve today. First comes the quote with the drawings."
- SV "Cirka 5 veckor från den dag ni godkänner ritningarna, plus leverans. Inte före den {datum}, även om ni kunde godkänna i dag. Först kommer offerten med ritningarna."
- Collection: drop "plus delivery" / "plus leverans".
- When an opening or latest receiving day is set, repeat the approval line from problem 1 in this strip, so the total and the deadline can be read together.

## Keep as it is
1. The totals table: ex VAT bold, VAT, incl. VAT, and "Freight: in the quote" as its own row. It never pretends to be the final sum.
2. "Sending the request does not bind you to buy" with the three steps right above the button, followed by the amount.
3. The honest load wording, including "The answer can be no". Move it and complete it; do not soften it.
4. Priced options that say "you can still say no then", with the standard preselected.
5. The order link, with its plain list of what does not travel with it, and the footprint/height/heaviest-piece line, which is what a technician checks doors and lifts against.

## Swedish order page

### Form of address
With "Företag eller organisation" selected the page uses *ni* in most places and *du* in others, sometimes in the same paragraph. Suggested rule: **ni** in everything an organisation sees; **du** only in strings shown only to private buyers (`privateNote`, `consumer*`). Shared strings are easiest to make neutral.

| Key | Now | Suggested |
|---|---|---|
| `eyebrow` | Din beställning | Beställning |
| `notBinding` (next line says "Ni godkänner") | …förbinder dig inte att köpa. Det här händer sedan: | Förfrågan är inte bindande. Så här går det till: |
| `privacy` | Inget byggs innan du har godkänt ritningarna. | Inget byggs innan ritningarna är godkända. |
| `accessNote.ground`, `.upstairs` | …och du kan fortfarande säga nej då. | Priset står på en egen rad i offerten och går att tacka nej till. |
| `edgeNote`, `cableNote`, `feetHint`, `sampleHint` | …och du kan fortfarande tacka nej då. | Priset anges i offerten och går att tacka nej till. |
| `speedNote.rush` | …och du kan fortfarande välja vanlig tid då. | …och det går fortfarande att välja vanlig tid. |
| `cableNote.top` | Vill du ha hålet någon annanstans? | Ska hålet sitta någon annanstans? |
| `cablePiecesHint` | märkningarna du gav raderna | radernas märkningar |
| `terms` (mått) | de yttermått du angav | de angivna yttermåtten |
| `terms` (ändringar; next line says "Era egna villkor") | tills du har godkänt ritningarna kan du ändra | Fram till att ritningarna är godkända går det att ändra |
| `pauseNote` | Mellan i dag och ditt datum | Mellan i dag och det önskade datumet |
| `failed` | Dina uppgifter finns kvar | Uppgifterna finns kvar |
| `sheet.hint`, `sheet.notes` | innan du skickar / om du hämtar | innan förfrågan skickas / vid hämtning |
| `sellerPending` | innan du godkänner något | innan något godkänns |
| Sent page: `doneRequest`, `doneChoices`, `doneBefore`, `doneAfter`, `doneNext`, `reasons` | Din/Dina/du, next to "Leverans till **er** adress" and "Bara **ni** kan godkänna" | Förfrågan / Valen / Referensnummer: / …innan ritningarna är godkända |

The reverse also happens: a private buyer reads "Leverera till **oss**", "**Vi** hämtar nära Malmö", "När behöver **ni** möblerna?". Neutral: "Leverans", "Hämtning nära Malmö (ingen frakt)", "När behövs möblerna?".

`notBuyer` ("Är du inte beställaren?") speaks to one person and can stay.

### Awkward or inconsistent
| Now | Problem | Suggested |
|---|---|---|
| Hur långt ska transportören bära in? + "Till porten (standard)" | The standard answer is no carrying in | Var ska möblerna lämnas? |
| Inburet, markplan / Inburet, trappa eller hiss | Stiff participle | Inbärning, markplan / Inbärning via trappa eller hiss |
| Monterat eller platt paket; Monterat | Does not agree with "möbler" | Monterade eller i platt paket; Monterade |
| Standard är BB/BB som den är sorterad, utan matchning… | Translated from "as graded" | Standard är sortering BB/BB, utan matchning mellan sidorna. |
| Största bottenyta 1800 × 900 mm (750 mm hög). Högsta 1000 mm | "hög" does not fit "bottenyta"; "Högsta" lacks a noun | Största bottenyta 1800 × 900 mm (höjd 750 mm). Högsta möbel 1000 mm |
| Fler val: paketering, kanter, … last, … prov | "last" reads as cargo; the link text says "emballage" for the same choice | Fler val: montering, kanter, kabelöppning, fötter, belastning, matchning, ytprov |
| Papper per post | Incomplete | Pappersfaktura per post |
| Snabbare om det går | Colloquial | Snabbare om möjligt |
| Utställningens öppning (form) / Vernissage (sent page) | Two words for one field | Vernissage eller önskat datum, in both |
| skärs / sågas; belastningsprovade / belastningstestade; Produktionstid / Tillverkningstid | Mixed across pages | sågas; belastningsprovade; Tillverkningstid |
| ”vardagar 10–18” / "2 av 400 × 400" | Mixed quotation marks | ” ” throughout |

Layout: at 390 "+ Lägg till eget nummer eller egen märkning" wraps and centres (order-sv-390, y 455), and "Är du inte beställaren?…" does the same at 1280 (y 137). Fix: `button.linklike { text-align: left }`, and shorten the first to "Lägg till egen märkning".

## Small extras
- Lacquer, appended to `finishNote`: EN "Lacquer is not offered either." / SV "Lackering erbjuds inte heller." Otherwise someone who wants lacquer picks oil by mistake.
- The mm/dd/yyyy in the Swedish screenshots comes from the test browser's locale, not the site.
