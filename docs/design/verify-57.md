# 57차 독립 검수

## 떠 있는 것
- live commit_ref: `648a29a39864c5649dd9f717fb045189fb476665`
- state: ready (deploy `6b34588d674d7540a6990b5b`, context production, branch main)
- published_at: 2026-12-30T01:04:37.172Z
- 첫 조회(01:04 UTC 무렵)에는 이전 커밋 fb2b794(19:08:49 UTC 배포)가 보였고, 약 2분 뒤 다시 보니 648a29a였음.
- 직접 열람: **로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.** 실제로 로그인 화면을 본 것은 아님. WebFetch 1회가 권한 요청 무응답으로 막힘. 오류 원문: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` (URL: https://sockel-lab.netlify.app). 재시도하지 않음. Netlify 설정은 requiresSSOTeamLogin=true.

## 판정: 반영됨
(떠 있는 커밋 = 648a29a, 10개 항목 모두 있음. 항목 1의 위치 설명만 실제와 다름.)

## 방법
`git checkout 648a29a`, `npm ci`, `npm test`(186/186 통과), `npm run build` 성공, `vite preview --port 4317`(검사 뒤 그 프로세스만 종료). 자체 Playwright 스크립트(`verify57/check.js`, `verify57/edge.js`), 1280 영어와 390 스웨덴어. POST는 모두 로컬에서 200으로 가로챔. 날짜는 2026-12-30 기준.

## 항목별
1. **있음.** 보낸 뒤 `#done-email` 안 `#done-copy-top` 다음에 `#done-sheet-top`. 문구 en/sv 일치. 1280: 307×40, 390: 350×52. `sockel-order-SK-…-sheet.html` 받음(SVG 3개). 다만 390 sv에서 "둘째 줄"이 아님. 문단 3줄, 사본 링크, 홀로 남은 "·" 줄 아래에 있음(아래 결함 2).
2. **있음.** 순서 `#done-sheet` → 인쇄 → `#done-copy-bottom`. 390: 350×60(y 2371)이 350×43(y 2490) 위. 1280: 632×43. `#done-sheet`가 받은 파일은 위 링크의 것과 내용 동일. .txt도 위아래 모두 받음.
3. **있음.** 누르기 전 `#quote-by-year` 없음. 보내기 → POST 0, 초점 `quote-by`, 문구 en/sv 일치, 388×40 / 350×40.
4. **있음.** 비우면 없음, `0202-01-15` 입력만으로는 없음, 다시 보내면 POST 0이고 다시 뜸, 오늘+10일이면 사라지고 POST 1, `quoteWantedBy` = `2027-01-09 (…)`.
5. **있음.** `until` 없음과 `2027-02-30` 모두 `#answer-summary` 없음, `#answer-total` 있음(28 450 kr).
6. **있음.** 기본 "… if approved by 2027-01-19." / "… senast 2027-01-19.". `rd`가 유효일보다 앞이면 "in time" / "i tid". 같은 날도 동일.
7. **있음.** (1280에서 확인, 390 화면 폭에서도 확인) ready+20/valid+28: "Still blank (1): Valid until must be before the ready date …", 비활성. 같은 날도 막힘. 40/20: "Nothing blank. Total 15 550 kr…" + `#quote-days-warn`, 단추 켜짐, 632×77 / 350×114. 60/20: 경고 없음. 경계: 간격 34일 경고, 35일 경고 없음.
8. **있음.** `sockel-quote-SK-…-Q1.html` 받음. `quote-approve-by` 있음(en/sv). 링크 `…&total=15550&until=2027-01-19&n=5&ho=d&fr=900&rd=2027-02-28&pd=30`, 두 합계 주문은 `&collect=14650` 포함. 링크로 연 답 쪽의 합계(19 437,50 incl.)와 요약 네 줄 일치.
9. **있음.** 186/186. "session 57" 묶음 2개 통과, `src/core/quote.test.ts` 1030~1033의 session 57 줄 확인.
10. **있음.** pageerror·console error 0, 가로 넘침 0(첫 화면, 구성기, 주문, 연도 안내, 보낸 뒤 1280/390/320, 내부 견적 칸 1280/390, 답 쪽). 외부 요청 0.

## 목록 밖의 결함

### 1. 낮음: 연말연시에 "2년 앞" 한계가 1년 어긋남
`src/components/Order.tsx:1166`. 연도는 현지 시각(`today.getFullYear()`), 월일은 UTC(`isoDate(today)`)를 씀. 시계를 고정해 재현함.
- Europe/Stockholm, 2027-01-01 00:30(= 2026-12-31T23:30Z): `2029-06-01`이 보내짐(약 2년 5개월 앞).
- America/New_York, 2026-12-31 22:00(= 2027-01-01T03:00Z): `2028-06-01`(약 1년 5개월 앞)이 "Check the year…"로 막힘.
수정안: `const iso = isoDate(today); const quoteByFar = `${Number(iso.slice(0, 4)) + 2}${iso.slice(4)}``.
29 February(2028-02-29: 2030-02-28 보내짐, 2030-03-01 막힘)와 정확히 2년(2028-12-30 보내짐, 12-31 막힘)은 정상.

### 2. 낮음: 390에서 "·" 구분점이 혼자 한 줄, 인쇄에도 남음
`src/components/Order.tsx:1558`. 390 sv에서 사본 링크와 주문서 링크 사이의 "·"가 홀로 한 줄을 차지함(`verify57/out/390-sv-done.png`). 1280에서는 첫 줄 끝에 매달림. 인쇄 모드에서는 두 단추가 숨고 문장 끝에 "kopia nu. ·"가 남음(en/sv 모두). 수정안: 구분점을 없애고 두 링크를 각각 블록으로 두거나, 구분점을 `<span className="no-print">`로 감싸고 좁은 폭에서 숨김.

### 3. 낮음: 먼 미래 날짜에 주는 안내가 상황과 맞지 않음
`src/components/Order.tsx:2583`, 문구 `quoteByYear`(src/i18n.tsx). `2028-12-31`은 "오늘 이후"인데 "Pick a day from today on"이라고만 함. 2년 한계는 말하지 않음. 수정안: "… Pick a day within the next two years, or empty the field." (sv 동일).

### 4. 낮음: 간격 경고가 생산 휴지 기간을 계산하지 않음 (코드로만 확인)
`src/components/Order.tsx:139`, `src/core/documents.ts:849`. `readyFrom(validUntil, 5주)`만 씀. `brand.productionPauses`(2027-07-12~08-08, 미확정)를 걸치는 경우, 예를 들어 valid 2027-07-05 / ready 2027-08-10은 간격 36일이라 경고가 없음. 수정안: `pauseWithin(validUntil, readyDate, brand.productionPauses)`가 있으면 경고 한 줄 추가.

### 살펴보고 결함으로 보지 않은 것
- `quoteMissing`의 유효일 ≥ 준비일 차단, 답 쪽 "in time" 분기, `answerSummaryFromLink`의 `until` 검사: 확인한 경우에서 의도대로 동작.
- 유효일 = 준비일 하루 전은 막지 않고 경고만 함(설계대로).
- 새로고침 뒤에도 `#done-sheet-top`은 같은 내용의 파일을 줌.

## 확인하지 못한 것
- 배포된 URL 자체의 화면(위의 권한 차단). 떠 있는 커밋의 로컬 빌드로만 확인했고, Netlify가 만든 산출물과의 일치는 대조하지 않음.
- 실제 Netlify Forms 접수(POST를 가로챘음), 실제 휴대전화·Safari/Firefox(Chromium만), 실제 인쇄·PDF 출력(인쇄 미디어 모드로만 봄).
- 개인 구매자의 내부 견적 경로(판매자 정보가 없어 견적서가 막히는 설계).
