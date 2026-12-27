# 45차 배포 독립 검증 (모의 사업 Sockel)

## 판정: 반영됨 (ee7ffc0). 단, 검증 도중 실서비스는 더 새 커밋으로 바뀜
- ee7ffc0e220bc9d7747734c3add36492423feb47: state ready, published_at 2026-12-27T01:15:10.834Z (직접 조회). 첫 조회 때는 아직 aa67fe6(2026-12-26T19:11:15Z), 다음 조회에서 ee7ffc0.
- 13:3x UTC 이후 조회: 떠 있는 것은 b2d646c4c73961784aa5f48fbdcda1069e09a744 (47차), ready, published_at 2026-12-27T13:05:19.624Z. ee7ffc0를 포함(후손).
- 직접 열람: "Not fetched: https://sockel-lab.netlify.app failed at its site (client_error), and nothing of the page was retrieved." 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- 테스트: ee7ffc0 140/140 (session 45 넷 통과), b2d646c 145/145.

## 검수 목록 (ee7ffc0 로컬 빌드, Chromium, 1280x800 / 390x844, en / sv, POST는 전부 가로챔)
1 있음: #sets y=550(1280), 390에서는 y=930. 단추 "... 100 / 150 / 200 5 600 kr", #sets-other 문구 일치(두 언어).
2 있음: "2 sets (6 pieces): 11 200 kr" / "2 set (6 st): 11 200 kr", 주문 [100,2],[150,2],[200,2].
3 있음: "Approved today"/"Godkänt i dag" 없음, 생산 시간 문장 있음.
4 있음: 탭 글 일치, 링크 다섯과 id, 모두 눌러 해당 화면 도착.
5 있음: "Lead time: ... Freight: stated in the quote." / "Leveranstid: ..."
6 있음: #floor-note-2, "Use"/"Användning" 옆.
7 있음: sockel-order-sheet.html, sockel-platform-1200x800x150-spec.html 파일을 읽어 문장 확인.
8 있음: "Postcode 411 19 noted. ..." / "Postnummer 411 19 är noterat. ...", zone 문구 없음.
9 있음: 체크 문구 일치, 수령이면 사라짐, 새로고침 뒤 유지.
10 있음: totalForCollectionToo "yes: state both totals in the quote", jobSheet "TWO TOTALS asked for", "NOTE, piece 2: FLOOR PLINTH for objects only", #done-both-totals.
11 있음: 1280 box x854 y136 w388, belongsWith/jobSheet/#done-belongs, 해제 시 "none", 새 탭에는 없음.
12 있음: 첫 Tab a.skip-link, Enter 뒤 #order-form-top.
13 있음: ?p=podium Tab 70번, 아래 막대에 가린 것 0 (두 폭). 위쪽 3D 화면에 가리는 문제는 G1.
14 있음: 801~1240 여섯 폭 두 언어 겹침 0.
15 있음: 이름·단체 유지, 메일 빔, #answer-keep, 고치는 중 새로고침하면 앞 답 화면.
16 있음: "Opening date or date needed" / "Öppningsdatum eller önskat datum".
17 있음: 140 통과.
18 있음: pageerror/console error 0, 가로 넘침 1280/390/320 모두 0.

## 현재 실서비스 b2d646c에서 같은 목록
9번만 다름: 체크 상자가 없고 셋째 단추 "Not sure: quote both" / "Osäker: offerera båda"로 바뀜(47차의 의도된 변경). 그 단추로 10, 11 정상. 1~8, 11~16, 18 동작 확인(4번 링크 색은 잉크색, #sets 링크는 이제 스크롤됨). 화면 오류 0.

## 목록 밖 결함
- G1 (중): 390 폭 구성기에서 키보드 초점이 위에 붙은 3D 화면 뒤로 숨음. ee7ffc0: podium/riser/platform/cube의 Tab, Shift+Tab 모두 (예: "18 mm" top 329 / bottom 365, 화면 아래끝 388; focus-hidden-390.png). b2d646c(riser, cube만 봄): Tab은 정상, Shift+Tab은 여전. 제안: 좁은 화면에서 scroll-padding-top을 고정된 3D 화면 높이만큼.
- G2 (중하): "Belongs with" 체크를 풀고 새로고침하면 다시 체크됨. 제안: 해제 상태를 lastRef와 함께 sessionStorage에 저장.
- G3 (중하): 건너뛰기 링크가 #order-form-top으로 가서 그 위의 #belongs-line(미리 체크됨)이 화면 밖(bottom -26, 두 폭). 제안: 줄을 h2 아래로 옮김. b2d646c 소스도 순서 같음.
- G4 (하, b2d646c에서 고쳐짐): 390에서 "Three risers as steps"를 눌러도 세트가 y=930, 화면 밖.
- G5 (하): "Keep my earlier answer" 뒤 초점이 BODY로 떨어짐. 제안: 그때도 setFresh(true).
- G6 (하): 두 합계를 요청해도 "Order sheet for approval" 파일에는 그 말이 없음(.txt 사본과 화면에는 있음). 제안: 주문서에 한 줄 추가.

이상 없음: riser 수량 3(390, "3 sets (9 pieces): 16 800 kr", 3/3/3), 수령으로 바꿔 보내면 "no", 개인 구매자의 두 합계, 390 sv의 Belongs 줄(넘침 0), 320 바닥 좌대 문구, Answer again -> Keep.

## 확인 못 한 것
실서비스 화면 직접 열람, 실제 휴대폰·Safari·낭독기, 실제 Netlify 양식 접수, 견적서의 수령 합계 줄(테스트로만), G2·G5·G6의 b2d646c 브라우저 재현(G2·G3·G5는 b2d646c 소스만 확인).
