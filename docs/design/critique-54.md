# Sockel 비평 54: 말뫼 소형 갤러리 대표(유한회사)의 눈으로

- 조건: 포디움 5, 디스플레이 라이저 3, 벤치 1. 오프닝 2027-03-13. 인보이스 결제, 가격에 민감, 나중에 아트페어에도 사용. 주문은 노트북, 확인은 휴대폰.
- 위치는 원본 캡처의 대략적인 y(px)입니다. 소스를 본 내용은 "(코드 확인)"으로 표시했습니다.
- 시간은 개발자 1명의 작업 추정치입니다.
- 답변 페이지 캡처는 **아무 답도 고르지 않은 상태**입니다. 답을 고른 뒤와 보낸 뒤의 화면은 코드로만 확인했고 눈으로 보지 못했습니다.
- 답변 캡처의 합계(28 450 kr)와 주문 캡처의 소계(35 450 kr)는 서로 다른 예시 데이터로 보입니다. 금액 차이 자체를 버그로 세지 않았습니다.

---

## 1. 가장 해로운 문제 8개 (순위순)

### 1위. 답변 페이지에 금액만 있고 "무엇을" 승인하는지가 없다 [답변 페이지]
- **어디:** answer-1280-en.png y 524–628, answer-390-sv.png y 444–588.
- **왜 멈추나:** 보이는 것은 견적 번호, 합계, 유효일, 수거 시 합계뿐입니다. 가구 목록, 운임, 완성일, 지급 기한이 없습니다. 페이지는 "Have the quote and its drawings in front of you"(y 320)라며 대조를 고객에게 떠넘깁니다. 휴대폰에서는 견적 파일과 이 페이지를 오가야 합니다. 주문 때 본 금액과 합계가 다르면 이유를 알 수 없어 메일을 씁니다. 3월 13일에 맞는지도 이 화면에서는 알 수 없습니다.
- **원인 (코드 확인):** 견적 링크가 번호, 합계, 수거 합계, 유효일, VAT 표시, 언어만 싣습니다. 완성일과 지급 일수는 견적서에 이미 필수로 입력되는데 링크에 넣지 않을 뿐입니다. 또 견적서 HTML에는 도면이 들어 있지 않은데, 문구는 "the drawings in the quote"라고 합니다. 도면이 어디 있는지도 써야 합니다.
- **고칠 것 (5–6시간):** 링크에 품목(수량, 종류, 치수), 운임, 완성일, 지급 일수를 추가하고 베이지 상자를 요약표로 바꿉니다. 값이 없는 줄은 추정하지 말고 숨깁니다. 이름과 주소는 링크에 넣지 않습니다.
- **문구:**
  - EN: "You are answering for: 5 × Podium 350 × 350 × 1100 mm · 3 × Display riser 300 × 300 × 100 mm · 1 × Bench 1200 × 400 × 450 mm. Freight: {amount from the quote}. Ready from the workshop: {date from the quote}. Payment: {days from the quote} days after the invoice. Something differs from the quote? Choose "Ask for a change first"."
  - SV: "Svaret gäller: 5 × Podium 350 × 350 × 1100 mm · 3 × Displaybrygga 300 × 300 × 100 mm · 1 × Bänk 1200 × 400 × 450 mm. Frakt: {belopp från offerten}. Klart från verkstaden: {datum från offerten}. Betalning: {dagar från offerten} dagar efter fakturan. Stämmer något inte med offerten? Välj "Be om en ändring först"."

### 2위. 승인한 뒤 접수됐다는 증거가 없고, 휴대폰에서는 답한 적이 없는 것처럼 보인다 [답변 페이지]
- **어디:** answer-1280-en.png y 1284–1336(보내기 버튼, 뒤에 일어날 일에 대한 설명 없음), answer-390-sv.png y 1296–1347. 보낸 뒤 화면은 코드 확인.
- **왜 멈추나:** 승인은 주문이며, 그녀에게는 수만 크로나짜리 약속입니다. 그런데 보낸 뒤 나오는 문구는 "No automatic e-mail confirms this answer. Save the copy below."이고 사본은 .txt 파일입니다. 이어지는 문장은 "The next message says when the pieces are ready"이므로, 완성될 때까지 아무 연락도 없다고 읽힙니다. 답은 그 브라우저 탭에만 저장됩니다(코드 확인). 휴대폰에서 같은 링크를 열면 빈 양식이 다시 뜹니다. "제 승인 받으셨나요?"라는 메일이 거의 확실히 나갑니다.
- **함께 고칠 모순 (코드 확인):** 승인 전에는 "An approval is an order … changes after that can cost"라고 하고, 승인 후에는 "Answer again … replaces the one you sent"라고 합니다. 주문을 공짜로 되돌릴 수 있다는 뜻으로 읽힙니다.
- **고칠 것 (3–4시간):** ① 승인 양식에 서면 접수 확인을 요청하는 선택 칸을 넣고, 판매자 쪽 기록에도 표시합니다. 회신 시점은 약속하지 않습니다. ② 견적 번호, 답, 날짜, 합계를 담아 다른 기기에서도 읽기 전용으로 열리는 "답변 링크"를 줍니다. 상태 표시가 아니라 사본이라고 밝힙니다. ③ 승인 뒤에는 "Answer again"의 문구를 바꿉니다.
- **문구:**
  - 선택 칸 EN: "Send me a written note that my answer has been read (optional)" / SV: "Skicka en skriftlig bekräftelse när svaret har lästs (valfritt)"
  - 링크 EN: "Copy a link to this answer. It opens on your phone and shows what you sent, not how far the order has come." / SV: "Kopiera en länk till svaret. Den går att öppna i mobilen och visar vad ni skickade, inte hur långt beställningen har kommit."
  - 승인 뒤 EN: "Approved by mistake, or something changed? Send a new answer. If production has started, a change can cost; you get the price before you decide." / SV: "Godkänt av misstag, eller har något ändrats? Skicka ett nytt svar. Om tillverkningen har börjat kan en ändring kosta; ni får priset innan ni bestämmer er."

### 3위. "Approve, but leave something out"은 승인이 아니고, 뺄 것을 고를 수도 없다 [답변 페이지]
- **어디:** answer-1280-en.png y 747–791, answer-390-sv.png y 707–768. 같은 문제가 "Ask for a change first"(y 817–861 / 794–855)에도 있습니다.
- **왜 멈추나:** 제목은 "Approve"인데 설명은 "Nothing is ordered until that quote is approved"입니다. 급한 사람은 제목만 읽고 주문했다고 믿은 채 1월을 흘려보냅니다. 가격에 민감한 그녀는 "라이저를 빼면 얼마인지"를 보고 싶은데, 고르면 빈 글상자 하나만 나옵니다(코드 확인). 모든 옵션을 고르거나 뺄 수 있다는 사업 목표가 가장 중요한 순간에 깨집니다. 스웨덴어 "Godkänn, men utan något"은 "아무것도 없이 승인"처럼 어색하게 읽힙니다.
- **고칠 것 (4–5시간, 1위의 품목 링크를 먼저 만들어야 함):** 이름에서 "Approve"를 뺍니다. 고르면 품목별 수량 조절(5 → 4)과 견적에 든 유료 추가 항목의 체크박스를 보여 줍니다. 글상자는 선택으로 내립니다. "수정 견적이 필요한 날"도 선택 칸으로 넣습니다. 주문 페이지의 "Quote wanted by"와 같은 방식입니다. 새 합계는 계산해서 보여 주지 말고 수정 견적이 답하게 합니다.
- **문구:**
  - 제목 EN: "Leave something out, then decide" / SV: "Ta bort något först, bestäm sedan"
  - 설명 EN: "This is not an approval yet. Choose what to remove; a revised quote gives the new total." / SV: "Det här är inte ett godkännande ännu. Välj vad som ska tas bort; en reviderad offert anger den nya summan."
  - 날짜 EN: "Revised quote wanted by (optional). This is your wish, not a promised day." / SV: "Reviderad offert önskas senast (valfritt). Det är ett önskemål, inget utlovat datum."

### 4위. 배송/수거 선택과 "승인 = 주문"이라는 조건이 고르기 전에는 보이지 않는다 [답변 페이지]
- **어디:** answer-1280-en.png y 586–606("You choose below when you approve"), y 694–713, 빈자리 y 934–1284. answer-390-sv.png y 526–575, 655–675.
- **왜 멈추나:** 상자는 "아래에서 고르라"고 하는데 아래에 그런 칸이 없습니다. 수거하면 1 200 kr(VAT 별도)을 아끼므로 그녀가 가장 먼저 찾을 선택입니다. 승인을 골라도 이 칸은 바로 밑이 아니라 이름, 이메일, 회사 칸 **뒤에** 나타납니다(코드 확인). 승인이 구속력 있는 주문이라는 문장, 권한 확인 체크, 인보이스 참조번호도 그때 처음 나옵니다. "Everything as quoted."만 보고 누른 사람은 예상보다 무거운 조건을 뒤늦게 만납니다.
- **고칠 것 (2시간):** 승인 라디오 바로 아래에 배송/수거를 펼칩니다. 승인 설명에 "주문"이라는 말을 넣습니다. 합계 상자의 두 금액은 나란히 두 줄로 만들고 차액을 적습니다.
- **문구:**
  - 승인 설명 EN: "This is your order, as quoted. You pick delivery or collection in the next step. The invoice comes afterwards." / SV: "Det här är er beställning, enligt offerten. Ni väljer leverans eller hämtning i nästa steg. Fakturan kommer efteråt."
  - 합계 상자 EN: "With delivery: 28 450 kr excl. VAT. If you collect near Malmö: 27 250 kr excl. VAT (1 200 kr less). Choose "Approve" to pick one." / SV: "Med leverans: 28 450 kr exkl. moms. Om ni hämtar nära Malmö: 27 250 kr exkl. moms (1 200 kr mindre). Välj "Godkänn" för att välja en av dem."

### 5위. 날짜 안내가 서로 어긋나서, 그대로 따르면 늦을 수 있다
- **어디:** order-1280-en.png 왼쪽 y 1860–1877, 오른쪽 y 2131(3월 5일까지 수령), y 2339, y 2536–2574. sent-1280-en.png y 740–780. answer-1280-en.png y 546–566(견적 유효일 2027-01-20).
- **왜 멈추나:** 그녀는 "3월 5일까지 받아야 한다"고 적었습니다. 화면은 "The pieces leave the workshop by 5 March 2027 if the drawings are approved by 29 January 2027"라고 답합니다. 출고일이 마지막 수령일과 같아 운송일이 0일입니다. 바로 뒤에 "approve earlier than that day"가 붙어 있어 29일은 쓸모없는 기준인데도 가장 눈에 띕니다. 왼쪽은 "by 29 January", 오른쪽과 전송 후 화면은 "before 29 January"입니다. 답변 페이지에서는 1월 20일이 유일한 날짜이고 오프닝과의 관계는 설명이 없습니다. 결국 "그래서 언제까지 답하면 되나요?"라고 묻게 됩니다.
- **고칠 것 (2–3시간):** 문장을 하나로 통일하고 왼쪽, 오른쪽, 전송 후 화면에 똑같이 씁니다. 운송일을 모른다는 사실을 앞에 둡니다. 답변 페이지에는 견적의 완성일과 고객이 적은 수령일을 함께 보여 줍니다.
- **문구:**
  - EN: "29 January is too late if the pieces are delivered: they would leave the workshop on 5 March, your last receiving day. The quote gives the carrier's days and the day you must approve by. Collecting near Malmö needs no carrier days."
  - SV: "Den 29 januari är för sent vid leverans: möblerna skulle lämna verkstaden den 5 mars, er sista dag att ta emot. Offerten anger transportörens dagar och vilken dag ni senast måste godkänna. Hämtning nära Malmö kräver inga transportdagar."
  - 전제: 견적서에 "승인 마감일" 줄을 새로 넣어야 이 문구가 사실이 됩니다. 넣지 않는다면 "and the day you must approve by" / "och vilken dag ni senast måste godkänna"를 빼십시오.

### 6위. 벤치 용도의 기본값이 "Not decided"라서, 앉아도 되는지 묻지도 답하지도 않은 채 끝난다
- **어디:** order-1280-en.png y 2757–2844, order-390-sv.png y 약 5350–5510. 전송 후 "The quote will answer"는 sent-1280-en.png y 1514–1542.
- **왜 멈추나:** 갤러리 벤치는 십중팔구 관람객이 앉습니다. 기본값을 그대로 두면 "Left open, the quote does not answer for seating."이 됩니다. 이 중요한 말이 회색 작은 글씨입니다. 전송 후 화면은 견적이 답할 것으로 운임만 적고, 벤치가 미정이라는 사실은 어디에도 없습니다. 견적을 받고서야 "앉아도 되나요?"라는 메일을 씁니다.
- **고칠 것 (1–2시간):** 벤치가 있으면 미리 고르지 않은 상태로 두고 하나를 고르게 합니다. "Not decided"는 남기되 뜻을 "두 경우 모두 답해 달라"로 바꿉니다. 전송 후 "Your choices"와 "The quote will answer"에도 표시합니다. 하중 수치는 쓰지 않습니다.
- **문구:**
  - 선택지 EN: "Not sure: answer for seating too" / SV: "Osäker: svara även om sittplats"
  - 설명 EN: "The bench is not load tested yet. The quote says yes or no to visitors sitting on it before you approve anything. The answer can be no." / SV: "Bänken är inte belastningsprovad än. Offerten svarar ja eller nej på om besökare får sitta på den innan ni godkänner något. Svaret kan bli nej."

### 7위. 승인 뒤에 필요한 일(수령일 합의, 파손 신고)은 사이트가 스스로 메일로 보낸다
- **어디:** sent-1280-en.png y 1758("agree the day with you"), y 1926–1974("by replying to the quote e-mail"). sent-390-sv.png y 약 2076–2140, 2364–2484. order-1280-en.png y 3509–3546("There is no e-mail address or phone number for questions yet").
- **왜 멈추나:** 웹사이트에서 전부 끝낸다는 약속이 여기서 명시적으로 깨집니다. 오프닝 직전에 상판이 깨져 오면 견적 메일을 찾아 답장해야 합니다. 날짜를 어떻게 합의하는지도 없습니다. 전송한 뒤 질문이 생겼을 때 길은 "Change the request"뿐이고, 이것은 요청 전체를 새 요청으로 바꿉니다.
- **고칠 것 (6–8시간):** 답변 페이지와 같은 틀로 주문 번호 기반 페이지를 하나 만듭니다. 선택지는 "수령일 선택/변경 요청", "파손·하자 신고", "질문"입니다. 사진 첨부는 접수 쪽이 파일을 받을 수 있는지 먼저 확인해야 하며, 안 되면 글로 신고하고 사진은 보관하도록 안내합니다. 이 페이지를 전송 후 화면과 견적서에서 링크합니다.
- **문구:**
  - EN: "Something about your order? Choose: suggest a delivery or collection day · report damage or a fault · ask a question. Have your reference SK-… ready. Your request stays as it is."
  - SV: "Gäller det er beställning? Välj: föreslå en dag för leverans eller hämtning · anmäl en skada eller ett fel · ställ en fråga. Ha referensen SK-… till hands. Förfrågan ändras inte."
  - 파손 안내 EN: "Damage found after unpacking: report it on this page as soon as you can and keep the photos, the pieces and the packaging." / SV: "Skador som upptäcks vid uppackning: anmäl dem på den här sidan så snart som möjligt och spara foton, möbler och emballage."

### 8위. 아트페어에 다시 쓸 사람에게 그 질문을 하지 않는다
- **어디:** order-1280-en.png y 2892–2924("More choices: packing, edges, …"가 접혀 있음), y 2183–2286(운반), order-390-sv.png y 약 5540–5600.
- **왜 멈추나:** 같은 가구를 다시 옮긴다는 사실은 조립식 여부와 포장, 비용을 바꿉니다. 그런데 납작 포장은 "packing"이라는 단어 하나 뒤에 접혀 있고, 재사용 포장은 선택지에 없습니다(코드 확인: 주문 문구에서 찾지 못함). 포디움 1개가 약 19 kg, 전체 약 113 kg이라 이동은 실제 문제입니다. 메모 칸에 쓰거나 메일로 묻게 됩니다. "exact day" 설명의 페어 언급은 이번 배송 이야기일 뿐입니다.
- **고칠 것 (3시간):** 배송 구역에 한 가지 질문을 넣습니다. 기본값은 "No"이고, 고르면 견적이 답할 항목에 추가됩니다. 가격이나 가능 여부는 약속하지 않습니다.
- **문구:**
  - EN: "Will the pieces travel again, for example to a fair? No · Yes: quote packaging we can use again · Yes: also quote them flat-packed. The quote says whether it is possible and what it costs. You can still say no."
  - SV: "Ska möblerna flyttas igen, till exempel till en mässa? Nej · Ja: offerera emballage som går att använda igen · Ja: offerera dem även som platt paket. Offerten anger om det går och vad det kostar. Ni kan fortfarande tacka nej."

---

## 2. 그녀에게 필요 없는 것 (접거나 숨길 것)

1. **CAD/SVG 내려받기.** config-1280-en.png y 38, config-390-sv.png y 334–363, order-1280-en.png y 2221–2275, sent-1280-en.png y 1050–1101. 휴대폰 설정 화면에서는 첫 화면의 제품 그림까지 가립니다. "도면 파일" 하나로 접으십시오. 가구별 도면 보기는 남깁니다.
2. **공공기관용 인보이스 안내.** order-1280-en.png y 629–644, "Public sector: choose E-invoice (Peppol). A PDF is normally not accepted." 유한회사인 그녀에게는 자기 PDF 선택이 틀렸다는 말로 들립니다. "E-invoice"를 누를 때만 보이게 하십시오.
3. **같은 정보의 중복.** 오프닝 날짜 칸이 두 개(order-1280-en.png y 1825와 y 1997)이고, 교체 안내도 두 개(y 264와 y 171–205)입니다. 날짜 입력은 한 곳만 두고 다른 쪽은 결과만 보여 주십시오.
4. **"Is someone else placing the order?"와 "Order sheet for approval".** order-1280-en.png y 2073, y 2138–2185. 본인이 결정권자입니다. 하나로 합쳐 접으십시오.
5. **전송 후 화면의 중복 저장 버튼과 표준 선택 목록.** sent-1280-en.png y 484와 y 2134에 같은 .txt 내려받기가 있습니다. y 1326–1398에는 그녀가 바꾸지 않은 표준값이 나열됩니다. PDF 저장을 위에 하나만 두고, 목록은 바꾼 항목만 보여 주십시오.

---

## 3. 접근성·휴대폰 폭에서 실제로 보이는 문제

**누르는 영역이 40 px 미만**
- EN/SV 전환: 모든 화면, 높이 약 25 px(answer-390-sv.png y 26–51).
- 선택 버튼 높이 약 36 px: 인보이스 방식(order-390-sv.png y 약 3074–3110), 운반 범위(y 약 4062–4182), 벤치 용도(quoteby-390-sv.png y 507–627), 가구 종류(config-390-sv.png y 454–616).
- 수량 −/+ 와 "Ändra i 3D", "Ta bort": order-390-sv.png y 444–480. 수량 칸 높이 약 36 px이고, 글자 링크 두 개는 서로 가깝습니다. "Ta bort"를 잘못 누르기 쉽습니다.
- 그림 위 알약 버튼 "Ritning (SVG)", "CAD (DXF)": config-390-sv.png y 320–376, 높이 약 29 px.
- 슬라이드 점: landing-1280-en.png y 869, 보이는 크기 약 10 px. 실제 누르는 영역은 캡처로 확인할 수 없습니다.

**대비**
- 회색 본문(#6b6b6b)은 흰 바탕에서 약 5.3:1, #fafafa에서 약 5.1:1로 기준(4.5:1)을 통과합니다. 문제는 색보다 크기입니다. 중요한 조건이 12–13 px 회색입니다(벤치 y 2844, 운송 조건 y 1684–1759, order-1280-en.png).
- 고르지 않은 선택 버튼의 테두리(#e4e4e4)는 흰 바탕에서 약 1.3:1입니다. 버튼인지 알아보기 어렵습니다. 입력칸 테두리처럼 진하게 하십시오.

**겹침·줄바꿈·깨진 모양**
- config-390-sv.png y 318–376: 치수와 도면 버튼이 포디움 바닥을 덮어 실제 높이가 잘려 보입니다. "CAD (DXF)"는 다음 줄에 어긋난 들여쓰기로 떨어집니다.
- answer-390-sv.png y 31–48: "Tillbaka till / möblerna"가 두 줄로 꺾입니다. "Till möblerna"로 줄이십시오(EN "To the pieces").
- answer-1280-en.png y 1156–1182, answer-390-sv.png y 1167–1193: "optional/valfritt"이 이름표 옆이 아니라 다음 줄에 떨어져 별도 항목처럼 보입니다. 주문 페이지에서는 옆에 붙습니다.
- answer-1280-en.png y 1284–1336: 보내기 버튼에 회색 입체 테두리가 있습니다. 브라우저 기본 테두리가 지워지지 않은 것입니다(코드 확인). 가장 중요한 버튼이 미완성으로 보입니다.
- answer-1280-en.png y 70(x 640에서 끊김), sent-1280-en.png y 70(x 760에서 끊김): 머리글 밑줄이 화면 중간에서 끝납니다.
- sent-390-sv.png y 414–464, 520–574, 620–670: 한 문단 안에서 줄 간격이 들쭉날쭉합니다.
- order-1280-en.png y 763–779: "e-/mail"이 줄 끝에서 갈라집니다.
- 날짜가 03/13/2027(월/일/년)로 보입니다(order-390-sv.png y 약 1708). 브라우저 언어를 따르는 표시라 캡처 환경 탓일 수 있습니다. 옆에 "13 mars 2027"을 글로 써 주면 오해가 없습니다.

**순위 밖이지만 고칠 결함**
- order-1280-en.png y 690–785: 300 × 300 mm 라이저가 옆으로 긴 직사각형으로 그려집니다. 작은 그림이 고객 치수가 아니라 제품 기본 치수로 그려지기 때문입니다(코드 확인). "잘못 주문했나?" 하고 멈춥니다. 고객 치수를 넘기면 됩니다(약 1시간).

**휴대폰 길이:** 스웨덴어 주문 페이지는 6 345 px로 약 7.5화면입니다. 보내기 버튼은 y 약 6 100입니다.

---

## 4. 메일 없이 끝낼 수 있나?

**요청을 보내고, 견적을 그대로 승인하거나 거절하는 것까지는 됩니다. 승인 뒤까지 포함하면 안 됩니다.** 견적 자체가 메일로 오는 것은 전제로 두었습니다. 메일이 필요하거나 거의 확실히 나올 지점은 다음과 같습니다. (1) 파손 신고: 사이트가 직접 견적 메일에 답장하라고 합니다. (2) 배송일·수거일 합의: "agree the day with you"라고만 하고 고를 곳이 없습니다. (3) 승인이 접수됐는지 확인: 자동 확인이 없고 다른 기기에서는 볼 수 없습니다. (4) 요청을 보낸 뒤 견적이 오기 전의 단순 질문: 요청 전체를 교체하는 길뿐입니다. (5) 벤치를 "Not decided"로 둔 경우 앉아도 되는지: 견적이 답하지 않습니다. 다만 견적을 받은 뒤 "Ask for a change first"로 물을 수는 있습니다. (6) 언제까지 승인해야 3월 5일에 받는지: 견적의 운송일을 보고 스스로 계산해야 하고, 답변 페이지에는 그 정보가 없습니다. 품목 빼기, 치수 변경, 재사용 포장은 메일 없이 글상자로 요청할 수 있지만 고르는 선택지는 아닙니다.
