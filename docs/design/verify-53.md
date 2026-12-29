**판정: 반영됨** (떠 있는 커밋 = 푸시한 커밋 09c22d6, 검수 목록 14 / 14 있음)

# 53차 배포 검수 (읽기 전용, 2026-12-29)

## 떠 있는 것
- Netlify currentDeploy `6b3309017b8f6a4e003940df`: state `ready`, context production
- commit_ref `09c22d6fcdf37e85925e924d7eb7b8c9a8aef5b5`, published_at `2026-12-29T01:12:56.863Z` (원격 main도 같은 커밋)
- https://sockel-lab.netlify.app : 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 실제로 본 것은 로그인 화면이 아니라 이 검수 환경의 프록시 차단이었음: `curl: (56) CONNECT tunnel failed, response 403`, `403 Forbidden (agent proxy: no rule or network setting allows this host)`. 팀 로그인이 걸려 있다는 것은 Netlify 설정값(requiresSSOTeamLogin: true)으로 확인. 우회하지 않음.

## 방법
새로 클론 → 떠 있는 커밋 checkout → `npm ci`, `npm test`(170 / 170), `npm run build`(성공, 500 kB 초과 청크 경고만) → `vite preview :4317` → Playwright(Chromium). POST는 모두 가로채 200으로 응답, localhost 밖 요청은 차단. 미리보기 서버는 끝에 PID로 종료함.

## 목록 1 ~ 14

| # | 결과 | 근거 한 줄 |
|---|---|---|
| 1 | 있음 | 1280 en·390 sv에서 Peppol 눌림, 두 언어 문안과 단추 있음. 안내 문단 1280 x854 388×55, 390 x20 350×55, 입력 칸 아래 4 px (단추 자체는 144×40 / 174×40) |
| 2 | 있음 | PDF 눌림·초점 `invoice-email`·48차 안내 복귀, `212000-1132`와 새로고침 뒤에도 PDF. 새 화면에서 556000 → 212000 → 556000이 PDF → Peppol → PDF |
| 3 | 있음 | "9 pieces, about 165 kg … about 20 kg." / "9 möbler, cirka 165 kg …" |
| 4 | 있음 | 9 April·2 April 단추, 388×108 / 350×108, 단추 7: 187×40(14일 단추는 211×40). 누르면 `2027-04-09`, 초점 이동, 묶음 사라짐, "before 5 March 2027" / "före den 5 mars 2027" |
| 5 | 있음 | `#done-opening-only` 두 언어, 1280 x64 632×77. 받는 날을 넣으면 없음 (단, 아래 결함 6) |
| 6 | 있음 | 제목·단추 셋·설명 전환, "Not decided"가 기본, More choices 위, 388×52 / 350×120, 새로고침 뒤 유지, 큐브 주문에는 없음 |
| 7 | 있음 | `benchUse=visitors sit on them: answer yes or no in the quote`, `manualReasons=freight, seating`, jobSheet "BENCH USE", 보낸 화면 두 줄, 안 고르면 `not stated`·seating 없음, 다시 열면 선택 복원 |
| 8 | 있음 | "REQUEST RECEIVED" / "FÖRFRÅGAN MOTTAGEN" |
| 9 | 있음 | `1 200 millimetrar` 그대로와 판정 문구, `80 cm`가 다시 열었을 때 돌아옴 |
| 10 | 있음 | Remove 3회 → `#empty-withdraw` → `orderRecord={"sockelWithdrawal":"SK-…","created":"…"}`, 새로고침 뒤 문구 유지, 큐브를 담으면 사라짐 |
| 11 | 있음 | 화면으로 직접 올려 확인(아래). 붙여넣기 문구, "nothing: withdrawn by the customer", `#withdrawn-SK-…` "do not quote it.", "withdrawn by the customer 1", "both replace", `#record-replaces` 모두 나옴 |
| 12 | 있음 | 170개 통과, `-t 'session 53'`은 6개 통과 |
| 13 | 있음 | 1280 en·390 sv의 TECH53·보낸 화면·큐브, 320 en TECH53에서 넘침 0, 콘솔·페이지 오류 0 |
| 14 | 있음 | 새로고침 뒤 `#replaces-ask` 있고 `#replaces-top` 없음, `replaces=none`·`belongsWith=none`, 끈 `#sample-finish-raw` 유지 |

### 11번에서 실제로 읽은 것
- 기록 A + 쪽지 A + 기록 B: "2 orders · waiting for: quoted 1 · withdrawn by the customer 1", "SK-…A was withdrawn by the customer: do not quote it.", A 행 "nothing: withdrawn by the customer".
- 쪽지만(그 기록 없이): "… its file is not among these. Drop it where it is kept; do not quote it."
- B·C가 A를 대체: "3 orders · waiting for: quoted 2 · replaced by the customer 1", "B and C both replace A: only one of them can be the customer's last word. …", 그 아래 "B replaces A: drop A…", "C replaces A: drop A…", A 행 "nothing: replaced by C".

## 목록 밖에서 찾은 결함 (고치지 않음)

### 1. [중간] 자동 Peppol 전환 뒤, 공공기관 번호로 인식한 입력이 형식 검사에 걸려 보내기가 막힘
- 단계: TECH53 → 조직 구매자 → `#org-number`에 `212000 1124`(띄어쓰기), `212000 - 1124`, `212000–1124`, `SE212000112401`, `SE212000-112401`, `16212000-1124` 중 하나 → 필수 칸을 채우고 보내기.
- 본 것: 여섯 가지 모두 Peppol로 자동 전환되고 안내가 뜨지만 POST 0건, 브라우저 말풍선 "Please match the requested format."(title: "Ten digits, for example 212000-0000"). SE·16 형식은 `#peppol-fill`도 안 뜸. 손님은 송장 방식을 고른 적이 없는데 막힘. "Use PDF by email instead"를 누르면 보내짐(띄어쓰기 형식으로 확인).
- 원인: `isPublicBodyNumber`(src/core/documents.ts:161-164)는 이 형식들을 받아들이는데 입력 칸 `pattern`(src/components/Order.tsx:2221)은 `\s*[0-9]{6}-?[0-9]{4}\s*`만 허용. `peppolFromOrgNumber`(documents.ts:167-169)도 10자리만 받음.
- 제안: 두 곳이 같은 정규화 함수를 쓰게 함(공백·긴 줄표·SE…01·16 접두 제거 후 10자리 확인, Peppol ID도 그 값으로).

### 2. [중간] 보낸 요청을 다시 열면 자동 전환이 "손으로 고른 것"으로 바뀜
- 단계: `212000-1124` 입력(방식은 손대지 않음) → 보냄 → `#done-change-btn` → 번호를 `556000-0000`(민간 회사)으로 고침 → 보냄.
- 본 것: 다시 열면 Peppol은 유지되지만 `#public-body-auto`와 되돌리기 단추가 없음. 번호를 고쳐도 Peppol 그대로이고 `invoiceMethod=peppol`, `invoiceTo=Peppol ID missing…`로 보내짐(PDF로 돌아오지 않음). 반대로 방식을 한 번도 안 고른 요청을 다시 열고 공공 번호를 넣어도 자동 전환이 안 되고 48차 안내만 뜸.
- 원인: src/components/Order.tsx:1403 `saveInvoiceDraft({ ...ad.invoiceDraft, picked: true, auto: false })`.
- 제안: 보낼 때 저장한 `picked`/`auto`를 그대로 되돌림.

### 3. [낮음] 받는 날 단추가 제작 기간상 불가능한 날을 권함
- 단계: 개막일 `2027-01-08` → "A week before (Wed 30 December)"(내일) → 누름.
- 본 것: `2026-12-30`이 채워지고 "That is sooner than our usual 5 weeks…" 경고, 승인 기한 줄은 사라짐. `2027-01-12`·`01-18` 개막에도 5주 안의 날(1월 5일, 4일, 11일)을 권함(이 둘은 단추 문구만 보고 누르지는 않음).
- 원인: src/components/Order.tsx:2469, 오늘 이후인지만 거름.
- 제안: 가장 이른 가능일(`earliest`)보다 앞선 날은 빼거나 "빠를 수 없을 수 있음"을 단추에 표시.

### 4. [낮음] 서로를 대체하는 기록 둘: 경고와 그 아래 안내가 반대로 말함
- 단계: A의 `choices.replaces`=B, B의 `replaces`=A로 고쳐 `#overview-files`에 올림.
- 본 것: "… Neither is dropped until that is cleared up." 바로 아래 "A replaces B: drop B, do not quote it." / "B replaces A: drop A, do not quote it.", 표는 두 행 모두 "nothing: replaced by …", "replaced by the customer 2"(견적할 것이 없는 것으로 보임).
- 원인: src/core/documents.ts:1447-1449가 경고만 더하고 `toDrop`·`replacedBy`는 그대로 둠.
- 제안: 상호 대체 쌍은 `toDrop`과 `replacedBy`에서 뺌.

### 5. [낮음] 대체한 둘 중 하나가 이미 철회됐는데도 "both replace" 경고
- 단계: B·A가 C를 대체하도록 고치고 B의 철회 쪽지를 함께 올림.
- 본 것: "B and A both replace C: only one of them can be the customer's last word…"가 "B was withdrawn…"과 같이 나옴.
- 원인: src/core/documents.ts:1443-1446이 철회 처리 전에 계산되고 철회를 보지 않음.
- 제안: `withdrawnRefs`에 있는 번호는 충돌 계산에서 제외.

### 6. [낮음] 개막일이 제작 기간보다 가까우면 `#done-opening-only` 경고가 없음
- 단계: 개막일 `2027-01-20`, 받는 날 비움 → 보냄.
- 본 것: `#done-approve-by`도 `#done-opening-only`도 없음. 받는 날이 가장 필요한 급한 주문에서 보낸 화면이 그 말을 안 함.
- 원인: src/components/Order.tsx:1535가 `sent.approveBy`를 조건으로 함.
- 제안: 승인 기한이 없을 때 쓰는 문구를 따로 두고 조건에서 `approveBy`를 뺌.

## 목록 밖에서 걸어 보고 문제없던 것
- 개인 구매자 전환: `invoiceMethod=n/a (private)`, 조직으로 돌아오면 번호·Peppol 유지.
- "Supplier portal"을 먼저 고르고 공공 번호: 바뀌지 않고 안내만. 다시 열어도 portal 유지. 되돌린 PDF도 다시 열면 PDF. 글자를 하나씩 쳐도 전환됨. 보낸 뒤 새 주문(`#done-new`)은 기본값으로 시작.
- 벤치 1개: 단수 문구(en·sv). "Visitors sit" 뒤 벤치를 지우고 보내면 `n/a (no bench)`, seating·jobSheet·orderRecord에 흔적 없음. 수령(collection)에서도 benchUse·seating 유지.
- 받는 날 단추: 부활절 월요일을 건너뜀(`2027-04-05` 개막 → Thu 25 March·Mon 22 March, "A week before"가 실제로는 11일 전). 수령 주문에는 단추와 `#done-opening-only` 없음, "둘 다 견적"에는 있음. 지난 날·입력 중인 연도에는 단추 없음.
- 키보드: 되돌리기·벤치·받는 날 단추에 Tab으로 닿고 초점 테두리(2 px) 확인(벤치 단추의 테두리 모양은 재지 않음), 누르면 초점이 맞는 칸으로 감.
- 320 px en·sv: 주문, 자동 전환+빠른 단추+벤치, 접힌 묶음 모두 연 상태, 보낸 화면, 빈 화면, 철회 뒤, 내부 화면 넘침 0.
- 보낸 화면에서 철회(`#done-withdraw-btn`)해도 쪽지가 `orderRecord`에 실림.

## 확인하지 못한 것
- 배포 주소의 실제 화면과 파일(프록시 차단, 팀 로그인). 배포 산출물과 로컬 빌드의 바이트 비교도 하지 않음.
- 실제 Netlify Forms가 `benchUse`·`orderRecord`를 받는지(실제 전송 금지). 소스에서 보내는 키가 모두 `index.html`의 숨은 양식에 있는 것만 확인.
- Chromium만 사용. Firefox·Safari, 실제 휴대폰, 화면 낭독기는 확인 안 함. 인쇄·내려받기 파일(견적서의 seating 빈칸 등)은 열어 보지 않음.
