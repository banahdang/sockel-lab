# 36차 배포 검수 (2026-12-24, 독립 검수)

## 판정: 반영됨

- 떠 있는 커밋: `21be5dd2a46b11cc14eb0f4aa856c214085fb6c0` (푸시한 커밋과 같음)
- 배포: id `6b2d6e6395358a6cca8439f8`, state ready, published_at 2026-12-24 19:11:55 UTC (Netlify 읽기 도구에서 읽음)
- 검수 목록 14개: 모두 있음

## (a) 배포 확인 기록

1. 첫 번째 조회: 19:11:52 ~ 19:16:56 UTC 사이(정확한 시각은 적지 못함. WebFetch 대기와 함께 묶여 결과가 5분 뒤에 옴). get-project의 currentDeploy = `6b2d19b31b9346dace300b76`. 19:17:06에 읽은 그 배포는 commit_ref `c09825c`, published 13:10:23 UTC. 새 배포의 게시(19:11:55) 직전에 조회된 것으로 보임(추정).
2. 두 번째 조회: 19:17:15 UTC. currentDeploy = `6b2d6e6395358a6cca8439f8`. 상세(19:17 ~ 19:18): commit_ref `21be5dd`, ready. 추가 대기는 필요 없었음.

WebFetch `https://sockel-lab.netlify.app` (한 번, 재시도 없음): **로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함**. 다만 받은 것은 로그인 화면이 아니라 아래 오류임(Netlify의 프로젝트 정보에는 requiresSSOTeamLogin: true).

```
{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}
```

## (b) 내용 확인 방법

새 폴더 `verify36/repo`에 clone, `git checkout 21be5dd`, `npm ci`(취약점 0), `npm test`(96/96 통과), `npm run build`(성공, 청크 500 kB 초과 경고만), `vite preview --port 4399`, Playwright Chromium. 1280·390 폭, 영어·스웨덴어. POST 4건(주 검수)과 2건(추가 확인)은 모두 로컬에서 가로채 200으로 답함. localhost 밖 요청은 차단(주 검수에서 차단된 요청 0). Netlify 양식의 접수 건수는 order 0, sample 0.

## 항목별 결과

| # | 결과 | 확인한 것 (측정값은 x를 뺀 폭 × 높이, y) |
|---|---|---|
| 1 | 있음 | `#split-2` 영·스 글 맞음, `#split-1` 없음. 1280: 212×40, y 800 (sv 213×40, y 817). 390: y 907 (sv 919). 누르면 4줄, mark-2·3·4, 초점 mark-2, 안내 글 1번 |
| 2 | 있음 | "+ Add your own number or mark" / "+ Lägg till eget nummer eller egen märkning" |
| 3 | 있음 | `#handoff` 제목·글·단추·안내 글 맞음(영·스). 1280: 687×195, y 1356. 390: 350×236. "Link copied", 클립보드 주소에 `*1*M-01~…M-02~…M-03`. 그 주소를 열면 4줄과 표시 셋이 그대로 |
| 4 | 있음 | `#order-dxf` 217×39. `sockel-drawings.dxf` 받음: SECTION, M-01·02·03, EOF 있음. 접는 묶음 제목 맞음, 안에는 SVG 도면·주문서 단추 둘뿐 |
| 5 | 있음 | `#not-buyer` 1280: y 122. "Link copied", 클립보드 주소 확인 |
| 6 | 있음 | `#copy-to` 전화 칸 바로 아래. 1280: 388×41, 390: 350×41. 안내 글 영·스 맞음. POST에 `copyTo=architect@example.org` |
| 7 | 있음 | "Subtotal, excl. VAT, before freight 19 950 kr" / "Delsumma, exkl. moms, före frakt". 수령이면 "Subtotal, excl. VAT" 쪽(합계 줄 "Total, incl. VAT", 운임 줄 0 kr) |
| 8 | 있음 | 띠 글 네 상태(배송·수령·급행·급행+수령) 영·스 맞음. 날짜 24 December 2026 → 28 January 2027. 1280: 420×96, 합계 표와 왼쪽 선 같음. 390: 350×116. "Approve today" 없음, `.ready-date` 0개 |
| 9 | 있음 | 수령: "…with the dates and the collection week." / "…datum och hämtningsvecka." 배송: "…with freight and dates." |
| 10 | 있음 | 보낸 뒤 "Unloaded at the street door (standard)" / "Lossas vid porten (standard)". loading dock·lastkaj 없음 |
| 11 | 있음 | `sockel-order-sheet.html` 합계에 Freight / Production time 줄(영·스), 수령이면 "Collection near Malmö / no freight" |
| 12 | 있음 | "Drawing (SVG)" 120×29, "CAD (DXF)" 90×29. 1280: y 24, 390: y 348. `sockel-table-1800x900x750.dxf` 받음(SECTION 있음) |
| 13 | 있음 | `#invoice-rows` 클립보드가 탭·줄바꿈까지 목록과 같음, "Rows copied". 청구서 초안에 "11 375" 1번, "Total incl. VAT" 없음, "To pay, incl. VAT: 11 375 kr" 있음 |
| 14 | 있음 | 첫 화면·구성기·A·보낸 뒤 화면(나눈 상태 포함) 가로 넘침 0, 페이지 오류 0, 콘솔 error 0. 테스트 96개 |

목록과 10 px 넘게 다른 크기·위치: 없음. 화면 높이(A): 1280 en 3,736 (sv 3,710), 390 en 4,867 (sv 4,885). 나눈 뒤 390은 5,909 (sv 5,930).

콘솔 경고(구성기에서만, 오류 아님): `THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.`, `THREE.WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`, `GL Driver Message (OpenGL, Performance, GL_CLOSE_PATH_NV, High): GPU stall due to ReadPixels`(헤드리스).

## 목록 밖에서 본 결함

심각: 없음.

중간
1. **함께 받을 주소가 확인되지 않음.** 보낸 뒤 화면과 "Download a copy (.txt)"에 적은 `copyTo` 주소가 어디에도 없음(영·스). 주문자는 설계자에게도 간다는 것을 확인할 수 없음. 주문 링크에도 실리지 않아(설계대로), 링크를 받은 주문자가 직접 적지 않으면 설계자는 견적·도면을 못 받음. 링크 묶음의 "Not in the link" 글은 contact details로만 뭉뚱그림. 기대: 보낸 뒤 화면·사본에 "견적을 함께 보낼 곳: …" 한 줄. (Netlify 양식에는 `copyTo` 칸이 등록돼 있음.)

낮음
2. 구성기 390 폭: 치수 글 "1800 × 900 × 750 mm"가 화면 왼쪽 끝에 붙음(여백 0 ~ 1 px, 360·375도 같음). 375·360에서는 "CAD (DXF)"가 혼자 둘째 줄로 내려감. 넘침은 없음.
3. 배송 안내 글은 여전히 "the driver unloads at the loading dock or the street door"("lossar vid lastkaj eller port"). 바로 위 단추는 "To the street door (standard)". 보낸 뒤 화면에는 없음(항목 10은 충족).
4. 주문서는 "Total incl. VAT" / "Summa inkl. moms"(before freight 없음). 화면은 "…before freight". 바로 아래 운임 줄 "not included"가 있어 오해 여지는 작음. 보낸 뒤 화면·사본의 "19 950 kr excl. VAT"에도 운임 전이라는 말이 없음.
5. 스웨덴어 호칭 섞임: 주문 화면은 주로 "ni/era"("Ni godkänner", "era märkningar"), 보낸 뒤 화면은 "du/din"("Din referens", "du får en skriftlig offert"). 원어민 검토는 아님.
6. 날짜 띠: "오늘 승인하면"의 오늘이 12-24(julafton)이고 견적·도면이 아직 없어 그날 승인은 불가능함. 조건문이라 거짓은 아니나 28 January는 가장 이른 가정값으로 읽어야 함. 연말 휴무 반영 여부는 확인하지 않음.
7. 나누기: 40줄을 넘게 되면(`*41`, `*1000`) 단추가 설명 없이 없음(`*40`은 있음). 나눈 뒤 되돌리는 단추는 없음(줄을 지우고 수량을 올려야 함).
8. 표시 영역 모양: 1280의 둘째 줄에서 "(position number, room or / name)"이 어색하게 줄바꿈. 390 스웨덴어에서 "+ Lägg till … märkning"이 두 줄 가운데 정렬(영어는 왼쪽). 390에서 입력칸 예시 글이 "…eller ett nam"에서 잘림.
9. 390 폭: 링크 복사 단추가 둘("Copy link to this order"가 든 묶음 y 1,616, "Not the buyer?…" y 2,181)로 가까이 반복되고, 누르면 둘 다 "Link copied"로 바뀜. "양식 맨 위"의 것은 휴대폰에서는 화면 중간임. 나눈 뒤에는 같은 카드 셋이 이어져 화면이 약 1,000 px 길어짐.

390·1280 전체 화면에서 겹침이나 넘침은 보지 못함.

"Is someone else placing the order?" 묶음: 글·단추·클립보드 정상. 나누기 단추와 표시 칸: 정상(초점 이동, 안내 1번, 도면·DXF·링크·POST에 표시 반영). 날짜 띠: 배송·수령·급행 문구 정상. 희망일을 5주보다 이르게 적으면 아래에 경고가 뜨고 띠는 그대로(설계대로).

## 확인하지 않은 것

- 배포 주소의 실제 화면(로그인 뒤). 로컬에서 같은 커밋을 빌드해 봄.
- 실제 양식 접수·메일 발송(POST는 모두 가로챔).
- 인쇄·PDF 저장, 화면 낭독기, Chromium 밖의 브라우저, 실제 휴대폰, DXF를 CAD 프로그램에서 열기.
- 스웨덴어 원어민 검토.
- 개인 고객 보기의 전체 흐름(합계·띠·세 단계 글만 영어로 봄). Peppol·청구 칸 저장 등 35차 항목의 재검수.
- 저장소의 문서·조사 내용(잠재 고객, 벤치마크 등).
- 캡처는 390 영어 처음 상태, 1280 영어 처음 상태(위 두 조각), 390 스웨덴어 나눈 상태, 390 보낸 뒤 화면, 구성기 390·360을 직접 봄. 나머지 캡처는 눈으로 보지 않음.

## 뒷정리

직접 띄운 preview 서버(4399)만 pid로 종료(curl 응답 없음 확인). 4173의 다른 preview는 건드리지 않음. 저장소 push, Netlify 설정 변경, 배포 실행, `/home/claude/sockel-lab` 수정 없음. 스크립트·캡처·받은 파일은 `/tmp/claude-0/-home-claude/8c011004-3bf3-5f90-8fe4-ee5c34572d3d/scratchpad/verify36/`.
