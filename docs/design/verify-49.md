# sockel-lab 49차 검수 (독립 검수, 2026-12-28 UTC)

## 판정: **반영됨**
떠 있는 커밋 = 푸시한 커밋(21e2147)이고, 검수 목록 13개 항목이 모두 확인됨. 목록 밖 결함은 아래 (d)에 따로 적음(판정에는 넣지 않음).

## (a) 떠 있는 커밋
- Netlify currentDeploy `6b31b774d7b0bd61d844acc9`: commit_ref `21e214702edcbb3b488de4c389db0492f175db50`, state `ready`, published_at `2026-12-28T01:12:33.540Z`, context production, branch main. 첫 조회에서 일치해 다시 볼 필요 없었음.
- https://sockel-lab.netlify.app: **로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.** WebFetch 오류 원문: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` (로그인 화면까지도 못 감. 다시 시도하지 않음.) Netlify 설정은 requiresSSOTeamLogin=true.

## (b) 빌드와 목록
새 clone → checkout 21e2147 → `npm ci`(취약점 0) → `npm test` 152/152 → `npm run build` 성공(500 kB 초과 청크 경고만) → vite preview 4950 → Chromium, 1280×800 / 390×844 / 320×640, en / sv. 모든 POST는 route.fulfill로 가로챔.

| # | 결과 | 실제로 본 것 |
|---|---|---|
|1|있음|`#strip-verdict` class `strip-note`, 글은 en/sv 모두 목록 그대로. `#strip-add-receive` 글 일치. `#strip-date` 1280: x64 687×103 / 390: x20 350×137 / 320: 280×177 (목록과 같음)|
|2|있음|단추 → 초점 `INPUT#receive-by[name=receiveBy]`. 2027-04-06 → `strip-ok` "In time for 6 April 2027, … by 2 March 2027 …" / "Hinner till 6 april 2027, …" (문장 자체의 문제는 E1)|
|3|있음|+38일(2027-02-04) → `strip-warn` "Possible on paper, but … approved by 31 December 2026, within a week …" / "Möjligt på papperet, men …". 2027-01-08 → `strip-warn` "For 8 January 2027: tighter than the usual 5 weeks …" / "Till 8 januari 2027: snävare …". 받는 날 비우고 0202-04-10 → `#strip-verdict` 없음|
|4|있음|`#collect-instead`, `#both-instead`("Not sure? Quote both" / "Osäker? Offerera båda"). 누르면 `#freight-value` "both in the quote"/"båda i offerten", `#handover-both` aria-pressed=true, `.handling-line` "8 pieces. Largest footprint 500 × 500 mm …" 보임, 초점 `TD#freight-label`|
|5|있음|`#narrowest-mm`은 `#handover-note` 뒤, required 아님, 라벨 일치. 800 → `muted small` "Every piece has at least one side under 800 mm. …" / "Varje möbel …". 380 → `warn` "Will not pass 380 mm assembled: Podium 400 × 400 × 1000; Podium 500 × 500 × 900 mm. …" / "Går inte genom …", 150 높이 받침은 이름에 없음|
|6|있음|`212 000-1124`, `162120001124`, `212000-1124` → `#public-body-hint` 나옴, `556677-8899` 없음. 안내는 label 밖, label 글 "Organisation number optional"/"Organisationsnummer valfritt", aria-describedby=public-body-hint. Enter → 초점 `BUTTON#invoice-peppol` aria-pressed=true|
|7|있음|배송: `#invoice-address-differs-line` 글 일치, `#invoice-address` 없음. 수령: `#invoice-address` required, 라벨 "Company address for the invoice"/"Företagets adress för fakturan", 체크 줄 사라짐|
|8|있음|가로챈 POST: `narrowestMm=380`, `invoiceAddress=Fakturagatan 1, 21100 Malmö`, orderRecord `choices.narrowestMm=380`(청구 주소는 기록에 없음, 설계대로). `#done-narrowest` en/sv 일치, 첫 문단에 "You pay by invoice after you have the pieces"/"Ni betalar mot faktura …", "nothing is charged"/"inget debiteras" 없음|
|9|있음|390×844: 둘째만 열고 첫 줄 Remove [false,true]→[true]. 첫 줄만 열고 Remove [true,false]→[false]. en/sv 동일, 초점 `#line-removed`|
|10|있음|`?order&internal` 320, en/sv 넘침 0. 접수 기록을 올린 상태에서도 0|
|11|있음|**화면으로도 확인.** 가로챈 orderRecord를 `#record-file`에 올림 → 지급 일수·공차 0 → `#quote-missing`에 "Payment days (0 is read as not filled in) · Permitted deviation (mm; 0 is read as not filled in)". 견적→승인→준비→인계까지 진행 → 청구서 초안 "Sent as: e-invoice (Peppol)" / "Skickas som: e-faktura (Peppol)". 작업 지시서에 "NARROWEST DOOR OR LIFT … 380 mm" 줄. 소스 `documents.ts`의 `howWords`, `quoteMissing`의 `<= 0`도 확인. (site.ts 값이 null이라 "site.ts 값으로 미리 채움"은 소스로만: `startAnswers`)|
|12|있음|152개 통과, `describe('session 49: …')` 묶음 하나, 테스트 넷|
|13|있음|pageerror·console error 0건. 가로 넘침 0: 첫 화면, 구성기(`?p=podium&w=400&d=400&h=1000&t=18&f=oil`), GAL49, 보낸 뒤, 답하는 쪽, `?order&internal` × 세 폭 × 두 언어|

## (c) 판정
**반영됨** — live = 21e2147, 13/13 있음.

## (d) 목록 밖 결함
주소는 미리보기 `http://localhost:4950/` 뒤(배포 주소에서는 `https://sockel-lab.netlify.app/`). GAL49는 LOG.md의 정의. 시험일 2026-12-28.

### E1 (중) 배송인데 받는 날을 적으면, 그날 "작업장을 떠나는" 일정이 녹색 "In time"
- 재현: `?order&items=…(GAL49)&lang=en`, 배송. (가) 개막 2027-04-10 + 받는 날 2027-04-30 → 녹색 "In time for 10 April 2027, if the drawings are approved by 6 March 2027." (나) 받는 날 2027-04-06만 → 녹색 "In time for 6 April 2027, … by 2 March 2027".
- 본 것: 6 March + 5주 = 10 April(개막 당일), 2 March + 5주 = 6 April(받을 수 있는 마지막 날 당일). 앱 자체의 기준(`documents.ts` 주석: 배송은 그날이 물건이 작업장을 떠나는 날이라 같은 날은 이미 늦음)과 어긋남. (가)는 49차가 없애려던 "여유 0일 녹색"이 받는 날 칸에 아무 늦은 날짜를 적으면 되살아나는 것.
- 원인: `Order.tsx` `openingOnly = handover === 'deliver' && deadline !== '' && receiveBy === ''`, `approveBy(needed, 5주)`에 운송 시간이 없음.
- 고침: 배송이면 받는 날이 있어도 "작업장을 떠나는 날 기준, 운송은 그 뒤"를 말하고 녹색을 쓰지 않거나, 운송 여유를 빼고 계산(여유 값은 YJ/운송사). 적어도 needed가 개막일일 때(받는 날 ≥ 개막일)는 openingOnly와 같이 처리. 검수 목록 2번의 기대 글도 함께 고쳐야 함.

### E2 (중) "문을 못 지난다"고 경고한 주문이 접수 뒤에는 "표준 선택뿐"
- 재현: GAL49, `#handover-collect`, `#narrowest-mm` 380, 필수 칸 채우고 보내기(POST 가로챔).
- 본 것: 화면 경고는 "…or send it as it is and the quote answers." 그런데 POST `manualReasons=none (standard choices only)`, 보낸 뒤 사본 "THE QUOTE WILL ANSWER - Your request uses only standard choices. The quote confirms the price shown here". 배송이면 openQuestions는 `["freight"]`뿐. 내부 견적 칸에 답할 질문이 생기지 않고, 내려받은 견적에도 반입 폭 언급 없음(작업 지시서 한 줄은 승인 뒤에야 나옴).
- 원인: `documents.ts` `manualReasons()`에 narrowestMm 비교가 없음(`tooWide`는 `Order.tsx` 화면 전용).
- 고침: 조립 상태에서 가장 작은 변 ≥ narrowestMm이면 새 사유(예: `way-in`)를 openQuestions에 넣고 "견적이 답할 것"과 견적 빈칸에 표시.

### E3 (낮음) 청구 주소가 새로고침에 사라짐
- 재현: GAL49 → 체크 `#invoice-address-differs`(또는 수령) → 주소 입력, 배송 주소·반입 폭도 입력 → 새로고침.
- 본 것: 배송 주소와 380은 남고, 체크는 꺼지고 청구 주소는 빈칸. deliver→collect→deliver 전환에서는 값과 체크가 유지됨(정상).
- 원인: `Order.tsx`의 `useState('')` / `useState(false)`, `ContactDraft`(sessionStorage)에 없음.
- 고침: ContactDraft에 `invoiceAddress`, `invoiceAddressDiffers` 추가.

### E4 (낮음) 청구 주소가 보낸 뒤 화면·사본에 없음
- 재현: 검수 8번대로 보낸 뒤 화면과 "copy" 내려받기.
- 본 것: 배송 주소는 화면에 보이는데 청구 주소는 화면·사본 모두 없음. 고객이 적은 값을 확인할 길이 없음. 안내는 "It goes on the quote and the invoice"인데 기록에는 없어 견적·청구서 칸에 손으로 옮겨야 함(설계 판단으로 적혀 있음).
- 원인: `submit`의 `sent.admin`에 invoiceAddress 없음.
- 고침: `sent.admin.invoiceAddress`를 넣고 done-admin과 사본의 "Invoice and delivery"에 표시.

### E5 (낮음) 수령은 개막일만 적어도 여유 0일 녹색
- 재현: GAL49, `#handover-collect`, `#strip-deadline` 2027-04-10.
- 본 것: `strip-ok` "In time, if the drawings are approved by 6 March 2027." → 개막 당일에 찾아가야 함. LOG의 "받는 날을 모르는 동안은 녹색을 쓰지 않음"은 수령에는 적용되지 않음.
- 원인: `openingOnly`가 배송만. 고침: 수령에도 "찾는 날 기준, 설치는 그 뒤" 문장을 `strip-note`로.

### E6 (낮음) 판정이 빈 칸·다른 칸의 날짜를 가리킴
- 재현: (가) 개막 칸 비우고 `form [name=receiveBy]`만 2027-04-06 → 빈 "Opening or date needed" 칸 밑에 녹색 "In time for 6 April 2027". (나) 개막 2027-04-10 + 받는 날 2026-12-01 → 미래 날짜가 보이는 칸 밑에 "This date has passed. Check the year."
- 고침: 어느 칸이 지난 날짜인지 문장에 적기(날짜 포함).

### E7 (낮음) 반입 폭 범위 밖 값
- 재현: `#narrowest-mm`에 0/299/5001 → 화면에 아무 말 없음, 보내기를 누르면 브라우저 말풍선으로 막힘(초점 `#narrowest-mm`, POST 0). 800.5 → 막히는 값인데 판정은 "under 801 mm"로 나옴. 선택 칸이 주문을 막음(예: cm로 90을 적은 사람). 300, 5000은 정상.
- 고침: 칸 밑에 "300–5000 mm" 한 줄, 정수가 아니면 판정 숨김.

### E8 (낮음) 납작 포장인데 작업 지시서가 "조립품을 모두 대조"
- 재현: GAL49, 380 입력, More choices에서 flat-packed, 보내기.
- 본 것: 화면은 "Flat-packed pieces come as panels, so the opening is not compared."(정상), jobSheet는 "FLAT-PACKED …"와 "Check every assembled piece against it before gluing up"이 함께.
- 원인: `documents.ts` `workInstruction`이 packing을 보지 않음. 고침: flat이면 문장을 바꿈.

### E9 (낮음) 접근성
- `#narrowest-mm`, `#invoice-address`: 안내가 label 안이라 접근성 이름이 안내문 전체가 됨(ariaSnapshot: spinbutton "Narrowest door or lift … optional Measure the clear opening. …"). narrowest는 aria-describedby까지 있어 두 번 읽힐 수 있음. 49차가 D5에서 고친 것과 같은 모양. 고침: 안내를 label 밖으로.
- `#both-instead`를 Enter로 누르면 초점이 `#freight-label`로 가지만 보이는 초점 표시 없음(:focus-visible인데 outline none, `styles.css` 2474행 `#freight-label:focus`). 고침: `:focus-visible` 윤곽 추가.

### E10 (낮음) 스웨덴어/영어 낱말
- "Företagets adress för fakturan" / "Company address …": 고르는 유형은 "Företag eller organisation"이라 학교·박물관·지자체에는 "Företagets"가 어색. 제안 "Fakturaadress" / "Invoice address".
- 그 밖의 새 스웨덴어 문장에서 명백히 틀린 것은 못 찾음(원어민 검토 아님).

### 참고(결함 번호 없음)
- 개인 고객이 수령을 고르면 청구 주소도 다른 주소 칸도 없음(textarea는 notes뿐). 나중에 청구서를 보내려면 주소가 필요할 수 있음. 49차 이전부터의 범위로 보임.
- 바닥 받침 `platform.1200.800.150…*1`은 300에서도 "적어도 한 변이 300 mm 미만"(150 mm 변). 단서 문장은 있으나 승강기라면 1200 길이가 문제. 작성자도 50차 과제로 적어 둠.
- 800.5는 새로고침하면 빈칸(정수만 보관). 380도 새로고침 뒤 유지됨.

## 확인하지 못한 것
- 배포된 사이트 자체(팀 로그인, WebFetch 권한 요청 무응답). Netlify의 commit_ref와 같은 커밋의 로컬 빌드로만 확인.
- 실제 Netlify Forms 수신(모든 POST를 가로챔), 메일.
- 실제 휴대폰·Safari·Firefox·낭독기·인쇄.
- site.ts에 지급 일수·공차 값이 있을 때의 견적 칸 미리 채움(현재 null, 소스로만).
- 휴무 기간이 있는 날짜 판정, 스웨덴어 원어민 검토.

## 작업 흔적
작업 폴더 `scratchpad/verify49/`(스크립트 `scripts/`, 로그·스크린샷·내려받은 문서 `out/`). `/home/claude/sockel-lab`은 건드리지 않음. push·배포·메일·실서버 전송 없음. 미리보기 서버(PID 17738/17750/17751) 종료함.
