# 비평 53: 시립 미술관(kommunal konsthall) 전시 기술자

대상 주문: 포디움 6 (400 × 400 × 1000), 벤치 2 (1200 × 400 × 450), 바닥 플린스 1 (1200 × 800 × 150). 오프닝 2027-04-17.
좌표는 PNG 원본의 대략적인 y(px)다. EN은 `*-1280-en`, SV는 `*-390-sv`.

**총평.** 필요한 답은 거의 다 페이지 어딘가에 있다. 문제는 결정적인 답이 회색 작은 글씨이거나, 접힌 곳에 있거나, 잘못된 기본값을 고치지 않은 채 전송된다는 점이다. 채운 화면 그대로 보내면 (1) 오프닝 당일에야 작업장을 떠나는 일정과 (2) 시가 받지 않는 PDF 청구서로 접수된다. 둘 다 사이트가 이미 알고 있으면서 그냥 보낸 것이다.

확인 범위: 판단은 스크린샷으로 했다. 원인이나 기존 기능을 확인하려고 `Order.tsx`, `i18n.tsx`, `styles.css`, `cart.ts`, `site.ts`의 일부만 읽었고, 그 경우 "(코드 확인)"이라고 적었다. 견적 승인 페이지는 스크린샷이 없어 화면 평가는 하지 않았다.

---

## 1. 가장 해로운 문제 8개 (심한 순)

### 1위. 보낸 뒤 화면이 "3월 13일까지 승인하면 된다"고 읽힌다. 그 날짜면 물건은 오프닝 당일에 작업장을 떠난다
- **어디:** `sent-1280-en` y≈660 "To keep your date, approve the quote and the drawings before 13 March 2027." / `sent-390-sv` y≈680 "För att hålla datumet behöver offerten och ritningarna godkännas före den 13 mars 2027."
  보내기 전에는 `order-filled-1280-en` 왼쪽 y≈1865, 오른쪽 주황 상자 y≈2262–2358, 회색 글 y≈2530–2580에 같은 이야기가 세 번 나온다.
- **왜 멈추나:** 3월 13일 + 5주 = 4월 17일. 즉 오프닝 당일이고, 토요일이다. 운송과 설치 시간은 0일이다. 주황 상자는 이 사실을 말하지만 선택 항목 "Latest day you can receive the pieces"를 비워도 그대로 보내진다. 보낸 뒤에는 경고가 사라지고 "To keep your date"만 남는다. 관장에게 "3월 13일까지만 결재해 주세요"라고 전하면 전시를 망친다.
  표현도 어긋난다. 왼쪽은 "approved **by** 13 March", 오른쪽과 보낸 뒤 화면은 "**before** 13 March"다.
- **고칠 것 (1–2시간):** 오프닝 날짜를 넣으면 주황 상자 안에 바로 누르는 버튼을 둔다. 누르면 기존 "Latest day" 칸이 채워지고 승인 기한이 다시 계산된다. 주말이면 앞 금요일로 당긴다(4월 17일 기준 4월 9일, 4월 2일).
  - EN: "17 April is a Saturday and your opening day. When must the pieces be with you?" 버튼: "1 week before (Fri 9 April)" / "2 weeks before (Fri 2 April)" / "Another day" / "No other day: the opening date is enough"
  - SV: "17 april är en lördag och er öppningsdag. När måste möblerna vara hos er?" 버튼: "1 vecka före (fre 9 april)" / "2 veckor före (fre 2 april)" / "Annan dag" / "Ingen annan dag: öppningsdatumet räcker"
  - 비운 채 보냈을 때 보낸 뒤 화면. EN: "If you approve on 13 March, the pieces leave the workshop on your opening day. Approve earlier: delivery and setting up come on top." SV: "Om ni godkänner den 13 mars lämnar möblerna verkstaden på er öppningsdag. Godkänn tidigare: leverans och uppställning tillkommer."
  - "by / before"는 한 가지로 통일한다.

### 2위. 공공기관 번호를 알아보고도 청구서는 "PDF by email"로 보낸다. 그 경고문에는 줄이 그어져 있다
- **어디:** `order-filled-1280-en` 오른쪽 y≈340, `order-filled-390-sv` y≈2738. "This number belongs to a public body. Public bodies in Sweden take…" 첫 줄 위로 입력칸 아래 테두리가 지나가 **취소선이 그어진 글**로 보인다. 그 아래 y≈599에는 검게 선택된 "PDF by email". 결과는 `sent-1280-en` y≈1152 "Invoice: PDF by email, tekniker@example.com".
- **왜 멈추나:** 이 구매자에게 가장 확실한 요건이다. 페이지는 "PDF is normally not accepted"라고 말하면서 PDF를 골라 놓는다. 못 보고 보내면 청구서가 반려되고 메일이 시작된다. 줄 그어진 글은 "무효"나 "깨진 사이트"로 읽힌다.
- **고칠 것 (1시간):**
  1. 겹침: `styles.css`의 `.field-hint.after-field { margin: -8px 0 14px }`가 원인으로 보인다(코드 확인). 위 여백을 `4px`로.
  2. 번호가 공공기관이고 손님이 청구 방식을 직접 고른 적이 없으면 E-invoice로 **자동 전환**하고, 되돌리는 버튼을 둔다.
     - EN: "Public body: we set the invoice to e-invoice (Peppol). [Use another way]"
     - SV: "Offentlig organisation: fakturan är satt till e-faktura (Peppol). [Välj ett annat sätt]"
  3. 손님이 직접 PDF를 고른 경우 보낸 뒤 화면. EN: "Invoice: PDF by email (your choice; public bodies normally need an e-invoice). [Change]" SV: "Faktura: PDF via e-post (ert val; offentliga organisationer behöver normalt e-faktura). [Ändra]"

### 3위. 벤치에 관람객이 앉아도 되는지 묻는 칸도, 답도 없다
- **어디:** `order-filled-1280-en` 왼쪽 벤치 줄 y≈650–940에는 용도 표시가 없다. 바로 아래 플린스에는 "Use: For objects only. Not a stage or a step" (y≈1152)가 있다. 유일한 언급은 y≈1970의 회색 오른쪽 정렬 글 "Not load tested yet, benches included. … The answer can be no." 연결된 칸은 접힌 "More choices" 안의 "Heaviest **object** you plan to place on a piece (kg)" (`order-open-1280-en` y≈2990, `order-open-390-sv` y≈6017).
- **왜 멈추나:** 사람은 "object"가 아니다. 몇 kg을 써야 할지 모르고, 전체 주문에 칸이 하나라 포디움의 작품 무게와도 섞인다. 공공장소라 안전 책임은 이 사람에게 있다. 보낸 뒤 "The quote will answer" (y≈1440)에도 운임만 있고 벤치 질문은 없다. 결국 메일로 묻게 된다.
- **고칠 것 (2시간):** 벤치 줄 안에 선택지를 둔다. 하중 숫자는 쓰지 않는다.
  - EN: "What will the benches be used for?" → "Visitors sit on them" / "Objects only" / "Not decided". 첫 선택 시: "Not load tested yet. The quote says yes or no to public seating before you approve anything. If no:" → "Quote without the benches" / "Suggest a different build"
  - SV: "Vad ska bänkarna användas till?" → "Besökare sitter på dem" / "Bara föremål" / "Inte bestämt". "Inte belastningsprovade än. Offerten svarar ja eller nej om offentlig sittplats innan ni godkänner något. Om nej:" → "Offerera utan bänkarna" / "Föreslå en annan konstruktion"
  - 보낸 뒤 "The quote will answer / Offerten svarar på"에 추가. EN: "Whether visitors may sit on the 2 benches". SV: "Om besökare får sitta på de 2 bänkarna".

### 4위. 견적이 언제 오는지 어디에도 없고, 접수 확인도 없으며, 탭을 닫으면 화면이 사라진다
- **어디:** `sent-1280-en` y≈455 "No automatic e-mail comes before the quote, so keep a copy now." `order-filled-1280-en` y≈2915 "You do nothing until then." y≈3150–3275 "…the page keeps the sent request until you start a new order or close the tab… There is no e-mail address or phone number for questions yet".
- **왜 멈추나:** 승인 기한은 주면서 견적 도착일은 말하지 않는다. 3월 초 결재에 관장 일정을 잡을 수 없다. 데스크톱에서 보내고 갤러리에서 폰으로 확인하는 사람인데, 접수 기록은 데스크톱 탭 하나에만 있다. 확인 메일이 없다는 점까지 겹치면 "정말 접수됐나?"를 물을 곳부터 찾는다.
- **고칠 것 (1–2시간):** 답변 시간을 약속할 값이 없으므로 **손님이 날짜를 고르게** 한다.
  - EN: "When do you need the quote?" → "No special day" / "By this day: [date]". 도움말: "For example before a meeting that decides the purchase. This is your wish, not a promised day."
  - SV: "När behöver ni offerten?" → "Ingen särskild dag" / "Senast den här dagen: [datum]". "Till exempel före ett möte där köpet beslutas. Det är ert önskemål, inte ett utlovat datum."
  - 보낸 뒤 화면에는 .txt 링크 옆에 "Copy a link to these pieces / Kopiera en länk till möblerna"를 둔다. 주문 링크 방식은 이미 있다. 이름, 메일, 주소는 링크에 넣지 않는다. 설명: EN "Opens the same pieces on your phone. It does not show the status of the request." SV "Öppnar samma möbler i telefonen. Den visar inte förfrågans status."
  - 운영자가 실제 답변 시간을 정하면 그 값을 이 자리에 넣는다. 그전에는 숫자를 쓰지 않는다.

### 5위. "일정이 밀리면?"에 대한 답이 없다
- **어디:** `order-open-1280-en` "Terms" y≈2470–2640은 Payment, Sizes, Price, Changes, Your own terms 다섯 줄이고 지연 항목이 없다. 유일한 단서는 "to plan if anything runs late" (`order-filled-1280-en` y≈2110)이다. 보낸 뒤 6단계(y≈1510–1705)에도 지연은 없다.
- **왜 멈추나:** 오프닝은 옮길 수 없다. 늦을 때 누가 언제 알리는지, 일부라도 먼저 오는지, 취소할 수 있는지를 관장이 반드시 묻는다.
- **고칠 것 (1–2시간):** 아직 정하지 않은 보상이나 권리를 약속하지 말고 선택지로 받아 견적에서 답한다. 날짜를 넣었을 때만 보인다.
  - EN: "If the date is at risk, what matters most?" → "Send what is ready first" / "Everything together, even if later" / "Ask me then". 도움말: "The quote says what applies if the pieces are late, before you approve."
  - SV: "Om datumet är i fara, vad är viktigast?" → "Skicka det som är klart först" / "Allt tillsammans, även om det blir senare" / "Fråga mig då". "Offerten anger vad som gäller vid försening, innan ni godkänner."
  - 순서를 고를 수 있으면 더 좋다. 포디움이 먼저, 벤치는 나중인 경우다.
  - 전제: 견적서 양식에 "지연 시" 한 줄이 실제로 있어야 한다. 양식에 넣기 전에는 도움말을 켜지 않는다.

### 6위. 견적 요청인데 "ORDER RECEIVED"라고 한다. 관장 결재 전 단계인데 이미 주문한 것처럼 보인다
- **어디:** `sent-1280-en` y≈193 "ORDER RECEIVED", `sent-390-sv` y≈126 "BESTÄLLNING MOTTAGEN". 바로 아래 "We check every **order** by hand". 반면 y≈1916에는 12px 회색으로 "It is not an order confirmation." 보내기 전에는 "Sending the request does not bind you to buy."
- **왜 멈추나:** 결재 전에 "beställning mottagen" 화면이 남으면 시 조직에서는 무단 발주로 보일 수 있다. 결재 경로도 흐리다. "Also send the quote and drawings to" 아래 "Only the person ordering can approve." (`order-filled-1280-en` y≈1025–1040)는 **관장이 승인할 수 없다**로 읽힌다.
- **고칠 것 (30분, 문구만):**
  - "REQUEST RECEIVED" / "FÖRFRÅGAN MOTTAGEN". 이어서 EN "This is a request for a quote, not an order. Nothing is ordered until you approve the quote." SV "Det här är en offertförfrågan, inte en beställning. Inget är beställt förrän ni godkänner offerten."
  - 참조 칸 도움말. EN: "For example your director. They get the same quote to read. You press approve once they have said yes." SV: "Till exempel er chef. Hen får samma offert att läsa. Ni godkänner på sidan när hen har sagt ja."
  - 제목 "Order summary / Sammanställning"과 "YOUR ORDER / BESTÄLLNING"도 "Your request / Er förfrågan"으로 맞춘다.
  - 참조 메일 칸에 주소를 넣었다면 보낸 뒤 화면의 "We send the quote to"에도 두 주소가 나와야 한다. 이번 캡처는 칸이 비어 있어 확인하지 못했다.

### 7위. 문 900 mm와 운반 답이 약하고, 무게는 필요한 곳에 없다
- **어디:** `order-filled-1280-en` 오른쪽 y≈1350 "Every piece has at least one side under 900 mm. Turning room and the height of the opening are not checked." 운반 선택은 y≈1565–1695 "To the street door (standard)" / "Carried indoors…". 무게는 반대편 왼쪽 y≈1925의 회색 글 "about 165 kg". 폰 `order-filled-390-sv`의 품목 카드(y≈290–1060)에는 무게가 아예 없고 "Detaljer och ritning" 뒤에 있다.
- **왜 멈추나:** "한 변이 900 미만"은 통과한다는 답이 아니다. 어느 물건을 어떻게 돌려 들지 스스로 계산해야 한다. 조립품이 **팔레트째** 오면 팔레트가 문을 지나는지도 다른 문제인데 언급이 없다. 기본값은 문 앞에 두고 가는 것인데, 몇 명을 불러야 할지 판단할 무게가 그 선택지 옆에 없다.
- **고칠 것 (1–2시간):** 이미 있는 치수와 무게만으로 만든다.
  - 문 폭을 넣으면. EN: "Narrowest way through, per piece: Podium 400 × 400 mm. Bench 400 × 450 mm. Floor plinth 150 × 800 mm, on its edge. All under 900 mm wide. This is for pieces lifted off the pallet, not for the pallet." SV: "Minsta mått genom dörren, per möbel: Podium 400 × 400 mm. Bänk 400 × 450 mm. Golvpodium 150 × 800 mm, på högkant. Alla under 900 mm breda. Det gäller möbler som lyfts av pallen, inte själva pallen."
  - "How far should the carrier bring the pieces?" 바로 아래. EN: "9 pieces, about 165 kg in all without packaging. The heaviest is about 20 kg." SV: "9 möbler, cirka 165 kg totalt utan emballage. Den tyngsta väger cirka 20 kg."
  - 네 번째 선택지 "To our loading dock / Till vår lastkaj". 지금은 도움말 안에만 있다.
  - 폰 품목 카드에 "Vikt: cirka 20 kg/st" 한 줄을 꺼낸다.

### 8위. 누구에게서 사는지 모르는데, 그 사실을 보내기 버튼 아래 회색 글 끝에서 알린다
- **어디:** `order-filled-1280-en` y≈3235–3275, `order-filled-390-sv` y≈5855–5910. "There is no e-mail address or phone number for questions yet: the seller's contact details come with the quote."
- **왜 멈추나:** 시 구매는 공급자 등록이 먼저다. 회사명, 조직번호, F-skatt를 구매 부서가 묻는다. 전화번호가 "아직 없다"는 문장은 정직하지만, 개인정보 안내와 한 덩어리로 맨 끝에 있어 숨긴 것처럼 보인다.
- **고칠 것 (30분–1시간):** 가짜 정보를 넣지 않고 위로 올려 분명하게 쓴다. "What happens next" 1번 바로 아래에 둔다.
  - EN: "The quote names the seller: company name, organisation number, address and contact details, so your purchasing department can register the supplier before you approve."
  - SV: "Offerten anger säljaren: företagsnamn, organisationsnummer, adress och kontaktuppgifter, så att er inköpsavdelning kan lägga upp leverantören innan ni godkänner."
  - 조직을 고른 손님에게만 체크박스 하나. EN: "Our purchasing department needs supplier details (for example F-tax approval) with the quote". SV: "Vår inköpsavdelning behöver leverantörsuppgifter (till exempel F-skatt) tillsammans med offerten".
  - 공개 전 조건: 이 문장은 회사 등록이 끝나 견적에 실제 값이 들어갈 때만 참이다.

---

## 2. 메일을 쓰게 만드는 곳

| 묻게 되는 것 | 지금 화면 | 사이트가 대신 답할 수 있나 |
|---|---|---|
| 벤치에 관람객이 앉아도 되나 | "Not load tested yet… The answer can be no" | **예.** 용도 선택으로 받고 견적이 예/아니오로 답한다 (3위) |
| 견적은 언제 오나 | 없음 | **절반.** 필요한 날을 고르게 한다. 실제 답변 시간은 운영자가 정해야 한다 (4위) |
| 정말 접수됐나 | 번호는 나오지만 메일이 없고 탭을 닫으면 끝 | **절반.** 링크와 파일은 가능. 상태 확인은 서버 저장이 있어야 한다 |
| 늦어지면 어떻게 되나 | 조건 목록에 없음 | **예, 선택으로.** 책임 조건은 견적에서 (5위) |
| 팔레트가 900 문을 지나나, 뒷문 리프트(bakgavellyft)가 오나 | "driver unloads at the street door" | **일부.** 하역 방식 선택지는 추가 가능. 팔레트 치수는 운영자 값이 필요하다 |
| 배송일 조율 | `sent` 5단계 "agree the day with you / bestämmer dag tillsammans med beställaren" | **예.** 이 문장 자체가 메일이나 전화를 예고한다. 받을 수 있는 요일과 시간을 이미 받으므로 EN "we book a day that fits the times you gave" / SV "vi bokar en dag som passar tiderna ni angav"로 |
| 파손 신고 | `sent-1280-en` y≈1825 "with photos, by **replying to the quote e-mail**" | **일부.** 메일을 직접 시키는 유일한 문장이다. 견적 답변 페이지에 "Something arrived damaged / Något kom skadat" 선택지를 추가하면 접수는 사이트에서 끝난다. 사진 업로드는 지금 없으므로 "keep your photos, we ask for them if needed / spara fotona, vi ber om dem vid behov"로 |
| 공급자 등록 서류 | 견적에 온다고만 함 | **예, 체크박스로** (8위) |
| 구매 조건 (ALOS 05 등) | "write that under Notes" | **예.** 선택지로: "Our own purchasing terms apply / Våra egna inköpsvillkor gäller" + 이름 칸 |
| 도면이나 배치도 전달 | "Files cannot be attached here." | **아직 아니오.** 품목 번호 기능("Give each piece its own number")으로 대부분 대신할 수 있다고 그 자리에서 알려 준다 |
| 관장이 금액 전체를 원함 | 운임이 "in the quote" | **아니오, 정상.** 다만 "Order sheet for approval"에 운임 미포함이 크게 보여야 한다 |
| Peppol ID를 모름 | 비워도 되고 견적 때 채움(코드 확인) | **이미 해결됨.** 단, E-invoice를 눌러야 보인다. 2위를 고치면 드러난다 |

---

## 3. 불필요한 입력과 소음

**폰 (`order-filled-390-sv`, 전체 5 976 px).** 양식은 y≈2 470에서 시작한다. 품목 세 줄을 확인한 뒤 화면 약 1.7개를 더 지나야 첫 입력칸이 나온다. 검은 고정 막대 "Fyll i uppgifter ↓"가 이를 덜어 주지만 길이 자체가 문제다.

자르거나 합칠 것:
1. **오프닝 날짜가 두 번 있다.** SV y≈1735와 y≈4450. 값은 같다. 요약 쪽은 입력칸 대신 결과 한 줄과 "Ändra" 링크로.
2. **5주/3월 13일 설명이 한 화면에 최대 다섯 번 나온다.** 요약 상자, 날짜 아래 글, 주황 상자, "Planerad produktionstid…", "Med cirka 5 veckors tillverkning…". 양식의 날짜 칸 아래 한 곳만 남긴다.
3. **운임이 견적에 있다는 말이 여섯 번 안팎 나온다.** 합계 표, 베이지 상자, 배송 선택 아래, 우편번호 아래, 보내기 위 굵은 글, 단계 1. 합계 표와 보내기 위 두 곳만 남긴다.
4. **배송/수령 선택이 두 번 있다.** 합계 표 안 링크 "Hämta nära Malmö i stället", "Osäker? Offerera båda"와 양식 버튼. 표 안 링크를 뺀다.
5. **"Alla möbler obehandlade i stället: 39 750 kr"** (EN y≈1677). 마감을 이미 고른 사람에게는 소음이다. 설정기에만 둔다.
6. **파일 버튼 네 개가 양식보다 앞에 있다.** "Beställningsblad för godkännande"만 남기고 "Skriv ut", "CAD (DXF)"는 "Fler filer"로 접는다. 결재 파일은 양식을 채운 뒤에 의미가 있으므로 **보내기 버튼 바로 위**로 옮긴다: "Need a yes first? Save the sheet for your director. / Behöver ni ett ja först? Spara bladet till er chef."
7. **"Lägg till en möbel till"** 일곱 링크(폰 세 줄, y≈1110–1210). 버튼 하나 "Lägg till en möbel"로. 상단에도 같은 링크가 있다.
8. **"Latest delivery day" 상자는 처음부터 펼쳐져 있다.** 날짜 칸은 남기되 "exactly that day"와 설명 세 줄은 날짜를 넣은 뒤에 보인다.
9. **"Production time: Faster if possible"** 은 4월 17일처럼 여유가 있으면 숨기고 빠듯할 때만 보인다.
10. **폰 보낸 뒤 화면** (2 735 px): 도면 버튼과 "Ladda ner en kopia"가 위아래로 중복된다. "När leveransen kommer"는 접는다. "Era val"에서 "(standard)" 항목은 "나머지는 표준" 한 줄로 줄인다.
11. **폰 설정기** (`config-390-sv`): 수량 조절과 "Lägg till i beställning"이 하단 고정 막대와 본문 끝(y≈2 480–2 550)에 중복된다. "Set" 설명 여섯 줄(y≈1 440–1 555)은 접는다.

**양식 순서.** 날짜가 이 사람의 첫 질문인데 데스크톱에서도 y≈1 860에야 나온다. 제안: 언제 → 어디로/어떻게 들이나 → 벤치 용도 → 누가/청구 → 보내기.

---

## 4. 접근성과 가독성

- **겹침 (결함):** 조직번호 칸 아래 테두리가 도움말을 관통한다. EN y≈340, SV y≈2738. 두 언어, 두 폭 모두. 2위 참고.
- **회색 작은 글씨:** 측정한 대비는 약 5.1–5.5:1로 WCAG AA(4.5:1)는 넘는다. 문제는 색보다 **크기와 위계**다. 벤치 하중, 문 폭 결과, 연락처 없음이 모두 12–13px 정도의 회색이다. 이 세 가지는 본문 크기와 검정으로 올린다.
- **선택지 버튼 테두리:** 측정 대비 약 1.27:1(#e4e4e4). "E-invoice (Peppol)", "Private", "Carried indoors"가 버튼으로 잘 안 보인다. 버튼임을 알리는 테두리는 3:1 이상이 안전하다. 입력칸 테두리(약 3.45:1)와 같은 색을 쓰면 된다.
- **선택 표시가 색 반전뿐:** 선택된 검은 버튼이 "눌러야 할 버튼"인지 "이미 고른 값"인지 헷갈린다. 특히 "PDF by email"이 그렇다. ✓ 표시를 붙인다. `aria-pressed`는 이미 있다(코드 확인).
- **누르는 영역:** 체크박스 네모가 약 13px. 폰의 텍스트 링크 "Ändra i 3D"와 "Ta bort"는 간격이 약 18px이고, 삭제가 수정 바로 옆에 있다. 떨어뜨리거나 삭제 후 되돌리기를 둔다. 수량 "− 6 +"는 높이 약 36px로 폰 권장 44px보다 작다.
- **오른쪽 정렬 문단:** 무게와 하중 글(EN y≈1925–2001, SV y≈1860–1985)은 여러 줄인데 오른쪽 정렬이고, 링크가 있는 줄만 간격이 벌어져 한 문장이 둘로 보인다. 왼쪽 정렬로.
- **링크가 섞인 문단의 줄 간격**이 들쭉날쭉하다. `sent-1280-en` y≈455–575, `sent-390-sv` y≈415–650, 품목의 "(position number, room or name)".
- **버튼과 설명이 붙어 있다.** "Order sheet for approval" 바로 아래 설명이 버튼 테두리에 닿아 있다(EN y≈2125, SV y≈2130).
- **날짜 형식:** 스웨덴어 화면에도 "04/17/2027", "mm/dd/yyyy"로 나온다. 브라우저 언어를 따르는 기본 날짜 칸이라 테스트 환경 탓일 가능성이 크다. 그래도 칸 아래에 "lördag 17 april 2027"을 글로 되풀이하면 오해가 없다.
- **폰 설정기 그림 위 겹침:** `config-390-sv` y≈320–375에서 "Ritning (SVG)", "CAD (DXF)" 버튼이 포디움 아랫부분을 가리고, CAD 버튼은 어긋난 채 다음 줄로 넘어간다. 폰에서는 접힌 "Ritningar"로 옮긴다.
- **`sent-1280-en` 배치:** 상단 가로선이 x≈760에서 끊기고 오른쪽 절반이 비어 덜 만든 화면처럼 보인다. 선을 끝까지 긋고 빈 자리에 날짜와 "The quote will answer"를 둔다.
- **스웨덴어 호칭:** "innan **jag** godkänner"(ytprov)와 나머지 "ni"가 섞여 있다. "innan vi godkänner"로 통일한다.
- **부가세 기준:** 첫 화면 예시는 "5 313 kr **incl. VAT**", 설정기와 주문은 "**excl. VAT**"다. 조직 구매자는 다른 가격표로 느낀다. 첫 화면에 둘 다 쓴다.

캡처 때문에 생긴 것으로 보여 문제로 세지 않은 것: 전체 페이지 캡처에서 고정 막대가 "Golvpodium"과 "Vanliga mått"를 덮은 모습.

---

## 5. 이미 좋고 건드리면 안 되는 것

1. **모르는 것을 모른다고 말하는 태도.** "Not load tested yet", "Turning room and the height of the opening are not checked", "For objects only. Not a stage or a step". 기술자는 이런 문장을 믿는다. 위 수정은 문장을 옮기고 키우자는 것이지 부드럽게 바꾸자는 것이 아니다.
2. **보내기 전에 결재용 파일을 뽑을 수 있다.** "Order sheet for approval (with drawings)"는 가격, 도면, 조건, 날짜를 한 파일로 준다. 관장 결재 과정과 정확히 맞는다. 위치만 바꾼다.
3. **구속되지 않는 요청과 스스로 되돌리는 길.** "Sending the request does not bind you to buy", "Something wrong? Change the request", "Withdraw the request / No quote is written and nothing is owed". 전화 없이 고치고 취소할 수 있다. 공공기관 번호 인식, PO 번호가 견적과 청구서로 이어지는 점도 같은 이유로 유지한다.

---

## 먼저 할 순서

1. 겹침 수정, "REQUEST RECEIVED", 참조 칸 문구 (합쳐서 1시간 안팎)
2. 공공기관 번호 → E-invoice 자동 전환
3. 오프닝 날짜 → 받을 날 버튼, 보낸 뒤 날짜 문구
4. 벤치 용도 선택
5. 견적이 필요한 날, 늦어질 때의 선택

운영자가 값을 정해야 끝나는 것: 실제 답변 시간, 지연 시 조건, 팔레트 치수와 하역 방식, 회사 정보.
