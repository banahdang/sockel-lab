# Verification 60b: commit 4899f0d (same-finish control)

## Basics
- Commit message contains `[skip netlify]`: yes. netlify.toml ignore still has `[ $(date -u +%Y%m%d) -lt 20270201 ] ||`: yes.
- npm ci ok, npm test 192/192, npm run build ok (chunk-size warning only). Served on :4181, all non-GET requests fulfilled locally.

## D1: FIXED
en and sv, 1280/390/320: apply Birch, clear oil, then #all-raw-apply. Finishes raw/raw/raw, only "All pieces are now unfinished. Put the finishes back"; #same-finish is gone.

## D2: FIXED
- Focus select, ArrowDown x3 and ArrowUp: finishes stayed raw, birch, birch (select value unchanged or not, no line changed).
- Tab goes to #same-finish-apply, Enter applies (the arrowed value, white stain, was applied).
- Apply is disabled while nothing is chosen. Select accessible name: "Same finish on all pieces:".

## D3: FIXED for the reported case (but see N1)
#same-finish-undo restores raw, birch, birch (en "Put the finishes back", sv "Återställ ytbehandlingarna") at all widths.

## After D1: #all-raw-undo
Finishes become birch, birch, birch (the state just before "unfinished"). Correct as a one-step undo. The original mix can no longer be restored from the page: #same-finish does not come back, not even its undo (low).

## Send without touching the control
390 px: order sent, #order-done-heading shown, one POST (intercepted).

## Layout
Horizontal overflow 0 and no page/console errors at 1280/390/320, before and after applying.
| #same-finish (w x h) | 1280 | 390 | 320 |
|---|---|---|---|
| en before | 687x40 | 350x57 | 280x74 |
| en after | 687x40 | 350x57 | 280x57 |
| sv before | 687x80 | 350x74 | 280x74 |
| sv after | 687x40 | 350x57 | 280x57 |
Select 212-213x40, apply 40-51x40, undo 138-173x40.

## New defects
N1 (medium): the undo restores by line position and can give lines the wrong finish.
1. Open the test URL (riser raw x3, platform birch x1, cube birch x2), at 1280.
2. Apply "Birch, white stain".
3. Line 3: "Give each piece its own number" (open the line first if folded). 4 lines; #same-finish hidden.
4. Remove line 1 (riser). 3 lines again, and "All pieces are now: ... Put the finishes back" reappears.
5. Press it. Result: platform raw (was birch), cubes birch.
Cause: validity is only `before.length === items.length` plus all the same finish; split() and remove() clear rawUndo but not sameFinishDone (Order.tsx ~1244, ~1258, ~2056). aside-add (~1379) does not clear it either (not tested). Fix: setSameFinishDone(null) in those three places.
Rare sequence, but the wrong finish is silent.

N2 (low): the disabled apply button looks exactly like the enabled one (color rgb(68,68,68), opacity 1, cursor pointer, underline in both). Clicking "Change" before choosing does nothing, with no hint.

N3 (low): focus falls to <body> after apply and after undo, because the pressed button is removed. Keyboard users lose their place (the next Tab did reach #same-finish-undo in Chromium).

Minor: a chosen but unapplied value survives all-raw then all-raw-undo (select still shows "black", apply enabled). The page has two buttons both named just "Change" (this one and #all-raw-apply). The apply-undo is lost on reload (component state only).

## Not checked
Safari, Firefox, real phones, screen readers (including whether the status text is announced), macOS keyboard behaviour, the live site and Netlify (by instruction).
