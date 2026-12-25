# Critique 37: student, private, 390 px, collecting near Malmö

Basis: screenshots, `out.json`, code. The capture shows "Deliver"; collection behaviour is read from `Order.tsx`. y is approximate.

## Findings, most blocking first

**1. When she pays is answered three ways.** `privateNote` (y 2360), `consumer[2]`, `next-steps` (y 4773)
- "The quote states when the payment is due", nothing charged before approval, and "We build, hand over and then send the invoice". Is there a deposit? That is an email.
- Fix: the owner confirms one rule, used everywhere including `terms(false)`. If next-steps is right:
  - EN: "No advance payment. You get an invoice after handover and pay by bank transfer. The quote states the due date. No card or Swish."
  - SV: "Ingen förskottsbetalning. Du får en faktura efter överlämningen och betalar med banköverföring. Förfallodagen står i offerten. Inte kort eller Swish."

**2. Collecting removes freight, but out of sight.** Collect button (y 3515), total (y 1205)
- "Deliver" is preselected. Choosing collection updates the total label and adds a 0 kr row, about 2,300 px above her thumb. `demo` (y 1555) still says "Delivery is quoted separately".
- Fix: repeat the sum under the choice and above Send; drop that sentence when collecting.
  - EN: "Your total: 12 938 kr incl. VAT. No freight. The quote confirms the price."
  - SV: "Ditt pris: 12 938 kr inkl. moms. Ingen frakt. Offerten bekräftar priset."
  - Delivery: "… + freight, stated in the quote" / "… + frakt, som anges i offerten".

**3. A legal wall precedes the first field.** `.consumer-note` (y 2426–3110)
- One payment paragraph, six bullets and a tick: about 750 px. Free cancellation is bullet three.
- Fix: show three lines.
  - EN: "Prices include VAT." / "Change or cancel free of charge until you approve the drawings." / "After that, made-to-measure pieces cannot be returned, unless the quote says otherwise."
  - SV: "Priserna är inklusive moms." / "Ändra eller avbeställ utan kostnad tills du godkänner ritningarna." / "Därefter kan måttbeställda möbler inte lämnas tillbaka, om inte offerten anger annat."
- Close the rest (complaints, ARN, statute, seller) under "Your rights and the seller" / "Dina rättigheter och säljaren". Move the tick directly above Send. Get the shortened wording checked legally; fault rights must stay clear.

**4. The tick contradicts the notice.** `consumer[1]`, `consumerAck` (y 3040)
- The notice says suggested, unchanged sizes may be treated differently; the tick has no exception. The Students button itself opens a ready-made 300 × 300 × 900.
- Fix: add to the tick "The quote states any exception." / "Offerten anger eventuella undantag."

**5. Ordering with classmates breaks after "Copy link".** `#handoff` (y 1616), Students bullet 6
- Classmates are told to check their line, but the handoff says recipients "send the request": three people may send the same order. Nobody says who pays, and a changed copy does not update hers.
- Fix: for private, one closed row, "Ordering together?" / "Beställer ni tillsammans?", replacing `#not-buyer` too.
  - EN: "Send the link so everyone can check their pieces. One person sends the request and gets the invoice. If someone changes the order, they must send you a new link."
  - SV: "Skicka länken så att alla kan kontrollera sina möbler. En person skickar förfrågan och får fakturan. Den som ändrar något måste skicka en ny länk till dig."

**6. The site forgets she is private.** `Order.tsx` line 810, `linkChoices()`
- `customer` always starts as "organisation", even from the Students button (which passes only `vat=inc`), and is neither saved nor in the link. After a reload, required organisation and invoice fields return.
- Fix: save it for the tab, set it from the Students link, carry it in the order link. Label: "Private person" / "Privatperson".

**7. Identity precedes decisions, and business blocks fill the route.** y 1430–2230, 3359
- Private order: who → collect or deliver → date → options and notes → contact → total, next steps, tick, Send.

| Block | For private |
|---|---|
| Handoff, `#not-buyer` | Finding 5 |
| PDF, DXF, SVG, sheet | One closed "Files" / "Filer" |
| "Also send the quote…" | Closed: "+ Send a copy to someone else" / "+ Skicka en kopia till någon annan"; no architect hint |
| Invoice fields | Already hidden |
| Carrier, address, hours | Already hidden when collecting |
| Weight paragraphs | "3 pieces, about 28 kg. Tallest 900 mm." / "3 möbler, cirka 28 kg. Högsta 900 mm." |

**8. How the quote arrives and is approved is unsaid.** `next-steps` (y 4773)
- "We send a written quote" names no channel or action, so she expects correspondence.
- Fix, if approval works this way:
  - EN: "The quote and drawings come by email. To approve, reply 'Approved'."
  - SV: "Offerten och ritningarna kommer via e-post. Svara 'Godkänt' för att godkänna."
- A one-tap approval page would serve the no-email goal better. State a reply time only once the owner commits to one.

## Keep

1. **Students panel:** real price incl. VAT, unfinished birch, collection, counting back from the opening, direct button.
2. **"Sending the request does not bind you to buy"** with three steps above Send.
3. **Closed optional choices with the standard preselected,** and an opening date that returns the last approval day.
