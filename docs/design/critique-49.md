# 비평 49: 말뫼의 작은 상업 갤러리 운영자

- 상황: 개막 2027-04-10(토), 도자와 작은 조각. 포디움 5점 + 디스플레이 라이저 3점, 33 000 kr excl. VAT. AB, PDF 청구, 수령과 배송 사이에서 미정, 휴대폰.
- 근거: `walk/before-*.png`. y는 해당 캡처의 픽셀 위치입니다. 캡처에 없는 상태는 `src`를 읽기만 해서 확인했고 **(코드)** 로 표시했습니다. 화면을 직접 눌러 보지는 않았습니다.
- 하중 수치, 운임, 답장 기한, 판매자 정보는 지어내지 않는 것을 전제로 한 제안입니다.

## 1. 중요한 문제 10가지 (심한 순)

### 1. 보낸 뒤 언제 답이 오는지 모르고, 물을 곳도 없다 [중간]
- **어디:** `sent-390` y 360 ~ 425 "No automatic e-mail comes before the quote, so keep a copy now". `order-filled-390` y 5480 "There is no e-mail address or phone number for questions yet".
- **그녀의 반응:** 3일 뒤 메일함이 비어 있으면 접수가 안 된 것인지, 스팸함에 들어간 것인지, 늦는 것인지 구별하지 못합니다. 개막일이 있으니 메일을 쓰려 하지만 주소도 없습니다. 휴대폰에서 .txt 파일은 저장해도 다시 찾기 어렵습니다.
- **고칠 것:**
  - 접수 확인 메일을 자동으로 한 통 보냅니다(요청 내용과 참조 번호만). 이것이 본 해결입니다.
  - 답장 기한을 약속하지 않는 선택 칸을 "When do you need it?"에 둡니다: **"I need the quote by (optional)"**, 도움말 **"We have no fixed reply time yet. Your date is shown on the request."**
  - 확인 메일이 생기기 전까지는 .txt 링크를 휴대폰 공유 단추로 바꿉니다: **"Send a copy to myself"**.

### 2. 초록색 "In time"이 여유 0일인 날짜를 안심시킨다 [작은]
- **어디:** `order-filled-390` y 1730 "In time, if the drawings are approved by 6 March 2027". 같은 쪽 y 4420의 주황 상자는 "This counts to the day the pieces leave the workshop"이라고 말합니다. `sent-390` y 455에도 6 March가 다시 나옵니다.
- **그녀의 오해:** 3월 6일 + 5주 = 4월 10일, 곧 개막 당일입니다. 운송, 진열, 설치가 0일입니다. 위에서 초록을 본 사람은 2 700 px 아래의 경고를 "이미 통과한 것"으로 넘깁니다. 5주 안에 부활절 연휴(3월 26 ~ 29일)도 들어 있습니다.
- **고칠 것:** "받을 수 있는 마지막 날"이 비어 있으면 초록을 쓰지 않습니다. 같은 자리에 주황으로:
  **"6 March is the last possible day to approve, with no days left for delivery or setting up. When must the pieces be with you?"** + 날짜 칸.
  그 칸을 채운 뒤에만 초록을 보입니다. 보낸 뒤 화면도 같은 말을 씁니다. 날짜는 **"Saturday 10 April 2027"** 처럼 글로 되보여 04/10의 월·일 혼동도 막습니다.

### 3. 도자기를 올려도 되는지 묻는 칸이 접힌 곳에 있다 [작은]
- **어디:** `order-filled-390` y 1820 ~ 1885의 오른쪽 정렬 회색 글 "Not load tested yet, benches included… The answer can be no". 실제 칸은 y 4800의 "More choices" 안입니다.
- **그녀의 반응:** 가장 먼저 묻고 싶은 것이 "내 작품을 올려도 되나"입니다. 지금은 작은 글을 놓치거나, 읽고 불안해져서 메일을 쓰려 합니다. 주문에 없는 벤치 이야기는 잡음입니다.
- **고칠 것:** 칸을 "More choices"에서 꺼내 "When do you need it?" 앞에 둡니다(배송·수령과 무관하게 보임).
  - 제목 **"What will stand on the pieces?"**
  - 칸 **"Heaviest object, kg (optional)"**, **"Which piece is it for? (optional)"**
  - 도움말 **"Our pieces are not load tested yet. Give the weight and the quote says yes, no, or what to change."**
  - 이미 있는 "맞지 않으면 어떻게 할지" 선택(코드)은 무게를 적었을 때 그 밑에 둡니다. 위쪽의 회색 줄은 이 칸으로 가는 한 줄 **"Showing something heavy? Tell us the weight"** 로 줄입니다.

### 4. 답하는 쪽이 무엇을 승인하는지 보여 주지 않는다 [중간]
- **어디:** `answer-390` y 230 "Have the quote and its drawings in front of you", y 460 ~ 600 합계 상자, y 670 ~ 760 답 두 개.
- **그녀의 반응:** 휴대폰 하나로는 견적서를 "앞에 두고" 볼 수 없어 메일과 탭을 오갑니다. 합계만 있고 품목, 운임, 인도 날짜가 없습니다. 두 합계의 차이 2 500 kr이 운임이라는 말도 없습니다. "Approve, but leave something out"은 이름과 달리 아무것도 승인하지 않으므로, 승인한 줄 알고 기다리다 날짜를 놓칠 수 있습니다.
- **고칠 것:**
  - 합계 상자를 품목과 날짜까지 넓힙니다: **"8 pieces: 3 × Podium 400 × 400 × 1000 …"**, **"With delivery / If you collect"** 두 줄, **"Ready: [date in the quote]"**. 값은 견적 링크에 실어야 합니다.
  - 답 이름을 **"Leave something out (new quote first)"** 로 바꿉니다.
  - 승인 밑의 설명은 두 합계가 있을 때 **"Next you choose delivery or collection."** 으로 바꿉니다. 그 선택은 승인을 누른 뒤에 나옵니다(코드).
  - Valid until은 **"20 January 2027"** 로 씁니다.

### 5. 밴이냐 배송이냐를 정할 정보가, 수령을 고른 뒤에야 나온다 [작은]
- **어디:** `order-filled-390` y 1405 ~ 1445 운임 줄에는 "Collect near Malmö instead"만 있습니다. y 3343의 세 단추는 "Delivery"가 이미 골라져 있습니다. 치수 줄은 수령일 때만 나옵니다(코드).
- **그녀의 반응:** "내 밴에 들어가나?"를 배송 상태에서는 알 수 없습니다. "Not sure: quote both"가 정확히 그녀의 답이지만, 합계 옆에서는 그 답이 보이지 않습니다. 기본값을 그대로 보내면 견적에 한 합계만 와서 다시 물어야 합니다.
- **고칠 것:**
  - 운임 줄 밑에 링크 둘: **"Collect near Malmö: no freight"**, **"Not sure? Quote both"**.
  - 배송 상태에서도 무게 줄에 치수를 붙입니다: **"For a van: 8 pieces, about 115 kg in total. Largest 500 × 500 × 900 mm, tallest 1000 mm, heaviest about 24 kg."** 모두 이미 계산되는 값입니다. "밴에 들어갑니다"라는 단정은 하지 않습니다.

### 6. 수령 + PDF 청구면 회사 주소를 어디에서도 묻지 않는다 [작은]
- **어디:** `order-filled-390` y 2740 ~ 2950의 청구 묶음에는 메일 주소만 있습니다. 배송 주소는 수령을 고르면 빈 값으로 보내집니다(코드).
- **왜 문제인가:** 청구서에는 구매자의 이름과 주소가 필요합니다. 수령으로 바꾸는 순간 관리자가 주소를 메일로 물어야 합니다. 배송이어도 갤러리 문 앞 주소와 회사의 등록 주소가 다를 수 있습니다.
- **고칠 것:** 단체이고 PDF일 때 **"Company address for the invoice"** 를 둡니다. 배송이면 **"Same as the delivery address"** 를 기본으로 체크해 칸을 숨기고, 수령이면 칸을 바로 보입니다. 보낸 뒤 화면과 기록에도 한 줄을 더합니다.

### 7. 언제 내는지가 화면마다 다르게 들린다 [작은]
- **어디:** `sent-390` y 300 "nothing is charged, before you approve them"은 승인하면 바로 청구된다는 말로 읽힙니다. `order-filled-390` y 5200의 세 번째 줄은 "We build, hand over and then send the invoice"입니다. 지급 설명은 y 2272의 접힌 "Terms"에만 있습니다.
- **그녀의 반응:** 예산이 빠듯한 회사는 "선금이 있나, 며칠 안에 내나"를 묻습니다.
- **고칠 것:** 합계 표 바로 밑과 보낸 뒤 첫 문단에 같은 한 줄을 씁니다: **"You pay by invoice after you have the pieces. The quote states how many days you have."** 접힌 Terms에 이미 있는 내용입니다. 보낸 뒤 문단은 **"Nothing is built before you approve."** 로 줄입니다.

### 8. 휴대폰 구성기의 첫 화면에 크기를 바꾸는 곳이 없다 [중간]
- **어디:** `config-390` 전체. 3D와 파일 단추가 y 0 ~ 387, 품목 단추 일곱 개가 y 454 ~ 616, 붙은 막대가 y 727부터입니다. 파일 단추(y 320)가 포디움의 밑동을 가립니다.
- **그녀의 오해:** 보이는 행동은 "Add to order"뿐이라, 400 × 400 × 1000이 정해진 상품인 줄 알 수 있습니다. 맞춤 가구를 처음 사는 사람에게 "Drawing (SVG)", "CAD (DXF)"가 치수보다 먼저 보입니다.
- **고칠 것:**
  - 휴대폰에서는 파일 단추를 구성기 맨 아래의 접힌 **"Drawings and files"** 로 옮깁니다.
  - 품목 단추를 한 줄 **"Podium · Change type"** 으로 접습니다. 이렇게 얻는 약 160 px로 "Common sizes"가 첫 화면에 올라옵니다.
  - 제목 밑을 **"Pick a common size or set your own."** 으로 시작합니다.

### 9. 휴대폰 주문 화면에서 자기 칸까지 2 360 px를 지나야 한다 [중간]
- **어디:** `order-filled-390` y 1500 ~ 2280. 날짜, 무게, 하중, 임시값 상자, 파일 단추 셋, 접힌 파일 묶음, 접힌 조건이 이어집니다. 양식은 y 2358에서 시작하고 전체 길이는 5 611 px입니다.
- **그녀의 반응:** "Order sheet for approval", "Print or save as PDF", "All drawings for CAD"를 끝내야 할 일로 읽습니다. 직접 결정하는 사람이라 승인용 종이는 필요 없습니다. 검은 막대의 "Fill in your details"가 이를 일부 덜어 줍니다.
- **고칠 것:** 휴대폰에서는 파일 관련 단추 넷을 접힌 한 줄 **"Files: order sheet, PDF, drawings (optional)"** 로 묶습니다. "Indicative prices…" 상자(y 1912)는 운임 줄과 단추 위의 문장이 이미 말하므로 뺍니다. 약 250 px가 줄어듭니다.

### 10. 예산을 줄이는 길이 한 줄로 묻혀 있고, 첫 화면의 값은 그녀의 값이 아니다 [작은]
- **어디:** `order-390` y 1490 "All pieces unfinished instead: 29 400 kr excl. VAT. Change". `landing-390` y 485 "Paying yourself? A plinth 300 × 300 × 900 mm is 5 313 kr incl. VAT".
- **그녀의 오해:**
  - 3 600 kr을 아끼는 길인데 "unfinished"가 덜 만든 것인지, 칠하지 않은 것인지 모릅니다. "Change"는 무엇을 바꾸는지 말하지 않고, 누르면 여덟 점이 모두 바뀝니다.
  - 첫 화면의 유일한 값은 개인용, 부가세 포함, 무도장 기준입니다(코드). 구성기의 300 × 300 × 1000 = 4 800 kr과 견줄 수 없습니다. 휴대폰 첫 화면에는 라이저를 판다는 말도 없습니다.
- **고칠 것:**
  - 주문 화면: **"Save 3 600 kr: all pieces in raw birch, which you oil or paint yourself."** + 단추 **"Use raw birch for all"**.
  - 첫 화면: **"Companies: a podium 400 × 400 × 1000 mm in oiled birch is 5 250 kr excl. VAT →"** 를 개인용 줄 위에 둡니다. 소개 글은 **"Podiums, risers, benches, cabinets and tables…"** 로 바꿉니다.

## 2. 그녀에게 필요 없어서 숨기거나 접거나 뺄 것 3가지
1. **CAD(DXF)와 SVG 단추.** 구성기 위쪽, 주문 화면, 보낸 뒤 화면(`sent-390` y 814 ~ 908과 품목마다의 링크)에 되풀이됩니다. 휴대폰에서는 접힌 "Files" 한 곳에만 둡니다. 설계자에게 필요하므로 없애지는 않습니다.
2. **두 번 묻는 날짜와 세 번 말하는 5주.** `order-filled-390` y 1695의 날짜 칸과 y 4062의 칸은 같은 값입니다. 휴대폰에서는 위쪽을 판정 한 줄과 "Change date" 링크로 줄입니다. y 4550의 "Planned production time is about 5 weeks"는 바로 밑 단추가 같은 말을 하므로 뺍니다.
3. **보낸 뒤의 "When the delivery arrives"** (`sent-390` y 1725 ~ 1990). 두 달 뒤의 일이고, 수령할 수도 있습니다. 접힌 한 줄로 두고, 본문은 견적서나 인도 때의 메일에 둡니다. 보낸 뒤 화면의 .txt 내려받기도 위(y 416)와 아래(y 2131) 중 하나면 됩니다.

## 3. 잘 되고 있어 건드리지 말 것 3가지
1. **"Not sure: quote both"** (`order-filled-390` y 3343)와 답하는 쪽의 두 합계. 미정인 사람이 메일 없이 결정을 미룰 수 있습니다. 5번은 이 단추를 더 잘 보이게 하자는 것이지 바꾸자는 것이 아닙니다.
2. **보내기 단추 바로 위의 묶음** (`order-filled-390` y 5030 ~ 5310): "Sending the request does not bind you to buy", 세 단계, 합계와 운임의 시점. 처음 주문하는 사람의 두려움을 누르기 직전에 풉니다.
3. **PDF 청구의 기본값과 "같은 메일" 체크, 그리고 합계 표.** 그녀는 청구 방식을 건드리지 않아도 됩니다. excl. VAT가 먼저이고 VAT와 incl.이 따로 보이며, 운임이 빠졌다는 말이 합계의 이름 안에 있습니다. 6번의 주소만 더하면 됩니다.

## 4. 메일 없이 끝낼 수 있는가
**요청을 보내는 것까지는 가능합니다.** 필수 칸이 적고, 미정인 선택은 견적으로 넘길 수 있고, 승인도 사이트에서 됩니다. **주문을 끝내는 것까지는 아직 아닙니다.** 남은 단 하나의 막힘은 1번, 곧 "보내기"와 "견적 도착" 사이의 침묵입니다. 확인 메일도, 답이 올 날도, 물을 주소도 없어서 개막일이 정해진 사람은 며칠 뒤 연락할 길을 찾거나 다른 곳에 주문합니다. 자동 확인 메일과 "I need the quote by" 칸은 지금 만들 수 있습니다. "보통 며칠 안에 견적을 보냅니다"는 운영자만 정할 수 있는 값이므로 정해질 때까지 비워 둡니다. 2번(여유 0일)과 6번(회사 주소)은 막힘은 아니지만, 고치지 않으면 견적 뒤에 메일이 한 번 더 오가게 됩니다.
