# 37차 검수 (독립 검수, 읽기 전용)

## 판정: 반영됨
떠 있는 커밋 = 푸시한 커밋, 검수 목록 12개 모두 있음.

## (a) 떠 있는 버전 (Netlify)
- commit_ref: d34f5024234a6c2d3303aad47d0d0d19ab5f813d
- state: ready (deploy 6b2dc3ad0a2503cd33109a35, production)
- published_at: 2026-12-25 01:15:48 UTC
- 처음 읽었을 때는 21be5dd(배포 6b2d6e63…, published 2026-12-24 19:11:55 UTC)였고, 2분 뒤 다시 읽으니 d34f502. 검수 끝에 한 번 더 읽어 같은 배포임을 확인.

## (b) 직접 열람
**로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.** WebFetch 1회, 재시도 없음. 오류 원문:
`{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
(로그인 화면 자체를 본 것은 아님. Netlify 설정에는 requiresSSOTeamLogin: true.)

빌드: git clone → checkout d34f502 → npm ci → npm test 98/98 → build 성공(500 kB 초과 청크 경고) → vite preview 4317. Playwright Chromium, 1280·390, 영어·스웨덴어. POST는 모두 가로채 200(밖으로 나간 요청 0).

## 검수 목록
1. 있음. 학생 탭 링크 둘 모두 `&vat=inc&buyer=private`, 따옴표 문구 EN/SV 있음, 첫 링크 뒤 sockel-buyer=private (도착 뒤 구성기가 주소에서 두 값을 지움).
2. 있음. Private 눌림, 새로고침 유지. 새 컨텍스트와 같은 컨텍스트의 새 탭 모두 buyer 없이 열면 Company.
3. 있음. 세 줄 문구 일치, 접힌 전문 제목 EN/SV 일치, 388×245 / 350×265, 펴면 7줄, 30일 문장 있음, 체크 칸 0.
4. 있음. EN 문구 일치, SV "Du betalar när du har fått möblerna: …".
5. 있음. 접힌 details 42 px, y 1356(1280) / 1616(390), 문구 EN/SV, 복사한 주소 `…&buyer=private`, 수령이면 `…&c=handover.collect&buyer=private`. #not-buyer·#copy-to 없음. 단체로 바꾸면 "Is someone else placing the order?"와 #copy-to 다시 나옴.
6. 있음. 문구 전부 일치(배송/수령/단체 excl.), 388×40 y 3196, 350×40 y 4154(새로 연 화면).
7. 있음. #send-total → #consumer-ack → 보내기 순서, 문장 끝 EN/SV. 체크 안 하면 POST 0, 체크하면 POST에 customerType=private, consumerAck=on.
8. 있음. 수령/배송 문구 EN/SV 일치.
9. 있음. 단체: "The quote and drawings are also sent to …"이 목록 마지막 #done-copy-to에, 내려받은 .txt에도 있음(EN/SV, 두 폭). Private: 줄 없음, POST에 copyTo 없음. (orderRecord에는 주소 없음.)
10. 있음. EN/SV 문구 일치.
11. 있음. 1280에서 보임(y 122), 390에서 보이지 않음(너비·높이 0).
12. 있음. 새로 연 A·Private 높이 390: 4,460 / 1280: 3,502 (EN, 목록과 같음. SV 4,455 / 3,435). 첫 화면·구성기·A·보낸 뒤 가로 넘침 0, 화면 오류 0(콘솔에는 THREE/WebGL 경고만), 테스트 98개.

위치·크기에서 목록과 10 px 넘게 다른 것: 없음.

## (d) 새 방문자(휴대폰의 개인 구매자)로 본 결함
### 심각
1. 사이트에 연락처(메일·전화)도 질문 창구도 없음. 판매자 이름·주소는 "견적에" 있다고만 함(사업자 미등록). 주문 전에 물을 것이 있으면 주문 요청의 Notes를 쓰는 수밖에 없음. → 질문용 짧은 양식이나 연락 메일 하나를 바닥글과 주문 화면에.
### 중간
2. `buyer=private`가 주소에 남아(`/?order&buyer=private`) "Company"로 바꾼 뒤 새로고침하면 다시 Private (재현 확인). 친구·동료가 받은 링크에서도 같음. → 단추를 누를 때 주소의 buyer를 지우거나 갱신.
3. 지급 일수, 견적이 오기까지의 시간, 수령 장소(“near Malmö”뿐)가 없음: 메일로 물어야 함(로그에도 알려진 빈칸). → 값을 받아 주문 화면에 적기.
4. 배송을 고르면 운임의 대략도 모른 채 보내야 함. → 우편번호 구역별 "대략 범위" 한 줄(근거가 생긴 뒤).
5. 철회 예외의 기준인 "the sizes suggested on the site"가 무엇인지 화면에서 알 수 없음(학생 추천 300×300×900이 해당하는지 등). 내 주문에 철회권이 있는지 견적 전에는 모름. → 줄마다 표시하거나 기준을 명시.
6. 스웨덴어 du/ni 혼용이 한 화면에 있음("du har på dig att betala" / "Ni ser totalen", "er adress", "Ni godkänner offert"). 36차부터 남은 것. → 개인 화면은 du로 통일.
7. 12-25에 "오늘 승인하면 2027-01-29쯤 준비": 연말연시 휴무가 반영·언급되지 않음(site.ts에는 2027년 여름 자리값만 있음). → 목공소의 연말 휴무를 productionPauses에 넣거나 "휴일 제외 전" 문구.
### 낮음
8. 단가 5 313 kr × 2인데 줄 합 10 625 kr(반올림). → 단가를 반올림한 값으로 곱하거나 "약" 표시.
9. 개인에게도 "Contact name"/"Kontaktperson", "Deliver to us / We collect", "Vi hämtar". → 개인이면 "Name"/"Namn", "I collect"/"Jag hämtar".
10. 보낸 뒤 화면과 .txt 사본의 개인 고지가 "Prices on this page…/på den här sidan"이라 함(사본에는 '이 페이지'가 없음). → "in your request".
11. "Terms" 묶음의 지급 문장은 "견적에 기한이 적힘"뿐이고 개인 안내의 "받은 뒤 지급"이 없음(모순은 아님). → 같은 문장 쓰기.

## 확인하지 않은 것
배포 주소의 실제 화면, Netlify Forms의 실제 접수·메일, 인쇄/PDF, SVG·DXF·OBJ·주문서 내려받기와 파일 내용(.txt 사본만 확인), 화면 낭독기·키보드, Chromium 밖 브라우저와 실제 휴대폰, 360·375에서는 첫 화면·구성기(podium)·주문의 가로 넘침만(단추 줄바꿈은 안 봄), 3D 화면의 정확성, 법률 문구의 타당성, 스웨덴어 원어민 수준 검토, 단체의 Peppol/포털/우편 분기, 다른 품목의 구성기.

## 그 밖
- 미리보기 서버는 내가 띄운 것만 PID로 종료(4317 응답 없음 확인). 4173의 기존 vite preview는 내 것이 아니라 두었음.
- 저장소 /home/claude/sockel-lab은 건드리지 않음. 푸시·외부 연락·실제 제출 없음.
- 스크립트·화면 캡처: verify37/ (check.mjs, fresh.mjs, m.mjs, n.mjs, r.mjs, results.json, shots/, dl/)
