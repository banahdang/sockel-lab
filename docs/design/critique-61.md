# Critique 61: architecture office preparing a client's exhibition (en 1280), purchaser at a municipality (sv 390)

Method: Playwright/Chromium against http://localhost:4173/. Every non-GET request was answered locally, so nothing was sent. Walked: landing, "Architects and designers", table and podium configurators, five lines added by hand, labels T-01 and P-01 to P-04, all downloads opened, link copied and opened in a fresh context (1280 en, 390 sv, 320 sv), filled in as a made-up municipality, sent, page after sending, quote answer page. Today in the test: 31 December 2026. Positions are page px (x, y from top, width x height). Severity is my judgement, not user-test data. Swedish proposals need a native check.

**Yardstick 1, finish without e-mail or phone: the request, yes. The whole job, not quite.** The purchaser can send without help, and a public body's number switches the invoice to Peppol by itself. But the architect must write to the purchaser to get a copy of the quote (no. 3), the date answer cannot be passed on (no. 1), and nobody is told to let her check the drawings before approval (no. 4).
**Yardstick 2, every choice can be made or opted out of: nearly.** Two choices she makes are dropped from the link without notice (no. 6).

## Ranked list

### 1. The date line does not answer "will it be there in time?", and with a receiving day it contradicts itself (high)
- **Where:** order page, `#strip-date`. 1280: x64 y2275 687x80. 390: x20 y2657 350x114. Same day on the page after sending, `#done-approve-by` (390: x20 y845 350x120).
- **Sees**, opening 31 March, latest day to receive 21 March 2027:
  - EN "The pieces leave the workshop by 21 March 2027 if the drawings are approved by 14 February 2027. The carrier's days come after that and the quote gives them, so approve earlier than that day."
  - SV "Möblerna lämnar verkstaden senast 21 mars 2027 om ritningarna godkänns senast 14 februari 2027. Fraktdagarna kommer efter det och anges i offerten, så godkänn tidigare än den dagen."
- **Blocks:** 21 March is the last day she can *receive*. The page uses it as the day the pieces *leave*. Read literally, approving on 14 February is too late, and the line gives that date anyway. Both dates are Sundays.
- With only the opening (31 March) it says "Counted to the day the pieces leave the workshop: drawings approved by 24 February 2027", so the pieces leave on the opening day itself.
- Nowhere is there a plain yes or no, although the page knows the earliest ready day (4 February) and could show the margin.
- **Fix:** lead with a verdict from figures the page already has, then what is unknown. Never print the no-margin approval day as the target.
  - Enough time EN: "21 March 2027 looks possible. At the usual pace the pieces can be ready from 4 February at the earliest. That leaves 45 days for the quote, your approval and the freight. The quote confirms the day."
  - SV: "21 mars 2027 ser möjligt ut. I vanlig takt kan möblerna vara klara tidigast 4 februari. Det ger 45 dagar för offert, godkännande och frakt. Offerten bekräftar dagen."
  - Approval day EN: "14 February is too late to approve: it leaves no days for freight. The quote gives the last day to approve." SV: "Att godkänna 14 februari är för sent: då finns inga dagar kvar för frakt. Offerten anger sista dag att godkänna."
  - Too short EN: "25 January 2027 is not possible at the usual pace: the earliest ready day is 4 February. Choose "Faster if possible" and the quote answers yes or no." SV: "25 januari 2027 går inte i vanlig takt: möblerna kan vara klara tidigast 4 februari. Välj ”Snabbare om möjligt” så svarar offerten ja eller nej."
  - Button under it EN: "Copy this answer for your client" SV: "Kopiera svaret till kunden"
  - For collection, drop "freight" / "frakt" from the sentences. If the calculated day falls on a weekend, show the working day before it.

### 2. The purchaser is not told what is hers to do and what is already settled (high)
- **Where:** opened link, `.link-loaded`. 390: x20 y200 350x138, 12.5 px grey text. 1280: x64 y244 687x78.
- **Sees:** EN "Order for Competition exhibition Göteborg. Not this project? Remove the name. This order was opened from a link. Check the pieces before you send it. The choices below (delivery or collection, packing, dates) came with the link too." SV "Beställning för … Inte det här projektet? Ta bort namnet. Beställningen öppnades från en länk. Kontrollera möblerna innan förfrågan skickas. Valen nedan (leverans eller hämtning, montering, datum) följde också med länken."
- **Blocks:**
  - It does not list what she must fill in. On the phone the form starts at y3558, the date at y5465 and Send at about y7100.
  - The dates themselves are not stated here. In the form they look like ordinary empty-to-fill fields, so she may ask the architect whether to touch them.
  - The labels are open inputs (`input[name=mark-1]`, 390: x106 y542 256x26) named "Your mark for this line" / "Er märkning för raden". They are the architect's, not hers.
  - The first link on the page is "Remove the name", which she should almost never use (no. 7).
- **Fix:** a box at the top with two short lists, filled from the link:
  - EN: "**This order was prepared for you: Competition exhibition Göteborg.** Already chosen: 5 pieces with position numbers, delivery, opening 31 March 2027, latest day to receive 21 March 2027. **You fill in:** organisation, organisation number, invoice reference, your name and e-mail, delivery address. [Fill in your details]"
  - SV: "**Den här beställningen är förberedd åt er: Competition exhibition Göteborg.** Redan valt: 5 möbler med positionsnummer, leverans, öppning 31 mars 2027, sista dag att ta emot 21 mars 2027. **Ni fyller i:** organisation, organisationsnummer, fakturareferens, namn och e-post, leveransadress. [Fyll i uppgifterna]"
  - On a linked order, show a label as text EN: "Position P-01 · Change" SV: "Position P-01 · Ändra". Tag a prefilled date EN: "from the link" SV: "från länken".

### 3. The architect gets no copy of the quote unless she writes to the purchaser (high)
- **Where:** "Is someone else placing the order?", `#handoff` open. 1280: x64 y2522 687x292. 390: x20 y2991 350x403. The instruction is grey hint text under "Project name".
- **Sees:** EN "To get the quote yourself, ask them to enter your e-mail under "Also send the quote and drawings to": addresses do not travel in the link." SV "Vill ni själva få offerten: be mottagaren fylla i er e-postadress under ”Skicka även offert och ritningar till”. Adresser följer inte med i länken."
- **Blocks:** this relies on her noticing a hint, writing the request herself, and the purchaser finding an optional field at 390 y4454. If any step fails, the quote and drawings go only to someone who did not design the pieces.
- **Fix:** keep addresses out of the link, but write the message for her. Add an optional local field and a second button.
  - Field EN: "Your e-mail, if you want the quote too (goes in the message, not in the link)" SV: "Er e-post, om ni också vill ha offerten (skrivs i meddelandet, inte i länken)"
  - Button EN: "Copy a message with the link" SV: "Kopiera ett meddelande med länken"
  - Message EN: "Here is the order for [project]: [n] pieces, [total] kr excl. VAT before freight. Open the link, check it, fill in your organisation, invoice reference and delivery address, and send it. It does not bind you to buy. Please put [e-mail] under "Also send the quote and drawings to". [link]"
  - Message SV: "Här är beställningen för [projekt]: [n] möbler, [summa] kr exkl. moms före frakt. Öppna länken, kontrollera, fyll i organisation, fakturareferens och leveransadress och skicka. Det är inte bindande. Skriv [e-post] under ”Skicka även offert och ritningar till”. [länk]"
  - On a linked order, change the `#copy-to` hint EN: "Did someone else draw the pieces? Add their e-mail so they can check the drawings." SV: "Har någon annan ritat möblerna? Ange deras e-post så att de kan kontrollera ritningarna."

### 4. The answer page asks the purchaser to approve drawings she did not make, without naming the project (high)
- **Where:** `?answer=…`, `#answer-summary` (1280: x64 y604 512x204; 390: x20 y544 350x264), and the "Approve" choice (y866 in both).
- **Sees:** EN "5 pieces, as listed in the quote." and "Approve the quote and its drawings. This is your order, everything as quoted." SV "5 möbler, enligt offertens rader." and "Godkänn offerten och ritningarna. Det här är er beställning, allt enligt offerten."
- **Blocks:** no project name and no position numbers, only an SK number and a total. A purchaser with several orders open cannot tell which this is without finding the file. Nothing says the designer should look first, while the site has told her "Only you can approve" / "Bara ni kan godkänna". (In source, the quote file does print the project and marks. The answer page has neither.)
- **Fix:** carry the project name in the answer link and show it under the heading. Add one line above the choices, always (the page cannot know who drew the pieces).
  - EN: "Order for: [project]" SV: "Beställning för: [projekt]"
  - EN: "Did someone else draw the pieces? Let them check the sizes and position numbers in the drawings before you approve." SV: "Har någon annan ritat möblerna? Låt dem kontrollera mått och positionsnummer på ritningarna innan ni godkänner."

### 5. Her 3D and single-piece CAD files do not carry the position number, and the order page has no 3D file (medium-high)
- **Where:** landing tab: "A dimension drawing of every piece as SVG, as DXF in millimetres for CAD, and a 3D model (OBJ)" (1280: x84 y3673 740x24) under "What you take with you" / "Det här får du med dig". OBJ exists only in the configurator, `.model-obj`, inside a closed block (1280: x41 y826 317x43 when opened from order line 2).
- **Sees:** on the order page "Drawing (SVG)", "All drawings for CAD (DXF)", "Piece list (CSV)". No "3D". From line 2, "Change in 3D" then OBJ gives `sockel-podium-300x300x900.obj`, first line "# Sockel · Podium 300 × 300 × 900 mm". No P-01 in name or content, though the line has it. In source, the single-piece DXF is made from the same unlabelled title.
- **Blocks:** for five pieces she makes five trips to the configurator and renames files by hand. Two podiums of the same size at different positions would get identical file names. The tab promises "your own position number … printed on the drawings", which is true only of the order-page files.
- **Fix:** beside `#order-dxf` (1280: x243 y2672 217x39) add one OBJ for the whole order, with objects grouped and named per piece (`P-01_top` …) and the pieces placed side by side.
  - Button EN: "All pieces as a 3D model (OBJ)" SV: "Alla möbler som 3D-modell (OBJ)"
  - Hint EN: "In millimetres. One group per piece, named with your position number." SV: "I millimeter. En grupp per möbel, med ert positionsnummer som namn."
  - Files made from a configurator opened with `&line=n` take that line's label: `sockel-podium-300x300x900-P-01.obj`.

### 6. Choices are lost in both links without a word (medium-high; the second is a defect)
- **Hand-over link** (`#handoff .order-link`, 1280: x79 y2734 183x39). I chose "Yes: quote packaging to use again" and gave a "Quote wanted by" day. The copied link held only the dates and project. The text says it carries "the choices" / "valen", and the exclusion list ("Not in the link: contact details, addresses, receiving hours, the way in and notes." / "Följer inte med i länken: kontaktuppgifter, adresser, mottagningstider, vägen in och meddelande.") names neither. In source, "Which piece does it stand on?", "If a piece does not suit the weight" and the bench-use answer are missing from the link too.
- **Link after sending** (`#done-link-btn`, 1280: x64 y560 204x40; 390: x20 y552 214x40). It says it carries "your own marks and your choices" / "era egna märkningar och era val". It drops the project name, the heaviest object and *which pieces get the cable opening*. Test: sent "Cable opening: notch at the floor, P-02". The copied link has `cable.base` but no `cp=P-02`; reopened, the "which pieces" field is empty, and the site reads empty as **every piece**.
- **Blocks:** a repeat order from that link asks for openings in all five pieces, and the architect's packaging wish never reaches the quote.
- **Fix:** let both links use the same full set (add the missing ones; none is a contact detail). Until then, correct the text:
  - EN: "Not in the link: contact details, addresses, receiving hours, the way in, notes, the day you want the quote, and whether the pieces travel again."
  - SV: "Följer inte med i länken: kontaktuppgifter, adresser, mottagningstider, vägen in, meddelande, dagen då offerten behövs och om möblerna ska flyttas igen."

### 7. When she opens her own link on the phone, she cannot hand it over, and "Remove the name" cannot be undone (medium)
- **Where:** linked order, 390 sv. `#handoff` and `#project-name` are absent; after a reload the block returns (x20 y2991 350x42). `#link-project-clear`: 390 x20 y219 222x40; 1280 x328 y244 206x40.
- **Sees:** no "Är det någon annan som beställer?" / "Is someone else placing the order?". One tap on "Ta bort namnet" / "Remove the name" removes the project from page, sheet and request. There is no field to type it back and no undo. Keyboard focus falls to `<body>`.
- **Blocks:** her plan is desk first, phone check second, then send on. After correcting a label on the phone there is no way to copy the corrected link without knowing that a reload helps. If the purchaser taps the first link she sees, the client's order loses its name.
- **Fix:** keep the block on linked orders, closed, with this title:
  - EN: "Send this order on to someone else" SV: "Skicka beställningen vidare till någon annan"
  - After clearing EN: "Project name removed. [Undo]" SV: "Projektnamnet är borttaget. [Ångra]", with focus on Undo.

### 8. Four podiums of different heights mean starting over each time (medium)
- **Where:** order page, `#add-more`: "Add another piece: Podium …" / "Lägg till en möbel till" (link `Podium`, 1280: x222 y1756 57x36). "Change in 3D" on each line (1280: x324 y508 86x16).
- **Sees:** after adding 300 × 300 × 900, "Podium" opens at 500 × 500 × 900. "Change in 3D" opens the right size, but its only order button is "Save the change to line 1". The ready-made set is 600 / 900 / 1200, not her heights.
- **Blocks:** she re-enters width and depth three more times (or finds the browser's Back button) and can easily miss one. A 500 mm plinth among 300 mm ones would be her error to find.
- **Fix:** per line, a control that copies size, plywood and finish and opens the height field.
  - Link EN: "Add another height" SV: "Lägg till en annan höjd"
  - Field EN: "New height in mm" SV: "Ny höjd i mm" Button EN: "Add as a new line" SV: "Lägg till som ny rad"
  - In the configurator opened from a line, second button EN: "Add as a new line instead" SV: "Lägg till som ny rad i stället"

### 9. A removed line cannot be put back, on either side of the hand-over (medium)
- **Where:** "Remove" / "Ta bort" on each line (1280: x541 y508 51x16; 16 px high and 18 px from "Drawing (SVG)"). Message in `#line-removed`.
- **Sees:** EN "Line removed: 1 × Podium 300 × 300 × 1200." No undo and no P-04 in the message.
- **Blocks:** the purchaser removes one by mistake and reads a size, not the number on the drawing. She has to ask which piece it was, or find the original link again. Focus does go to the message, which is good.
- **Fix:** EN: "P-04 removed: 1 × Podium 300 × 300 × 1200. [Undo]" SV: "P-04 borttagen: 1 × Podium 300 × 300 × 1200. [Ångra]". Undo restores quantity, label and place in the list.

### 10. On the drawing sheet, the podium text is much smaller than the table text (low-medium)
- **Where:** "Download all drawings in one file (SVG)" / "Ladda ner alla ritningar i en fil (SVG)". See `crit61/render-sockel-drawings.png`.
- **Sees:** pieces are at one scale, but lettering is sized per piece. Rendered, the title "P-01 Podium 300 × 300 × 900" is roughly half the height of the "T-01" title, and its dimensions and footer shrink alike.
- Titles read "Line 2 · 1 × · P-01 Podium …": her number comes third, after two that mean nothing on her drawing. The DXF has the same title string.
- **Blocks:** on one printed page the podium dimensions are hard to read, and the client looks for P-01, not "Line 2".
- **Fix:** one text size per file, and her number first.
  - EN: "P-01 · Podium 300 × 300 × 900 mm · 1 pc (line 2)" SV: "P-01 · Podium 300 × 300 × 900 mm · 1 st (rad 2)"
  - Without a label, keep "Line 2 · 1 × Podium …" / "Rad 2 · 1 × Podium …".

## Specific checks

### (a) Does her label appear everywhere?
| Place | Label? |
|---|---|
| Line drawing (SVG) from the order page | Yes: title and file name `sockel-podium-300x300x900-P-01.svg` |
| Whole-order drawing (SVG) | Yes, third in the title (no. 10) |
| Order sheet | Yes: "Mark: P-01" in the table, and above each drawing |
| Whole-order DXF | Yes, as text on layer SOCKEL-TEXT, for example "P-01 Podium 300 x 300 x 900 mm" |
| Piece list (CSV) | Yes, own column |
| Page after sending, and .txt copy | Yes: "[P-01] 1 × Podium …" |
| OBJ; SVG, DXF and specification from the configurator | **No** (no. 5) |
| Quote answer page | **No** (no. 4) |

### (b) Purchaser opens the link
- **Who fills in what: not clear** (no. 2). The form accepts the order without trouble, though, and nothing overflows.
- **Kept through to the sent request:** project name, all five labels, both dates, sizes, finish, calculated weight (103 kg). With the made-up public number the form says "Public body: the invoice is set to e-invoice (Peppol)." / "Offentlig organisation: fakturan är satt till e-faktura (Peppol)." and changes the reference hint. Good.
- **Lost:** packaging for reuse, the day the quote is wanted, notes, the way in (the last two are announced). The link after sending also loses the project name, the heaviest object and the cable pieces (no. 6).
- **Language:** the link has no language. A Swedish browser opened it in Swedish, an English one in English. That is right for the page. The order sheet, however, is saved in the language the *architect* had on, so she must press SV before downloading it for the client, and nothing says so.

### (c) Are the file names understandable, and is anything offered twice?
- **Clear:** "CAD (DXF, 1:1 in mm)", "3D model (OBJ, in mm)", "Piece list (CSV)" with its hint.
- **Not clear:** "Specification sheet" (one piece, configurator) and "Order sheet" (all pieces, order page) are never compared. "Print or save as PDF" stands right next to the order sheet, which can also be printed or saved as PDF. Only the order sheet has the drawings.
- **"Copy" has three meanings:** "Copy link to this design" (one piece), "Copy link to this order" (hand-over), "Download a copy (.txt)" (receipt).
- **Offered twice:** SVG and DXF in the configurator sit both over the 3D view and in the closed block, under different names ("Drawing (SVG)" and "Download dimension drawing (SVG)"). The order sheet is offered twice before and twice after sending (known), the .txt twice after.
- **Fix**, by what they are for:
  - EN: "Specification of this piece (one page)" · "Print this page (without drawings)" · "Download your receipt (.txt)"
  - SV: "Specifikation för den här möbeln (en sida)" · "Skriv ut den här sidan (utan ritningar)" · "Ladda ner ett kvitto på förfrågan (.txt)"

### (d) Opening date: is she told whether it works, in words she can pass on?
**No** (no. 1). What the strip said on 31 December 2026:

| Opening / latest receive | Answer given | Can she forward it? |
|---|---|---|
| 31 Mar / none | "Counted to the day the pieces leave the workshop: drawings approved by 24 February 2027…" | No: that has them leaving on the opening day |
| 31 Mar / 21 Mar | "The pieces leave the workshop by 21 March 2027 if…" | No: that is her last receiving day |
| 14 Feb / 7 Feb | "Possible on paper, but the drawings would have to be approved by 3 January 2027…" | Almost: honest, but tells her what to do, not the client |
| 30 Jan / 25 Jan | "For 25 January 2027: tighter than the usual 5 weeks…" | No: it means "not at the usual pace" but does not say so |

It is right that the freight days are not invented. The form's remark "That leaves 5 working days between receiving the pieces and the opening" is useful and belongs beside the verdict.

### Keyboard, contrast, overflow
- **Overflow:** 0 px at 1280, 390 and 320 on the linked order, filled form and page after sending; 0 at 320 on landing, both configurators and answer page, with every block open.
- **Contrast:** no text under 4.5:1 on the landing page, podium configurator or linked order at 1280 en. This counts flat background colours only, not text over pictures or the 3D view.
- **Focus:** visible 2 px outline on every stop of the first 120 on the linked order, except the calendar button inside date fields, where the field's outline goes away in this browser. Every visible field has a label.
- **Order:** after the heading, the first stop in the content is "Remove the name", then 35 stops through five lines. The skip link "Skip to your details" solves this for keyboard users.
- **Names:** "Change in 3D" and "Drawing (SVG)" are read identically five times, while "Remove" names its piece. Add the piece and label. EN: "Drawing (SVG): P-01, Podium 300 × 300 × 900" SV: "Ritning (SVG): P-01, Podium 300 × 300 × 900".
- **Target size:** the label field is 23 px high at 1280 and 26 px at 390, against about 41 px for the form's other fields. It is the field she uses most.

## Limits
- One browser engine, emulated phone width. No real phone, screen reader, architect or purchaser.
- DXF and OBJ were read as text, not opened in CAD or 3D software. Scale, lettering and import are unconfirmed.
- The answer page was opened with a link I built by hand from the documented format, not from a real quote file. I did not send an answer.
- The quote's own contents (project, marks) and the items marked "in source" were read in the code, not walked.
- Real transit time to Göteborg, the reply time for the quote and the load figures are not known, so none are proposed.
- The organisation, people, addresses and number used in the test are made up.
- Files: scripts, screenshots, tab order and downloads are in `crit61/` (`walk.cjs`, `buy.cjs`, `misc.cjs`, `m2.cjs`, `m3.cjs`).
