# Sockel research 61 (simulated business), 2026-12-31

Web calls used: **30 of 30** (13 WebSearch, 17 WebFetch, including failed ones). No outside contact was made.

How to read the evidence labels: "page summary" means WebFetch returned a tool summary of the page body (not verbatim text). "title only" means only a search-result title and URL were seen. The search tool returned titles and links, no snippets.

## A. New prospects (8 rows)

Duplicate check: grep of names in prospects.csv found none of these eight. Only **three Danish** rows could be sourced (one of them with an unconfirmed city), so five northern Swedish venues fill the list. Two of those five are weak (title only).

```csv
기관,도시,국가,세그먼트,유형,전시 성격,구매 담당 역할,공개 연락 경로,출처 URL,적합도와 이유,상태,다음 행동,비고
Stibo Complete,Horsens (Saturnvej 65),DK,미술·디자인·건축 업종,Production company (printing and event/expo),"Event and expo, installation, interior fittings, display systems; case study of a Nanna Ditzel exhibition at Trapholt",project manager for events and expo (추정),info@stibocomplete.com / +45 7626 3600,https://stibocomplete.com/en/industries/arts-events-leisure/,"3: does exhibition production, but may build or source fittings itself (추정)",보류,"Once Danish sales terms are set, check whether plinths are bought in","Page summary. In-house plinth production unconfirmed"
1+1 Design,Aarhus C (Grønnegade 41),DK,미술·디자인·건축 업종,Styling / visual merchandising / exhibition design studio,"Shop and showroom layouts, display fabrication, exhibitions of handwoven textiles; showed an exhibition at Trapholt",studio owner / designer (추정),1x1@1x1design.dk / +45 70 20 10 41,https://1x1design.dk/udstillingsdesign/,"3: designs displays, but states it also fabricates them (추정)",보류,"Once Danish sales terms are set, check current activity and whether it outsources plinths","Page summary. No date on recent work seen; current activity unconfirmed"
Interaktive Oplevelser ApS (Make Me Feel),미확인 (lists Aarhus and København among areas served),DK,미술·디자인·건축 업종,Interactive experience and exhibition studio,"Consultancy, design and production of exhibitions, e.g. Bang & Olufsen 100-year exhibition and Bovbjerg Fyr exhibition design",project lead (추정),info@makemefeel.dk / +45 4251 4255,https://makemefeel.dk/about/,"2: interactive installations are the focus; plinth need not shown (추정)",보류,"Confirm the city first (it may be in Copenhagen, outside this segment)","Page summaries of home and about pages. City and street address not stated. E-mail is an image on the page, address inferred by the reading tool"
"Umeå konsthall, Väven",Umeå (Storgatan 46 A),SE,공공 전시장,Konsthall,"미확인 (programme not read)",exhibition technician (추정),+46 90 16 33 00 (published venue number),https://konstkalendern.se/gallerier.php?landskap=V%C3%A4sterbotten,"4: a konsthall is likely to change exhibitions and need plinths (추정)",미접촉,Find the municipality's own page for the programme and a general e-mail,"Page summary of a third-party listing, which shows the venue website as missing or not working. Date of listing and current operation unconfirmed"
Kvinnohistoriskt museum,"Umeå (Väven, Storgatan 46)",SE,공공 전시장,Museum,"미확인 (by name, women's history; programme not read)",exhibition producer (추정),+46 90 16 34 98,https://konstkalendern.se/gallerier.php?landskap=V%C3%A4sterbotten,"3: changing-exhibition need plausible, not shown (추정)",미접촉,Open the museum's own site (kvinnohistoriskt.se) to confirm operation and programme,"Page summary of a third-party listing. Own site not opened"
Ahlbergshallen,Östersund (Rådhusgatan 42),SE,공공 전시장,"Exhibition venue listed as a museum (label inferred from link name)",미확인,culture and leisure administration / exhibition coordinator (추정),kulturochfritidsnamnden@ostersund.se (municipal committee mailbox) / +46 63 14 42 52,https://www.konstkalendern.se/gallerier.php?ort=%C3%96stersund,"3: municipal venue; programme unknown (추정)",미접촉,Confirm on ostersund.se that it still holds changing exhibitions,"Page summary of a third-party listing. Current operation unconfirmed"
Gävle Konstcentrum,Gävle,SE,공공 전시장,Art centre (from the name; 미확인),미확인,exhibition technician (추정),대표 경로 미확인,"https://www.konstkalendern.se/gallerier.php?exhibitor=G%C3%A4vle+Konstcentrum&lopnr=96122&visa=ja","3: art centre by name; nothing else known (추정)",미접촉,Open its own or the municipal page,"Title only; page NOT opened. Operation, operator and programme unconfirmed"
Fotomuseet Sundsvall,Sundsvall,SE,공공 전시장,Photography museum (from the name; 미확인),미확인 (photography by name),curator (추정),대표 경로 미확인,"https://www.konstkalendern.se/gallerier.php?galleri=&lopnr=1166&namn=Fotomuseet+Sundsvall","2: photography is mostly wall-hung, little plinth need (추정)",미접촉,Check that it exists and is open before keeping the row,"Title only; page NOT opened. Operation unconfirmed"
```

Side findings (not new rows):
- **MTAB is already listed (P-241, city 미확인).** https://mtab.dk/udstillingsproduktion/ (page summary) gives info@mtab.dk, +45 4673 2486, and says MTAB builds showcases, plinths and walls in its own workshop. That points to competitor or partner more than customer (inference). City still not stated.
- Copenhagen-based, so outside this brief and not added: YOKE ApS (Njalsgade 25B, København S; museum exhibitions; mail@yoke.dk; https://www.yoke.dk/dk/museum-interiour-design). Mentze Ottenstein (https://mentzeottenstein.com/projects/; many museum exhibitions; city and contact not seen, so not added).

## B. Three Norrköping rows

| Row | Operating now | Media | Run by | Evidence |
|---|---|---|---|---|
| P-531 Konstforum Norrköping | 미확인 | 미확인 | 미확인. The site redirects to konstforumnorrkoping.konstforeningar.se, which suggests an art association (inference only) | https://www.konstforumnorrkoping.se/ returned a 302; the redirect target could not be opened (열람 실패, see Limits) |
| P-532 Galleri Kronan | 미확인 | 미확인 | 미확인 | No own site in the search results. The search was limited to guessed domains (gallerikronan.se / .com), so this does not show that no site exists |
| P-533 Verkstad | 미확인 | 미확인 | 미확인 | Site is in search results under the name "Verkstad konsthall" but could not be opened (redirect between https and http) |

Verkstad, title only (undated): pages titled "Workshop med BOOM!", "Konsthantverkspodden x ÄTA: Ur hand i öra", "Karl Larsson / PUUT visar bilder (Norrköping)", "Between Places" and an archive (https://verkstadkonst.se/arkivet/). A craft podcast event hints at interest in craft, but it says nothing about current operation.

No change to the three CSV rows is justified, apart from noting these attempts.

## C. Benchmark: Plinths and Display Cases (Ireland domain)

URL read: https://www.plinthsanddisplaycases.ie/900000000-plinth-made-to-order.html (tool summary of the page body; quoted strings may differ from the original). The page mentions "Solits plinth colour", so it may be connected to Solits, which was already covered (not confirmed). Treat it as possibly not independent.

- **Configurator:** the page description says "Calculate your plinth here, different materials and sizes you can define by yourself". The actual input fields and numeric min/max were not visible. Larger sizes: "It is possible to order plinths with larger dimensions than stated here. Just get in touch with us for a quote". Cabinet-and-storage plinths are calculated in their own section.
- **Price:** shows both "€ 0,00 ex. VAT" and "€ 0,00 incl. VAT" (empty placeholders) and "Starting from Price €0.00". A calculator suggests an instant price; live behaviour was not tested.
- **Ordering:** "Add to cart"; quote request for oversize.
- **Options:** RAL colour link and matt/bespoke plinth colour; "UV bonding" for acrylic cases. Delivery or collection choice, assembly, samples, drawing/CAD download and express: not mentioned on this page (may exist elsewhere).
- **Delivery time:** "Delivery time depends of material"; per product, e.g. "9-11 working day(s)" (bespoke white plinth) and "24-27 working day(s)" (bespoke glass plinth).
- **After ordering:** no status page, change or cancel function described. Footer links "Return & service", "Right of withdrawal", "Withdraw from contract", "Complaints" were not opened.

Ideas for Sockel (inference): show ex. and incl. VAT side by side; give a lead time per material; offer a quote route when a size exceeds the limits.

Only one site was benchmarked because of the call budget.

## D. Riksbank reference rate, first half of 2027

**미확인.** https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ was opened (stored copy retrieved 2026-12-30 23:09 UTC). The summary covered only the first 100,000 of 126,954 characters, mostly navigation: no rate table, no publication date, no value for 2027-01-01. The unread remainder was not fetched because the budget was used up. This is **not** evidence that the value is unpublished. The 2026 second-half value of 2.00 % (earlier notes) was neither confirmed nor corrected. Next run: read this page from offset 100000.

## Limits

Failed or incomplete fetches, with exact error text:
1. https://raybender.dk/visuel-formidling-museum-udstilling-design-installation-interaktiv-animation-motion-oplevelsesindustri/ : "Not fetched: https://raybender.dk/visuel-formidling-museum-udstilling-design-installation-interaktiv-animation-motion-oplevelsesindustri/ failed at its site (client_error), and nothing of the page was retrieved."
2. https://operateexperience.dk/vores-services/udstillingsdesign : "ROBOTS_UNREACHABLE ... This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. Possible causes: the site had an error or did not answer in time, or the web address does not exist."
3. https://www.konstforumnorrkoping.se/ : "REDIRECT DETECTED ... Redirect URL ...: https://konstforumnorrkoping.konstforeningar.se/ Status: 302 Found"
4. https://konstforumnorrkoping.konstforeningar.se/ : "PROVENANCE_REQUIRED ... The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."
5. http://verkstadkonst.se/ : "REDIRECT DETECTED ... Original URL: https://verkstadkonst.se/ ... Redirect URL ...: http://verkstadkonst.se/ Status: 302 Found" (the tool upgrades http to https, so it loops; not retried)
6. https://polkadot.dk/ : opened, but only a logo and menu; no address, services or contact. Not added.

Web calls: 30 (13 searches, 17 fetches). Allocation drifted: Task A took more than the planned 18.

Not found or not done:
- 8 to 10 *Danish* studios outside Copenhagen: only 3 rows (1 with unconfirmed city). No Odense, Aalborg, Kolding, Vejle or Esbjerg exhibition studio was sourced. This does not mean none exist.
- No Norrbotten venue was added (Luleå listing page not opened; several Norrbotten venues are already in the CSV).
- Programmes of the five Swedish venues; general contacts for Gävle Konstcentrum and Fotomuseet Sundsvall.
- All of Task B's three questions for all three galleries.
- A second benchmark site; configurator input limits and after-order functions for the first.
- The 2027 first-half reference rate and its publication date.
- No Lund University units were added.
