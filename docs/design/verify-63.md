# 검수 63 (독립 확인) — 커밋 e6af43f

로컬 빌드(vite preview :4317, 확인 후 종료), Chromium Playwright, GET이 아닌 요청은 모두 가로챔. 푸시·배포·메일 없음.

## (a) 빌드와 파일
- `npm ci`, `npm run build` 성공(500 kB 넘는 청크 경고만).
- `npm test`: 198개 통과. `src/core/quote.test.ts`에 `describe('session 63')`와 테스트 2개 있음.
- `netlify.toml`의 `ignore` 줄에 `-lt 20270201` 있음. e6af43f 커밋 메시지에 `[skip netlify]` 있음.

## (b) 10개 항목 (1280 영어 / 390 스웨덴어, 문서 좌표, 줄의 Details를 모두 연 상태)
문구는 두 언어 모두 목록과 같았고, 측정값은 목록의 수치와 일치.

1. 있음 / 있음. `#link-status` (64,266) 687×61 / (20,263) 350×120 (320 영어: (20,288) 280×139).
2. 있음 / 있음. 낱말 단추마다 그 칸에 초점(화면 안). organisation·name을 채우면 e-mail, delivery address만 남고, 모두 채우면 "Nothing required is missing…" / "Inget obligatoriskt saknas…". (단, 아래 결함 2·3)
3. 있음 / 있음. `#mark-all-1` (208,579) 420×15 / (106,638) 264×15. `#mark-all-3` 없음.
4. 있음 / 있음. `#height-add-1` (208,654) 206×40 / (106,713) 212×40 (320: (106,845) 194×46). 네 줄 모두에 있음.
5. 있음 / 있음. 폼 (208,654) 434×74 / (106,713) 264×127, 초점 `#height-input-1`, 안내 문구 일치, 1000은 "이미 그 높이"(단추 꺼짐), 600은 "4 500 kr".
6. 있음 / 있음. 다섯 줄(1000 q4, 600 q1, 800 q2, 1200 q1, 벤치 q2), `#height-added`에 초점((64,244) / (20,200)), mark-1·3·4 = P-01·P-05·P-07, "9 pieces on 4 lines" 그대로.
7. 있음 / 있음. Escape로 닫히고 초점 `#height-add-3`. 20000은 "1200 mm … 7 450 kr", Enter로 "… 600 × 600 × 1200".
8. 있음 / 있음. 단추 (854,562) 160×40 / (20,4257) 142×40. 누르면 aria-pressed=true, 초점 `#invoice-peppol`, 단추 사라짐, 남은 칸에 organisation number / organisationsnummer 추가.
9. 있음. 198개, "session 63" 테스트 2개.
10. 있음(1280 EN, 390 SV, 320 EN). pageerror 0, 가로 넘침 0(채운 뒤·보낸 뒤), 중복 id 0, POST 1건(가로챔). 링크가 아닌 주문에는 `#link-status` 없음, `#height-add-1` 있음. 다만 390·320에서는 그 단추가 "Details / Detaljer"를 열어야 보임.

## (c) 목록 10 / 10 있음

## (d) 목록 밖 결함
기준 주소 H = `http://localhost:4317/?order&items=podium.400.400.1000.18.white.domino*4*P-01~podium.600.600.800.18.white.domino*2*P-05~podium.300.300.1200.18.white.domino*1*P-07~bench.1500.400.450.24.oil.domino*2&buyer=organisation&lang=en`

### 1. [높음] 높이 칸을 연 채 위의 줄을 지우거나 나누면 칸이 다른 가구로 옮겨 감
- 지우기: H → 셋째 줄(300×300×1200 받침대)의 "+ Same piece in another height" → 600 입력(4 150 kr) → 첫 줄 "Remove".
- 본 것: 열린 칸이 벤치(1500×400×450) 줄에 붙고 600은 남아 "500 mm high: 5 300 kr each", 단추 켜짐. 누르면 벤치 1500×400×500이 추가됨.
- 나누기: H → 첫 줄 Details 상태에서 둘째 줄(600×600)의 높이 칸 열고 300 입력 → 첫 줄 "Give each piece its own number". 칸이 400×400×1000 줄로 옮겨 감.
- 기대: 칸이 원래 줄을 따라가거나 닫힘. (코드: `remove`·`split`·`undoRemove`가 `heightOpen.index`를 갱신하지 않음)

### 2. [중간] 수거 주문(또는 청구지 따로)에서 남은 칸에 내부 이름 "invoiceAddress"가 그대로 보임
- H 뒤에 `&c=handover.collect` (스웨덴어도 같음). 또는 H에서 청구지 주소가 다르다는 체크.
- 본 것: "… contact name, e-mail, invoiceAddress." / "… kontaktperson, e-post, invoiceAddress."
- 기대: "invoice address" / "fakturaadress". (`linkLeftNames`에 항목 없음)

### 3. [중간] 개인 구매자: 동의 상자를 체크해도 "남은 칸"이 갱신되지 않음
- H에서 buyer를 `private`로, `&c=handover.collect` → name, e-mail 입력 → 보내기 위 체크상자 클릭.
- 본 것: 체크됐고 invalid 칸이 없는데도 "Left for you to fill in: the tick box above the send button." 다른 칸에 타자하면 그제야 바뀜. 반대로 다시 체크를 풀면 "Nothing required is missing"이 그대로 남음.
- 기대: 체크·해제 즉시 갱신.

### 4. [중간] 아래쪽 줄에서 추가하면 화면이 맨 위로 튀고 "Line added below"가 새 줄과 떨어진 곳에 나옴
- H → Details 모두 열기 → 넷째 줄(벤치) 높이 500 → "Add as a new line".
- 본 것: scrollY 1430→0(1280), 1764→0(390). 안내는 제목 아래에 있고 새 줄은 1280에서 화면 위 기준 1966 px, 390에서 2336 px 아래.
- 기대: 안내가 새 줄 곁에 있거나 새 줄로 이동. 여러 높이를 연달아 넣으려면 매번 다시 내려가야 함.

### 5. [낮음] "Line added below: …"가 낡은 채 남고 인쇄에도 나옴
- H에서 600 추가 → 그 줄 삭제(추가 안내와 삭제 안내가 함께 보임) → 모든 줄 삭제(빈 주문에도 "Line added below" 남음). 인쇄 미리보기에도 나옴(`#height-added`에 no-print 없음). 새 높이 칸, 링크 상자, 다른 새 단추는 인쇄에서 숨음.

### 6. [낮음] 잘못된 e-mail("bad")을 넣어도 "Nothing required is missing. … then send."
- 빈칸 여부만 봄. 보내기는 브라우저 검사에서 막힘.

### 7. [낮음] 키보드: Escape는 입력칸에서만 동작
- Tab 13번으로 첫 줄 단추 → Enter → 600 → Tab → Tab(Cancel) → Escape: 닫히지 않음("Add" 단추 위에서도). Tab·Enter·Cancel 단추로는 조작 가능.

### 8. [낮음] 범위 밖 값의 처리
- -500, 0, 5는 말없이 "300 mm high"로 바뀌고 단추 켜짐(605→610도 같은 방식). 1001은 "That is the height this line already has". 같은 600을 두 번 넣으면 같은 줄이 둘 생김(합치지 않음). 소수·1e9도 오류 없음, 글자는 입력되지 않음. 상품별 범위(벤치 350–500, 테이블 400–1000, 진열장 800–2000, 큐브 250–800, 라이저 80–300, 플린스 100–290)는 올바름.

### 9. [낮음] 휴대폰 모양
- 라벨 없는 줄의 높이 단추는 "Details"를 열어야 보임. 링크 상자의 낱말 단추가 줄바꿈되면 줄 간격이 크게 벌어짐(320·390). 넘침이나 겹침은 없음.

### 확인했고 문제 없던 것
- 개인 구매자에게 "Switch to e-invoice (Peppol)" 없음(수거 포함).
- 높이 줄을 더한 뒤 삭제 되돌리기와 "Give each piece its own number" 동작, mark 번호 정상. (삭제 뒤 줄을 더하면 "Put it back"은 사라짐: 의도된 조건으로 보임)
- 40줄 주문에 높이를 더하면 41줄. 링크는 40줄까지라는 경고 문구는 코드에 있음(화면에서는 확인하지 못함).
- 320 영어·스웨덴어: 가로 넘침 0.

참고: 링크 주문을 새로고침하면 `#link-status`가 사라짐(주소에서 items가 지워지기 때문). 의도인지 판단 필요.

## (e) 확인하지 못한 것
- 배포된 사이트(로그인 뒤라 열지 않음), Netlify의 실제 건너뛰기 동작(파일만 읽음).
- 실제 휴대폰, Safari·Firefox, 낭독기, 실제 종이 인쇄(print 미디어 흉내만), 스웨덴어 원어민 검토.
- 40줄 초과 경고와 링크 복사 결과.
