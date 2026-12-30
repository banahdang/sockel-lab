# Critique 60: small shop owner (sole trader, ceramics), sv at 390 and en at 1280

Method: Playwright/Chromium against http://localhost:4173/. All non-GET requests were fulfilled locally; nothing was sent. Walked: landing, Shops tab, riser + set, order link, empty submit, collection (sv 390, en 390, en 1280), delivery, with and without a reference. Positions are page px (x, y from top, w x h) unless noted.

**Result: she can finish without e-mail or phone.** Required for a company: organisation, contact name, e-mail, one address. Every other option has a neutral default or can be left empty. The problems below are wrong or unnoticed choices, needless questions and unclear wording. Severity is my judgement, not user-test data.

## Ranked list

### 1. The "set" button orders at once, before she has chosen a finish
- **Where:** `?p=riser&w=400&d=250&h=150&t=18&f=raw`, block "Set" / "Sets". 390: button x20 y954 172x67; finish choice starts at y1650, about 700 px further down. 1280: button in the left column, 169 wide.
- **Sees:** "Tre nivåer: 400 × 250 × 100 / 150 / 200 5 600 kr" / "Three levels: 400 × 250 × 100 / 150 / 200 5 600 kr". It has the same look as the "Vanliga mått" / "Common sizes" buttons above it, which only change the size.
- **Blocks:** one tap adds three lines and moves her to `?order`. That page shows no "added" message. All three are unfinished birch. The explanation is in 12.5 px grey text *under* the button. To change the finish she must open "Ändra i 3D" / "Change in 3D", pick, and "Spara ändringen på rad 1" / "Save the change to line 1", three times. The order page offers "All pieces unfinished instead", but no reverse.
- **Fix:** say on the button that it adds, and name the finish currently selected; place the block after "Material och ytbehandling"; confirm on the order page.
  - Button EN: "Add three risers to the order: heights 100, 150 and 200 mm · [finish] · 5 600 kr"
  - Button SV: "Lägg till tre bryggor i beställningen: höjd 100, 150 och 200 mm · [ytbehandling] · 5 600 kr"
  - Order page EN: "Three risers added. [Undo]" SV: "Tre bryggor har lagts till. [Ångra]"
  - Order page, new control EN: "Same finish on all pieces: [choose]" SV: "Samma ytbehandling på alla möbler: [välj]"

### 2. The Shops links give her a mixed window without saying so
- **Where:** landing, `#tab-shops`. "Rita en brygga" and `#shop-steps` (390: x34 y3587 179x20) link to `f=raw`. `?p=cube` and `#shop-platform` (x34 y3621 201x20) open with clear oil.
- **Sees:** nothing on the landing page about finish. In the order: risers "Björk, obehandlad (slipad)" / "Birch, unfinished (sanded)", plinth and cubes "Björk, klar olja" / "Birch, clear oil".
- **Blocks:** she never chose unfinished. The configurator itself warns that bare birch "marks easily" / "får lätt fläckar", which matters for display that is handled daily. She finds out late, or asks by e-mail why they differ.
- **Fix:** link both riser entries with the same finish as the cube and plinth (clear oil; `f=birch` is the value the site writes itself). The measured difference is small: the 400 × 250 × 100 riser goes from 1 850 to 1 900 kr. Where finishes differ, add a line on the order page:
  - EN: "The pieces have different finishes. Is that intended?" + the control from item 1.
  - SV: "Möblerna har olika ytbehandling. Är det meningen?" + the same control.

### 3. After sending, "reference" means two things and hers is not mentioned (check b)
- **Where:** page after sending, `p.lede` (390: x20 y220 350x144).
- **Sees:** EN "Your reference is SK-20261230-NOLK." SV "Referensnummer: SK-20261230-2MEM." The form field was "Your reference or PO number" / "Er referens eller inköpsordernummer".
- **Blocks:** EN uses the same words, "your reference", for Sockel's number and for hers. If she left the field empty, neither the page nor the downloaded .txt says so. She cannot tell whether the invoice will carry the SK number, or whether something is missing.
- **Fix:**
  - Lede EN: "Request number: SK-…. Use it if you write to us." SV: "Förfrågans nummer: SK-…. Ange det om ni skriver till oss."
  - Under "Invoice and delivery", when empty EN: "Your own reference on the invoice: none given. None is needed unless your bookkeeping asks for one. To add one, use "Change the request"." SV: "Egen referens på fakturan: ingen angiven. Det behövs bara om er bokföring kräver det. Vill ni lägga till en, använd ”Ändra förfrågan”."

### 4. Nothing says when the quote comes, and there is no one to ask
- **Where:** page after sending, `#done-email` (390: x20 y404 350x132); form foot `#questions-line` (390: x20 y5869, below the send button).
- **Sees:** "Offerten skickas till … Inget automatiskt mejl kommer före offerten" / "We send the quote to … No automatic e-mail comes before the quote". Also "Det finns ännu ingen e-postadress eller telefon för frågor" / "There is no e-mail address or phone number for questions yet".
- **Blocks:** no confirmation mail, no reply time, no contact. "Has it arrived, and when do I hear?" is the likeliest question at this point, and it has no answer.
- **Fix:** do not invent a reply time. Say what is true and point to the field that exists. The owner should decide a real reply time, then state it.
  - EN (no date given): "We have not set a fixed reply time yet. Need the quote by a certain day? Add it with "Change the request"."
  - SV: "Vi har ännu ingen fast svarstid. Behöver ni offerten före en viss dag? Lägg till dagen med ”Ändra förfrågan”."
  - If she gave a day, repeat it EN: "You asked for the quote by [date]. It is a wish, not a promised day." SV: "Ni önskade offerten senast [datum]. Det är ett önskemål, inget utlovat datum."

### 5. Too many open questions for six small pieces
- **Where:** order form, order link. 390 sv: form heading y2640, "Skicka offertförfrågan" y5722, so about 3 080 px or 3.6 screens. 1280 en: y122 to y3224.
- **Sees, always open:** "Skicka även offert och ritningar till", "Smalaste dörr eller hiss på vägen in, i mm" (390 y3757), "När behövs offerten?" (y4778), "Ska möblerna flyttas igen, till exempel till en mässa?" (y4942) / "Also send the quote and drawings to", "Narrowest door or lift on the way in, in mm", "When do you need the quote?", "Will the pieces travel again, for example to a fair?".
- **Blocks:** all can be skipped, but she must read each one to know that. The door question stays even when she collects the pieces herself, and the largest piece here is 1200 × 800 × 150 mm.
- **Fix:** move these four into the closed "Fler val" / "More choices" block, and tell her at the top what is needed. Show the door field in the open form only for large pieces (threshold is the owner's decision).
  - Top of form EN: "Four things are needed: company, contact, e-mail and address. Everything else is optional and has a standard choice."
  - SV: "Fyra uppgifter behövs: företag, kontaktperson, e-post och adress. Allt annat är valfritt och har ett standardval."
  - Block title EN: "More choices (you can skip all of this): doors, fairs, assembly, edges, cables, feet, load, sample" SV: "Fler val (allt går att hoppa över): dörrar, mässor, montering, kanter, kablar, fötter, belastning, ytprov"

### 6. The company and invoice fields do not say what a sole trader should do
- **Where:** 390: "Organisationsnummer" y2813; `#reference-hint` x20 y2959 350x30; `#public-hint` x20 y3029 350x30. 1280: y278, y422, y492.
- **Sees:** "Om er organisation kräver en referenskod på fakturor, ange den här." / "If your organisation requires a reference code on invoices, enter it here." Then, as the first line under the invoice question: "Offentlig sektor: välj E-faktura (Peppol). PDF godtas normalt inte." / "Public sector: choose E-invoice (Peppol). A PDF is normally not accepted."
- **Blocks:** (1) nothing says whether an "enskild firma" is a company or "Privatperson" here; (2) its organisation number is normally the owner's personal identity number, so she may hesitate; (3) "PDF is normally not accepted" sits right above her correct, preselected choice "PDF via e-post".
- **Fix:**
  - Under "Vem beställer?" EN: "Sole trader (enskild firma)? Choose Company." SV: "Har du enskild firma? Välj Företag."
  - Organisation number hint EN: "Can be left empty. For a sole trader it is usually your personal identity number." SV: "Kan lämnas tomt. För enskild firma är det oftast ditt personnummer."
  - Reference hint EN: "Leave empty if you do not use one. Larger organisations often need a code here." SV: "Lämna tomt om ni inte använder någon. Större organisationer behöver ofta en kod här."
  - Show the public-sector line under the Peppol option EN: "PDF by email suits most small companies. Public sector: choose E-invoice (Peppol)." SV: "PDF via e-post passar de flesta mindre företag. Offentlig sektor: välj E-faktura (Peppol)."

### 7. The ordering explanation is addressed to institutions (check c)
- **Where:** landing. "Så beställer institutioner" (390: x20 y3031) / "How ordering works for institutions" (1280: x64 y2459).
- **Blocks:** it is the only full step list on the page and it applies to her too, but the heading tells her to skip it. Her own section, "Köp som litet företag, studio eller privatperson" / "Buying as a small business, studio or private person", is the last group inside a second closed block, after "Inköp som institution" / "Buying as an institution".
- **Fix:**
  - Heading EN: "How ordering works" SV: "Så går en beställning till"
  - Put the small-business group before the institution group. Rename the latter EN: "Buying for a museum, municipality or other large organisation" SV: "Inköp för museum, kommun eller annan större organisation"
  - Under the Shops text add a link EN: "How it works for a small business" SV: "Så går det till för mindre företag"

### 8. Own label is hard to find on the phone, and its examples are not hers (check a)
See (a) below.

### 9. The Shops content is about four screens down on the phone
- **Where:** landing 390: tab "Butiker" x114 y3168 76x44, of 4 338 px page height. "Gallerier" is preselected.
- **Sees first:** "En bättre standard för utställningar." / "A better standard for exhibitions." The small line above the heading does name shops.
- **Blocks:** the three-step shortcut and the window plinth link are the best route for her and are easy to miss. The product grid does get her there, but not to the set.
- **Fix:** a link directly under "Börja designa" that opens the tab. EN: "For shops: steps for the counter, cubes and window plinths" SV: "För butiker: trappa till disken, kuber och podier till fönstret". Lead-in EN: "A better standard for display." SV: "En bättre standard för att visa saker."

### 10. "Order sheet for approval" is repeated although she approves herself
- **Where:** order page 390: `#order-sheet` x20 y2067 350x56, again above the send button (`#order-sheet-send`); on the page after sending twice more, beside CAD and .txt downloads (the .txt link is also there twice).
- **Sees:** "Beställningsblad för godkännande (med ritningar)" / "Order sheet for approval (with drawings)".
- **Blocks:** next to "Vi … mejlar ritningar för godkännande" / "email you drawings for approval" it reads as something she must approve and return now.
- **Fix:** EN: "Summary with drawings to print or share (optional)" SV: "Sammanställning med ritningar att skriva ut eller dela (valfritt)". After sending, show it once.

## Specific checks

### (a) Own label on the 390 order page
- It exists, but is **not visible** on the item card. It appears only after "Detaljer och ritning" / "Details and drawing" (x106 y376 143x40). At 1280 it is visible directly.
- Opened: "+ Lägg till eget nummer eller egen märkning (positionsnummer, rum eller namn)" at x106 y456 264x46, wrapping. EN: "+ Add your own number or mark (position number, room or name)".
- The placeholder "t.ex. P-03, Rum 2.14 eller ett namn" is **cut off** at 390: "…eller ett nam".
- "P-03" and "Rum 2.14" are architect examples, and nothing says she can ignore it until she opens it ("valfritt"/"optional" appears only beside the open field).
- "Ge varje möbel ett eget nummer" / "Give each piece its own number" (x106 y525 212x40) turns the 3-piece line into three separate cards at once. No undo is offered. It promises a number but gives three empty fields.
- **Understandable?** Partly: the action is clear, the purpose is not. It does not block her.
- Fix, link EN: "+ Add a label, for example "Window" (optional)" SV: "+ Lägg till en egen etikett, t.ex. ”Fönstret” (valfritt)". Placeholder EN: "e.g. Window or P-03" SV: "t.ex. Fönstret eller P-03". Split EN: "Split into separate lines, to label each piece" SV: "Dela upp på egna rader, för att märka varje möbel", with "Undo" / "Ångra".

### (b) No reference entered
Nothing is said, on the page or in the .txt copy. With "ABC-1" entered, the page shows "Referens på fakturan: ABC-1" / "Reference on the invoice: ABC-1" (390: y1277; 1280: y1157). See item 3. I did not check the printed order sheet.

### (c) Institution-only wording a shop owner meets
- "Så beställer institutioner" / "How ordering works for institutions"; "Inköp som institution" / "Buying as an institution" (item 7).
- "Om er organisation kräver en referenskod…", "Offentlig sektor: välj E-faktura…" (item 6).
- "Till exempel chefen som ska godkänna internt…" / "For example the manager who approves…" (390: y3527).
- "Öppningsdatum eller önskat datum" / "Opening date or date needed": fine for an exhibition; for her EN "Date needed" SV "Önskat datum" is enough.
- "…till exempel till en mässa?" / "…for example to a fair?" (item 5).
- Good already: the Shops text says "Fakturan kommer som PDF via e-post, utan inköpsorder."

### (d) Swedish
**I am not a native reviewer; have one confirm these.**
- Mixed address. One riser set block uses "din beställning", "du valt", then "antalet **ni** anger". Landing: "Podier i den höjd **ni** väljer" and "tills vi har bekräftat **din** beställning". Pick one per page.
- "Sits på två gavlar med **sarg**": the English is "stretcher". "Sarg" is normally the apron under a seat; a stretcher is usually "slå". Check against the actual part.
- "monterade och **inplastade**": says plastic; English says only "wrapped". If plastic is not decided: "monterade och emballerade".
- "**Skyltning** för disken, hyllan och fönstret": can be read as signs. Suggest "Exponering på disken, hyllan och i fönstret" or "Display för disk, hylla och fönster".
- "**Möbler**"/"möbel" for a riser weighing 2 kg sounds odd; "delar" or "produkter" may suit order texts.
- "Displaybrygga" is understandable with its subtitle but is not an established shop word as far as I know; ask the reviewer about "exponeringstrappa"/"varutrappa" for the set.
- "Rita en brygga" on the Shops tab, "Designa →" on the product cards: choose one verb.
- "ritningarna godkänns, eller ändringar begärs" is stiff. Suggest "ni godkänner ritningarna eller ber om ändringar".
- Quote marks mix "Meddelande" with straight marks (riser page) and ”Ändra förfrågan” (order pages).
- Students tab tells readers to choose "Organisation", but the button is "Företag eller organisation" (seen in source, src/i18n.tsx line 1124).
- English too: the landing example says "a plinth 300 × 300 × 900 mm" while the product is called "Podium", and "Floor plinth" is another product.

## Limits
One browser engine, emulated phone width, no real phone or real shop owner. Validation bubbles come from the browser's own language, so I did not count the English bubble on the Swedish page as a fault.
