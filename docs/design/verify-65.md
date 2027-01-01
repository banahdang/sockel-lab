# Verification of session 65 (commit a6a2df8), local only

## Preconditions
- Commit message of a6a2df8 contains `[skip netlify]`: present.
- netlify.toml ignore line still has `-lt 20270201`: present.
- npm ci ok; npm test: 202 / 202 passed; `describe('session 65')` with two tests: present (src/core/quote.test.ts:2801). npm run build ok (only the chunk-size warning).
- Served with `vite preview --port 4199`, stopped afterwards by its own process ids. The 4173 server was left running.

## List items (1280 en, 390 sv, 320 en)
| # | Item | Result |
|---|---|---|
| 1 | #assembled-line text and position | present |
| 2 | goto opens group, focuses first packing button; flat text; goto gone | present |
| 3 | More choices heading | present |
| 4 | closed fold, apply, status line, undo restores fold | present (but see defect 1) |
| 5 | order sheet unloading / Assembled; dock; none when collected | present |
| 6 | #done-nothing-to-do, directly after the number paragraph; private "Du" | present |
| 7 | riser opens with None/Ingen pressed; Man shows the figure; podium Man | present |
| 8 | 202 tests, session 65 block | present (quote line checked by test only) |
| 9 | 0 page errors, 0 overflow, 0 duplicate ids on first screen, riser, filled order, sent page | present |

9 / 9. Positions: all nine stated coordinates/sizes (items 1, 4, 6 at three widths) match exactly (0 px difference).

## Defects
1. MEDIUM (keyboard / screen reader; introduced by session 65). Focus is lost after "Put the finishes back".
   Steps: `?order&items=riser.300.300.150.18.raw.domino*6~cube.400.400.400.18.birch.domino*2&buyer=organisation&lang=en` -> open "Same finish on all pieces" -> choose Birch, clear oil -> Apply -> Enter on "Put the finishes back".
   Result: document.activeElement is BODY, the fold is closed (mouse and keyboard, all three widths). Cause: Order.tsx undo handler still focuses `#same-finish-select`, which now sits inside a closed `<details>`. The previous code showed that select, so focus landed on it. Fix: focus `#same-finish-summary` (or open the fold first).
2. MEDIUM-LOW. The sent page's "You do not need to do anything until the quote arrives." can be contradicted by text next to it.
   Steps: same order, fill company/name/e-mail/address, put 2027-03-15 in the first date field, send.
   Result: warning #done-opening-only says "Approve earlier, or change the request and add the latest day you can receive the pieces."
   Also in every case the next paragraph says "No automatic e-mail comes before the quote, so keep a copy now." With a bench whose use is left open (`bench.1200.350.450.18.birch.domino*1`) #done-bench-open also invites "Change the request".
3. LOW. With "collect" chosen the line still says "The pieces arrive assembled, ready to use." / "Möblerna kommer monterade" although the buyer fetches them.
4. LOW (cosmetic). Opened fold repeats itself: heading "Same finish on all pieces", then "The pieces have different finishes. Same finish on all pieces:" (same in Swedish; see 320 sv).
5. LOW. After choosing flat-packed the line beside the total has no way back (the button disappears; as the list describes it); the buyer has to find the buttons in "More choices".

## Hunted, no defect
- Fold summary: focusable, Enter opens, Space closes, Tab goes to the select, visible focus style in CSS; focus moves to undo after Apply.
- "Flat-packed instead?" by keyboard: focus on "Assembled"/"Monterade", in view, outlined.
- Order sheet: all four unloading choices print their own line (street door, dock, ground floor, stairs/lift); none when collected.
- Riser opened with "Change in 3D": None. Tab switching: podium -> Man, back to riser -> None; an explicit choice (None, Woman) is kept across tabs.
- Print emulation: the fold and "Flat-packed instead?" are hidden; the assembled sentence and the sent-page sentence print.
- 320 px sv with fold and More choices open: no overflow.
- A POST answered with 500 does not show the sent page.

## Not checked
- The deployed site (behind login; not opened), real phones, Safari, screen readers, native-speaker Swedish review.
- The customer quote's unloading line on screen (unit test only).
- PDF output of the print view (only print-media visibility).
