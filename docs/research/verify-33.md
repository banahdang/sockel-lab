반영 안 됨: 떠 있는 커밋은 6b46ca57b659b16c624ef5be6ed61f6cb5c53e41(24차, state ready, published_at 2026-12-21T19:10:29.976Z). 올린 f8a3349(사이트 코드 49cb960)는 배포되지 않음. f8a3349를 따로 빌드하면 검수 목록 12항목이 모두 있음(9번은 여는 방법에 조건).

# 33차 독립 검수 (2026-12-24 UTC)

## (a) 배포 상태
- get-project 뒤 get-deploy-for-site(deploy 6b29798e43eecc353a8a8bda): commit_ref 6b46ca57…, state ready, published_at 2026-12-21T19:10:29.976Z.
- 읽은 시각(`date -u` 기준, 대략): 01:15:10, 01:17:15, 01:18:49, 01:20:25, 01:22:31. 2~5회째는 get-project만 읽었고 currentDeploy id가 같았음(commit_ref를 다시 읽은 것은 아님). 간격은 약 1.5~2분으로, 일부는 2분에 못 미침.
- netlify-open-deployments: 최근 다섯 배포가 모두 state "skipped", 문구 "Skipped due to account credit usage exceeded". 맨 위는 f8a3349 제목의 배포(6b2c71c5c2967ae6c52603f1, 2026-12-24T01:13:41Z).
- 직접 열람(WebFetch 1회): "Not fetched: https://sockel-lab.netlify.app failed at its site (client_error), and nothing of the page was retrieved." 프로젝트 설정은 requiresSSOTeamLogin: true. 로그인 화면 자체는 보지 못함. 직접 열람 불가라 떠 있는 커밋을 빌드해 확인함.
- 49cb960..f8a3349의 차이는 docs/뿐임(확인).

### 떠 있는 커밋과 f8a3349 사이의 사이트 변경
`git diff --stat 6b46ca5..f8a3349 -- src index.html public`: 15개 파일, +4042 / -160. `git log --oneline`(18개):
49cb960(33차), 0f4674a, 0d2fc9d, ab8de18, 051a0b2, 0cc3d7e, cc08d4e, f9d3420, 590861a, e908a1b, 9aef8a9, 1254366, 1d626e5, 9e25014, ac4c184, 037e974, dd45e7e, 36c2df7(25차).

## (b) 방법
- 두 사본에서 `npm ci`, `npm test`, `npm run build`, `vite preview`(4301 = 6b46ca5, 4302 = f8a3349). 테스트: 떠 있는 커밋 60개 통과, f8a3349 92개 통과.
- Playwright Chromium, 1280·390, 영어·스웨덴어. POST는 page.route로 가로채 200 응답.
- 10·11번은 `scratchpad/fix/`의 시험 입력(fixture)을 사용함. 화면 조작으로 quoted부터 invoiced까지 새로 만들지는 않음.

## 항목별 (f8a3349 / 떠 있는 빌드)
| # | f8a3349 | 근거 | 떠 있는 6b46ca5 | 근거 |
|---|---|---|---|---|
|1|있음|영·스 문구 일치. y 1280: 1579/1544, 390: 1812/1794. f=raw는 "Unfinished: sanded…"|없음|#finish-note 0개|
|2|있음|제목 영·스 일치. 1280은 펼쳐짐, 390은 접혀 있고 눌러 펼쳐짐|없음|details.more-choices 요약 0개|
|3|있음|단추 셋 글 일치. 1280 y 2472(sv 2440), 폭 125, 높이 68(sv 52). 390 y 3820(sv 3770), 폭 113. 설명 글이 바뀌고 None이 아닐 때만 #cable-pieces|없음|#cable-none, #cable-note 0개|
|4|있음|#feet 글·안내 일치, "2 changed from standard" / "2 ändrat från standard"|없음|#feet 0개|
|5|있음|새로고침 뒤 top 눌림·feet 체크·열림. c=cable.base~feet.1 링크 반영(결함 2 참조)|없음|해당 선택 자체가 없음|
|6|있음|문구 일치, 보내기 단추 바로 앞. 1280 388×61(sv 81), 390 350×81|없음|#not-binding 0개|
|7|있음|excl.: 첫 줄 sum(18px/600), incl.: Total 줄 sum|없음|두 보기 모두 셋째(Total) 줄만 sum|
|8|있음|"Your choices"·"The quote will answer" 문구 영·스 일치. POST에 cableOpening, adjustableFeet|없음|선택지가 없음(보내기는 해 보지 않음)|
|9|있음(조건)|"Download job sheet (.txt)"로 sockel-job-sheet.txt, CABLE OPENING in EVERY piece…·ADJUSTABLE FEET 줄 확인. 단 items가 든 주소에 c=가 없으면 빠짐(결함 1)|일부|단추만 있음. 내려받아 보지는 않았고, 케이블·발을 고를 화면이 없음|
|10|있음|"Invoiced 2026-12-03 as 1001. Due 2026-12-17: overdue. …", 단추 229×34 꺼짐, 청구 전날 거절, 오늘 "Ready to record…", 파일 …-AB12-paid.json(status paid, dates.paid 2026-12-24), 다시 붙이면 Paid 문구·단계 끝 "paid: 2026-12-24"·단추 없음. 30일짜리는 "Due 2027-01-02."|없음|#record-paste 0개|
|11|있음|quoted·approved·ready·recent-invoiced·paid·broken → "4 orders · waiting for: ready 1, handedOver 1, paid 1 · closed 1", 머리 다섯 칸, 같은 주문 한 줄, 거절 문구 일치, 기한 넘긴 줄 붉은 글씨(rgb 170,17,17)|없음|#record-overview, #overview-files 0개|
|12|있음|구성기·주문(펼침)·보낸 뒤·내부·기록·표에서 가로 넘침 0(정상 입력), pageerror·console 오류 0. 테스트 92. 390 쪽 높이 sv 4985, en 5032|일부|테스트 60. 구성기·주문·내부에서 넘침 0, 오류 0. 보낸 뒤 화면은 안 봄|

## 목록의 글·수치와 화면이 다른 곳
- 1번: 390의 y가 목록은 약 1,858(sv 1,840), 내가 잰 값은 1812(sv 1794). 3초 기다려 다시 재도 같음. 1280은 일치.
- 9번: "고객 화면에서 고른 뒤 내부 화면"은 주소를 `/?order&internal`(items 없이)로 열거나, 내부 화면에서 다시 고르거나, `&c=cable.top~feet.1`을 붙여야 성립함. 목록에 적힌 `/?order&internal&items=…`를 그대로 열면 None·체크 없음이 됨.
- 10·11번: `&lang=sv`에서도 내부 화면은 영어임(코드 주석상 "English only". 문서 lang 속성은 sv).
- 12번: 쪽 높이 "약 4,995"는 sv 4985와 맞고 en은 5032.

## 결함
1. **보통**: items 링크로 연 내부 화면이 고객 화면에서 고른 선택을 버림. 재현: `/?order&items=podium.400.400.900.18.birch.domino*2*P-01`에서 #cable-top, #feet 선택 → 같은 탭에서 `/?order&internal&items=(같은 값)` → "Download job sheet (.txt)". 파일에 CABLE/FEET 줄이 없음. `/?order&internal`로 열면 있음. 작업 지시서가 조용히 표준으로 나감.
2. **보통**: "Which pieces get the opening?" 값이 새로고침 뒤 사라짐. 재현: #cable-top → #cable-pieces에 "P-01 only" → 새로고침. top은 유지되고 칸은 빔. 빈 칸은 "모든 가구"를 뜻하므로 그대로 보내면 범위가 바뀜. 코드상 주문 링크(LinkChoices)에도 이 값이 없음(링크 복사는 직접 해 보지 않음).
3. **보통**(손상·수정된 파일에서만): 기록의 날짜나 지급일수가 이상하면 쪽 전체가 빈 화면. 재현: invoiced.json에서 `dates.invoiced`를 "garbage" 또는 "2026-13-45"로, 또는 `quote.paymentDays`를 100000000으로 바꿔 #record-paste에 붙이거나 #overview-files에 올림. 오류 "Invalid time value", #record-paste까지 사라짐. 표에서는 파일 하나가 전체를 무너뜨림.
4. **가벼움**: 띄어쓰기 없는 긴 값이 보낸 뒤 화면을 넘치게 함. 재현: #cable-base → #cable-pieces에 "W" 80자(칸의 상한. 200자를 쳐도 80자) → 칸을 채워 보냄. scrollWidth 390폭에서 1332, 1280폭에서 1376(넘치는 곳은 .done-block의 li). 쉼표·하이픈이 섞인 80자 표본은 넘치지 않음.
5. **가벼움**(수정된 파일에서만): `dates.paid`가 "hello"면 "Paid hello (invoice 1001). This order is closed…", 청구일 전(2020-01-01)이나 미래 청구일(2027-05-01)도 거절 없이 읽음.
6. **가벼움**: 고객 화면이 보내는 `cablePieces` 필드가 index.html의 `order` 정적 양식에 없음(보낸 필드 중 유일). 같은 내용이 cableOpening에도 들어가므로 정보 손실은 없어 보임. Netlify에서의 실제 동작은 확인 못 함.
7. **가벼움**: 390에서 여러 기록 표는 옆으로 밀어야 "kr ex VAT"·"Due"(overdue 글자)가 보임. 줄 글씨 일부만 첫 화면에 보임.

문제를 찾지 못한 것: `<img onerror>`·`<b>` 입력은 `<` `>`가 지워진 글자로만 나오고 실행되지 않음. 키보드 Tab 순서 cable-none → base → top → cable-pieces → feet, Enter·Space 작동, 초점 테두리 2px. 언어를 SV로 바꿔도 선택과 입력값 유지. 스웨덴어 고객 화면의 새 부분에서 영어 문장을 보지 못함. #p-date는 min=청구일, max=오늘, 미래일은 "The payment date cannot be in the future.", 청구 당일 허용, 기한이 오늘이면 overdue 아님, 어제면 overdue, paymentDays null이면 "as stated in the quote".

## 확인하지 않은 것
배포 주소의 실제 화면, Netlify의 양식 필드 등록, 인쇄, 화면 낭독기, Chromium 밖 브라우저, 스웨덴어 원어민 검토, 개인 고객 흐름, 기록의 앞 단계를 화면으로 만드는 과정, 25~32차 검수 목록.

검수 스크립트·화면: `/tmp/claude-0/-home-claude/b2b25d4f-56d3-5bbf-8071-0dcbb15746ca/scratchpad/verify33/`(scripts/, out/). 저장소·Netlify는 바꾸지 않았고 외부 연락 없음. 내가 띄운 미리보기 서버(4301, 4302)만 PID로 종료함.
