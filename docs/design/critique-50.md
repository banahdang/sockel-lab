# 비평 50 — 룬드의 도자기·디자인 가게 주인 (모의 사업)

- 대상: http://localhost:4750 · Chromium(Playwright) · 1280×800 / 390×844 · sv / en · 2026-12-28 기준
- 모든 POST는 가로챘다(200). 외부 접촉 없음. 소스는 읽기만 했다.
- 스크린샷은 이 파일과 같은 폴더에 있다. y값은 페이지 맨 위에서 잰 px이다.
- 스웨덴어 문안은 원어민 검수가 아니다. 넣기 전에 원어민 확인이 필요하다.

**두 질문의 답**
1. 메일·전화 없이 주문을 끝낼 수 있나: **보내는 것까지는 된다.** 직접 수령 요청이 네 조합(2개 폭 × 2개 언어) 모두 전송됐고 견적 승인도 됐다. 막히는 곳은 보낸 뒤 자기 실수를 고칠 때(1번)와 수령할 요일을 말할 때(4번)다.
2. 모든 것을 고르거나 뺄 수 있나: **거의 된다.** 예외는 추가 옵션을 가구별로 고르는 것이다(3번).

## 순위

### 1. 보낸 뒤 틀린 것을 발견해도, 견적이 오기 전에는 고치거나 취소할 길이 없다
- **어디**: "Beställning mottagen / Tack." 화면, 네 조합 모두. `#done-email`, `#done-new`. 증거: `done-390-sv-full.png`, `done-1280-en-full.png`
- **겪는 일**: 3개를 4개로 고치고 싶다. 화면에는 인쇄, 사본, 홈, "Börja en ny beställning (sidan visar då den tomma beställningen)"만 있다. 마지막 것을 누르면 가구 목록이 비워진다. 답변 페이지는 견적 번호(…-Q1)를 요구하는데 아직 없다.
- **왜 손해인가**: FAQ는 "Kan jag ändra min beställning? Ja, tills du har godkänt ritningarna"라고 약속하지만 방법이 없다. 자동 메일도 연락처도 없으니 그대로 두거나 처음부터 다시 보낸다. 다시 보내면 주문이 두 건이 되고, 어느 쪽이 맞는지 아무도 모른다.
- **바꿀 것**: `#done-email` 아래에 버튼 두 개.
  - ① 보낸 가구와 선택을 그대로 되살려 주문 페이지를 연다. 다시 보낼 때 `replaces=SK-…`를 함께 보낸다.
    - EN: "Something wrong? Change the request" / 안내 "Your pieces and choices open again. The new request replaces SK-20261228-TPPH."
    - SV: "Blev något fel? Ändra förfrågan" / 안내 "Möblerna och valen öppnas igen. Den nya förfrågan ersätter SK-20261228-TPPH."
  - ② 취소. 확인 한 번 뒤 같은 번호로 전송한다.
    - EN: "Withdraw the request, free of charge" · SV: "Ta tillbaka förfrågan utan kostnad"

### 2. 첫 화면의 "Betalar du själv?"가 자기 돈으로 사는 회사를 개인 구매자로 바꾼다
- **어디**: 홈 `#hero-private`. 390 sv에서 y476, 344×57. 1280 sv에서 y662, 400×38. 링크에 `&vat=inc&buyer=private`가 붙어 있다. 증거: `home-390-sv-top.png`, `private-trap-390-sv.png`
- **겪는 일**: 자기 돈으로 사는 주인에게 "직접 내시나요?"는 "네"다. 첫 화면의 유일한 가격이기도 해서 누른다. 그 뒤 `?p=cube`에서 담아도 주문 양식은 **Privatperson**이 눌린 상태다. 회사명, 조직번호, 참조번호, 청구 방식 칸이 없고 철회권 안내가 나온다. 세 조합에서 재현했다.
- **왜 손해인가**: 눈치채지 못하면 회사명 없는 견적과 청구서를 받고 소비자 조건으로 주문한다. 고쳐 달라고 할 창구도 없다(1번).
- **바꿀 것**: 첫 화면 링크에서 `buyer=private`를 빼고 `vat=inc`만 남긴다. 학생 탭의 두 링크는 그대로 둔다. 질문도 뺀다.
  - EN: "Example: a plinth 300 × 300 × 900 mm is 5 313 kr incl. VAT. Collect it, or add delivery →"
  - SV: "Exempel: ett podium 300 × 300 × 900 mm kostar 5 313 kr inkl. moms. Hämta själv, eller lägg till frakt →"

### 3. 발·플랫팩·모서리·무늬 맞춤이 주문 전체에만 걸린다
- **어디**: "Fler val" `details.more-choices`. `#feet`는 390 sv에서 y4567. 증거: `feet-390-sv.png`, `more-1280-sv.png`
- **겪는 일**: 바닥이 고르지 않아 **테이블에만** 조절 발을 달고 싶다. 체크하면 "Fyra skruvfötter under varje möbel"이라 카운터용 브리지 4개와 큐브 3개에도 붙는다. 빌린 밴 때문에 테이블만 플랫팩으로 하고 싶어도 8개가 모두 부품이 된다. "어느 가구?" 칸은 케이블 구멍에만 있다(`#cable-pieces`).
- **왜 손해인가**: 질문 2의 가장 분명한 실패다. 8개 값이 견적에 오르거나 옵션을 포기한다. 높이 150 mm 브리지의 발은 필요 없는 것이다.
- **바꿀 것**: 네 옵션을 켜면 주문 줄마다 체크박스를 보여 준다. 기본은 전부 체크. 예: "☑ 3 × Displaykub ☑ 4 × Displaybrygga ☑ 1 × Utställningsbord". 케이블 구멍의 자유 입력도 같은 방식으로 바꾼다.
  - EN: "Which pieces?" · SV: "Vilka möbler gäller det?"
  - 발 안내 첫 문장 EN: "Four screw feet under each piece you tick, …" · SV: "Fyra skruvfötter under varje möbel du kryssar för, …"

### 4. 직접 수령을 고르면 "언제 올 수 있는지"를 말할 칸이 사라진다
- **어디**: `#handover-collect`를 누른 뒤의 양식. `#handover-title`은 390 sv에서 y3229. 증거: `collect-390-sv.png`, `form-collect-1280-sv.png`
- **겪는 일**: 배송이면 "När finns någon på plats…? vardagar 10–18, inte måndagar" 칸이 있다. 수령이면 이 칸이 없고 "på en tid vi bokar tillsammans"만 있다. 가게를 여는 날에는 못 가고 밴은 하루만 빌린다. 답변 페이지에서 수령을 승인해도 묻지 않는다.
- **왜 손해인가**: 견적이 "주"를 정해 오는데 그 주에 가능한 요일을 모르고 정한다. 메일이나 전화가 생기는 자리다.
- **바꿀 것**: 수령(그리고 "Osäker: offerera båda")에도 같은 선택 칸을 보인다. 전송값 `collectionTimes`로 보내고 접수 화면과 사본에도 적는다.
  - EN: "Which days and times can you collect?" / "For example \"Mondays, or weekdays before 10\". The quote suggests a time from this."
  - SV: "Vilka dagar och tider kan ni hämta?" / "Till exempel ”måndagar, eller vardagar före kl. 10”. Offerten föreslår en tid utifrån det."

### 5. 쌓기와 벽 고정은 안 된다는 말이 담기 버튼보다 아래에만 있다
- **어디**: `?p=cube` 맨 끝 문장. 390 sv에서 y2385, 12.5px(문서 높이 2607). 1280 sv에서는 높이 2298인 패널의 약 y2129. 주문 페이지와 홈의 Butiker 탭에는 없다. 증거: `stacknote-390-sv.png`, `shops-390-sv.png`
- **겪는 일**: 쇼윈도와 **벽 하나**를 꾸미려고 큐브 3개를 고른다. 쌓거나 벽에 걸 생각이다. 가격과 담기 버튼은 화면 아래에 늘 고정돼 있어 끝까지 내려갈 이유가 없다.
- **왜 손해인가**: 11 550 kr(부가세 별도)어치를 할 수 없는 용도로 요청하고, 받은 뒤에 안다.
- **바꿀 것**: 제목 "Displaykub" 바로 아래로 올리고 14px 이상 본문색으로 쓴다. 주문 페이지의 큐브 줄에도 한 번 적는다.
  - EN: "Stands on a floor, counter or table. Not for stacking or fixing to a wall: that is not tested."
  - SV: "Står på golv, disk eller bord. Inte för stapling eller väggmontering: det är inte testat."

### 6. 문 폭에 "90"을 쓰고 보내면 값이 말없이 버려진다
- **어디**: `#narrowest-mm`, 경고 `#narrowest-range`. 네 조합 모두. 증거: `door-90-collect-390-sv.png`
- **겪는 일**: 90 cm로 재서 90을 쓴다. 경고는 "…(90 cm är 900). Förfrågan kan skickas utan måttet"라고만 한다. 보내면 전송에 `narrowestMm`이 없고, 접수 화면에도 문 폭이 없으며 빠졌다는 말도 없다.
- **왜 손해인가**: 잰 값을 전달했다고 믿는다. 1600×700×900 테이블이 문에 걸리는지 아무도 확인하지 않는다.
- **바꿀 것**: 30–299이면 한 번에 고치는 버튼을 경고 안에 둔다. 누르면 900이 들어가고 바로 판정이 나온다. 고치지 않고 보내면 원래 글자를 `narrowestRaw`로 함께 보낸다.
  - EN: "90 looks like centimetres. [Use 900 mm]" / 안 고친 경우 "Not checked: \"90\" is outside 300–5000 mm."
  - SV: "90 ser ut som centimeter. [Använd 900 mm]" / "Inte kontrollerat: ”90” ligger utanför 300–5000 mm."

### 7. 개점일이 없는 손님에게 날짜 답이 "개점일" 이야기로 나온다
- **어디**: `#strip-date`(390 sv y1522), 답 `#strip-verdict`. 수령 + 2027-03-15 또는 03-10, 마지막 날 없음. 증거: `date-collect-390-sv.png`, `date-collect-1280-sv.png`
- **겪는 일**: "3월 15일쯤 필요"라고 넣으면 "Räknat till själva öppningsdagen: klart att hämta 15 mars 2027 … Hämtning och uppställning behöver dagar före det. Ange sista dag ni kan hämta dem"가 나온다. 개점일은 없다. 되는지 안 되는지를 말하지 않고 날짜 하나를 더 요구한다. 그 날짜를 넣어야 "Hinner till 8 mars 2027"가 나온다.
- **왜 손해인가**: 가장 궁금한 "3월에 되나?"의 답이 늦다. 두 번째 칸을 채워야 한다고 느낀다.
- **바꿀 것**: 수령이면 날짜 하나로 답을 끝낸다. 두 번째 날짜는 링크로만 남긴다.
  - 칸 이름 EN: "Date needed (or opening day)" · SV: "Önskat datum (eller öppningsdag)"
  - 답 EN: "In time: ready to collect by 15 March 2027 if you approve the drawings by 8 February 2027. The quote confirms the dates. Need days to set up? Add the latest day you can collect."
  - 답 SV: "Hinner: klart att hämta senast 15 mars 2027 om ni godkänner ritningarna senast 8 februari 2027. Offerten bekräftar datumen. Behöver ni dagar för uppställning? Ange sista dag ni kan hämta."

### 8. 밴에 필요한 숫자가 작게 묻혀 있고, 보낸 뒤에는 사라진다
- **어디**: 주문 페이지 `.weight-line`, `.handling-line`. 390 sv에서 y1566부터, 12.5px 회색, 오른쪽 정렬. 접수 화면과 사본 `.txt`에는 "kg"가 한 번도 없다. 증거: `weight-collect-390-sv.png`, `done-390-sv-full.png`, `copy-390-sv-sockel-SK-20261228-TPPH.txt`
- **겪는 일**: 66 kg, 가장 무거운 것 33 kg, 가장 큰 것 1600×700×900이 이미 계산돼 있다. 그런데 "Hämtning nära Malmö" 버튼(y3229 근처)에서 약 1 600px 위에 있다. 밴을 빌리는 날 여는 사본에는 없다.
- **왜 손해인가**: 어떤 밴인지, 두 명이 필요한지는 직접 수령을 고르는 근거다. 다시 묻게 된다.
- **바꿀 것**: 수령을 고르면 `#handover-note` 바로 아래에 왼쪽 정렬 14px로 보이고, 접수 화면과 사본에도 같은 줄을 넣는다.
  - EN: "For your van: 8 pieces, about 66 kg in all. Largest 1600 × 700 × 900 mm, heaviest about 33 kg. Calculated, without packaging."
  - SV: "För bilen: 8 möbler, cirka 66 kg totalt. Störst 1600 × 700 × 900 mm, tyngst cirka 33 kg. Uträknat, utan emballage."

### 9. 홈에서 가게용 가구와 가게용 설명이 너무 아래에 있다
- **어디**: 홈 390 sv. 첫 화면의 가격은 전시 받침대(podium)뿐이다. 테이블 카드 y1410, 큐브와 브리지 카드 y1795, Butiker 탭 y3168(기본으로 열린 탭은 Gallerier). 1280 sv에서는 카드 y1317, 탭 y3390. 증거: `home-390-sv-top.png`, `shops-390-sv.png`
- **겪는 일**: 작은 회색 글씨에 "BUTIKER"가 있지만 그림과 가격은 갤러리용이다. 아래 제목은 "Så beställer institutioner"다. 카운터와 쇼윈도를 말하는 좋은 문단은 화면 네 개 가까이 아래에서 탭까지 눌러야 나온다.
- **왜 손해인가**: 휴대전화로 가게에서 열면 "박물관용이네" 하고 닫을 수 있다. 3 300 kr과 1 800 kr이라는 시작 가격도 못 본다.
- **바꿀 것**: "Börja designa" 아래에 링크 한 줄. 누르면 Butiker 탭이 열린 채로 이동한다. 가격은 카드와 같은 계산값과 부가세 표시를 쓴다. 제목도 바꾼다.
  - EN: "For a shop: display cube from 3 300 kr, display riser from 1 800 kr excl. VAT →" · 제목 "How ordering works"
  - SV: "Till butiken: displaykub från 3 300 kr, displaybrygga från 1 800 kr exkl. moms →" · 제목 "Så går en beställning till"

### 10. "보내고 싶은 스케치"를 적으라고 하지만 스케치를 보낼 방법이 없다
- **어디**: Meddelande 아래 안내(`notesHint`). `[name=notes]`는 390 sv 수령에서 y4112, 350×79. 주문 양식에 파일 칸이 없다. 증거: `form-collect-390-sv.png`
- **겪는 일**: "en skiss ni vill skicka … skriv det här"를 읽고 쇼윈도 스케치 사진을 올리려 한다. 글자 칸뿐이고 메일 주소도 없다.
- **왜 손해인가**: 약속을 읽고 막히는 자리다. 보낼 수 없으면 약속하지 않는 편이 낫다.
- **바꿀 것**: 지금은 문장만 고친다. 파일 첨부는 받을 곳이 정해진 뒤에 한다.
  - EN: "A size outside the limits, or anything else the form does not cover: describe it here in words and sizes, and we answer in the quote. Files cannot be attached here."
  - SV: "Ett mått utanför gränserna eller något annat som formuläret inte täcker: beskriv det här med ord och mått, så svarar vi i offerten. Filer går inte att bifoga här."

## 작은 것
- 배송일 때 같은 날짜가 위에서는 "godkända **senast** 3 februari", 양식에서는 "godkännas **före** den 3 februari"다. 하루 차이가 난다. 하나로 맞춘다.
- 수령으로 보냈는데 접수 화면은 "eventuell frakt"라고 쓴다. 수령이면 뺀다(SV "bekräftat pris och datum" / EN "confirmed price and dates").
- FAQ "Hur lång är leveranstiden?"에 다른 화면에는 있는 "cirka 5 veckor"가 없다.
- 주문 표면 견본은 "vald ytbehandling" 하나로만 적혀 있다. 표면이 섞인 주문이면 어느 것인지 고를 수 없다.
- 회사 구매자에게도 "Offentlig sektor: välj E-faktura (Peppol)…"가 청구 방식 맨 위에 나온다. 공공기관 번호를 넣었을 때 나오는 안내만으로 충분하다.
- 답변 페이지의 "2027-01-20"과 다른 화면의 "20 januari 2027" 표기가 다르다.
- "Displaybrygga"는 brygga(다리·부두) 때문에 어색해 보인다. 확신은 없다. 원어민에게 물을 것(후보: "Displayupphöjning").
- 홈 한 화면 안에서 "du/dina"와 "ni"가 섞인다("byggda efter dina mått" ↔ "Podier i den höjd ni väljer"). 하나로 정한다.

## 좋은 것 — 그대로 둘 것
- 부가세 전환 한 번이 설정 화면, 주문, 홈 카드까지 이어진다. 줄 합계도 맞는다(14 438 + 9 750 + 8 125 = 32 313 kr).
- 운임 줄의 두 링크. 높이 40px이고, 한 번에 "Hämtning nära Malmö 0 kr"로 바뀌며 초점도 그 줄로 간다.
- 문 폭 380에서 테이블만 이름을 들어 걸린다고 하고, 고칠 길 세 가지(크기, 플랫팩, 그대로 보내기)를 준다.
- 답변 페이지. 승인, 일부 빼기, 변경, 거절에 비용 안내가 붙고, 배송과 수령 금액을 나란히 고르며, "Svara igen"으로 되돌릴 수 있다.
- 빈칸으로 보내면 첫 빈칸으로 초점이 가고, 보낸 뒤에는 제목으로 간다. 새로 고쳐도 접수 화면이 남는다. 네 조합 모두 가로 넘침이 없다.
