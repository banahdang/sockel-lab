# Verification 60: commit d819542 (independent check)

Step 1: commit message contains `[skip netlify]`: yes. netlify.toml `ignore` keeps `[ $(date -u +%Y%m%d) -lt 20270201 ] ||`: yes.
`npm ci` ok, `npm test`: 192 passed (1 file); `describe('session 60')` with two tests present. `npm run build` ok (only the chunk-size warning). Served on :4180; POSTs intercepted.
Widths: 1280 en, 390 sv, 320 en. Page errors: 0.

## The 12 items
| # | result | evidence |
|---|---|---|
|1|present|Shops/Butiker tab: "Design a riser" and #shop-steps href `?p=riser&w=400&d=250&h=150&t=18&f=birch` (+`#sets`)|
|2|present|button text exact in en/sv; 169x88 at (28,574) / 172x103 at (20,954) / 137x134; click gives order with lines 1-3, 5 800 kr|
|3|present|texts exact; 687x40 at (64,1791) / 350x74 / 280x74, select h40; after birch no unfinished line; single-finish order has no #same-finish|
|4|present|texts exact; 388x30 at (854,197) / 350x30 / 280x45; gone for Private|
|5|present|#reference-hint and #public-hint as listed (en, sv)|
|6|present|link and placeholder exact; 390: text 177 px in 244 px (screenshot out/label-390.png)|
|7|present|"Request number:/Förfrågans nummer: SK-..."; #done-no-reference exact, 612x48 at (84,1158) / 330x96 / 260x120; total 6 pieces 19 600 (24 500); downloaded .txt contains the none-given line|
|8|present|delivery with ABC-1: no #done-no-reference, #done-admin and .txt show ABC-1 (total 19 300 there because finishes stay mixed)|
|9|present|landing "5 312,50 kr"; private sent "1 piece · 5 312,50 kr incl. VAT"; no no-reference line|
|10|present|heading "How ordering works/Så går en beställning till"; small business group before museum/municipality group; no "for institutions"|
|11|present|192 passed|
|12|present|scrollWidth-clientWidth = 0 on landing, riser, order, sent at all three; 0 errors|

## Defects found beyond the list

### D1 (medium): "All pieces are now: <finish>." stays on screen after it has stopped being true
1. Clear storage, open `?order&items=riser.400.250.150.18.raw.domino*3~platform.1200.800.150.18.birch.domino*1~cube.400.400.400.18.birch.domino*2&lang=en`.
2. In "Same finish on all pieces" choose Birch, clear oil.
3. Press "Change" in "All pieces unfinished instead: 18 100 kr excl. VAT".
Result: all three lines read "Birch, unfinished (sanded)", total 22 625 kr, but the screen says both "All pieces are now: Birch, clear oil." and "All pieces are now unfinished. Put the finishes back".
Cause: the all-raw apply handler (Order.tsx ~2086) does not reset `sameFinishDone`.

### D2 (medium): the new select applies on a bare arrow key, and only the first option is reachable that way
1. Same URL. Tab to the select (reachable; accessible name "Same finish on all pieces:").
2. Press ArrowDown (closed list; Chromium on Linux, the same behaviour is expected on Windows).
Result: every line at once becomes Birch, clear oil (total 24 125 -> 24 500). Further ArrowDown presses change nothing, because `value=""` resets the select each time. ArrowUp did nothing.
Opening the list first (Alt+Down, Space or Enter) then arrows + Enter works, and type-ahead "Birch, w" reached white stain. So operable, but a keyboard user can change all finishes without meaning to (WCAG 3.2.2 type of problem). Not tried on Mac, Safari, Firefox.

### D3 (low to medium): no way back to the mixed finishes after using the select
Choose a finish in the same select: the original per-line finishes are gone; no "Put the finishes back" for this control (the neighbouring unfinished control has one). "All pieces unfinished instead -> Put back" returns to the unified finish, not the original mix. Restoring needs reopening the link or changing each line in the configurator.

The other combination works: unfinished "Change" first, then "Put the finishes back" restores the mix and the "different finishes" text.

## Checked, no defect
- Configurator: 7 products x 5 finishes x en/sv at 320/390/1280 (private view): no horizontal overflow, no set button clipped, no one-decimal prices.
- Private order page at all widths, both languages: no overflow (also after choosing unfinished); öre shown with two decimals.
- Downloaded order sheet (private and company): amounts consistent (private 5 312,50; subtotal 4 250; VAT 1 062,50).
- Excl. VAT amounts seen were whole kronor. After removing a line, incl. VAT total "17 687,50 kr" is correct.
- ?order&internal (1280), with items and empty: no errors, no overflow, no NaN/undefined.

## Not checked
Real phones, Safari, Firefox, screen readers; Mac keyboard behaviour; Swedish wording quality; internal documents' krona rounding (LOG already states it as open); the live site and Netlify (by instruction); paper printing.
