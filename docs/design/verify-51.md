# 51차 검수 (독립 검수, 2026-12-28)

**판정: 반영됨** — 떠 있는 커밋 = 푸시한 커밋 cb951cd, 검수 목록 14항목의 기능·문구를 빌드에서 확인함.
단서 1건: 6번의 "Go to the order form" 링크는 1280에서는 화면에 보이지 않음(521px 이상에서 CSS `.goto-form{display:none}`). 390·320에서는 보이고 누르면 양식으로 감. 띠 상자 자체의 수치(x64 y244 687×39)는 목록과 같음. 검수 목록 문구의 부정확으로 판단.

## (a) 떠 있는 것
- 첫 확인: currentDeploy 6b320cbdd78e30ad93f7496e, commit 8c72f30, published 07:16:25 UTC (푸시 직후).
- 120초 뒤 1회 재확인: deploy 6b325e63976acf7e9e4978f6, commit_ref cb951cd14fa83416afa434aa15cb93221c664504, state ready, published_at 2026-12-28T13:05:00.893Z.
- `git log <live>..cb951cd`: 차이 없음(같은 커밋).
- 직접 열람: **로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.** 다만 실제 오류는 로그인 화면이 아니라 이 검수 환경의 네트워크 차단임: `page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://sockel-lab.netlify.app/` / `sockel-lab.netlify.app:443 — connect_rejected, HTTP 403 (this session's network settings don't allow this host)`. 다시 시도하지 않음. Netlify 정보상 접근 제어는 requiresSSOTeamLogin=true(all).

## (b) 빌드·항목
`npm ci` 통과, `npm test` 161/161, `npm run build` 통과(청크 500kB 경고만). vite preview 4861, Chromium, 1280·390·320 × en·sv. POST는 모두 가로채 로컬에서 응답(서버 제출 0건). 화면 오류(pageerror·console error) 0, 잰 화면의 가로 넘침 모두 0.

| # | 결과 | 본 것 |
|---|---|---|
|1|있음|`#cube-use-note` 두 언어 문장 일치. 1280 [28,322,343,34], 390 [20,728,350,34](목록은 x20, 350×34), 320 en [20,748,280,51]|
|2|있음|큐브 줄에만 "Use"/"Användning"(`#cube-note-*` 1개, floor-note 0). 1280 [312,1097,342,34](sv y1114)|
|3|있음|1280: 라벨 첫 글줄 y1563, 값 y1565(sv 1597/1599), 화면 캡처에서도 첫 줄에 나란함. 390·320은 값이 12px 아래(목록은 1280만 말함)|
|4|있음|"80 cm" → 안내+"Use 800 mm"/"Använd 800 mm" → 누르면 800, 초점 칸, 판정 문장. ` 800 `·`800 mm`·`1 200` 바로 판정. ` 800 ` 새로고침 뒤 그대로|
|5|있음|`#done-change` 1280 [64,520,632,60]; `#done-withdraw` [64,596,632,40], 390 [20,596,350,60]; 단추·글 두 언어 일치|
|6|있음(링크 단서)|주소 `?order&lang=…`, 줄 3, 회사·556677-8899·PO-77·Peppol pressed·"Weekdays 8-11"·2027-04-10, `.link-loaded` 0. `#replaces-top` 390 [20,200,350,77]. 재전송 POST의 replaces/invoiceMethod/reference/orgNumber/receivingHours 일치|
|7|있음|Enter → 두 줄 사라짐, 초점 order-form-top, belongs 미체크, POST replaces=none belongsWith=none|
|8|있음|Remove 3번 → `sockel-replaces-v1` 없음, 새 가구에 `#replaces-top` 없음, belongs 미체크|
|9|있음|118자: POST jobSheet와 `#done-collection-times`에 "SLUT"까지|
|10|있음|초점·문장·단추·No 복귀·POST 필드 6종·화면 문구(두 언어)·새로고침 유지·`sockel-last-ref-v1` 없음|
|11|있음|`strip-note` + 당일 문장(두 언어), 04-08 → `strip-ok`, 끝 문장 없음|
|12|있음|기록 2개(POST의 orderRecord를 저장해 업로드): `#drop-SK-옛` 문장, 옛 줄 "nothing: replaced by …" 지운 글씨, "replaced by the customer 1". 새 것만: "the file of … is not among these…" (1280·390·320)|
|13|있음|161개 통과, "session 51" 묶음의 it 4개|
|14|있음|오류 0, 첫 화면·?p=cube·ARCH51·보낸 뒤·다시 연 주문·철회 화면 넘침 0|

## (d) 목록 밖 결함 (고치지 않음)
URL은 http://localhost:4861/ 뒤(배포본은 같은 커밋), `&lang=en`.
ONE = `?order&items=table.1600.700.900.18.birch.oil*1`. "보냄" = 필수 칸 채우고 `form button.primary`.

### D1 [중] 고치기 중 유일한 줄을 바꾸려고 지우면 "대체"가 조용히 풀려 옛 요청이 남음
- 재현: ONE → 보냄 → "Change the request" → Remove → `?p=cube` "Add to order" → `?order` → 보냄.
- 본 것: `#replaces-top`·`#replaces-line` 없음, POST `replaces=none`, `belongsWith=none`. 빈 화면에도 옛 요청이 유효하다는 말이 없고 보낸 뒤 영수증(`sockel-sent-v1`)이 지워져 철회 단추도 없음. 결과: 옛 것과 새 것이 둘 다 견적 대상.
- 소스: src/components/Order.tsx 1010~1017(비면 saveReplaces(null)), 1306~1326(changeSent가 saveSentReceipt(null)).
- 제안: 비워도 replaces를 유지하고, 빈 화면에 "SK-…는 아직 유효함: 철회 / 유지"를 보임.

### D2 [중] 고치기 중 같은 탭에서 주문 링크를 열면 그 링크의 주문이 옛 요청을 대체함
- 재현: ONE → 보냄 → Change → `?order&items=podium.500.500.900.18.birch.oil*2` → 보냄.
- 본 것: 띠 "You are changing SK-…"가 링크 주문에 붙고 POST `replaces=SK-…: changed by the customer before the quote, drop that request`, 품목은 포디움 2개뿐. 테이블 요청이 버려짐(띠와 "link replaced the order" 안내는 보임).
- 소스: Order.tsx 39(linked)·920(loadReplaces가 linked를 보지 않음).
- 제안: linked일 때는 replaces를 적용하지 말고 물어봄.

### D3 [중] 문 폭 칸이 7자에서 잘림: "1 200 mm", " 1200 mm"가 읽히지 않음
- 재현: `?order&items=cube.400.350.400.18.birch.oil*2`에서 `#narrowest-mm`에 `1 200 mm` 입력.
- 본 것: 칸에 `1 200 m`, 판정 없음, "Give the clear opening in whole millimetres…". ` 1200 mm` → ` 1200 m`. `800 millimeter` → `800 mil`. 51차가 읽겠다고 한 `1 200`·`800 mm`를 합친 꼴.
- 소스: Order.tsx 2211 `e.target.value.slice(0, 7)` (cart.ts의 보관 상한은 12).
- 제안: 두 상한을 12 이상으로 통일.

### D4 [낮음] 고치기를 그만둬도 옛 요청의 "belongs with A"는 체크된 채
- 재현: ONE 보냄(A) → `?order&items=podium.400.400.1000.18.birch.oil*1` → `?order` → belongs 체크 상태로 보냄(B) → Change → "Send it as a separate request instead" → 보냄(C).
- 본 것: `#belongs-with` 체크 유지, C의 POST `belongsWith=A: quote both together`, `replaces=none`. B도 유효하므로 같은 포디움이 A 묶음에 두 번.
- 소스: Order.tsx 934~940(lastRef===replaces일 때만 끔), 1319~1323.
- 제안: stopReplacing에서 복원한 belongs도 끄거나 "B도 그대로 유효"를 말함.

### D5 [낮음] 철회 전송 중에도 "Change the request"가 눌림 / 새로고침 시 상태 불일치
- 재현: ONE 보냄 → POST를 2.5초 지연 → Withdraw → Yes → 곧바로 Change the request → 보냄.
- 본 것: POST에 WITHDRAWN이 나간 뒤 고치기 화면으로 감, 재전송이 `replaces=(철회한 번호): changed by the customer…`. 또 전송 중 새로고침하면 POST는 나갔는데 화면은 "Thank you."+Withdraw 단추.
- 소스: Order.tsx 1266~1287, 1416.
- 제안: sending 동안 Change 비활성, 전송 시작을 저장해 새로고침 뒤 "보냈는지 확인 안 됨"을 표시.

### D6 [낮음] 기록 표: 같은 요청을 대체한 기록이 둘이면 둘 다 견적 대상, 서로 대체하면 둘 다 버려짐
- 재현: `?order&internal` → `#overview-files`에 rec1.json의 ref를 A로, rec2.json을 ref B·C(둘 다 choices.replaces=A)로 바꿔 올림.
- 본 것: B·C 모두 "waits for quoted", drop 문장 2개에 같은 id `drop-SK-20261228-AAAA` 중복, 둘 중 어느 것이 맞는지 경고 없음. A↔B 순환: "replaced by the customer 2", 견적할 것 0. 자기 자신 대체는 무시됨(문제 없음). 같은 파일 중복은 합쳐짐. replaces가 `<b>x</b>`면 글자 그대로 표시(주입 없음, id가 `drop-<b>x</b>`).
- 소스: src/core/documents.ts 1418~1424, Order.tsx 418~422. 실제 흐름에서는 탭 복제 같은 드문 경우.
- 제안: 같은 old를 가리키는 둘·순환을 경고, key/id를 by 기준으로.

### D7 [낮음] 고치기에서 "비교 안 함" 문 폭 원문이 사라짐
- 재현: `#narrowest-mm`에 `80 cm`(단추 안 누름) → 보냄 → Change.
- 본 것: 첫 POST에는 narrowestRaw 있음, 다시 연 칸은 빈칸 → 다시 보내면 문 폭 정보가 빠짐.
- 소스: Order.tsx 1309(c.narrowestMm만 복원, ad.narrowestRaw 무시). 제안: `?? ad.narrowestRaw`.

### D8 [낮음] 철회 전송 실패(500) 뒤 키보드 초점이 BODY로
- 재현: POST 500 → Tab으로 Withdraw → Enter → Enter.
- 본 것: 오류 문구는 나오나 초점 BODY. (키보드로 도달·묻기·No 복귀는 정상. Esc는 묻기를 닫지 않음. 새로고침하면 "Thank you." 상태로 돌아감. 더블클릭은 POST 1건.)
- 소스: Order.tsx 1284~1286. 제안: 실패 시 `#done-withdraw-btn`에 초점.

### D9 [낮음] 철회는 기록 표에 반영되지 않음
- 본 것: 철회 POST에 orderRecord가 없음 → 표에 올린 원래 기록은 계속 견적 대상(데스크는 접수함의 WITHDRAWN 접수를 직접 봐야 함. 소스·POST로 판단, 표에서 따로 재현할 입력 없음).
- 제안: 기록에 withdrawn 표시를 넣는 방법 마련.

### 관찰(결함으로 세지 않음)
- 유출 없음: 철회 뒤 새 주문(구성기에서 담음)에 회사·PO·프로젝트·메모·이름·replaces·belongs 모두 비어 있음. 새 주문을 비워도 철회 화면이 되살아나지 않음. "Open the same pieces…"도 replaces·belongs 없음.
- A에 묶인 B를 철회하면 A를 "함께 견적"으로 다시 제안하지 않음(lastRef 삭제).
- 보낸 화면을 새로고침한 뒤 Change하면 이름·메일·주소·전화가 빈칸(세션이 스스로 적은 한계, 띠가 확인하라고 함). 회사·PO·Peppol·시간은 돌아옴.
- 고치기: Peppol·PO·조직·케이블 대상·프로젝트·메모·문 폭(mm)·시간은 다시 연 화면과 그 새로고침 뒤에도 유지. 그만두고 새로고침해도 띠가 돌아오지 않음.
- 320에서 주문 줄의 큐브 "Use" 문장이 폭 90px(sv 104px), 119px 높이의 좁은 기둥(넘침은 없음).

## 확인하지 못한 것
- 배포된 주소의 화면(네트워크 403, 팀 로그인). 배포 파일과 로컬 빌드의 바이트 비교 없음.
- 실제 Netlify Forms에서 철회·변경 접수가 어떻게 보이는지(제출하지 않음).
- Safari·Firefox·실제 휴대폰·화면 낭독기, 브라우저 뒤로가기(bfcache), 탭 복제.
- 스웨덴어 문장의 자연스러움(문자열 일치만 확인).
- 사양서/주문서 다운로드 파일 속 큐브 문장, 내부 기록 1건 책상.
- 9·10번 수치 외의 시각 디자인 전반. 검수 50의 F1~F10 중 목록에 없는 것은 따로 재검하지 않음.

작업 폴더: /tmp/claude-0/-home-claude/185eed14-f71f-53a7-9678-223eaf6dfb16/scratchpad/verify51/ (c.js, d.js, e.js, c.out). /home/claude/sockel-lab은 건드리지 않음. preview 서버는 종료함.
