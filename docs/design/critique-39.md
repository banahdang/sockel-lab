# 39차 비평: 말뫼의 1인 상업 갤러리 운영자

읽는 법
- 390 폭의 위치와 높이는 `order-390-en.png`(높이 7,074 px)에서 눈으로 잰 근삿값(±10 px)이다. 줄어드는 양은 계산한 추정이고, 고친 화면에서 잰 값이 아니다.
- **7,074 px과 5,700 px은 서로 다른 상태다.** 이 화면은 견본과 정확한 날이 이미 골라진 링크로 열려서 "More choices"와 날짜 접기가 둘 다 펼쳐져 있다. 5,700은 접힌 기본 상태로 보인다. 이 고객은 견본을 고르므로, 새로고침하거나 3D를 보고 돌아오면 7,074 쪽을 만난다(`moreOpen`의 초깃값에 `linkedChoices.sample`이 들어 있음).
- 이미 계획된 결함 다섯은 순위에서 뺐다.
- 코드를 읽고 확인한 것과 판단을 구분해 적었다. 실제 전송은 해 보지 않았다.

---

## 1. 순위 (8개)

### 1위. "정확히 그날"을 골라도 날짜가 비어 있으면 말없이 버려진다
- **어디**: 주문 화면, 날짜 접기 `details.date-more`. 390에서 y 약 4,730 ~ 5,015, 1280에서 오른쪽 열 y 약 1,895 ~ 2,170. "The delivery must arrive on exactly that day"에 체크, 위의 "Latest day you can receive the pieces"는 비어 있음.
- **왜 막히나** (코드로 확인)
  - 날짜 칸이 필수가 아니다. 그대로 보내면 `exactDeliveryDay`는 `no`가 되고, `pricedExtras`와 `manualReasons`도 이 선택을 뺀다. 화면의 "Also priced in the quote"에도 `sample`만 보인다. 가장 중요한 조건이 사라진 견적을 받고 메일로 바로잡게 된다.
  - "마지막으로 받을 수 있는 날"과 "정확히 그날"은 다른 뜻인데 한 칸을 같이 쓴다.
  - 2027-04-10은 토요일이다. 그녀가 고를 날은 그 앞의 평일일 텐데, 주말이나 공휴일을 골라도 화면은 아무 말이 없다.
- **고침**: 접기와 체크 칸을 없애고, 배송일 때 단추 셋 + 날짜 칸 하나로 바꾼다. 2, 3번을 고르면 날짜 칸이 나타나고 **필수**가 된다. 저장 값은 지금의 `receiveBy`와 `exactDay`를 그대로 쓴다.

| 자리 | English | Svenska |
| --- | --- | --- |
| 제목 | Which day should the pieces arrive? | Vilken dag ska möblerna komma? |
| 단추 1 (기본) | Any day before the opening | Valfri dag före vernissagen |
| 단추 2 | By a certain day | Senast en viss dag |
| 단추 3 | On one exact day | En exakt dag |
| 날짜 칸 (2) | Latest day | Senaste dag |
| 날짜 칸 (3) | Delivery day | Leveransdag |
| 설명 (3만) | A booked day is an extra service from the carrier. Its price is a separate line in the quote. | Bokad leveransdag är en tilläggstjänst hos transportören. Priset står på en egen rad i offerten. |
| 주말·공휴일일 때 | This is a weekend or public holiday. The quote says whether the carrier can deliver that day. | Det är en helg eller helgdag. Offerten anger om transportören kan leverera den dagen. |

- 전시일이 비어 있으면 단추 1은 "Any day" / "Valfri dag". 공휴일 목록은 `schedule.ts`의 `swedishNonWorkingDays`에 이미 있다. 링크가 `exactDay.1`만 싣고 날짜가 없으면 단추 3이 켜지고 날짜 칸이 필수로 보이면 된다.
- 주황 상자 `#opening-only`는 1번에서도 남겨야 할 뜻이 하나 있다(5주는 출고까지). 6위의 날짜 한 문장에 합친다.

### 2위. 요청은 메일 없이 가지만, 주문을 끝내려면 메일을 써야 한다
- **어디**: 단추 위 `#next-steps`의 2번 "You approve the quote and the drawings, or say no at no cost."(390 y 약 6,630), 그리고 고객용 견적서의 문장(`src/core/documents.ts` 769행, 808행).
- **왜 막히나**: 화면은 **어떻게** 승인하는지 말하지 않는다. 견적서는 "To accept, reply in writing with the quote number"라고 한다. 사업 목표인 "메일 한 통 없이 끝내기"가 마지막 걸음에서 깨진다. 견적에서 값이 나오는 것(견본, 정확한 날)을 하나만 빼고 싶어도 답장을 써야 한다.
- **고침**: `?sample`과 같은 방식의 작은 쪽 `?answer=SK-…-Q1`을 만들고 견적서에 링크를 싣는다. 칸은 견적 번호(미리 채움), 이름, 그리고 고르는 것 셋이다. 추가 항목은 링크에 종류만 실어 하나씩 끄게 한다. 도면 승인도 같은 쪽을 쓴다(견적 승인과 도면 승인은 지금 견적서에서 두 걸음이다).

| 자리 | English | Svenska |
| --- | --- | --- |
| 다음 단계 2번 | You accept or decline on a page linked from the quote. No e-mail needed. | Ni godkänner eller avböjer på en sida som länkas från offerten. Inget mejl behövs. |
| 견적서 문장 | Accept, decline or remove an option here: {link}. Drawings follow, and nothing is built until you have approved them. | Godkänn, avböj eller ta bort ett tillval här: {link}. Sedan skickar vi ritningar, och inget byggs förrän ni har godkänt dem. |
| 선택 셋 | Accept the quote / Accept without these options / Decline | Godkänn offerten / Godkänn utan dessa tillval / Avböj |

- 순서: 쪽이 실제로 생긴 뒤에만 화면의 문장을 바꾼다. 그 전에는 "by replying to the quote"("genom att svara på offerten")라고 사실대로 적는다. 견적 번호만 아는 사람이 승인할 수 있는 문제는 남으므로, 승인 접수 뒤 주문자 메일로 확인을 보내는 것이 필요하다.

### 3위. 마감 견본이 맨 아래에 묻혀 있고, 고른 뒤에 또 물어봐야 한다
- **어디**: "More choices"의 마지막 항목 "Send me a finish sample before I approve"(390 y 약 6,260). 바로 아래 파란 링크 "Only want to see a finish first? Ask for a sample".
- **왜 막히나**
  - 이 고객의 **첫째 조건**인데 포장·모서리·케이블·발·하중·무늬를 지나야 나온다.
  - 값과 우편료는 견적에서 나오고, 그 뒤에 "보내 달라"는 답을 한 번 더 해야 한다. 견본을 보고 나서 도면을 승인하므로 승인 기한도 같이 줄어드는데 화면은 이를 말하지 않는다.
  - 견본이 어느 주소로 가는지 적혀 있지 않다. 직접 수령을 고르면 우편 주소를 묻는 칸이 아예 없다(코드로 확인).
  - 파란 링크는 같은 탭에서 `?sample`로 나간다. 이름·메일·배송 주소는 저장되지 않으므로, 다 채운 뒤 누르면 사라진다(코드로 확인).
- **고침**
  - "More choices"에서 꺼내 날짜 묶음 바로 앞에 별도 줄로 둔다. 접기 제목에서는 "sample"을 뺀다.
  - 체크하면 한도 칸 하나가 나온다. 본인이 적는 값이므로 사이트가 값을 지어내지 않는다.
  - 파란 링크는 지운다(같은 링크가 구성기와 첫 화면에 있음). 남긴다면 새 탭으로 연다.

| 자리 | English | Svenska |
| --- | --- | --- |
| 체크 | Send a finish sample first | Skicka ett ytprov först |
| 설명 (배송) | In the finish you chose, posted to the delivery address. | Med vald ytbehandling, skickat med post till leveransadressen. |
| 설명 (수령) | In the finish you chose. Postal address: [칸] | Med vald ytbehandling. Postadress: [칸] |
| 한도 (선택) | Send it without asking if it costs at most [ ] kr excl. VAT, postage included. Leave empty and the price comes in the quote. | Skicka utan att fråga om det kostar högst [ ] kr exkl. moms, inklusive porto. Lämna tomt så står priset i offerten. |
| 날짜 문장에 덧붙임 | The sample has to reach you before that. | Ytprovet måste hinna fram före dess. |

### 4위. PDF 청구서를 고르면 청구 주소를 아무도 묻지 않고, 메일은 두 번 적게 한다
- **어디**: "How do you want the invoice?" → "PDF by email" 아래 "Email address for invoices"(390 y 약 3,460)와, 두 칸 아래 "Email"(y 약 3,650).
- **왜 막히나**
  - 사람이 하나인 갤러리는 두 메일이 같다. 둘 다 필수라 같은 것을 두 번 친다.
  - 우편과 포털은 청구 주소를 묻지만 **PDF는 회사 이름과 메일만** 받는다(코드로 확인). 내부의 청구서 초안은 "Customer name and invoice address"를 요구하므로 누군가 다시 물어야 한다. 직접 수령이면 주소가 하나도 없고, 배송지가 창고나 아트페어면 틀린 주소가 들어간다.
- **고침**: 연락처(이름, 메일, 전화)를 청구 묶음 **앞으로** 옮기고, PDF일 때 칸 대신 체크 둘을 미리 켜 둔다. 끄면 칸이 나온다. 수령이면 청구 주소 칸을 바로 보인다.

| 자리 | English | Svenska |
| --- | --- | --- |
| 체크 1 (켜짐) | Send the invoice to the e-mail address above | Skicka fakturan till e-postadressen ovan |
| 체크 2 (켜짐, 배송) | Invoice address is the same as the delivery address | Fakturaadressen är samma som leveransadressen |
| 껐을 때 / 수령 | Invoice address | Fakturaadress |

- 메일 칸의 설명 두 줄("A PDF invoice goes to this address…")은 체크 1을 껐을 때만 보인다. Peppol도 주소가 없는 점은 같으니 체크 2를 함께 쓴다.

### 5위. 양식이 너무 늦게 시작되고, 고르지 않을 것들이 펼쳐져 있다
- **어디**: 390에서 "Who is ordering?"은 y 약 2,895에 처음 나온다. 1280에서는 왼쪽 열이 y 약 2,350에서 끝나고 그 아래 약 1,750 px이 빈 채로 오른쪽 열만 길다.
- **왜 느리나**
  - 390에서 "Go to the order form"은 **링크로 열었을 때만** 보인다. 직접 담은 고객에게는 없다.
  - "Is someone else placing the order?"(약 240 px)와 1280의 "Not the buyer?…"는 본인이 주문자인 그녀에게 두 번 "당신이 아닐 수 있다"고 말한다.
  - "More choices"는 900 px 이상에서 항상 펼쳐진다. 1280에서만 약 865 px이다.
- **고침**
  1. "More choices"를 모든 폭에서 접고 시작한다. 표준이 아닌 것이 있을 때만 연다. 견본은 3위에서 빠졌으므로 여는 이유가 되지 않는다.
  2. 접힌 줄에 무엇이 정해졌는지 적는다: "Standard: assembled, eased edges, no cable opening, no feet." / "Standard: monterade, brutna kanter, ingen kabelöppning, inga fötter."
  3. `#handoff`를 조직에도 `details`로 접는다. 제목은 그대로 둔다. 1280의 `#not-buyer`는 남기고 왼쪽 묶음은 접는다(설계자의 길은 유지).
  4. "Go to the order form"을 390에서 항상, 합계 바로 아래에 단추로 둔다: "Continue to the order form" / "Fortsätt till beställningsformuläret".

### 6위. 날짜와 운임을 여러 번, 조금씩 다르게 말한다
- **어디와 왜**
  - 5주: `#ready-strip`, "Planned production time is about 5 weeks…", 단추 "Usual time (about 5 weeks)", `#approve-by`. 네 번이다.
  - 운임: 합계의 이름, Freight 줄, `.demo` 상자, 배송 설명, 우편번호 설명, 다음 단계 1번, `#send-total`. 일곱 자리쯤이다.
  - 정작 그녀의 질문 "10 April에 맞나, 나는 언제까지 승인해야 하나"의 답은 생산 속도 단추 아래 작은 회색 글(y 약 5,310)에 있다. 합계 옆의 띠는 그녀의 날짜와 무관한 29 January를 말한다.
- **고침**: 날짜를 적으면 `#ready-strip`과 `#approve-by`가 **같은 한 문장**을 쓰고, 날짜 묶음 안에 하나만 크게 둔다. 합계 아래의 띠는 날짜가 비어 있을 때만 보인다. "Planned production time…"과 "Standard. Included in the price."는 지운다.

| | 문장 |
| --- | --- |
| EN | For {9 April 2027}: approve the drawings before {5 March 2027}. That is about 5 weeks of production, and delivery time comes on top. The quote gives the exact last day. |
| SV | För {9 april 2027}: godkänn ritningarna före den {5 mars 2027}. Det ger cirka 5 veckors tillverkning, och leveranstiden tillkommer. Offerten anger exakt sista dag. |

- 9 April은 예시(전시 전날)이고 5 March는 그날에서 5주를 뺀 값이다. 날짜가 빠듯할 때의 경고는 이미 계획된 결함과 같이 처리한다.

### 7위. 세 가지를 담으려면 매번 주문 화면으로 튕긴다
- **어디**: 구성기의 "Add to order"(1280은 왼쪽 패널 아래, 390은 떠 있는 줄) → 바로 `?order`로 이동. 다시 "Add another piece" → 첫 화면의 품목 → 새 구성기.
- **왜 느리나**: 좌대 두 크기와 낮은 받침이면 이 왕복을 두 번 한다. "Add another piece"로 돌아가면 두께와 마감이 기본값으로 돌아온다. 이번에는 기본이 오일이라 우연히 맞지만, 다른 마감이면 한 줄만 다르게 주문될 수 있다. 390의 떠 있는 줄에는 수량이 없어 4개를 담으려면 맨 아래까지 가야 한다.
- **고침**: 담은 뒤 구성기에 머물고, 단추 자리에 결과와 다음 두 길을 보인다. 품목 탭은 지금도 두께와 마감을 이어받으므로 그대로 쓰면 된다. 수량은 떠 있는 줄에도 둔다.

| English | Svenska |
| --- | --- |
| Added: 4 × Podium 350 × 350 × 1100. Change the size or pick another piece above, or: | Tillagt: 4 × Podium 350 × 350 × 1100. Ändra måtten eller välj en annan möbel ovan, eller: |
| Go to the order (4 pieces) | Till beställningen (4 möbler) |

### 8위. 갤러리용 입구가 "마감 없음"으로 데려간다
- **어디**: 첫 화면 "Who is it for?" → Galleries → "Design a plinth"(390 y 약 3,240, 1280 y 약 3,210). 주소가 `…&t=18&f=raw`다.
- **왜 느리나**: 오일 자작을 원하는 그녀가 자기를 위한 단추를 누르면 무마감에서 시작한다. 알아채지 못하면 네 개가 무마감으로 담긴다. "Three that nest"도 같다. 또 영어 본문은 "plinth", 품목·탭·주문서는 "Podium"이라 같은 물건인지 한 번 더 생각하게 한다.
- **고침**: 갤러리 단추 둘의 주소에서 `f=raw`를 `f=birch`로 바꾼다(학생 탭은 그대로. 본문의 "Choose unfinished birch to paint it" 문장이 무마감 길을 이미 알려 줌). 영어 품목 이름은 "Podium (plinth)" 또는 "Plinth" 하나로 맞춘다. 스웨덴어 "Podium"은 그대로 둔다.

---

## 2. 자를 목록 (390 폭, 영어 화면 기준 추정)

"묻힘"은 정보가 사라지지 않고 접히거나 다른 자리에 남는 것이다.

| # | 지금의 글 또는 요소 | 할 일 | 남는 자리 | 줄어드는 px |
| --- | --- | --- | --- | --- |
| C1 | "More choices" 안쪽 전체 | 견본을 꺼내고 접어 시작 | 접기의 한 줄 요약 | 견본 고른 상태 885, 기본 0 (1280에서 약 865) |
| C2 | "Is someone else placing the order?" 상자 | 조직도 접기 | 접기 제목 | 210 |
| C3 | 줄마다 "+ Add your own number or mark (…)"와 "Give each piece its own number" | 한 링크로: "Number or name the pieces" / "Numrera eller märk möblerna". 열면 두 방법 | 줄마다 링크 하나 | 160 (54 × 3) |
| C4 | 줄의 Plywood 행 + Finish 행, 두 줄로 꺾이는 "Unit price, excl. VAT" | "18 mm, birch, clear oil" 한 행. 이름은 "Each, excl. VAT" / "Styck, exkl. moms" | 같은 카드 | 115 (38 × 3) |
| C5 | 무게 문단, 크기 문단, `#load-line` | "9 pieces, about 130 kg in total. Heaviest about 24 kg." / "9 möbler, totalt cirka 130 kg. Tyngsta cirka 24 kg." 한 줄. 최대 크기는 반입 칸 설명에 이미 있음 | 하중 문장은 하중 칸과 Terms로 | 135 |
| C6 | `.demo` "Indicative prices, confirmed together with your drawings…" | 삭제하고 합계 이름에 "Estimated" / "Preliminär" | 합계 줄, Terms | 60 |
| C7 | 주문서 설명 다섯 줄 `.sheet-hint` | "One file to print or save as PDF, with prices, drawings and terms." / "En fil att skriva ut eller spara som PDF, med priser, ritningar och villkor." | 같은 자리 | 55 |
| C8 | "Print or save as PDF", "All drawings for CAD (DXF)", "More files" | "More files" 하나로 접기. 제목: "More files: print, CAD (DXF), SVG" / "Fler filer: utskrift, CAD (DXF), SVG" | 접기 | 95 |
| C9 | "We check the order and send drawings for approval. Invoicing follows…" | 삭제(조직일 때) | 다음 단계, Terms | 48 |
| C10 | "Municipality, region or state authority?…" | "Public sector: choose E-invoice (Peppol)." / "Offentlig sektor: välj E-faktura (Peppol)." | 같은 자리 | 15 |
| C11 | "Email address for invoices" 칸과 설명 | 4위의 체크 | 껐을 때 칸 | 65 |
| C12 | "Also send the quote and drawings to" 칸과 설명 | 링크로 접기: "+ Send a copy to someone else" / "+ Skicka en kopia till någon annan" | 링크 | 70 |
| C13 | "Freight is a separate line on the quote…" | 배송일 때 삭제. 수령 설명은 남김 | Freight 줄, 다음 단계 1번 | 60 |
| C14 | "Include the five-digit postcode…" 세 줄 | "Include the postcode." / "Ange även postnummer." | 우편번호를 읽으면 지금의 zone 문장 | 30 |
| C15 | 받는 시간 설명 네 줄 | "For example weekdays 10–18, not Mondays. Add a name and phone number if someone else receives it." / "Till exempel vardagar 10–18, inte måndagar. Ange namn och telefon om någon annan tar emot." | 같은 자리 | 30 |
| C16 | 날짜 접기의 틀, 네 줄 설명, 주황 상자, "Planned production time…", "Standard. Included…" | 1위와 6위 | 단추 셋 + 한 문장 | 견본 화면의 상태 230, 기본 60 |
| C17 | `#send-total`의 둘째 문장 | "Estimated subtotal excl. VAT, before freight: 38 450 kr" / "Preliminär delsumma exkl. moms, före frakt: 38 450 kr" | 같은 줄 | 20 |
| C18 | "Nothing is built before you approve the drawings."(privacy의 둘째 문장) | 삭제 | 다음 단계 | 19 |
| C19 | `#questions-line` 다섯 줄 | "Questions? Write them under Notes: the quote answers them. The seller's contact details come with the quote." / "Frågor? Skriv dem under Meddelande så svarar vi i offerten. Säljarens kontaktuppgifter står i offerten." | 같은 자리 | 40 |
| C20 | 두 열 사이의 빈 여백(y 약 2,770 ~ 2,885) | 반으로 | 없음 | 50 |

**합계 추정** (더해지는 것 약 90: 꺼낸 견본 60, 청구 주소 체크 30)
- 이 화면의 상태(견본과 정확한 날을 고름): C1 885 + 나머지 약 1,505 − 90 → **7,074에서 약 4,800 px**.
- 접힌 기본 상태: 약 1,335 − 90 → **5,700에서 약 4,500 px**. 4위의 펼친 칸이나 3위의 한도 칸이 열리면 더 길다.
- 1280: 오른쪽 열이 높이를 정한다. C1 약 865에 양식 쪽 줄이기를 더해 **4,100에서 약 2,900 px 안팎**.

**자르면 안 되는 것**: 부가세 별도 합계와 VAT 줄, Freight "in the quote", 반입 범위 단추 셋, "구속되지 않음"과 세 단계, 하중 미시험 문장(자리만 옮김), 승인 기한.

**주의 하나**: C8은 36차에 건축·디자인 사무소를 위해 DXF 단추를 위로 올린 결정과 부딪친다. 줄마다의 "Drawing (SVG)"와 접기 제목의 "CAD (DXF)"로 길은 남지만, 95 px과 그 결정 가운데 하나를 골라야 한다.

---

## 3. 스웨덴어 고칠 곳

원칙: 조직 화면은 **ni/er**, 개인 고객 문장은 **du**, 둘이 같이 보는 문장은 주어를 빼는 꼴. "du"가 남은 것은 이미 아는 결함이라 순위에는 넣지 않고 문안만 적는다.

| 자리 | 지금 | 제안 |
| --- | --- | --- |
| `orderLinkLoaded` | Kontrollera möblerna innan du skickar. | Kontrollera möblerna innan förfrågan skickas. |
| `sheet.hint` | …som ska säga ja innan du skickar förfrågan. | C7의 문장으로 바꿈 (주어 없음) |
| `sheet.notes` | …eller ingenting om du hämtar nära Malmö. | …och utgår vid hämtning nära Malmö. |
| `notBuyer` | Är du inte beställaren? Kopiera länken… | Är det någon annan som beställer? Kopiera länken… |
| `sampleHint` 뒤 링크 | Vill du bara se en yta först? | 삭제(3위) |
| `sample` | Skicka ett ytprov innan jag godkänner | Skicka ett ytprov först |
| `doneBefore`, `doneRequest`, `doneChoices` | Din referens är / Din förfrågan / Dina val | Referensnummer: / Förfrågan / Valen |
| `doneAfter` | …innan du har godkänt dem. | …innan ritningarna är godkända. |
| `doneNext` | du får en skriftlig offert / du godkänner / tillsammans med dig / enligt ditt val | 조직용으로 ni får / ni godkänner / tillsammans med er / enligt ert val |
| `reasons` | dina möbler / vikten du angav / Det du skrev / dina datum | möblerna / den angivna vikten / Texten under Meddelande / de angivna datumen |
| `deadlineField`와 `doneChoice.opening` | Utställningens öppning… / Vernissage… (같은 것의 두 이름) | Vernissage eller önskat datum (둘 다) |
| `loadLine` | Inte belastningsprovat än, det gäller även bänkarna. | Möblerna är inte belastningsprovade än. |
| 구성기 `spec.notes`, `notes` | belastningstestade / belastningstestats | belastningsprovade / belastningsprovats (다른 곳과 맞춤) |
| `openingOnly` | …så planerar offerten för mottagandet och inte för öppningen. | …så planerar vi efter den dagen. (6위를 하면 삭제) |
| `orderLinkLoadedChoices` | (leverans eller hämtning, emballage, datum) | (leverans eller hämtning, montering, datum) |
| `moreChoicesChanged` | 1 ändrat från standard | 1 val ändrat från standard / {n} val ändrade från standard |
| `doneChoice.packing` | Monterat (선택 단추는 Monterade) | Monterade |
| 시간의 이름 | Produktionstid / Tillverkningstid / tillverkning, 그리고 Normal tid / Vanlig tid | Tillverkningstid, Vanlig tid 하나씩 |
| "자르지 않음" | Inget skärs (첫 화면) / Inget sågas (보낸 뒤) | Inget sågas |
| `terms`의 값 | priserna … är ungefärliga (다른 곳은 Preliminära) | priserna … är preliminära |
| 첫 화면 `lede` | byggda efter dina mått | byggda efter mått |
| 견적서 `matched` 이름 옆 `flatPack` | Platt emballage (`documents.ts` 809행) | Platt paket (주문 화면과 같게) |

---

## 먼저 할 것
1위(고른 것이 사라짐)와 4위의 청구 주소는 요청이 불완전하게 도착하는 결함이라 가장 먼저 고친다. 그다음이 C1, C2, C16, 마지막이 2위의 승인 쪽이다. 2위는 일이 가장 크지만, 이것 없이는 "메일 한 통 없이"가 끝까지 성립하지 않는다.
