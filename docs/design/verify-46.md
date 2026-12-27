# Sockel 배포 검수 (46차 + 45차 목록)

**판정: 반영됨** (떠 있는 커밋 = 772a60d, 46차 목록 12개 모두 있음)

- 떠 있는 커밋: `772a60db723fb1f48f62e543408ca1a3a9bdb2d0` (main), state `ready`, published_at 2026-12-27T07:09:47.321Z. Netlify 읽기 1회(get-project 1번, get-deploy 1번)
- 사이트 직접 열람: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류 문구: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` (막힌 주소: https://sockel-lab.netlify.app. 로그인 화면 자체는 보지 못함. Netlify 설정상 requiresSSOTeamLogin=true)
- 테스트: 144 / 144 통과 ("session 45" 4개, "session 46" 4개). `npm ci`, `npm run build` 성공(500 kB 초과 청크 경고만)
- 방법: localhost:4311, Chromium, 1280×800과 390×844(일부 320), 영어·스웨덴어. POST는 가로채 로컬에서 200. 콘솔·페이지 오류 0

## 46차 목록

| # | 결과 | 비고 |
|---|---|---|
|1|있음|제목·두 줄·금액(41 250 / 51 562,50, 38 350 / 47 937,50) 두 언어 일치. 다른 답을 고르면 사라짐|
|2|있음|고르지 않으면 POST 0. 수령: handover "collect near Malmö (total ex VAT 38350 kr)", answerRecord 일치, 완료 문구·38 350 kr, 새로고침 뒤 유지|
|3|있음|collect 없는 링크에 #answer-handover 없음|
|4|있음|선택 셋·두 언어, 지우면 사라짐. "바로 아래"는 아니고 "무게가 놓이는 곳" 칸(heaviestOn) 다음(칸 아래 약 196 px)|
|5|있음|ifNotSuitable "quote a stronger version too", jobSheet 문장, #done-if-unsuitable 두 언어|
|6|있음|닫힘 274(en) / 250(sv) px, 열림 423 / 429 px. aria-expanded false→true, Enter·Space 동작. 바닥 좌대 "Use"는 닫혀도 보임. 1280은 단추 display:none. 결함은 G1~G3|
|7|있음|배송에는 없음, 수령에서 생김. **LOG의 "3 pieces"는 틀림: 실제는 "5 pieces"**(1+3+1)|
|8|있음|sockel-pieces.csv 도착, 머리줄+3줄+합계, 둘째 줄 문자열 일치(en·sv), 합계 29250|
|9|있음|390: 388→240(400 px 스크롤)→388. 1280 변화 없음(800). 320×700: 322→240→322|
|10|있음|첫 화면·MIX46에서 rgb(0,0,238) 링크 0 (320·390·1280)|
|11|있음|144 통과, session 46 4개|
|12|있음|화면 오류 0, 1280·390·320 × en·sv의 첫 화면·?p=table·MIX46·ANS46 넘침 0|

## 45차 목록

| # | 결과 | 비고 |
|---|---|---|
|1|있음|1280에서 #sets 위쪽 y=550, 5 600 kr, 문구 두 언어. 390에서는 y=930|
|2|있음|"2 sets (6 pieces): 11 200 kr" / "2 set (6 st)…", 세 줄(100·150·200) 각 2개|
|3|있음|"Approved today"/"Godkänt i dag" 없음, 생산 시간 문장 있음|
|4|있음|글·링크 다섯·id·목적지 일치(390의 이동 위치는 G7)|
|5|있음|두 언어. 390에서는 접힌 "What is settled…" 안|
|6|있음|#floor-note-2 두 언어|
|7|있음|sockel-order-sheet.html, sockel-platform-1200x800x150-spec.html 도착, 문장 포함(en·sv)|
|8|있음|우편번호 문구 일치, 구역 번호 없음|
|9|있음|체크 문구, 수령에서 사라짐, 새로고침 뒤 체크 유지|
|10|바뀜(46차)|totalForCollectionToo·jobSheet 둘 다 있음. 완료 문구는 새 문구 "You choose when you approve." / "Ni väljer när ni godkänner."|
|11|있음|1280: x854 y136 폭388 체크됨. belongsWith·jobSheet·#done-belongs, 해제 시 "none", 새 컨텍스트에는 줄 없음|
|12|있음|첫 Tab이 건너뛰기 링크|
|13|있음|Tab 70회, 막대에 가린 초점 0 (1280·390, en·sv)|
|14|있음|801·840·900·901·1000·1240 × en·sv 겹침 0|
|15|있음|이름·단체 유지, 메일 빔, 안내·"Keep" 동작, 고치다 새로고침하면 앞 답 화면|
|16|있음|날짜 칸 이름 두 언어|
|17|있음|지금은 144개(45차의 4개 포함, 140은 45차 시점)|
|18|있음|지정 화면 5개 × 3폭 × 2언어 넘침 0, 오류 0|

46차가 바꾼 둘째 항목("N pieces…"는 수령에서만)은 45차 목록에 해당 줄이 없음. 46차 7번으로 확인.

## 목록 밖 결함

- **G1** 390: 주문 줄의 열림 상태가 줄 번호에 묶임. 2번 줄(Podium)을 열고 1번 줄을 지우면 Podium은 닫히고 Floor plinth가 열림. → 제안: 상태를 줄의 고유 값으로 저장하거나 삭제 때 번호를 당김.
- **G2** 390: 자기 표시(mark)를 적은 줄은 항상 열려 있는데 단추는 "Details and drawing", aria-expanded=false이고 눌러도 변화 없음(높이 504→504 px). → 표시 있는 줄은 단추를 숨기거나 aria-expanded=true, "Hide"를 막음.
- **G3** 접기 단추 이름이 세 줄 모두 같고 aria-controls 없음. 펼친 내용이 단추 위쪽에 생겨 Tab은 수량 단추로 지나감. → aria-label에 가구 이름을 넣고 aria-controls 연결.
- **G4** 3D 화면 축소가 브라우저의 scroll anchoring에 기댐. `overflow-anchor:none`으로 흉내 내면 20 px 스크롤에 내용이 168 px 움직임(148 px 튐). 왕복 깜박임은 없음. 실제 iOS Safari는 확인 못 함. → 실기기 확인, 필요하면 scrollBy로 보정.
- **G5** 위로 올릴 때 y<24에서 화면이 커지며 y가 약 160으로 다시 밀려, 맨 위까지 한 번 더 밀어야 함(390×844: 32→160). → 해제 임계값·스크롤 보정 조정.
- **G6** 두 합계 답 화면의 위쪽 "Quote total"은 배송 금액만 보여 주고, 선택 칸은 이름·메일·단체 칸 뒤에 있음. → 위 상자에 두 합계를 적거나 선택 칸을 답 바로 아래로.
- **G7** (45차 기능) 390에서 "Three risers as steps"를 눌러도 #sets가 화면 밖(y=930, 화면 844). → 로드 뒤 #sets로 scrollIntoView.
- **G8** 영어 CSV도 구분자가 `;`. 영어 지역 설정의 Excel에서는 한 열로 열릴 수 있음(Excel로 확인하지 않음). → 영어는 `,`.
- **G9** 휴대폰 구성기의 치수 글자가 왼쪽 끝에 붙음(left 0~1 px), 320에서는 두 줄로 꺾임. 축소 전에도 같아 46차 탓은 아닌 것으로 보임. → 좌우 여백 12 px.

문제 없던 것: 답 화면에서 답을 바꿨다 돌아와도 배송·수령 선택 유지, collect가 total보다 큰 링크에서는 선택 칸이 안 나옴, CSV의 자기 표시 "=1+1;x"는 "1+1x"로 정리됨, 느린 20 px 스크롤에서 전환은 방향마다 한 번(390×844, 390×664, 320×640, 768×1024), 터치 드래그에서도 왕복 없음.

## 확인하지 못한 것
- 배포 사이트 직접 열람(위 오류). 확인은 같은 커밋의 로컬 빌드.
- 실제 휴대폰·Safari·낭독기·Excel. 내부 견적 화면.
- CDP `Input.synthesizeScrollGesture`는 화면이 움직이지 않아(scrollY 0, 오류 문구 없음) `Input.dispatchTouchEvent`로 대신함.

읽기만 함. 저장소·Netlify 변경 없음, 외부 전송 없음. 띄운 preview 프로세스(PID 10369)는 종료함.
