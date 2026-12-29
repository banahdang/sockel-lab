# 검수 56

## 판정
**반영됨**: 떠 있는 커밋이 fb2b794이고, 그 커밋을 빌드해 확인한 목록 10개가 모두 있음. 운영 URL은 직접 열지 못함.

## (a) 배포 상태 (Netlify 읽기 도구)
- commit_ref: fb2b794ce1a283e1aa07e52c3020ba3181a9e8f2 (branch main, context production)
- state: ready / published_at: 2026-12-29T19:08:49.560Z
- deploy id: 6b34053609236c9a223c8481 (get-project의 currentDeploy.id). 한 번에 일치해 대기하지 않음.

## (b) 확인 방법
새로 clone → fb2b794 checkout → npm ci(취약점 0) → npm test(184/184, "session 56" 묶음 있음) → npm run build(성공, 500 kB 청크 경고만) → vite preview 4317 → Playwright Chromium. 1~8번은 1280·390 각각 영어·스웨덴어, 10번은 1280 영어·390 스웨덴어·320 영어. POST는 모두 가로채 200으로 응답.

운영 URL: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 정확히는 로그인 화면이 아니라 WebFetch 권한 요청에서 막힘. 원문:
`{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
재시도·우회 안 함(https://sockel-lab.netlify.app). Netlify 정보에는 requiresSSOTeamLogin: true.

| # | 항목 | 결과 | 본 것 |
|---|---|---|---|
| 1 | TWO56 고르기 전 | 있음 | either 문구 en/sv 일치, 배송 줄 바로 밑. 1280 464×40, 390 302×60(en·sv 같음). ready "…if approved by 2027-01-20." |
| 2 | 수령/배송 전환 | 있음 | 수령: handover·ready·pay 문구 일치, either 없음, approving이 보내기 단추 위(512×40 / 350×60). 배송: "You approve: 28 450 kr … delivered to your address.", 배송의 말과 either 복귀 |
| 3 | 수령 승인 전송 | 있음 | POST 1건, handover=collect near Malmö (total ex VAT 27250 kr), done-handover·done-total(27 250 kr) 맞음 |
| 4 | ONE56 | 있음 | either·approving 없음, ready "by 2027-01-20", pay "after delivery, 30 days" |
| 5 | V4 | 있음 | n=9999, pd=999, rd=2026-12-01, inc=1: 요약 없음, 합계 있음. n=400&pd=120: 요약 보임 |
| 6 | V5 만료 | 있음 | 요약 없음, 만료 문구 en/sv, 승인 비활성 |
| 7 | V3 연도 0202 | 있음 | 누르기 전 안내 둘 다 없음, POST 0, 초점 quote-by, 문구 en/sv 일치, 1280 x854 388×40 / 390 350×40. 오늘+10일(2027-01-08)로 고치면 POST 1, quoteWantedBy가 그 날로 시작 |
| 8 | V2 45줄 | 있음 | #handoff를 펴면 order-link-cut 문구 en/sv 일치, 보낸 뒤 done-link-cut은 옛 글. 추가 확인: 보낸 뒤 .txt 사본에 45줄 모두 있음 |
| 9 | 테스트·견적서 줄 | 있음 | 184 통과. quoteHtml 함수를 직접 불러 quote-approve-by 줄 en/sv 문구 확인(내부 화면 UI로는 걷지 않음) |
| 10 | 오류·넘침 | 있음 | pageerror/console error 0, 가로 넘침 0(첫 화면·구성기·ARCH56·보낸 뒤·TWO56 전/후) |

## (d) 목록 밖 결함

### D1 [중간] 승인 기한이 준비일·제작 기간과 맞는지 확인하지 않음
- 재현 1(견적서): quoteHtml에 readyDate=2027-01-05, validUntil=2027-01-28, todayIso=2026-12-29 → quoteMissing은 [](막지 않음). 견적서에 "Ready for delivery or collection: 2027-01-05" 다음 줄 "This ready day holds if the quote is approved by 2027-01-28."(스웨덴어도 같음).
- 재현 2(답 쪽): `?answer=SK-20261229-T000-Q1&total=28450&collect=27250&until=2027-01-20&n=8&ho=d&fr=1200&rd=2027-01-05&pd=30&lang=en` → "Ready to collect on 2027-01-05 if approved by 2027-01-20."(수령을 고른 상태).
- 일어난 일: 준비일 뒤에 승인해도 그 준비일이 유지된다고 약속함. 준비일이 유효일 뒤여도 간격이 제작 기간(약 5주)보다 짧으면 같은 문제. 사이트의 다른 곳은 "승인한 날부터 약 5주"라고 함(src/i18n.tsx:363, 566).
- 해야 할 일: 승인 기한을 유효일과 따로 두거나, 준비일 - 제작 기간과 유효일 중 이른 날을 쓰거나, 내부 화면에서 맞지 않는 조합을 막거나 경고.
- 덧붙임(코드로 확인): 준비일이 지났고 견적은 유효하면 요약 전체가 숨고 승인은 열려 있음.
- 위치: src/core/documents.ts:967/1019 부근(approveBy 문안), 1071(줄), 855-856(quoteMissing), src/components/Answer.tsx:347.
- 내부에서 사람이 그런 두 날짜를 적어야 생김. 실제 견적에서 얼마나 자주 그럴지는 알 수 없음.

### D2 [낮음] 터무니없는 먼 연도는 말없이 전송됨
- 재현: `?order&items=podium.400.400.1100.18.birch.domino*1&lang=en`, 단체 칸 채우고 #quote-by에 2999-01-01, 20270-01-15, 275760-01-01 → 보내기.
- 일어난 일: POST 1건, quoteWantedBy="20270-01-15 (the customer's wish, nothing was promised)", 안내 없음. 해야 할 일: 0202처럼 "연도를 확인하라"고 멈춤. (필요일이 있고 approval이 비었을 때의 after 안내 등은 이 주문에서는 나오지 않음.)
- 위치: src/components/Order.tsx:1162-1163, 1247.

### D3 [낮음] 한 번 막힌 뒤에는 연도를 치는 동안에도 오류가 뜸
- 재현: 위 주문에서 0202-01-15 → 보내기(막힘) → 칸 비움(안내 사라짐) → 0002-01-15 입력(치는 중의 값) → 누르지 않았는데 "Check the year of that day. …"가 role=alert로 뜸.
- 해야 할 일: 치는 동안은 조용. quoteByStop을 값이 바뀔 때 끄지 않음. 위치: src/components/Order.tsx:1164, 2570, 2573.

### D4 [낮음] until이 없거나 잘못된 링크는 만료 없이 요약 전체를 보임
- 재현: TWO56에서 until을 빼거나 until=2027-02-30 → "Valid until" 없음, 요약은 "… if approved in time.", 승인 가능.
- 해야 할 일(판단 문제): 만료를 알 수 없는 링크면 요약을 숨기는 편이 V4의 "하나라도 이상하면 전체 숨김"과 맞음. 손으로 고친 링크에서만 생김. 위치: src/core/documents.ts:1586-1607, Answer.tsx:107.

참고(결함으로 세지 않음): fr이 total-collect와 다른 링크(fr=5)도 요약이 받아들임(코드상 배송을 고르면 그 금액이 보임). 손으로 고친 링크에서만. 문제 없던 것: collect>total은 무시, n=0·pd=0·n=401·pd=121 숨김, 승인 외의 답으로 바꾸면 approving이 사라지고 배송의 말로 복귀, 견적 번호를 바꾸면 요약·approving 없음, 날짜를 일부만 치면 브라우저가 막음(POST 0), Enter로 보내도 0202는 막힘, 접힌 묶음 안의 0202도 초점이 감, 40줄은 안내 없음·41줄은 있음.

## 확인하지 못함
- 운영 URL의 화면(위 PROVENANCE_REQUIRED 원문).
- 실제 휴대폰, Safari, Firefox, 낭독기.
- 내부 화면에서 UI로 견적서를 만들어 그 링크로 답 쪽까지 가는 흐름(함수 호출과 테스트로만).
- 스웨덴어 문장의 원어민 검토.
- 개인 구매자 주문 화면의 40줄 안내(개인 선택 입력을 찾지 못해 실행하지 않음).

## 정리
내가 띄운 4317 preview는 종료. 4173의 preview(/home/claude/sockel-lab, 20:01 시작)는 내가 띄운 것이 아니라 그대로 둠. 저장소 push·배포·메일·실제 양식 전송 없음.
