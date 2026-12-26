# 44차 독립 검수 (Sockel, 가상 사업체)

## 1. 떠 있는 커밋
- Netlify `sockel-lab` currentDeploy `6b301148249d9b0c80d9c7ff`
- commit_ref `aa67fe6d05403063d7db128572e4229ec5c012e6`, branch main, state `ready`
- published_at 2026-12-26T19:11:15.899Z
- 읽은 횟수: 1회
- 직접 열람: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. WebFetch 1회, 오류 원문: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` (로그인 화면이 아니라 권한 요청 시간 초과. 다시 시도하지 않음. 막힌 주소: https://sockel-lab.netlify.app)

## 2. 테스트와 빌드
- 새 클론 `verify-clone`에서 aa67fe6 체크아웃, `npm ci`(취약점 0)
- `npm test`: 136/136 통과. `-t "session 44"`: 3개 통과(리브 수, 견적서 케이블 문구와 öre, 청구서 초안 Peppol ID)
- `npm run build`: 성공(500 kB 넘는 청크 경고만)
- 화면 확인: `vite preview :4199`, Chromium, POST는 가로채 로컬에서 200. 검수 뒤 서버 종료.

## 3. 목록 20개 (영어·스웨덴어, 1280·390)
| # | 결과 | 확인한 것 |
|---|---|---|
|1|있음|제목·설명 두 언어, 1200×800×150, 5 950 kr, Common sizes 넷, 범위 600~2400 / 400~1200 / 100~290|
|2|있음|안내문, 1800에서 2 ribs/ribbor, 600에서 "No rib inside"/"Ingen ribba"|
|3|있음|`#pieces` 일곱째 From/Från 3 450 kr, 구성기 일곱째 단추|
|4|있음|줄 제목·치수, POST items "1 x Floor plinth, 1200 x 800 x 150 mm, …", SVG 파일 받음(제목에 품목명)|
|5|있음|1280×800: x0 y740 400×60, 5 250 kr, 문구·단추, 수량 단추 숨김, 끝까지 내려도 마지막 글 안 가림, 누르면 주문. 390은 수량 단추 있음(높이 117)|
|6|있음|`#config-load` 두 언어 문구 일치|
|7|있음|문구, `#answer-again-note`에 초점, 같은 번호, 새로고침해도 양식|
|8|있음|ANSWER 첫 답 화면 그대로|
|9|있음|10 000,50 kr (12 500,63 kr) 유지|
|10|있음|`?answer`에 마지막 답, 손으로 적은 번호도 새로고침 뒤 남음|
|11|있음|PO 1 / 0007:2120000000 유지, POST에도 실림|
|12|있음|빈 화면, `#line-removed` 문구와 초점|
|13|있음|`#aside-add` 뒤 `#line-removed` 없음|
|14|있음|136개 통과, session 44 셋 확인|
|15|있음|받은 주문서에 "cable opening: hole in the top only" / "kabelöppning: bara hål i toppskivan"|
|16|있음|처음부터 체크, 칸 없음, invoiceTo = 연락 메일, 풀면 칸, 한 줄 배치|
|17|있음|Tab 5번째에 (8, 8), Enter 뒤 초점 `order-form-top`|
|18|있음|입력 칸·치수 칸 rgb(138,138,138)|
|19|있음|aria-label 두 언어 일치|
|20|있음|pageerror/console 오류 0, 외부 요청 0, 1280·390·320 × 두 언어 × 네 화면 넘침 0, ORDER 영어 높이 2,879 / 5,475 px|

## 4. 목록 밖 결함
- **F1 (중, 44차에서 생김)** 1280 폭의 고정 막대가 키보드 초점을 가림. `?p=platform`, 1280×700에서 Tab으로 가면 "Birch, clear oil", "excl./incl. VAT", 수량 입력·+, "Add to order"가 막대 밑에 통째로 숨음(elementFromPoint가 `.buybar`). 390의 아래 막대에서도 "Height" 치수 칸·슬라이더가 숨음(막대 자체는 이전부터). 고칠 것: 스크롤되는 `.panel`(390은 `html`)에 `scroll-padding-bottom`을 막대 높이 이상으로.
- **F2 (중, 이전부터로 보임: 44차 diff에 해당 CSS 변경 없음, 이전 커밋은 빌드해 보지 않음)** 801~약 1230px에서 "Person for scale" 단추 줄과 치수·도면 단추 줄이 겹쳐 글자를 읽기 어렵고 일부 단추가 가려짐. 801·820·900·960·1024·1100에서 두 언어 모두 겹침, 1280은 정상. 고칠 것: 이 폭에서 `.readout`을 아래 줄로 내리거나 두 줄을 flex-wrap으로 묶음.
- **F3 (중하, 44차 새 품목)** "올라서거나 걷지 말 것" 경고가 구성기 안내에만 있음. 주문 화면, 받는 주문서, 사양서(spec sheet)에는 없음(부하 시험 안 했다는 일반 문구만). 견적서는 실행해 보지 않았고 `documents.ts`에 좌대 전용 문구는 검색되지 않음. 고칠 것: 좌대 줄이 있으면 주문서·견적서·사양서에 같은 한 문장.
- **F4 (하)** "Answer again" 뒤 이름·메일·단체명이 비어 다시 적어야 함(번호·PO·Peppol만 채워짐). 고칠 것: 앞 답의 이름·단체명(가능하면 메일)도 채움.
- **F5 (하)** "Answer again"을 누르는 순간 저장된 앞 답이 지워져, 잘못 눌렀다가 새로고침하면 보낸 답의 화면·사본을 다시 못 봄(취소 단추 없음). 목록 7번대로의 동작이지만, 새 답이 보내진 뒤에 덮어쓰는 편이 안전.
- **F6 (하)** 건너뛰기 링크가 첫 Tab 자리가 아니라 5번째(로고, Add another piece, EN, SV 뒤). 고칠 것: header 앞에 둠.

결함 없었던 옆길: 좌대 600×400×100과 2400×1200×290의 3D(SwiftShader), 도면 SVG(NaN 없음, 리브 0/3), 주문 화면(3 600 / 12 550 kr, 넘침 0). 고정 막대 801·820·900·1024·1280, 스웨덴어, 수량 99에서 줄바꿈·겹침 없음. "Change in 3D" 때 막대가 "Save the change to line 1"로 보이고 줄 1개·수량 3 유지. `?p=platform&internal` 재단표에 Rib 1, 넘침 0. Answer again → 거절 → 새로고침 정상. 청구 "same e-mail" 체크와 직접 적은 주소는 새로고침·Peppol 왕복 뒤 유지. `&buyer=private`는 inc VAT, consumer-ack 뒤 POST 정상. 건너뛴 뒤 다음 Tab은 고객 종류 단추.

## 5. 확인하지 못한 것
- 배포된 주소의 화면 자체(로컬 빌드로 대신함), Netlify Forms의 실제 수신
- 실제 휴대폰, Safari/Firefox, 화면 낭독기, 실제 GPU의 3D
- 좌대 견적서 파일을 내부 화면에서 만들어 보는 것

## 6. 판정
**반영됨** — 떠 있는 커밋 = aa67fe6, 목록 20개 모두 있음. (목록 밖 결함 F1~F6은 별도)
