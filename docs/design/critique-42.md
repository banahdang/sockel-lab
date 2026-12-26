# 비평 42: 졸업 전시를 5월에 앞둔 미대생 (개인, 자기 돈, 휴대폰, 말뫼 근처 수령)

직접 걸은 것(Playwright, 390×844와 1280×800, 영어·스웨덴어, POST는 가로챔): 첫 화면 → Students 탭 → 포디움 300×300×900 무마감 → 주문(Private) → 수령 → 2027-05-20 → More choices → 보내기 → 보낸 뒤. 따로 4점 주문, 3점 나누기, 주문 링크 열기, 3D 왕복, 견본, 견적 답도 걸음. y는 문서 맨 위부터의 px, 따로 적지 않으면 390 폭 영어.
한계: Chromium 에뮬레이션임. 실제 휴대폰, iOS 날짜 칸, 화면 낭독기로는 보지 못함.

## 1. 판정

**보내기까지는 메일 0통으로 됨. 막는 곳은 보낸 직후임.** 사이트는 메일이 어디로 가는지, 자동 확인 메일이 없다는 것, 견적이 언제쯤 오는지를 말하지 않고, 새로고침하면 접수 화면이 "Nothing here yet."로 바뀜.

- 기준 ① "그 뒤를 아는가": 절반. 순서(견적 → 승인 → 제작 → 청구)는 잘 보임. 언제, 어느 주소로, 어디서 승인하는지가 빠짐.
- 기준 ② "고르거나 뺄 수 있는가": 거의 됨. 마감, 두께, 포장, 모서리, 구멍, 발, 견본, 날짜를 넣었다가 모두 표준으로 되돌릴 수 있었음. 안 되는 하나는 "배송과 수령을 둘 다 견적받아 비교하기"(7위).

## 2. 고칠 것, 순위대로

**1. 보낸 뒤 화면이 학생을 빈손으로 둠** · 중간
- 어디: `main.order-done`. 첫 문장 `.lede` y=222, 사본 단추 "Download a copy (.txt)" y=1444, "What happens next" y=884.
- 문제
  - 적은 메일 주소가 화면에도 .txt 사본에도 없음. `a@b` 같은 주소도 그대로 보내짐. 오타면 견적은 영영 안 오고, 학생은 이유를 모르며 물어볼 연락처도 없음.
  - 자동 확인 메일이 없다는 말이 없음. 견적 답 화면은 "No automatic e-mail confirms this answer."라고 말함.
  - 새로고침하거나 뒤로 갔다 오면 "Nothing here yet."만 나옴. 참조 번호가 사라져 다시 보낼 수 있음.
  - 주문 화면에 있던 "your approval by 15 April 2027 at the latest"가 여기에는 없음. 남는 날짜는 개막일뿐임.
  - 여섯 단계의 "you approve the drawings"는 승인하는 쪽(견적 안의 링크)을 말하지 않음. 보내기 전의 세 단계는 말함.
- 고침: 마지막 접수(번호, 주소, 내용)를 `sessionStorage`에 두어 새로고침해도 같은 화면을 보임. "Start a new order"로 지울 수 있게 함. 사본 단추는 첫 문장 바로 아래로 올림.
- EN: "We send the quote to **anna@example.com**. No automatic e-mail comes before it, so save a copy now. Wrong address? Send the order again and write your reference under Notes."
- SV: "Vi skickar offerten till **anna@example.com**. Inget automatiskt mejl kommer före den, så spara en kopia nu. Fel adress? Skicka beställningen igen och skriv referensnumret under Meddelande."
- 날짜 줄 EN: "To make 20 May 2027, approve the quote and drawings by 15 April 2027. You do that on the page the quote links to." / SV: "För att hinna till den 20 maj 2027 behöver offerten och ritningarna godkännas senast den 15 april 2027. Det gör du på sidan som offerten länkar till."
- 견적이 오는 때 EN: "You normally get the quote within [X] working days." / SV: "Offerten kommer normalt inom [X] arbetsdagar." **값은 YJ.** 정해지기 전에는 이 줄을 넣지 않음.
- "다시 보내기" 안내가 되려면 접수한 주문을 다시 담는 길이 필요함(지금은 보낸 뒤 장바구니가 비워짐). 그 단추가 없으면 이 문장은 빼고 주소만 보임.

**2. 학생에게 맞는 길이 첫 화면의 세 화면 아래에 있고, 놓치면 회사 양식이 나옴** · 작음 (비평 41의 7위와 같은 병, 이번에는 학생)
- 어디: `#tab-students` y=2836(390) / 2994(1280). 탭 안의 단추는 y=3630. 맨 위 `p.eyebrow`(y=103)에는 "students"라는 말만 있고 링크가 아님.
- 문제: "Start a design"(y=428)이나 품목 타일로 가면 값은 "excl. VAT", 주문은 "Company or organisation"으로 시작하고 필수 칸 "Email address for invoices"가 나옴. 이 학생이 처음 보는 값 "From 3 400 kr excl. VAT"는 자기가 낼 돈이 아님.
- 고침: 윗줄의 다섯 낱말을 각 탭의 링크로(`#galleries`, `#shops`, `#designers`, `#students`. 앱이 이미 이 주소를 알아들음). CTA 아래에 글 링크 하나 `?p=podium&w=300&d=300&h=900&t=18&f=raw&vat=inc&buyer=private`.
- EN: "Paying yourself? A plinth 300 × 300 × 900 is 5 313 kr incl. VAT" / SV: "Betalar du själv? Ett podium 300 × 300 × 900 kostar 5 313 kr inkl. moms" (값은 탭과 같은 계산에서 가져옴)

**3. 함께 주문하기의 링크가 한쪽으로만 감** · 중간
- 어디: `summary` "Ordering together with classmates or friends?" y=1273(수령 상태, 펼치면 "Copy link to this order"). 학생 탭의 마지막 줄 y=3465.
- 문제
  - 친구가 링크를 열면 자기 줄이 아니라 온전한 주문 양식과 "Send request for a quote"가 나옴. "한 사람만 보낸다"는 말은 보내는 쪽의 접힌 칸에만 있어 같은 주문이 둘 갈 수 있음.
  - 친구가 치수를 고쳐도 원래 주문에는 반영되지 않음. 화면은 그것을 말하지 않음.
  - 링크를 열면 친구가 자기 브라우저에 담아 둔 주문이 말없이 지워짐(6장 버그 1).
- 고침: 링크에 `shared=1`을 붙이고, 그 화면 맨 위 상자를 아래 글로 바꿈. 양식은 접어 두고 "I am the one who sends it"를 눌러야 펴짐. 고친 뒤의 링크 복사 단추는 같은 상자에.
- EN: "Check your line. If you change something, copy the new link and send it back: the original order does not change by itself. One person sends the request for everyone." 단추 "Copy the changed link" / "I am the one who sends it"
- SV: "Kontrollera din rad. Om du ändrar något, kopiera den nya länken och skicka tillbaka den: den ursprungliga beställningen ändras inte av sig själv. En person skickar förfrågan för alla." 단추 "Kopiera den ändrade länken" / "Det är jag som skickar"

**4. 이름·메일·전화·주소가 3D에 한 번 다녀오면 사라짐** · 작음
- 어디: `[name=name]`, `[name=email]`, `[name=phone]`, `[name=deliveryAddress]`. 줄의 "Change in 3D"(y=479) → "Save the change to line 1" → 돌아오면 네 칸이 빔. 새로고침도 같음. Notes, 날짜, 수령은 남음.
- 문제: 값을 보고 치수를 줄이러 가는 것이 예산이 작은 사람의 보통 길임. 휴대폰에서 네 칸을 다시 적어야 함.
- 고침: 같은 탭에만 남기고(`sessionStorage`) 보내면 지움. 동의 칸은 남기지 않음. 기존 개인정보 줄에 한 문장을 더함.
- EN: "What you type stays in this browser tab until you send or close it." / SV: "Det du skriver finns kvar i den här fliken tills du skickar eller stänger den."

**5. 견적 승인 화면이 개인에게 되돌릴 수 없다는 것을 말하지 않음** · 작음
- 어디: `?answer=…&inc=1`에서 "Approve the quote and its drawings"를 고른 뒤의 `#answer-binding`과 `[name=mayOrder]`.
- 문제: 주문 화면의 동의는 "once I have approved the drawings"라고 했는데, 정작 승인하는 화면은 "changes after that can cost"뿐임. 개인에게도 "I may order for the company or for myself"를 묻고 "Company or organisation" 칸을 보임. 제작 5주도, 다음 날짜도 없음.
- 고침: `inc=1`이면 회사 칸을 숨기고 체크 글과 안내를 바꿈. 법에 관한 글이므로 **최종 문안은 YJ가 확인**.
- 체크 EN: "I have read the quote and its drawings and I order the pieces." / SV: "Jag har läst offerten och ritningarna och beställer möblerna."
- 안내 EN: "This is the order. After this, pieces made to your measurements cannot be returned under the 14-day right of withdrawal, unless the quote says otherwise. You pay after you have received them." / SV: "Detta är beställningen. Efter detta kan möbler som tillverkas efter dina mått inte lämnas tillbaka med 14 dagars ångerrätt, om inte offerten säger annat. Du betalar när du har fått dem."

**6. 여러 개를 고르면 값이 한 개 값으로 남음** · 작음
- 어디: 구성기 아래 막대(담기 단추 y=790, 화면 기준). 수량 4에서 단추는 "Add 4 to order", 왼쪽 값은 "5 313 kr" 그대로. 1280의 `p.total`(y=1784)도 같음.
- 문제: 네 명이 나눠 낼 사람은 21 250 kr을 주문 화면에 가서야 봄. "4 … 5 313 kr"로 읽힘.
- 고침: 수량이 2 이상이면 큰 글은 합계, 작은 글은 한 개 값.
- EN: "21 250 kr" / "4 × 5 312,50 kr, incl. 25% VAT" · SV: "21 250 kr" / "4 × 5 312,50 kr, inkl. 25 % moms"

**7. 배송과 수령을 비교할 길이 없음** · 중간
- 어디: "Delivery or collection" 묶음 y=2509. 배송이 먼저 골라져 있고 주소가 필수. 운임은 "in the quote".
- 문제: 이 학생에게는 운임이 살지 말지를 가름. 지금은 하나만 고를 수 있어 둘을 비교하려면 Notes에 적거나 견적을 다시 받아야 함.
- 고침: 배송을 골랐을 때 주소 아래에 체크 하나. 견적서에 두 합계가 실려야 하므로 견적 틀도 같이 바뀜. 운임 액수는 화면에 짐작해 적지 않음(값은 YJ/운송사).
- EN: "Also show the total if I collect near Malmö, so I can choose when I see the freight" (optional) / SV: "Visa även summan om jag hämtar nära Malmö, så att jag kan välja när jag ser frakten" (valfritt)

**8. 빈 칸으로 보내면 어느 칸인지 가려짐** · 작음
- 어디: 390과 1280 모두. 빈 양식에서 보내면 `[name=name]`이 화면 맨 위(top=0)에 붙어 라벨 "Your name"이 화면 밖으로 나감. 보이는 것은 이름 없는 빈 칸과 브라우저의 "Please fill out this field."뿐.
- 고침: `main input, main textarea { scroll-margin-top: 96px }`. 칸 아래에 남는 글도 같이 둠(브라우저 말풍선은 곧 사라지고 말도 브라우저의 언어를 따름).
- EN: "Enter your name." / "Enter the e-mail address the quote should go to." · SV: "Ange ditt namn." / "Ange e-postadressen som offerten ska skickas till."

**넘어온 항목(비평 41과 겹침, 아직 남음)**: 개인 주문에도 문서 단추가 여럿(41의 2장 3·4번) / 주문 줄의 − / + 34×34 px, "Remove"에 되돌리기 없음(41의 4장 2번) / 고르지 않은 단추의 테두리(5장).

## 3. 자를 것

1. **구성기 `.nest-hint`**(y=1476, 53 px): "A nesting set of three needs the largest plinth to be at least 420 × 420 mm…". 300 폭에서는 쓸 수 없는 규칙이라 학생에게는 읽을거리일 뿐임. 가능한 크기일 때만 단추와 함께 보이기.
2. **보낸 뒤 화면의 파일 단추 셋**("Drawing (SVG)", "Download all drawings in one file (SVG)", "All drawings for CAD (DXF)", y=476~640): 가구 하나에 같은 도면이 세 번. 개인에게는 접힌 "Drawings" 하나로. 그 자리에 1위의 주소와 사본 단추.
3. **"Prices are shown incl. 25% VAT."**(개인 고지 첫 줄, y=2021): 바로 위 합계, 아래 붙은 막대, 보내기 위 금액 줄이 이미 말함.
4. **"Planned production time is about 5 weeks from approved drawings."(y=3315)와 "Standard. Included in the price."(y=3456)**: 바로 옆 단추 "Usual time (about 5 weeks)"와 날짜 띠가 말함(41에서 넘어옴). 날짜를 넣으면 나오는 승인 기한 줄은 남김.
5. **주문 화면의 "Print or save as PDF"**(y=1521): 바로 위 "Order sheet for approval"과 같은 일(41에서 넘어옴).
6. **Students 탭의 다섯째 줄**(y=3261, 높이 194 px): 결제, 조건, 학교 결제가 한 덩어리. 앞의 두 문장만 남기고 "If your school pays…"는 별도 줄로.
   EN "Paying yourself? You get an invoice after you have received the pieces and pay by bank transfer." / SV "Betalar du själv? Fakturan kommer när du har fått möblerna, och du betalar med banköverföring."

## 4. 첫 화면 슬라이드 다섯 장

**판정: 첫째 장만 학생의 물건임. 지금 순서는 가게·설계자용이고, 학생이 살 가늘고 무마감인 포디움에 작품이 놓인 장면이 없음.** 다섯 장을 늘리지 말고 첫째 장을 졸업 전시로 읽히게 하는 편이 나음.

그림은 모두 1400×1700. 390에서는 390×325 칸에 `object-position: 50% 62%`로 잘려 원본의 세로 331~1497만 보임(약 31 %가 버려짐). 1280×800에서는 698×667 칸에 225~1562가 보이고, 아래의 잘림은 없음.

| 장 | 학생에게 하는 말 | 390에서 잘리는 곳 | 판정 |
| --- | --- | --- | --- |
| 1 gallery | "내 작품을 올릴 받침, 사람과 견준 높이" | 없음 | 남김. 캡션의 크기는 400 × 400 × 1100이고 링크는 투명 오일을 엶. 학생의 300 × 300 × 900 무마감과 값이 다름 |
| 2 studio | "사무실 테이블". 빈 상자 셋이라 작품으로 읽히지 않음 | 테이블 오른쪽 앞다리 끝이 약 3 px 잘려 바닥 여백이 없음 | 남김, 위치만 고침 |
| 3 shop | "가게 진열" | 흰 큐브의 아래가 약 11 px 잘려 바닥에 닿은 것이 안 보임 | 남김, 위치만 고침 |
| 4 bench | "검은 좌대와 벤치". 졸업 전시에도 맞음 | 남자의 머리 위 약 10 px 잘림(머리 꼭대기 원본 y≈293, 보이기는 331부터) | 고침 필요: 다섯 장 가운데 가장 눈에 띄는 흠 |
| 5 drawing | 학생에게는 거의 할 말이 없음("for CAD") | 안 잘림. 대신 도면 글자가 390에서 읽을 수 없이 작음 | 설계자용으로 마지막에 두면 됨 |

- **자르기 고침**(작음, 렌더는 다시 하지 않아도 됨): 장마다 `object-position`을 줌. 출발값: gallery `50% 62%` 그대로, studio `50% 75%`(보이는 세로 400~1567), shop `50% 80%`(427~1593), bench `50% 48%`(256~1423). 390에서 바꿔 끼워 찍어 보니 세 장 모두 물건과 머리가 다 들어옴(`critique/fix.png`). 1280×800은 계산으로만 확인(잘리지 않음). 다른 창 비율은 찍어서 확인할 것.
- **캡션**(작음): 첫째 장을 렌더 속 물건과 같게 두되 학생 말을 더함. EN "Podiums to the height you set, for a gallery or a degree show. Left: 400 × 400 × 1100 mm. Render." / SV "Podier i den höjd du väljer, för galleriet eller examensutställningen. Till vänster: 400 × 400 × 1100 mm. Rendering." 390에서 세 줄이 되므로 `.hero-slides-caption`의 `min-height: 2.7em`도 같이 늘림.
- 다음에 렌더를 다시 한다면: gallery에서 한 점을 300 × 300 × 900 무마감으로 바꾸고 링크도 그것으로.

## 5. 접근성 (실제로 확인한 것만)

1. **키보드: 길은 끝까지 됨, 끝난 뒤가 끊김.** 초점 테두리는 확인한 첫 화면 요소에서 모두 2 px `rgb(17,17,17)`. 탭은 화살표로 옮겨지고, 치수 막대는 화살표로 10 mm씩 움직이고, 동의 칸은 Space, 보내기는 Enter로 됨. 그러나 보낸 뒤 초점이 `BODY`로 떨어지고 화면에 `role=status`나 `aria-live`가 하나도 없음(주문과 견본 둘 다). 견적 답 화면은 이미 초점을 제목으로 옮김: 같은 방법을 `Order.tsx`와 `Sample.tsx`에.
2. **대비: 글은 통과, 단추 테두리는 모자람.** 첫 화면, 구성기, 주문의 글을 접힌 것까지 펴서 계산했고 4.5:1 아래는 없었음(그림과 3D 위의 글은 제외). 고르지 않은 단추의 테두리는 `rgb(228,228,228)`로 흰 바탕에서 약 1.3:1. "Collection near Malmö (no freight)"가 단추로 안 보일 수 있음. 3:1을 넘는 `#8a8a8a`쯤으로(41에서 넘어옴).
3. **라벨: 입력 칸은 모두 이름이 있음, 묶음 셋이 빠짐.** "Who is ordering?"과 "Delivery or collection"의 `div.choices`에 `role="group"`과 이름이 없음(아래의 "Production time"에는 있음). "Person for scale"의 단추에는 `aria-pressed`가 없음. 셋 다 41에서 넘어옴, 작음.

## 6. 실제 결함으로 보이는 것

1. **주문 링크가 받은 사람의 주문을 지움.** `?p=bench`에서 담기 → `?order&items=podium.300.300.900.18.raw.domino*1&c=handover.collect&buyer=private` 열기 → `?order`를 다시 열기. 결과: 포디움만 있고 벤치가 없음. 묻지도 되돌리지도 않음. 고침: 담긴 것이 있으면 EN "Your own order is still here: 1 piece. Add these pieces to it / Open this order instead" / SV "Din egen beställning finns kvar: 1 möbel. Lägg till de här möblerna / Öppna den här beställningen i stället".
2. **보낸 뒤 새로고침하면 접수 화면이 사라짐.** 보내기 → 새로고침(또는 뒤로, 앞으로). 결과: "Nothing here yet.", 참조 번호 없음(1위).
3. **지난 날짜에 "Send the order anyway"라고 하고는 보내기를 막음.** 날짜 칸에 2026-01-05 입력 → 경고 "That is sooner than our usual 5 weeks. Send the order anyway…" → 다른 칸을 채우고 보내기. 결과: 브라우저가 "Value must be 12/26/2026 or later."로 막음. 날짜를 직접 입력할 수 있는 기기에서만 생김. 고침: 지난 날에는 그 경고 대신 EN "This date has passed. Check the year." / SV "Datumet har passerat. Kontrollera årtalet."
4. **수령인데 배송 선택이라고 적힘.** "Collection near Malmö" 고르기 → 날짜 아래 접힌 칸의 제목이 여전히 "Latest delivery day, or delivery on an exact day"(y=4005, 접힌 칸을 모두 편 상태). 안에는 날짜 칸 하나뿐이고 정해진 날 체크는 없음. 고침: 수령이면 EN "Latest day you can collect" / SV "Sista dag du kan hämta".
5. **보낸 뒤 화면 읽는 사람에게 결과가 전해지지 않음.** 키보드로 보내기 → 초점이 `BODY`(5장 1번).
6. **금액이 1 kr 안쪽에서 두 가지로 보임(작음).** 주문 화면 합계 "5 313 kr", 같은 화면의 단가 "5 312,50 kr", 개인용 견적 답 링크(`total=4250&inc=1`) "5 312,50 kr incl. VAT". 학생에게 "값이 바뀌었나"를 묻게 함. 개인의 합계는 어디서나 같은 꼴로. 반올림 규칙은 YJ.

**결함이 아닌 것**: 시킨 주소 `?answer=…&total=5313`은 "5 313 kr excl. VAT (6 641,25 kr incl. VAT)"로 보임. `inc=1`이 없어서이고, 코드의 링크 만드는 함수는 개인 견적에 `&inc=1`과 부가세 별도 금액을 실음.

**확인이 필요한 말 하나**: 고지는 "one of the sizes suggested on the site, unchanged"면 철회권을 견적이 따로 답한다고 함. 학생 탭이 권하는 300 × 300 × 900은 "Common sizes"에 없고(거기는 300 × 300 × 1000), "Three alike" 세트에는 있음. 권한 크기인지 아닌지가 모호함. 어느 쪽인지는 YJ가 정하고, 정한 뒤 "Common sizes"에 넣거나 말을 고침.

## 하나씩 한다면
작은 것 먼저: 4장의 자르기, 6장의 3·4번, 2위, 6위, 8위, 5장의 1번. 그다음 1위(보낸 뒤 화면)를 4위와 함께. 3위와 6장 1번은 같은 "링크를 연 화면" 일이라 한 번에. 7위는 견적 틀과 같이.
