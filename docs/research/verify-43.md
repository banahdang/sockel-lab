# 43차 검수 (독립 검수, 2026-12-26 13:36 UTC 무렵)

## 1. 판정
**일부만**: 떠 있는 commit_ref **4d67229e8d3e4c5eecad750409ef25c9ba6fefec**, state **ready**, published_at **2026-12-26T13:16:12Z** (deploy 6b2fbe108d378eec3122d833, Netlify에서 읽음). 사이트 기능 항목 1~20은 모두 있음. 21번은 오류·넘침 0은 맞지만 적힌 주문 화면 높이가 기본 상태(단체)의 값과 다름. 빠진 기능은 없음.

## 2. 항목별 (떠 있는 커밋을 새로 클론·빌드해 1280·390, en·sv로 확인. POST는 모두 가로챔)
| # | 판정 | 본 것 |
|---|---|---|
| 1 | 있음 | 승인 선택 시 #answer-reference·#answer-peppol, 글·힌트 en/sv 일치. y=1268(1280), 1241(390). 단체 칸 아래·승인 체크 위. 다른 세 답과 inc=1에는 없음 |
| 2 | 있음 | #answer-done-ids 일치, POST reference·peppolId·answerRecord 같은 값. 새로고침 뒤 같은 화면. .txt 내려받음: "Total: 41 250 kr excl. VAT (51 562,50 kr incl. VAT)", 끝 줄 "... This file is your copy." |
| 3 | 있음 | 새로고침 뒤 copy-to=chef@example.com, 힌트 en/sv 일치 |
| 4 | 있음 | "abc"·아홉 자리 invalid, 전송 0건, title "Ten digits, for example 212000-0000" / "Tio siffror, ...". validationMessage는 브라우저 공통 "Please match the requested format."(그 아래 title이 붙는 방식. 말풍선 모양 자체는 눈으로 못 봄). PDF 청구에서는 pattern 없음 |
| 5 | 있음 | 네 단추, 셋째 sv "Urtag vid golvet och hål i toppskivan", 넷째 선택 시 #cable-note en/sv 일치, POST cableOpening "hole in the top only, every piece, price in the quote" |
| 6 | 있음 | 누르기 전 More choices 닫힘 → 열림, 초점 heaviestObjectKg (화면 안 top 478/900, 449/844). 키보드 Tab·Enter로도 됨 |
| 7 | 있음 | "Line removed: 1 × Display cabinet 900 × 400 × 1200." / sv 일치, activeElement=line-removed (마지막 줄 하나가 남는 경우는 E6) |
| 8 | 있음 | "before 3 April 2027 ..." / "före den 3 april 2027 ...". 수령은 "by 3 April 2027 at the latest" / "senast den 3 april 2027" |
| 9 | 있음 | 가구 목록 아래 #done-admin(1280 y≈910), 여섯 줄 en/sv 일치, 메모를 적으면 "Your notes: ...". .txt에도 같은 줄, sv 제목 "Era val" |
| 10 | 있음 | 새로고침 뒤 주문서(.html) 내려받음: 프로젝트·단체·PO 셋 다 있음, 링크에 pn=Kv.+Abborren&kg=45 |
| 11 | 있음 | 2026-01-05: #past-date 있음, #approve-by 없음. 2027-05-08: "... before 3 April 2027" |
| 12 | 있음 | 같은 LINK를 다시 열어도 #aside-note 유지 (1 piece) |
| 13 | 있음 | 다시 열면 note(1), 더한 뒤 300×300×900 줄 1개 |
| 14 | 있음 | 빈 화면에 aside-note·aside-add. 보낸 뒤 #done-new에도 유지 |
| 15 | 있음 | 개인정보 글 en/sv 일치 |
| 16 | 있음 | 제목을 눌러도 open 유지, 보내기 시 receiveBy에 브라우저 알림("Value must be 12/26/2026 or later."), 전송 0건 |
| 17 | 있음 | #total-qty "2 of these: 8 500 kr" / "2 sådana: 8 500 kr" 1개, .qty-total 0개 |
| 18 | 있음 | weightKg 147 = workshop.weightKg 147, reference·project·peppolMissing true |
| 19 | 있음 | ?sample 라벨 en/sv 일치, 승인 체크 글 en/sv 일치. 답 쪽 라디오·체크, 견본 쪽 체크 accent rgb(17,17,17) (견본 쪽에 라디오는 보이지 않음) |
| 20 | 있음 | 132/132 통과. "session 43" 묶음 6개 + 무게 테스트 1개, 견적서 문구 다섯과 승인 번호 검사를 코드에서 확인 |
| 21 | 일부 | 콘솔·페이지 오류 0, 가로 넘침 0(1280·390·320, 첫 화면·구성기 4종·ORDER·?sample·ANSWER 승인 상태). **다른 것: 높이.** ORDER en 새 탭(단체) 실측 3,013 px(1280)·5,606 px(390). 적힌 2,709·5,359는 개인(buyer=private) 화면의 값과 정확히 같음. 직전 판 ad8f93d는 같은 방법으로 2,995·5,566이라 증가폭은 +18·+40 |

## 3. 배포 주소 열람
로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. WebFetch 한 번, 메시지: "PROVENANCE_REQUIRED ... The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings." (로그인 화면까지 가지 못함. Netlify 설정상 requiresSSOTeamLogin=true는 읽음.)

## 4. 목록 밖의 결함
**E1 (중간) 답을 보낸 탭에서는 고쳐 답할 길이 없음.**
재현: ANSWER → Decline → 보내기 → 새로고침 또는 같은 주소 다시 열기. 보낸 화면만 나오고 단추는 "Download a copy of this answer" 하나. 마음을 바꾼 사람은 새 탭을 열어야 함을 알 수 없음.
고칠 방향: "Answer again / Change my answer" 단추(저장값 삭제, 이전 답을 대신한다는 한 줄).

**E2 (낮음) 저장 칸이 하나라 다른 견적에 답하면 앞의 답이 사라짐.**
재현: ANSWER에 답 → 같은 탭에서 ?answer=SK-20261226-ZZ99-Q1&total=100&until=2027-01-20 에 답 → ANSWER 다시 열기: 빈 양식(두 번 보낼 수 있음).
고칠 방향: 견적 번호를 키로 저장.

**E3 (낮음) 새로고침·재열람 뒤 사본의 합계가 답한 때가 아니라 지금 주소의 값.**
재현: ANSWER 승인 → 같은 탭에서 total=99999로 바꿔 열기 → 사본 "Total: 99 999 kr excl. VAT (124 998,75 kr incl. VAT)".
고칠 방향: 보낼 때의 total·inc를 저장해 사본에 씀(다르면 저장된 답을 쓰지 않음).

**E4 (낮음) 번호를 손으로 적었거나 고쳐 보낸 답은 새로고침에 사라짐.**
재현: ?answer 에서 SK-20261226-AB12-Q1 입력 → 승인 → 새로고침: 빈 양식. ANSWER에서 번호를 -Q2로 고쳐 보내고 새로고침해도 같음(양식에는 다시 -Q1).
고칠 방향: 주소에 번호가 없으면 저장값을 되살리고, 고친 번호는 주소에 반영.

**E5 (낮음) 승인 칸에 적은 PO·Peppol ID가 답을 바꿨다 돌아오면 지워짐.**
재현: ANSWER → Approve → PO-X 입력 → "Ask for a change first" → 다시 Approve: 빈 칸. (다른 답으로 보낼 때 값이 따라가지 않는 것은 정상.)
고칠 방향: 두 칸을 state로 보관.

**E6 (낮음~중간) 마지막 남은 줄을 지우면 알림이 없고 초점이 BODY.**
재현: ORDER → Remove를 세 번(또는 줄 하나인 LINK에서 Remove): "Nothing here yet.", #line-removed 없음, activeElement=BODY. 43차가 고친 접근성 문제가 이 경우에는 남음.
고칠 방향: 빈 화면에도 #line-removed를 그리고 초점을 줌.

**E7 (낮음) 되살린 뒤에도 "Line removed" 글이 남음.**
재현: ?p=bench 담기 → LINK → Remove(빈 화면) → #aside-add: 줄이 있는 화면 위에 "Line removed: 1 × Podium 300 × 300 × 900." (링크의 그 줄은 실제로 빠진 상태지만 방금 한 동작과 무관한 글이 뒤늦게 처음 나타남.)
고칠 방향: aside-add·담기 때 removedNote를 비움.

**E8 (낮음) 내부 결재 줄의 금액과 승인 화면의 금액이 반 크로나 어긋남.**
재현: ?order&internal에서 총액 32 650 kr(부가세 제외)인 견적 생성 → 견적서 "Godkänns, summa inkl. moms 40 813 kr", 같은 견적의 답 링크 화면은 같은 계산식으로 40 812,50 kr(답 화면의 표기 방식은 41 250 kr 견적에서 51 562,50 kr로 확인). 반올림 자체는 견적서 합계표에도 있음(8 163 kr).
고칠 방향: 두 곳의 자릿수 규칙을 하나로.

**E9 (낮음) 결재용 종이에 케이블 구멍의 종류가 없음.**
재현: ORDER에서 "Hole in the top only" 선택, 가구 칸에 "the table" → #order-sheet 파일: "cable opening"만 있고 상판 구멍인지 홈인지, 어느 가구인지 본문에 없음(링크 c=cable.hole, cp=the+table에만 있음). 내부에서 만든 견적서의 금액 줄도 "Kabelöppning"만(가구를 적으면 괄호로 붙는 것은 코드·테스트에서 확인, 종류는 붙지 않음). 화면 인쇄 목록·POST·링크는 정상.
고칠 방향: 그 줄에 선택 이름과 cablePieces를 붙임.

**E10 (낮음, 기록) docs/LOG.md 검수 목록 21의 높이 2,709·5,359는 개인 화면의 값.** 단체(새 탭 기본)는 3,013·5,606. 고칠 방향: 상태를 적고 다시 잼.

**E11 (낮음, 기록) LOG의 43차 머리 시각 "13:52 UTC"가 이 검수 시점(13:36 UTC)보다 뒤.** 커밋 13:15:56 UTC, 배포 13:16:12 UTC. 고칠 방향: 시계에서 읽은 값으로 고침.

## 5. 옆 길에서 정상이던 것
- decline 뒤 새로고침 화면 유지, 초점 answer-done. 다른 번호의 주소에서는 앞의 답이 안 뜸.
- approve에서 PO를 적고 without/change/decline으로 보내면 POST·answerRecord에 reference·peppolId 없음.
- 개인 구매자(단체 칸을 먼저 채운 뒤 Private로): 보낸 뒤·새로고침 뒤 단체·참조·청구 줄 없음, POST에도 없음, 주문서에 단체명·PO·둘째 메일 없음. 프로젝트·주소·메모만.
- 서로 다른 링크 둘: 치워 둔 것이 덧붙고(2개, 3개) 링크의 줄은 빠짐. "Leave them out" 뒤 같은 링크에서 다시 안 뜸.
- 조직번호: 청구 방식을 오가도 값 유지, Peppol에서만 required·pattern. 앞뒤 공백 허용. 가운데 공백("212000 0000")·12자리·SE VAT 번호는 거부(열 자리 규칙대로).
- PDF 청구 "같은 메일": "Invoice: PDF by email, test@example.com".
- c=cable.hole 링크를 열면 넷째 단추가 눌려 있고 cp도 채워짐. 작업 지시 쪽 POST weightKg 147.
- ?order&internal 같은 주문: 작업장 표 "about 147 kg" = 고객 화면 147 kg.
- 견적서 생성(내부 화면, 화면에서 직접): Er referens, Projekt, Peppol-ID saknas, För ert interna godkännande 있음. 그 링크로 승인한 answerRecord를 붙이면 "Ready ... reference PO 77, Peppol ID 0007:2120000000 (kept in the record)".
- 320 px, 긴 참조·프로젝트·단체·메일·주소·메모: 답 양식·답 뒤·주문·보낸 뒤 넘침 0.
- 키보드: load-goto, cable-hole, 답 쪽 새 칸(organisation → reference → peppol → 체크 → 보내기) Tab으로 닿음.
- 참고(결함으로 세지 않음): 주문 화면의 체크 상자는 accent-color가 auto(브라우저 기본색). 검수 19의 대상은 아님.

## 6. 보지 않은 것
배포 주소의 실제 화면, Netlify Forms가 새 칸 reference·peppolId를 받는지, 실제 휴대폰·Safari·Firefox·화면 낭독기, 인쇄 미리보기, 승인 기록 이후의 작업 지시서·청구 파일, 첫 화면 슬라이드·3D, 스웨덴어의 모국어 수준 검토, aside-drop/줄 단추의 키보드 순서.

## 7. 테스트와 빌드
`npm ci` 취약점 0, `npm test` 132/132 통과(1개 파일), `npm run build` 성공(500 kB 넘는 청크 경고만). 저장소에 푸시·배포·설정 변경 없음. 띄운 preview(4395, 비교용 4396)는 종료함.
