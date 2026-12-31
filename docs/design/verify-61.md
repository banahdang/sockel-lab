Checklist 14 / 14 present at the commit bb10c39; `npm test` 194 passed (194 expected), `npm run build` OK.

Method: fresh clone, `vite preview` on 4199, Chromium. Non-GET requests fulfilled locally, non-localhost requests blocked (none attempted). Date 2026-12-31.

| # | 1280 en | 390 sv | Note |
|---|---|---|---|
| 1 | present | present | Exact verdict. Boxes (64,2293) 687x143 / 350x177; 320: 280x234 |
| 2 | present | present | "Not an answer yet"/"Inget svar än"; link pressed, focus goes to #receive-by |
| 3 | present | present | Clipboard read (delivery line + verdict); "Copied"/"Kopierat" then reverts; (64,2396) 114x40 / 95x40 |
| 4 | present | present | Remove name, message, Undo (204,244) 32x40 with focus, name returns |
| 5 | present | present | Linked: "Send this order on..."; order from storage without link: "Is someone else placing the order?" |
| 6 | present | present | Labels T-01, P-01..P-04 typed as a user; (369,244) 62x40 / (20,219) 101x40; five lines and P-04 back |
| 7 | present | present | SVG and DXF really downloaded; label leads; unlabelled lines unchanged (checked at 1280 en) |
| 8 | present | present | Link ends &qb=2027-01-20&tr=packaging; reopened: day, packaging, 5 labels kept; hint exact |
| 9 | present | present | Sent (POST intercepted); link ends &c=cable.base&kg=40&cp=P-02&qb=2027-01-20&tr=packaging. Sent with a project name: link has pn= (1280, 390) |
| 10 | present | present | (64,524) 512x38 / 350x38 |
| 11 | present | present | focus: same-finish-undo, then same-finish-select |
| 12 | present | present | grep gives 2 lines (756, 1102). Code check only; a rendered quote with öre not checked |
| 13 | present | present | 194 passed, includes "session 61" with 2 tests |
| 14 | present | present | 0 pageerrors, overflow 0 on ARCH, sent, answer, item 11 at 1280 en, 390 sv, 320 en |

## Safeguards
- (i) Present: `netlify.toml` ignore = `[ $(date -u +%Y%m%d) -lt 20270201 ] || git diff --quiet ...`
- (ii) Present: commit message of bb10c39 ends its subject with `[skip netlify]`.

## Defects beyond the list (ranked)

### 1. MEDIUM: the copied answer carries instructions and questions meant for the person filling in the form
- Reproduce: ARCH + `&c=receiveBy.2027-01-10` (or `c=handover.collect~deadline.2027-01-10`), press #strip-copy.
- Saw: copied text ends `Send the request anyway and choose "Faster if possible" in the form: the quote says whether the date can be met.` (sv the same with ”Snabbare om möjligt”).
- Reproduce: ARCH + `&c=handover.collect~deadline.2027-03-31`, press copy. Saw: ends `The quote confirms the dates. Is that day an opening?` (sv `Är den dagen en öppning?`).
- Expected: text that can be passed to a client or colleague, with no form instruction or dangling question. No link/button labels (e.g. "Add the latest day...") are copied.

### 2. LOW: an impossible quote day in a link is sent although the field looks empty (new `qb` parameter)
- Reproduce: ARCH + `&qb=2027-02-31&tr=flat`; fill organisation, name, email, address; send.
- Saw: #quote-by is empty, no warning; POST has `quoteWantedBy: 2027-02-31 (the customer's wish, nothing was promised)` and `"quoteBy": "2027-02-31"`; done page says "Quote wanted by 3 March 2027 (your wish, not a promised day)". "Copy link to this order" keeps `qb=2027-02-31`.
- Expected: dropped like `qb=garbage`. Needs a hand-edited or damaged link, hence low. (`Date.parse` accepts 31 February; cart.ts ~line 281.)

### 3. LOW: after "Put it back", an open empty label field has moved to another line
- Reproduce (1280): ARCH, "+ Add a label" on line 3 (type nothing), Remove line 1, Put it back.
- Saw: open field is mark-3, then mark-2 after removal, and still mark-2 after put-back. Expected mark-3. No typed data affected. (undoRemove does not shift markOpen back.)

### 4. LOW: stale "Undo" for the project name comes back
- Reproduce: ARCH&pn=Old%20name, "Remove the name", open the hand-over block, type "New name" in #project-name (Undo disappears, correct), then empty the field.
- Saw: "Project name removed. Undo" again; Undo writes "Old name" into the field. Expected: no undo after a new name was typed.

### 5. LOW: keyboard focus is lost after Undo of the project name
- Reproduce: ARCH&pn=Proj, Tab to "Remove the name", Enter, Enter on Undo.
- Saw: name returns, document.activeElement is BODY. Expected: focus on the name line or the Remove button.

## Break tests that behaved acceptably
- (a) Quantity change after a removal hides "Put it back" (it returns if the quantity is set back; a label typed on another line does the same). Two removals: only the last one can be put back (the 1100 line returns, 1200 stays gone). Only line removed: empty page shows "Put it back" (355,372); order, label and typed organisation recover; linked project, quote day, travel and date also recover.
- (c) `qb=garbage&tr=garbage`, `qb=2027-13-45`: no error, ignored. `qb=2020-01-01`: field shows it with visible "That day has already passed, so it is not sent", and it is not posted. "Copy link" still carries the past day (minor).
- (d) Opening date only: sensible. Past date: no copy button, only the verdict. No date: no copy button.
- (e) Private buyer, linked order, 1280/390: one #handoff ("Ordering together with classmates or friends?"), no #project-name.
- (f) #strip-copy, #line-removed-undo, #link-project-clear/undo reached and activated with Tab/Enter; focus-visible outline solid 2px rgb(17,17,17).
- (g) No duplicate element ids found (all details open at 1280/390/320; private; empty-and-restored).

## Not checked
- Real phone, Safari/Firefox, screen reader; DXF not opened in CAD (text only).
- Answer page with a real quote link; rendered internal/customer quote documents for the öre (item 12 is a code item).
- The live Netlify site and deploy state (excluded by the rules).

Scripts, screenshots and downloads: scratchpad/v61/ (walk.cjs, check.cjs, brk.cjs, kb.cjs, more.cjs, out/). Preview server on 4199 stopped by process id; port 4173 and /home/claude/sockel-lab left alone. Nothing pushed or committed.
