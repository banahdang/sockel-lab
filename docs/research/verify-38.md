# 38차 검수 (2026-12-25)

## 판정

**일부만.** 떠 있는 커밋은 805c57c이고, 1~14번의 문안·단추·동작은 두 언어, 두 폭에서 모두 있다. 다른 것은 **15번의 화면 길이 수치** 하나다. 단체 주문 화면은 짧아지지 않고 37차보다 길어졌다.

따로 알릴 **심각한 결함 하나**: 새 칸 `accessDetails`(반입 길)와 `heaviestOn`(어느 가구)은 POST에는 실리지만 Netlify의 `order` 양식에 등록돼 있지 않아, 실제 접수에는 남지 않을 것으로 판단된다(아래 결함 1).

## (a) 떠 있는 판

- commit_ref: `805c57c21d704b4e5958d41bb958bb22106fddc2`
- state: `ready` (deploy `6b2e17c926d8a645e8c67ce1`)
- published_at: `2026-12-25T07:14:41.667Z`
- 본 횟수: **2번**. 첫 번째는 d34f502(`6b2dc3ad0a2503cd33109a35`, 01:15:48 UTC 배포)였고, `sleep 120` 뒤 07:21 UTC 무렵 다시 보니 805c57c였다.

## 배포 주소 열람 시도

**로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.** WebFetch 한 번, 오류 원문:

`{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`

막힌 주소는 https://sockel-lab.netlify.app 이다. 이 오류는 로그인 화면이 아니라 열람 허가 요청에 답이 없었다는 뜻이다. 팀 로그인이 걸려 있다는 것은 Netlify 설정(`requiresSSOTeamLogin: true`)에서 읽었다. 다시 시도하거나 우회하지 않았다.

## (b) 항목별 결과

805c57c를 새 폴더에 받아 `npm ci`, `npm test`(104개 통과), `npm run build`, `vite preview`(4188), Chromium, 폭 1280·390, 영어·스웨덴어. POST는 모두 가로채 200으로 답했다.

| # | 결과 | 확인한 것 |
|---|---|---|
| 1 | 있음 | `#order-sheet`가 첫 단추. 1280: 306×39, y 1975. 390: y 2319. `sockel-order-sheet.html`(SVG 4개 포함), DXF, 접힌 SVG 모두 내려받아 읽음. 순서·제목 일치. sv는 365×39, y 1992 / 390에서 350×56, y 2337 |
| 2 | 있음 | 표준에서는 `#also-row` 없음. 반입을 고르면 운임 줄 아래 420×30, y 1459(sv 1476). 받은 주문서에도 있음 |
| 3 | 있음 | 문구 일치, "29 January 2027 … (25 December 2026)". 수령이면 ", plus delivery" 없음 |
| 4 | 있음 | 1280 y 1659(sv 1676). 390에서 보임(y 1929) |
| 5 | 있음 | 안내, `required` 없음, "optional", 두 안내문, `#peppol-fill` → `0007:2120001124` 뒤 단추 사라짐. 비운 채 보낸 POST `invoiceTo` = "Peppol ID missing: ask for it in the quote" |
| 6 | 있음 (단, 결함 1) | 둘째·셋째에서만 나옴. 치수 문장 일치. POST `accessDetails`에 적은 글이 있음 |
| 7 | 있음 | 개막일만: 경고와 `details.date-more` 펴짐. 받는 날을 적거나 수령이면 없음. +10주 `#approve-by`(배송·수령 문안 일치), +35일 "sooner than usual" 경고(수령은 없음) |
| 8 | 있음 (단, 결함 1) | 120 입력 뒤 `#heaviest-on`. POST `heaviestOn`에 있음 |
| 9 | 있음 | 구성기에 다녀와도 메모·무게·`heaviestOn`·`accessDetails` 유지, 이름·메일 빔. 보낸 뒤 키 없음 |
| 10 | 있음 | 개인정보 줄 다음에 `#questions-line`, 두 언어 |
| 11 | 있음 | 주소에서 `buyer` 사라짐, 새로고침해도 Private / Company 유지. "5 312,50 kr", "2 312,50 kr", "10 625 kr", "Your name"/"Ditt namn", 단추, `#send-total`, Terms 첫 줄 일치 |
| 12 | 있음 | 제목과 세 줄. 1280: 632×170. 390: 350×266(sv 314). .txt 사본에도 있음. 수령이면 없음 |
| 13 | 있음 | 다섯째 "Production and delivery", 여섯째 "Invoice"(sv 일치). 구성기에 "Lacquer is not offered either." / "Lackering erbjuds inte heller." |
| 14 | 있음 | 나열된 문구 전부 일치, "du kan fortfarande" 없음(남은 du는 결함 6) |
| 15 | **일부 (길이가 다름)** | 가로 넘침 0(첫 화면·구성기·A·B·보낸 뒤, 두 폭·두 언어), 화면 오류 0(THREE·WebGL 경고만), 테스트 104. **길이는 아래** |

### 15번 길이

A 주소, 영어, 처음 연 상태의 `scrollHeight`(px)

| 보기 | 1280: d34f502 → 805c57c | 390: d34f502 → 805c57c |
|---|---|---|
| 단체(목록의 조건) | 3809 → **3956** (+147) | 5303 → **5655** (+352) |
| 개인 | 3502 → 3607 (+105) | 4843 → 5153 (+310) |

- 목록의 값(3,607 / 5,153)은 새 판의 **개인** 화면과 정확히 같다. 단체의 값과는 349 / 502 px 다르다.
- 비교 대상 3,809 / 5,303은 37차 판의 **단체** 화면이다. 서로 다른 보기를 비교한 것으로 보인다(추정).
- `docs/LOG.md` 본문의 "3,809 → 3,607 px, 5,303 → 5,153 px"도 같이 고쳐야 한다.

## (c) 판정 근거

떠 있는 커밋 = 805c57c. 화면 변경은 모두 있고, 15번의 길이 수치만 맞지 않는다.

## (d) 검수가 찾은 결함 (목록 밖)

시립 전시장의 전시 기술자(가구 9점, 배송)와 휴대폰의 개인 구매자로 걸었다. 고치지 않았다.

1. **심각. 반입 길과 "어느 가구"가 접수에 남지 않음(판단).**
   - 위치: `index.html`의 숨은 `order` 양식.
   - 근거: Netlify API(`get-forms-for-project`)의 등록 필드에 `accessDetails`, `heaviestOn`이 없다. `orderRecord`와 `jobSheet`에도 넣지 않는다(POST 본문으로 확인).
   - Netlify Forms는 등록되지 않은 필드를 접수에 저장하지 않으므로, 고객은 "Thank you"를 보지만 두 답은 사라진다. 실제 제출은 하지 않았다.
   - 재현: A → 반입 셋째 → 길을 적음, 무게 80 → 가구를 적음 → 보내기. POST 키와 등록 필드를 비교.
2. **중간. 고객도 두 답을 확인할 수 없음.**
   - 위치: 보낸 뒤 화면과 .txt 사본.
   - 무게 "80 kg"은 나오지만 어느 가구인지와 반입 길은 없다. 작업 지시서에도 "Heaviest object … 80 kg"만 있다.
   - 재현: 위와 같이 보낸 뒤 화면에서 적은 글을 찾음.
3. **중간. 사실상 불가능한 승인 기한에 경고가 없음.**
   - 위치: `#approve-by`.
   - 재현: A, 배송, 개막일과 받는 날을 모두 오늘+36 → "drawings must be approved before 26 December 2026"(내일). 견적이 먼저 와야 하는데 경고가 없다.
4. **중간. 개인 화면에서 부가세 말이 서로 어긋남.**
   - 재현: B → "excl. VAT".
   - 고지는 "Prices are shown incl. 25% VAT."인데 보내기 위 금액은 "Subtotal excl. VAT: 10 350 kr."이다. 동의 칸 바로 위에서 낼 돈보다 2,588 kr 적게 보인다.
5. **중간. 수령 안내와 납작 포장이 어긋남.**
   - 재현: B → 수령 → More choices → Flat-packed.
   - 위에는 "Pieces are handed over assembled and wrapped", 아래에는 "you screw them together"가 함께 보인다.
6. **낮음. 스웨덴어 단체 화면에 du가 남음.**
   - 주문서 단추 아래 "… för kompanjonen, revisorn eller inköparen … innan du skickar förfrågan."(시립 기관에도 어색한 대상)
   - "Är du inte beställaren?"(1280)
   - "Kontrollera möblerna innan du skickar."(링크로 열었을 때)
   - 구성기의 "Behöver du …", "Vill du …"
   - 코드상 보낸 뒤 화면의 "innan du har godkänt dem".
   - 재현: A에 `&lang=sv`.
7. **낮음. "링크에 안 실리는 것" 목록에 새 칸이 빠짐.**
   - 위치: `#handoff`의 "Not in the link: … the heaviest object …".
   - 반입 길(way in)도 실리지 않는데 적혀 있지 않다. 받는 사람은 다시 적어야 하는 줄 모른다.
   - 재현: 반입 길을 적고 "Copy link to this order" → 링크에는 `access.upstairs`만 있다.
8. **낮음. 승인용 주문서에 날짜와 주문처가 없음.**
   - 위치: `sockel-order-sheet.html`.
   - 개막일·받는 날·"Not before 29 January", 기관명·참조 번호가 없다. 관장에게 올려도 개막에 맞는지 알 수 없다.
   - 근거: 내려받은 파일(날짜를 넣지 않은 상태)과 `Order.tsx`의 `orderSheet`(날짜·기관명을 넣는 줄이 없음).

## 보지 않은 것

- 배포 주소의 실제 화면과 실제 Netlify 접수(제출·메일 알림 없음).
- 실제 휴대폰, Chromium 밖의 브라우저, 인쇄, 화면 낭독기.
- 내부 화면(`?internal`)과 개인 견적 막힘. 테스트 통과만 확인.
- 견본 요청 화면, 스웨덴어 원어민 수준의 문장 검토.
- 모든 화면을 눈으로 보지는 않았다. 넘침은 수치로, 배치는 캡처 일부로 확인했다.
**판정: 반영됨** (live = 2b7076c, 검사 세 가지 모두 통과)

## (a) Netlify (sockel-lab, 1회 확인, 대기 없음)
- currentDeploy: 6b2e1b19ece69d8530e56a6e
- commit_ref: 2b7076c5d25dc7fdc884130dfd091b5c766acb19
- state: ready, published_at: 2026-12-25T07:28:36.681Z (production, main)
- 폼 "order" 필드 목록에 accessDetails, heaviestOn 모두 있음 (submission_count 0)
- 참고: get-project 응답에 projectAccessControls.requiresSSOTeamLogin=true ("all")로 나옴. 일반 방문자 접속이 막혀 있을 수 있음. 라이브 URL은 지시대로 열지 않아 확인하지 않음.

## (b) 새 클론 (scratchpad/verify38b/repo, 2b7076c 체크아웃)
npm ci 정상(취약점 0), npm test 105/105 통과, npm run build 성공(500 kB 초과 청크 경고만 있음).

1. dist/index.html의 숨은 폼 "order"에 name="accessDetails", name="heaviestOn" 있음.
2. 로컬 vite preview(4190), 매번 새 컨텍스트:

| 언어 | 폭 | 문서 높이(px) | 예상 | 가로 넘침 | 페이지 오류 |
|---|---|---|---|---|---|
| en | 1280 | 3956 | 3956 | 0 | 없음 |
| en | 390 | 5655 | 5655 | 0 | 없음 |
| sv | 1280 | 3860 | 3860 | 0 | 없음 |
| sv | 390 | 5630 | 5630 | 0 | 없음 |

   #handoff 문구: EN "Not in the link: contact details, address, receiving hours, the way in, notes, ..." / SV "... mottagningstider, vägen in, meddelande, ..." 확인.
3. POST 가로채기(200 응답, 외부 전송 없음): 네 조합 모두 accessDetails=Hall 2, heaviestOn=A1 (form-name=order, heaviestObjectKg=80). 전송된 키 중 숨은 폼에 등록되지 않은 것은 없음.

preview 프로세스는 pid로 종료함. push/배포/실제 제출 없음.

## 검증 범위의 한계
라이브 사이트 자체는 열지 않음. 화면·POST 검사는 라이브 commit_ref를 로컬에서 빌드한 결과이며, 실제 Netlify 제출 수신은 확인하지 않음.
