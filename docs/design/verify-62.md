# 검수 62 (독립 검수)

대상: banahdang/sockel-lab `d6a3012`. 방법: 새로 clone → `npm ci` → `npm test` → `npm run build` → `vite preview --port 4174`, Playwright Chromium(1280 en, 390 sv, 320 en). POST는 모두 가로챔. 배포·push·commit·외부 접속 없음. 실서비스 주소는 열지 않음. 끝난 뒤 내가 띄운 4174 서버만 종료함(4173의 기존 서버는 그대로 둠).

- 커밋 메시지의 `[skip netlify]`: 있음. `netlify.toml`의 `ignore`에 `-lt 20270201`: 있음.
- 테스트: **196 / 196 통과**. "session 62" 묶음 2개 통과. 빌드 통과(청크 크기 경고만).
- pageerror: **0**. 가로 넘침: 연 화면에서 잰 값 모두 **0**(첫 화면, Students, 주문 개인/기관, 링크로 연 주문, OBJ, 되살리기, 보낸 뒤, 14줄, 섞은 품목).
- 주문 화면의 중복 id: **없음**(CLASS, 개인, details 모두 연 상태. 세 폭).

## 목록 1 ~ 10

| # | 판정 | 읽은 글·동작·측정 |
|---|---|---|
| 1 | 있음 | `#students`: "There is no student discount: the price is the same for everyone. What lowers it is unfinished birch, a smaller plinth, and collecting it yourself." / "Det finns ingen studentrabatt: priset är detsamma för alla. Det som sänker det är obehandlad björk, ett mindre podium och att hämta själv." 반 주문 줄에 "Copy a message with the link" / "Kopiera ett meddelande med länken". Students 단추 반응함. |
| 2 | 있음 | `#handoff` 제목·단추·`#order-link-message-hint` 글 모두 일치(두 언어). 라벨을 적은 상태: 1280 (262, 1756) 232×39, 링크 단추 (79, 1756) 옆. 390 (35, 1739) 276×39, 링크 단추 (35, 1692) 아래. 320 (35, 2049) 232×39, 아래. 목록 수치와 정확히 같음. y는 상태에 따라 달라짐(라벨 적기 전 1280 1687, 390 1845, 320 2159). |
| 3 | 있음 | 누르면 "Message copied" / "Meddelandet är kopierat", 약 2초 뒤 원래 글. 클립보드: "Our Sockel order so far: 3 pieces, 16 937,50 kr incl. VAT, before freight." / "- Anna: 1 × Podium 300 × 300 × 900 mm, Birch, unfinished (sanded), 5 312,50 kr" / "- Bo + Cia: 2 × Podium 400 × 400 × 1000 mm, …, 11 625 kr" / "Open the link and check your own line …to split." / 마지막 줄 `…*1*Anna~…*2*Bo%20%2B%20Cia&buyer=private`. 스웨덴어 첫 줄 "Vår Sockel-beställning hittills: 3 möbler, 16 937,50 kr inkl. moms, före frakt." (Björk, obehandlad (slipad)). |
| 4 | 있음 | 링크를 새 컨텍스트에서 열면 mark-1=Anna, mark-2=Bo + Cia, "Private"/"Privatperson" 눌림. 링크에 lang이 없어 언어는 받는 쪽 브라우저를 따름(결함으로 치지 않음). |
| 5 | 있음 | "Sockel order for Vårutställning: 3 pieces, 13 550 kr excl. VAT, before freight." / "Sockel-beställning för Vårutställning: 3 möbler, 13 550 kr exkl. moms, före frakt." 와 'Left to do: contact and invoice details, the delivery address, then "Send request for a quote".' 있음. |
| 6 | 있음 | summary 글 일치. `#order-obj` 글 일치, 크기 1280 259×39, 390 280×39, 320 254×56. x = 77 / 33 / 33. **y**: 저장소 스크립트 방식(스크롤된 뒤의 화면 좌표)으로 778 / 845 / 899. 문서 좌표로는 1280 2295(라벨 없음 2207), 390 2933(2555), 320 3452(2985). 내려받기 실제로 됨: `sockel-order.obj`, "# Sockel · 3D model of 3 pieces" / "# Sockel · 3D-modell av 3 möbler", g Anna_line1, Bo_Cia_line2_1, Bo_Cia_line2_2(라벨 없으면 Podium_line1, line2_1, line2_2), v 120, f 90. `#order-obj-hint` 있음. |
| 7 | 있음 | "Line removed: P-01, 1 × Podium 300 × 300 × 900. Put it back" / "Raden togs bort: P-01, 1 × Podium 300 × 300 × 900. Lägg tillbaka den". 쌍점 하나. 초점은 `#line-removed`. |
| 8 | 있음 | 지우기 전 mark-1=P-01, mark-3(빈 칸) → 지운 뒤 mark-2(같은 가구) → 되살린 뒤 mark-1=P-01, mark-3. 1280 en, 390 sv. (`mark-3`은 id가 아니라 input의 name.) |
| 9 | 있음 | 196 통과, "session 62" 테스트 둘. |
| 10 | 있음 | 1280 en, 390 sv, 320 en: Students, CLASS 개인, 개인+수령으로 보낸 뒤("Thank you." / "Tack.", POST 1회 가로챔). 오류 0, 넘침 0. |

## 목록 밖 확인

- (a) 라벨 없음: "- 1 × Podium …" 꼴로 자연스러움.
- (b) 14줄: 12줄 + "… and 2 more lines in the link." 13줄: "… and 1 more line". 1,720자.
- (c) 이상한 글자: 입력에서 걸러짐(`<b>"x" & *~` → "bx", 이모지·줄바꿈 제거). Åsa Björk, Göran, "2:1 A+B #3/4", 그리스·키릴·한자는 메시지와 링크 왕복에서 보존.
- OBJ(벤치 2 + 캐비닛 1 + 포디움 1, 및 이상한 라벨 7줄): 면 번호 ≤ 꼭짓점 수(152/152, 280/280), 최소 1, NaN 없음, 그룹 이름 중복 없음, X 간격 모두 300(겹침 없음), 바닥 Y=0.
- 키보드: Tab으로 summary → Enter → Tab으로 메시지 단추(Enter·Space 모두 복사) → "More files" summary → Enter → `#order-obj` → Enter로 내려받기. 1280 en 개인, 390 sv 기관에서 됨.
- 개인이 화면을 excl. VAT로 바꿔도 메시지는 incl. VAT(보내기 화면의 총액 규칙과 같음).

## 결함

### 1. [중간] 수령(collect)을 골라도 메시지가 운임·배송지를 말함
재현: `?order&items=podium.300.300.900.18.raw.domino*1~podium.400.400.1000.18.raw.domino*2&buyer=private` → "Collection near Malmö"(또는 "Hämtning nära Malmö") → 메시지 복사.
결과: "…, before freight." 와 "freight is one line in the quote, to split." (sv: "före frakt", "frakten är en rad i offerten, att dela på"). 같은 화면은 "No freight"라고 함. 링크에는 `c=handover.collect`가 실림.
기관: `&buyer=organisation&c=handover.collect` → "before freight" 와 "Left to do: …, the delivery address" (sv "leveransadressen"). 화면은 "No freight line. You collect near Malmö…".
원인(diff): `messageInc/messageEx`, `linkMessageTogether/Handoff`가 handover를 보지 않음. 첫 화면 학생 묶음이 "직접 수령"을 값 낮추는 법으로 안내하므로 실제로 만날 경로임.

### 2. [중간] OBJ 그룹 이름에서 스웨덴어 글자가 깨짐
재현: 라벨 "Åsa Björk", "Göran"을 붙이거나, 스웨덴어 화면에서 라벨 없이 벤치·캐비닛을 넣고 `#order-obj`.
결과: `A_sa_Bjo_rk_line2`, `Go_ran_line3`, `Ba_nk_line1_1`, `Utsta_llningsska_p_line2`. 기대: `Asa_Bjork`, `Goran`, `Bank`.
원인: `orderObj`의 `safe()`가 NFKD로 분해한 뒤 결합 부호를 지우지 않고 `_`로 바꿈. 테스트의 "Anna Ö"는 끝 글자라 `_`가 잘려 통과함.
덧붙임: 라틴 글자가 아닌 라벨(Ωмега 张伟)은 `piece_line5`가 됨(낮음). 도움말은 "named with your label".

### 3. [낮음] 40줄을 넘으면 메시지의 "링크에 더 있음"이 틀림
재현: 저장된 주문(`localStorage['showroom-order-v1']`)에 45줄 → `?order` → 메시지 복사.
결과: "45 pieces … and 33 more lines in the link." 그러나 그 링크를 열면 40줄만 옴(45 항목 링크로 확인). 화면에는 40줄 경고가 있으나 메시지에는 없음. 드문 경우.

### 4. [낮음] 검수 목록의 y 수치가 상태·좌표계를 밝히지 않음
항목 2의 y는 라벨 둘을 적은 뒤의 값, 항목 6의 y(778/845/899)는 문서 위치가 아니라 스크롤 뒤의 화면 좌표. 사이트 결함은 아님.

## 확인하지 못한 것
- 클립보드가 거부될 때의 대체 창(`window.prompt`)은 눌러 보지 않음. 코드상 여러 줄 글을 prompt에 넣으므로 브라우저가 줄바꿈을 없앨 수 있음(추정).
- OBJ를 3D 프로그램에서 열지 않음(글로만 검사).
- 실제 휴대폰·Safari·Firefox·낭독기, 실제 채팅 앱에 붙여 넣기.
- 실서비스(배포 보류, 로그인 뒤).
- 스크린샷을 눈으로 보는 시각 검토는 하지 않음(위치·크기·넘침 수치로만).
- 스웨덴어 문장의 원어민 수준 검토.
