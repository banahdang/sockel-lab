# 검증 59 — 커밋 493613f (session 59)

**범위: 푸시된 커밋을 새로 clone 해 만든 로컬 빌드(vite preview, 4179 포트)를 확인한 것입니다. 배포된 사이트는 확인하지 않았습니다.**

## 결론
- 체크리스트 9 / 9 있음
- `npm test` 190개 통과 (테스트 파일 1개). `describe('session 59')` 블록에 테스트 2개
- `npm run build` 성공 (500 kB 초과 청크 경고만 있음)
- `netlify.toml`: `ignore = "[ $(date -u +%Y%m%d) -lt 20270201 ] || git diff --quiet $CACHED_COMMIT_REF $COMMIT_REF -- src public index.html package.json package-lock.json vite.config.ts tsconfig.json netlify.toml"` 있음
- 493613f 커밋 메시지에 `[skip netlify]` 있음
- 목록 밖 결함: 중간 1, 낮음 5. 높음 없음

## 항목별 결과
좌표는 (x, y) 폭×높이, 창 높이 844. 금액의 줄바꿈 없는 공백은 일반 공백으로 바꿔 비교했습니다.

### 1. 보낸 화면의 합계 줄 — 있음
| 폭 | 문구 | 상자 | 굵기 |
|---|---|---|---|
| 1280 en | 11 pieces · 45 950 kr excl. VAT (57 437,50 kr incl. VAT), before freight | (64, 770) 632×20 | 600 |
| 390 sv | 11 möbler · 45 950 kr exkl. moms (57 437,50 kr inkl. moms), före frakt | (20, 845) 350×40 | 600 |
| 320 en | (en 문구 동일) | (20, 988) 280×60 | 600 |

계산: 45 950 × 1.25 = 57 437,50 맞음. 품목 금액 합 25 250 + 11 400 + 3 600 + 5 700 = 45 950 맞음.

### 2. `#done-copy-top` — 있음
세 폭 모두 `sockel-SK-20261230-XXXX.txt` 가 내려받아졌고 1번과 같은 줄이 들어 있음.

### 3. 직접 수령(collection) — 있음
- en: `11 pieces · 45 950 kr excl. VAT (57 437,50 kr incl. VAT)`
- sv: `11 möbler · 45 950 kr exkl. moms (57 437,50 kr inkl. moms)`
- "before freight" / "före frakt" 없음

### 4. 벤치 용도 — 있음
- 미선택: 요청된 en/sv 문구와 일치. (84, 1446) 612×48 / (40, 1661) 330×96 / (40, 1937) 260×120
- `#bench-use-objects` 선택: `#done-bench-open` 없음, `#done-bench-use` = "Benches: objects only, nobody sits on them" / "Bänkar: bara föremål, ingen sitter på dem"
- 벤치 없는 요청: `#done-bench-open` 없음
- 추가 확인: seat 선택 시에도 `#done-bench-open` 없음

### 5. 머리글 선 — 있음
- 보낸 화면: `.site-head` border-bottom 1px solid, 폭 1280/1280, 390/390, 320/320. `main.order-done` border-top 0px
- 전송 전 주문 양식: `.site-head` border-bottom 0px (세 폭 모두). `main.order-grid` border-top 1px. 이전 커밋(493613f~1) 빌드에서 잰 값과 같음

### 6. 개인 구매자 — 있음
배송·수령 모두 `1 piece · 6 313 kr incl. VAT` / `1 möbel · 6 313 kr inkl. moms`. 금액 하나, 괄호 없음. POST 의 customerType=private.

### 7. 내부 화면 (1280 en) — 있음
- 사람용 키 JSON(`data` 안): `"Galleri Exempel AB\nGalleri Exempel\nExempelgatan 2\n411 00 Göteborg"`
- "키: 값" 줄 + `Submitted:` + 서명 꼬리말: 같은 값, 꼬리말 없음

### 8. 테스트 — 있음
190 통과, "session 59" 2개.

### 9. 페이지 오류·가로 넘침 — 있음 (문제 없음)
1280 en / 390 sv / 320 en 의 GAL59 양식과 보낸 화면, 1280 `?order&internal`: pageerror 0건, `scrollWidth - clientWidth` = 0.

## 목록 밖 결함

### 중간 — 줄 형식 붙여넣기에서 주소가 말없이 잘림 (이번 변경으로 생긴 회귀)
- 위치: `src/core/documents.ts:922`
- 재현: `?order&internal` 의 `#record-paste` 에 아래를 붙여넣기 (`<record>` 는 전송된 orderRecord)
  ```
  organisation: Org
  name: N
  deliveryAddress: Storgatan 2
  Att: Anna
  411 00 Göteborg
  orderRecord: <record>
  ```
- 493613f: `#q-customer` = `Org\nN\nStorgatan 2` (Att 줄과 우편번호·도시가 사라짐)
- 493613f~1: `Org\nN\nStorgatan 2\nAtt: Anna\n411 00 Göteborg`
- 주소 안에 빈 줄이 있어도 같음: `Storgatan 2` / (빈 줄) / `411 00 Göteborg` → 새 빌드는 `Storgatan 2` 만 남고, 이전 빌드는 둘 다 남음
- 코드 주석에 알려진 한계로 적혀 있고 칸은 고칠 수 있지만, 화면에 잘렸다는 표시가 없어 불완전한 주소가 견적서에 들어갈 수 있음
- `Att:` 줄이 주소 첫 줄이면 잘리지 않음. JSON 붙여넣기는 영향 없음

### 낮음
1. **줄 형식에서는 `Delivery Address:` (띄어 쓴 키)를 여전히 못 읽음** — `documents.ts:912`. `Organisation: Org` / `Name: N` / `Delivery Address: Storgatan 2` / `411 00 Göteborg` → 결과 `Org\nN` (주소 전체 없음). 이전 빌드는 라벨 글자가 섞인 채 주소가 남았음. 키 철자 완화(Z6)는 JSON 에만 적용됨. 실제 알림 메일이 이 철자를 쓰는지는 확인하지 못함.
2. **주소 바로 뒤의 서명 꼬리말은 여전히 섞임** — `documents.ts:922`. `orderRecord: …` / `name: N` / `deliveryAddress: A 1` / `-- ` / `Sent by the form` → `N\nA 1\n--\nSent by the form`. 이전과 같음(빈 줄 없이 `--` 가 오는 경우).
3. **회사 구매자가 "incl. VAT" 보기로 보내면** — `src/components/Order.tsx:1494-1497`. `11 pieces · 57 438 kr incl. VAT` 로 나옴. 금액 하나뿐이고 "before freight" 가 없으며, 제외 보기의 `57 437,50` 과 0,50 kr 다름. 재현: 양식에서 "incl. VAT" 를 누르고 전송. 커밋 설명의 "company 는 두 금액" 은 이 경우에 해당하지 않음.
4. **개인 구매자** — 6 312,50 이 `6 313 kr` 로 반올림되고, 배송이어도 합계 줄에 "before freight" 가 없음. 이전 빌드도 같음. 전송 전 양식은 "Freight is added in the quote" 라고 알려 주고, 보낸 화면에도 "Freight to your address" 가 미정 항목으로 있음.
5. **키 우선순위가 테스트 주석과 다름** — `documents.ts:873`. "양식 자체 철자가 이긴다" 가 아니라 먼저 나온 키가 이김: `{"Name":"second","name":"first",…}` → `second`. `{"name":"","Name":"second"}` → 빈칸. 실제 제출에서 생길 가능성은 낮음.

## 깨뜨리기를 시도했지만 문제없던 것
- 보낸 화면 새로고침, `?order` 재방문: `#done-total` 유지
- 철회 화면: 머리글 선 정상, 넘침 0
- "Change the request" 로 연 양식: 머리글 선 0px. 품목을 모두 지운 빈 화면과 거기서의 철회: 선 1px, 넘침 0
- 인쇄 매체: 합계 줄과 벤치 문구 보임, 메뉴 숨김, 머리글 선 1px (보낸 화면)
- 기록만 붙여넣기: 고객 칸 빈칸
- `name`+`Name` 동시(name 이 먼저): `first`
- 철회 요청 전체 붙여넣기: 철회 안내가 나오고 견적 칸 없음
- 머리글 선 변경은 `?sample`, `?answer`, 빈 주문, `?order&internal` 에도 적용됨 (선 1px, main 0px, 넘침 0). 결함으로 보지 않음

## 확인하지 못한 것
- 배포된 사이트, 실제 Netlify 양식 수신과 알림 메일의 형식 (모든 POST 는 로컬에서 200 으로 가로챔)
- Netlify 가 실제로 빌드를 건너뛰었는지 (설정 파일과 커밋 메시지만 확인, Netlify 도구는 호출하지 않음)
- Chromium 외 브라우저, 실제 기기, 실제 종이 인쇄 (PDF 는 만들었으나 눈으로 검토하지 않음)
- `vatMode === 'exempt'` 경로 (현재 설정에서는 도달하지 않음)
- `?sample`, `?answer` 의 전송 완료 화면
- 390 sv 스크린샷의 육안 검토 (수치만 확인)

## 자료
- 스크립트: `scripts/check.cjs`, `scripts/extra.cjs`, `scripts/parse.cjs`, `scripts/pages.cjs`
- 스크린샷·내려받은 파일: `out/`
- 비교용 이전 커밋 빌드: `prev/`
- 직접 띄운 4179, 4180 서버는 종료함. 원래 떠 있던 4173 서버와 `/home/claude/sockel-lab` 은 건드리지 않음
