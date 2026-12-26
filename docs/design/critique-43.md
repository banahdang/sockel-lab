# 비평 43: 시립 전시장의 전시 기술자, 여섯째 바퀴 (판 ad8f93d)

걸은 주문: 포디움 400×400×900 두 점, 400×400×1100 두 점, 500×500×700 두 점, 벤치 1500×400×450 두 점, 전시 테이블 1200×700×750 한 점. 투명 오일, 배송(262 32), 1층 반입, Peppol, 참조 번호, 60 kg, 케이블 구멍. 9점, 47 350 kr excl. VAT.
네 번 끝까지 보냄(1280·390 × 영어·스웨덴어). POST는 모두 가로챔. 받은 기록으로 내부 화면에서 스웨덴어 견적서도 만들어 봄(빈칸에는 시험 값). y와 크기는 문서 맨 위부터의 px. 주문 화면의 y는 위의 다섯 줄 주문을 다 채운 상태이고 1280은 영어, 390은 스웨덴어. 사진은 `shots/`.
"화면"은 직접 본 것, "코드"는 소스에서 읽은 것.

## 1. 판정

**보내기까지는 메일 0통으로 됨. 끊기는 곳은 견적 승인임(`?answer=…`).** 지자체의 발주 번호는 보통 결재 뒤에 나오는데, 승인 화면에 번호를 적을 칸이 없음. 주문 화면은 Peppol ID를 비워 두면 "offerten frågar efter det"라고 약속하지만 견적서는 묻지 않고, 물어도 답할 칸이 없음. 이 둘은 메일로만 풀림.

- 기준 ①(메일·전화 없이 끝나는가): 요청은 됨, 주문(승인)은 절반.
- 기준 ②(고르거나 뺄 수 있는가): 거의 됨. 안 되는 것은 "테이블 상판의 구멍만"(3위)과 "발·모서리를 일부 가구에만"(3위).
- 기준 ③(390, 키보드, 대비): 막히는 곳은 없음. 입력 칸 테두리의 대비 1.49와 긴 화면이 흠(4장, 3장).

## 2. 막힘, 순위대로

**1. 견적을 승인할 때 발주 번호와 Peppol ID를 적을 칸이 없음** · 약 1시간
- 어디: `?answer=SK-20261226-AB12-Q1&total=41250&until=2027-01-20`, `.answer-form`. "Godkänn offerten och ritningarna"를 고르면 칸은 이름(1280 y=937, 42 px 높이), 메일(y=1021), 기관(y=1158), 체크(y=1228), 단추 `#answer-send`(y=1413, 53 px). 390은 893 / 977 / 1131 / 1209 / 1420. 사진 `answer-approve-1280-sv.png`, `answer-approve-390-en.png`.
- 하려던 것: 관장이 종이에 서명한 뒤 받은 발주 번호를 넣고 승인하기.
- 왜 막히나: "승인"에는 글 칸이 아예 없음(글은 나머지 세 답에만). "Be om en ändring först"로 번호를 적으면 수정 견적을 기다려야 함. 남는 길은 메일.
- 고침: `kind === 'approve'`이고 `inc=1`이 아닐 때 선택 칸 둘. 값은 `answerRecord`와 .txt 사본, `index.html`의 숨은 answer 양식에도 넣음.
  - EN "Your reference or PO number for the invoice (optional)" / 힌트 "Leave empty if you gave it in the request and it has not changed."
  - SV "Er referens eller inköpsordernummer på fakturan (valfritt)" / 힌트 "Lämna tomt om numret redan står i förfrågan och inte har ändrats."
  - EN "Peppol ID or GLN (optional, if the request had none)" / SV "Peppol-ID eller GLN (valfritt, om det saknades i förfrågan)"

**2. 견적서가 관장이 서명할 종이가 못 됨** · 약 1시간
- 어디: 내부 화면이 만드는 견적서 파일(`quoteHtml`). 사진 `quote-sv.png`.
- 하려던 것: 견적서를 인쇄해 관장에게 올리고 서명받기.
- 왜 막히나(화면):
  - 서명 줄이 없음. 서명 줄은 보내기 **전**의 주문서에만 있고, 거기에는 "exklusive frakt"라고 적혀 있어 최종 금액의 결재가 아님.
  - 고객의 참조 번호가 없음. 주문 화면은 "Den förs över till offerten och fakturan"라고 약속함. 기록(`orderRecord`)에 참조가 없어, 사람이 고객 주소 칸에 손으로 적을 때만 실림.
  - Peppol ID를 비우고 보내도 `openQuestions`는 `["freight"]`뿐임(시험함). 견적 양식의 빈칸 목록에도 견적서에도 Peppol 질문이 안 나옴. 접수된 글에는 "Peppol ID missing: ask for it in the quote"가 실리지만 사람이 읽고 기억해야 함.
  - 케이블 구멍을 어느 가구에 내는지("bord / table")가 견적서에 없음.
- 고침: 견적서 끝에 결재 줄을 넣고, 내부 양식에 "Customer reference" 칸을, `manualReasons`에 `peppolId`(글로 답하는 이유)를 더함. 케이블 줄에는 `cablePieces`를 붙임.
  - EN "For your internal approval. Approved, total incl. VAT {sum}. Name, date, signature: ____ This signature is not sent to Sockel. The order is placed on the page linked below." / SV "För ert interna godkännande. Godkänns, summa inkl. moms {sum}. Namn, datum, underskrift: ____ Underskriften skickas inte till Sockel. Beställningen görs på sidan som länkas nedan."
  - EN "Your reference: {ref}" / SV "Er referens: {ref}"
  - EN "Peppol ID for the invoice: missing. Fill it in when you approve on the page below." / SV "Peppol-ID för fakturan saknas. Fyll i det när ni godkänner på sidan nedan."

**3. 케이블 구멍이 테이블에 맞지 않고, 상판 구멍만 고를 수 없음** · 약 1시간
- 어디: `?order` → "Fler val" 안의 `#cable-top`(1280 y=2892, 125×68 / 390 y=6625, 113×68)과 설명 `#cable-note`(94 px 높이). 구성기의 테이블 화면(`?p=table`)에는 "kabel"이라는 말이 없음(`table-1280.png`).
- 하려던 것: 모니터를 올릴 테이블 상판에 구멍 하나.
- 왜 막히나: 고를 것이 "바닥 홈"과 "바닥 홈 + 상판 구멍"뿐. 테이블은 두 판 다리로 서고 아래가 트여 있어 바닥 홈이 필요 없음. 설명 "The cable runs in under the piece"도 포디움의 말임. 기술자는 필요 없는 홈의 값을 받거나 Meddelande에 사정을 적어야 함. 화면의 예문도 포디움 크기뿐임.
- 고침: 넷째 값 `hole`(상판 구멍만)을 `options.ts`, 링크, 문서 문구에 더함. 예문을 이 주문의 실제 줄에서 가져옴. 발(`#feet`)과 모서리도 주문 전체에 걸리므로 힌트 한 줄을 더함.
  - EN "Hole in the top only" / SV "Bara hål i toppskivan"
  - 설명 EN "A round hole about 60 mm through the top, in the middle. For a table, where the cable hangs free below. The price is stated in the quote." / SV "Ett runt hål, cirka 60 mm, mitt i toppskivan. Passar bord, där kabeln hänger fritt under skivan. Priset anges i offerten."
  - 발·모서리 힌트 EN "Applies to every piece. Only some of them? Write which under Notes." / SV "Gäller alla möbler. Bara några? Skriv vilka under Meddelande."

**4. 보낸 뒤의 화면과 사본에 행정이 묻는 것이 없음** · 약 1시간
- 어디: `main.order-done`의 "Valen"(1280·390 모두)과 .txt 사본. 사진 `done-1280-sv.png`, `done-390-en.png`.
- 하려던 것: 접수 기록을 경리와 관장에게 넘기기.
- 왜 막히나(화면): 기관명, 조직번호, 참조 번호 4500123456, 청구 방식(Peppol)과 ID, 배송 주소, 메모의 본문이 화면에도 .txt에도 없음. "Leverans till er adress", "Texten under Meddelande"라고만 함. 화면은 "spara en kopia nu"라고 하는데 그 사본으로는 262 32가 맞게 갔는지, Peppol로 갔는지 확인할 수 없음. 오타를 의심하면 메일을 쓰게 됨. 주문서에는 기관명과 참조가 실림. 견적 답의 사본에도 기관명이 없음.
- 고침: `Sent`에 다섯 값을 더하고(탭 안에만 남는 지금 방식 그대로) "Valen" 위에 묶음 하나, 사본에도 같은 줄.
  - EN "Invoice and delivery": "Ordered by: {org} ({number})" · "Reference on the invoice: {ref}" · "Invoice: Peppol, {id}" 또는 "Invoice: Peppol, ID not given yet" · "Deliver to: {address}" · "Your notes: {text}"
  - SV "Faktura och leverans": "Beställare: {org} ({nr})" · "Referens på fakturan: {ref}" · "Faktura: Peppol, {id}" 또는 "Faktura: Peppol, ID saknas än" · "Leveransadress: {adress}" · "Ert meddelande: {text}"

**5. 승인 기한을 두 화면이 다르게 말하고, 보낸 뒤에는 배송 시간이 빠짐** · 약 20분
- 어디: 주문 화면 `#approve-by`(1280 y=2451, 390 y=6184): "måste ritningarna godkännas **före** den 24 mars 2027. Hur många dagar före beror på leveranstiden". 보낸 뒤 `#done-approve-by`: "godkännas **senast** den 24 mars 2027".
- 왜 문제인가: 24일이 되는지 안 되는지가 다름. 보낸 뒤의 말대로 24일에 승인하면 5주 뒤인 4월 28일에 가구가 목공소를 떠남. 그날은 받을 수 있는 마지막 날임. 개막일만 적으면 두 날짜가 4월 3일로 바뀌고 목공소를 떠나는 날이 개막일(5월 8일)이 됨. 관장의 결재 날짜를 이 줄로 잡게 됨.
- 고침: 배송이면 보낸 뒤에도 "före"와 배송 시간 문장을 씀.
  - EN "To keep your date, approve the quote and the drawings before {date}. How many days before depends on the delivery time, which the quote gives." / SV "För att hålla datumet behöver offerten och ritningarna godkännas före den {date}. Hur många dagar före beror på leveranstiden, som anges i offerten."

**6. "Skicka även offert och ritningar till"이 말없이 지워짐** · 약 20분
- 어디: `#copy-to`(1280 y=1050, 390 y=4650, 42 px 높이).
- 하려던 것: 관장의 메일을 적어 두고 3D에서 치수를 한 번 고치기.
- 왜 문제인가(시험함): 새로고침이나 다른 화면에 다녀오면 이름·메일·주소·기관은 남는데 이 칸만 빔. 화면은 "Det som skrivs här finns kvar i den här webbläsarfliken"라고 약속함. 1280 스웨덴어 바퀴에서 실제로 빈 채로 보내졌고(`post-1280-sv.txt`의 `copyTo=`) 알림이 없었음. 관장은 견적을 못 받고 기술자가 메일로 넘기게 됨.
- 고침: `ContactDraft`에 `copyTo`를 더함. 예문도 이 고객에게 맞춤.
  - EN "For example the manager who approves, or the designer who drew the pieces. Only the person ordering can approve." / SV "Till exempel chefen som ska godkänna internt, eller formgivaren som ritat möblerna. Bara beställaren kan godkänna offerten."

**7. 60 kg를 묻는 자리는 정직하지만 접혀 있고, 구성기에서는 말이 없음** · 약 40분
- 지금: 첫 화면의 "Inte än"과 FAQ, 주문 화면 `#load-line`(1280 y=2615, 390 y=3045), "Fler val" 안의 칸(1280 y=3325, 390 y=7044), 보낸 뒤의 "Om konstruktionen passar den angivna vikten. Svaret kan bli nej." 수치를 지어내지 않고 답이 "아니오"일 수 있다고 말하는 것은 그대로 둘 것.
- 부족한 것: 크기와 두께(18/21/24 mm)를 고르는 구성기에는 하중에 관한 말이 하나도 없음. 390에서 `#load-line`은 칸보다 약 4 000 px 위에 있고 링크가 아님. "아니오"일 때 무엇을 할 수 있는지도 말하지 않음.
- 고침: `#load-line`의 "Fler val"을 단추로 만들어 묶음을 열고 `[name=heaviestObjectKg]`로 초점을 옮김. 구성기의 두께 아래에 한 줄.
  - 구성기 EN "Heavy object? We have no load figure yet. Give its weight in the order and the quote answers for your piece." / SV "Tungt föremål? Vi har ingen belastningssiffra än. Ange vikten i beställningen, så svarar offerten för er möbel."
  - 칸의 힌트 끝 EN "If the answer is no, you can change the piece or decline at no cost." / SV "Blir svaret nej kan ni ändra möbeln eller tacka nej utan kostnad."

**8. 1280에서 담기 단추가 화면 세 개 아래에 있음** · 약 40분
- 어디: `?p=podium&w=400&d=400&h=900`, `.panel`(보이는 800 px, 길이 2 367 px). 담기 단추 y=2156, 343×43(`conf-1280-sv.png`). 값(p.total)도 그 근처. 390에는 붙은 막대가 있어 y=790에 늘 보임.
- 왜 문제인가: 다섯 종류를 담는 이 고객은 매번 2 156 px을 내려가야 하고, 치수를 움직이는 동안 값이 화면에 없음. 막지는 않으나 다섯 번 되풀이됨.
- 고침: 390의 막대를 1280에서도 `.panel` 바닥에 `position: sticky; bottom: 0`으로 보이고, 패널 끝의 같은 단추를 뺌. 문구는 이미 있는 것을 씀.

## 3. 자를 것

쪽 길이(px, 스웨덴어. 괄호는 영어):

| 화면 | 1280 | 390 |
| --- | --- | --- |
| `/` | 4 365 (4 420) | 3 951 (4 021) |
| 구성기 | 화면 800, 패널 2 367 (400×400×900) | (2 879, 500×500×900) |
| `?order`, 다섯 줄, 묶음 접힘 | 3 019 (3 002) | 6 428 (6 409) |
| `?order`, 이 고객이 다 채움 | 4 325 (4 458) | 8 237 (8 305) |
| 보낸 뒤 | 2 281 (2 377) | 2 687 (2 613) |

1. **주문 줄의 번호 단추 둘**: "+ Lägg till eget nummer …"(390에서 264×46)과 "Ge varje möbel ett eget nummer"(213×40)가 줄마다 서로 다른 단추로 나옴. 다섯 줄에서 약 400 px. 수량이 2 이상이면 앞의 것 하나만 보이고, 누르면 "한 번호 / 낱개마다"를 고르게 함. 390의 줄 하나는 423 px.
2. **합계 아래의 회색 글 네 덩어리**(`#ready-strip`부터 `.demo`까지, 390 y 2805~3170, 약 365 px): 무게가 두 번(176 kg, 가장 무거운 것 26 kg), 치수 요약은 배송 고객에게는 반입 칸의 힌트가 다시 말함. 배송이면 무게 두 줄을 한 줄로.
3. **390의 "Skriv ut eller spara som PDF"**(y=3362, 225×39): 바로 위 `#order-sheet`와 같은 일. 이 고객에게는 도면과 서명 줄이 있는 주문서가 맞음(41·42차에서 넘어옴).
4. **"Planerad produktionstid …"와 "Standard. Ingår i priset."**: 바로 옆 단추 "Vanlig tid (cirka 5 veckor)"와 `#approve-by`가 말함(넘어옴). 날짜 묶음은 390 y 5533~6240, 약 700 px.
5. **"Alla möbler obehandlade i stället: 41 850 kr"**(`#all-raw`, 390 y=2738, 57 px): 투명 오일을 정한 기관에게는 소음. 개인일 때만 보이거나 접음.

## 4. 접근성

**키보드(접힌 묶음 그대로, Tab만으로)**
- 끝까지 됨. 모든 정거장에 2 px 실선 `rgb(17,17,17)` 테두리가 보임. 예외는 날짜 칸의 달력 단추(정거장 85·90, 계산값 `outline: none`). 칸 자체의 테두리는 있었으나 단추에 멈췄을 때 보이는지는 눈으로 확인하지 못함.
- 순서는 맞지만 김: 1280에서 97정거장, 첫 입력 칸 "Företag eller organisation"이 62번째. 390에서는 "Fyll i" 막대 `#fill-bar`가 60번째라 건너뛰는 데 도움이 안 됨. 머리말 바로 뒤에 건너뛰기 링크: EN "Skip to your details" / SV "Hoppa till uppgifterna" → `#order-form-top`.
- **"Ta bort"를 누르면 초점이 `BODY`로 떨어짐**(둘째 줄에서 Enter로 확인). 지웠다는 알림도 없음. 다음 줄의 제목으로 옮기고 `role="status"`로 EN "Line removed: {piece}. Undo" / SV "Raden togs bort: {möbel}. Ångra".

**이름**
- 이름 없는 칸은 없음. 하지만 다섯 줄의 단추가 모두 같은 이름("En färre", "En till", "Ritning (SVG)", "Ta bort"). `aria-label`에 줄을 더함: SV "En till: Podium 400 × 400 × 900".
- 수량 `<span aria-label="Antal">`는 역할이 없어 이름이 읽히지 않을 수 있고, 바뀌어도 알리지 않음(코드). `role="status"`를 줌.
- 고르는 단추 묶음 가운데 "Vem beställer?", "Leverans", "Monterade", "Kanter"는 `role="group"`이 없음(코드). 옆의 청구 방식·반입 범위·케이블에는 있음.

**대비(계산한 값)**

| 무엇 | 색 | 비 | 판정 |
| --- | --- | --- | --- |
| 주문 화면 입력 칸의 테두리 | #cfcfcf / #fafafa | 1.49 | 3:1 미달 |
| 고르지 않은 단추의 테두리 | #e4e4e4 / #fafafa | 1.22 | 글이 있어 위반이라고 단정하지는 않으나 단추로 안 보임 |
| 구성기 치수 단추·수량 테두리 | #e4e4e4 / #fff | 1.27 | 위와 같음 |
| "valfritt" | #6b6b6b / #fafafa, 13 px | 5.11 | 통과 |
| 칸 아래 힌트 | #666 / #fafafa, 12 px | 5.50 | 통과, 글씨는 작음 |

- 견적 답 화면의 칸 테두리는 #8a8a8a로 3.45. 같은 값을 `.order-form`에 쓰면 됨.

**390의 손가락 자리**: −/+ 34×34 px, "Ta bort" 45×16, "Ritning (SVG)" 85×16(넘어옴). 체크 칸 13×13(라벨을 눌러도 됨).
**빈 양식 보내기**: 라벨이 이제 화면 안에 보임(top 74 px). 42차의 8위 가운데 위치는 닫힘. 말풍선은 브라우저의 언어라 스웨덴어 화면에 "Please fill out this field."가 나옴.

## 5. 결함

네 바퀴에서 콘솔 오류와 페이지 오류 0건, 바깥으로 나간 요청 0건(가로챈 주소 기준), 390에서 가로 넘침 0. 개발자의 알려진 다섯 건은 뺌.

1. **`copyTo`가 사라짐**: `?order`에 한 줄 → "Skicka även offert och ritningar till"에 주소 → 새로고침 → 기관은 남고 이 칸만 빔.
2. **Peppol ID 없음이 견적으로 안 넘어감**: E-faktura (Peppol) → 조직번호만 → ID 비움 → 보내기. `orderRecord.openQuestions`는 `["freight"]`. 내부 견적 양식의 빈칸 목록에 없음.
3. **무게가 고객 화면과 내부 화면에서 다름**: 같은 주문이 고객 화면 `cirka 176 kg`, `?order&internal`의 작업장 표 `about 178 kg`. `sets.ts`의 `orderWeightKg`가 한 점 무게를 먼저 반올림한 뒤 곱함(18.45→18, 22.19→22). 합한 뒤에 반올림할 것.
4. **조직번호에 아무 글이나 통과**: Peppol을 고르고 `abc` → 양식이 유효함. 숫자 10자리인지 보고 EN "Ten digits, for example 212000-0000" / SV "Tio siffror, till exempel 212000-0000".
5. **견적 답을 보낸 뒤 새로고침하면 빈 답 양식**: `?answer=…` 승인 → 새로고침 → "Offerten är godkänd"가 사라지고 같은 견적을 다시 답할 수 있음. 주문 쪽은 42차에 고쳐짐. 같은 방식으로.
6. **답 사본의 글**: "Summa: Offertens summa: 41 250 kr …"로 말이 겹치고, 파일 안에 "Spara kopian nedan."(아래의 사본을 저장하라)가 들어 있음.
7. **1280의 머리말 아래 줄이 반에서 끊김**: `?answer`와 `?sample`에서 줄이 x=0~640에만 있음(`sample-1280-sv.png`). 줄이 폭 640 px인 `main.order-done`의 위 테두리라서임. 보기만의 흠.
8. **조금 다른 것**: `?answer`, `?sample`의 라디오와 체크가 브라우저의 파란색(`answer-approve-1280-sv.png`). 다른 화면은 검정. `accent-color: var(--ink)`.

## 6. 스웨덴어

| 지금 | 문제 | 고칠 말 |
| --- | --- | --- |
| "Displaykub", "Displaybrygga", 제목 "Displaymöbler" | 가게의 말. 이 직업은 utställning, exponering이라고 함 | "Utställningskub", "Låg podiebrygga"(또는 "Exponeringsbrygga"), "Utställningsmöbler i plywood efter mått" |
| "hål i toppen" | 다른 칸은 "toppskivan". "toppen"은 꼭대기 | "hål i toppskivan" |
| "får beställa för företaget eller för egen del" | 지자체는 företag이 아니고 권한의 말은 behörighet | "Jag har läst offerten och ritningarna och har behörighet att beställa för organisationen." (개인은 따로) |
| "Valen" (보낸 뒤 제목) | 떠 있는 말 | "Era val" |
| "Radpris" (주문서) / "Rad exkl. moms" (견적서) | 두 문서가 다름 | 둘 다 "Radsumma, exkl. moms" |
| "Galleri, företag eller skola" (`?sample`) | 시립 전시장이 없음 | "Organisation, företag eller skola" / EN "Organisation, company or school" |
| "Överlämnad: … Fakturan följer villkoren" | 뜻이 흐림 | "Fakturan skickas efter leveransen, med de betalningsvillkor som står i offerten." |
| "Person som skala" | 번역투 | "Visa person för skala" |

- **확인할 말**: "Utställningsskåp"은 열린 선반이라 맞지만 museum에서는 유리 진열장을 "monter"라고 함. 설명에 "inte en låst monter" 한 마디면 오해가 줄어듦.
- "Till porten", "Inbärning", "brutna kanter", "urtag", "bets"는 자연스러움. "du"와 "ni"는 첫 화면에서 섞임("se priset, skicka förfrågan" 뒤 "höjd ni väljer", "innan du skickar").
- 이 표는 모국어 화자의 검토가 아님. 바꾸기 전에 한 사람에게 보일 것.

## 7. 사이트로 풀 수 없는 것

- 60 kg를 올릴 수 있는지: 하중 시험 또는 목공소의 판단.
- 견적이 며칠 안에 오는지. 관장의 결재 날짜를 잡으려면 필요하지만 사이트에 없음.
- 운임, 반입, 케이블 구멍의 값과 실제 제작 기간(5주는 자리값).
- 판매자의 이름·조직번호·연락처. 지금 견적서에는 "PROV: … inget anbud"가 찍히므로 관장이 결재할 문서가 될 수 없음. 새 공급자 등록에도 필요함.
- 이 전시장이 0007 번호를 쓰는지 GLN을 쓰는지, 발주 번호가 견적 앞에 나오는지 뒤에 나오는지. 1위는 "뒤"일 때를 대비한 것이고 실제 지자체에 확인한 것이 아님.

## 8. 보지 않은 것

- 실제 휴대폰, Safari·Firefox, 화면 낭독기, 브라우저 확대 200 %, 스웨덴어로 설정한 브라우저의 말풍선.
- 실제 접수(Netlify)와 메일. 보내기는 모두 흉내.
- DXF와 SVG 파일의 치수(내려받아지는 것만 확인). 주문서는 A4로 뽑아 5쪽인 것만 셈.
- 개인 고객의 길, 수령, 묶음 세트, 서로 포개는 세트, 색 견본의 보내기.
- 견적을 거절하거나 고쳐 달라는 답의 끝, 기한이 지난 견적, 승인 뒤의 내부 단계.
- 경고 상자(`.warn`)의 대비.
