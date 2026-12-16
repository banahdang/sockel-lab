# Sockel – 견적 회신 시뮬레이션 (konsthall, 포디움 6개)

상태: 시뮬레이션 초안. 실제로 아무것도 발송되지 않음. [ ] 안은 발송 전 채울 자리표시자.

## YJ에게 먼저 읽을 메모 (이메일 밖)

1. **일정 계산이 브리프와 다름 – 확인 필요.** 브리프는 "5주 리드타임, 2월 5일(금) 도면 승인 → 3월 13일 오프닝, 1주 여유"라고 했지만, 2월 5일 + 5주 = **3월 12일(금)**, 즉 오프닝 하루 전 납품이라 여유가 없음. 1주 여유(3월 5일경 납품)를 두려면 승인 기한은 **1월 29일(금)**. 이메일에는 1월 29일을 썼음. 2월 5일을 고수하려면 "1주 여유" 문구를 빼고 "오프닝 직전 납품"으로 바꿔야 함. (날짜 요일 확인: 2027-01-29 금, 2027-02-05 금, 2027-03-13 토.)
2. **e-faktura via Peppol은 가정.** YJ가 Peppol 접속 가능한 e-인보이스 서비스(회계 프로그램 또는 Peppol 액세스 포인트)에 등록해야 실제로 가능함. 등록 전에는 이 문장을 보내면 안 됨.
3. **리드타임 5주는 자리표시자.** 계약 공방과 확인 전까지 "normalt cirka fem veckor … bekräftas i orderbekräftelsen" 표현 유지.
4. **20 % 할인 적용 범위:** 이메일에서는 포디움에만 적용하고 배송비 [FRAKT, kr]는 별도로 표기함. 배송비에도 할인을 줄지는 YJ 결정.
5. **하중:** 시험하지 않았으므로 어떤 수치도, "35 kg 괜찮다"는 암시도 넣지 않음. 보강(내부 리브/두꺼운 상판)은 "도면 단계에서 논의 가능"으로만 제시하고, 보강해도 시험값이 생기는 건 아니라고 명시함.
6. 26 080 × 1,25 = 32 600 (우연히 할인 전 합계와 같음). 혼동을 피하려고 inkl. moms 금액은 이메일에서 뺐고 "moms 25 % tillkommer"만 적음.

---

## A. 가정한 고객 회신 (스웨덴어)

```
Ämne: Sv: Podier i björkplywood, måttbeställda – pilot för [KONSTHALL]

Hej [NAMN],

Tack, det kommer lägligt. Vi öppnar en utställning lördag 13 mars 2027 och behöver
4 podier 400×400×1000 mm och 2 podier 600×600×800 mm, klar olja.
1. Kommer de monterade?
2. Hur mycket tål de? Ett av verken är en brons på ca 35 kg.
3. Kan ni leverera till konsthallen här i Malmö, och vad kostar det?
4. Vad blir totalen med pilotrabatten?
5. Kan ni skicka e-faktura? Det är krav hos oss.

Hälsningar
[FÖRNAMN], utställningstekniker, [KONSTHALL]
```

---

## B-1. V1 – 질문 순서대로 먼저 답하기 (스웨덴어)

```
Ämne: Sv: Offert – 6 podier till utställningen 13 mars

Hej [FÖRNAMN],

Tack för svaret. Här kommer svar i samma ordning som dina frågor.

1. Ja, de levereras monterade. Podierna byggs som en låda, öppen i botten,
   med stumfogar och dolda förbindningar (Festool Domino).

2. Podierna är inte belastningsprovade än, så jag ger ingen siffra på vad de
   tål. Skicka gärna bronsens vikt och hur den står: fötter, bottenplatta,
   och hur stor yta som tar mot skivan. För det verket kan vi i ritningsskedet
   titta på en invändig regel eller en tjockare toppskiva. Det ger ändå inget
   provat värde, så beslutet om bronsen ska stå på podiet ligger hos er.

3. Ja. Inom Skåne levererar vi själva, direkt till konsthallen.
   Frakt: [FRAKT, kr] exkl. moms.

4. Se priserna nedan: 26 080 kr exkl. moms efter pilotrabatten, plus frakt.
   Pilotvillkoret är att vi får fotografera podierna i rummet och publicera
   bilderna. Konstverk visar vi bara med konstnärens och konsthallens samtycke.

5. E-faktura via Peppol går bra; skicka ert Peppol-ID eller GLN och er referens.

Tid: leveranstiden är normalt cirka fem veckor från godkända ritningar,
bekräftas i orderbekräftelsen. För att ha en veckas marginal före öppningen
behöver ritningarna då vara godkända senast fredag 29 januari.

Pris, alla i 18 mm björkplywood BB/BB, klar olja, monterade:
  4 st podium 400×400×1000 mm à 5 250 kr      21 000 kr
  2 st podium 600×600×800 mm à 5 800 kr       11 600 kr
  Summa                                       32 600 kr
  Pilotrabatt 20 %                            −6 520 kr
  Totalt exkl. moms                           26 080 kr
  Frakt inom Skåne                            [FRAKT, kr]
  Moms 25 % tillkommer.
Vikt ca 20 kg (400×400×1000) och ca 27 kg (600×600×800) per podium.

Vi skickar ritningar med alla mått. Inget byggs förrän du har godkänt dem,
och fakturan kommer efter godkännandet.
Betalningsvillkor: [BETALNINGSVILLKOR]. Offerten gäller t.o.m. [GILTIG T.O.M.].

Vänliga hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

### V1 – English

```
Subject: Re: Quote – 6 plinths for the exhibition on 13 March

Hi [FIRST NAME],

Thanks for your reply. Answers in the order you asked.

1. Yes, they are delivered assembled. Each podium is a box, open at the base,
   with butt joints and concealed fixings (Festool Domino).

2. The podiums have not been load-tested yet, so I won't give a figure for
   what they carry. Please send the bronze's weight and how it stands: feet,
   base plate, and how large an area meets the top. For that piece we can look
   at an internal rib or a thicker top at the drawing stage. That still gives
   no tested value, so the decision to place the bronze on it stays with you.

3. Yes. Within Skåne we deliver ourselves, directly to the kunsthall.
   Delivery: [FRAKT, kr] ex VAT.

4. See prices below: 26,080 kr ex VAT after the pilot discount, plus delivery.
   The pilot condition is that we may photograph the podiums in the room and
   publish the photos. Artworks are only shown with the artist's and the
   kunsthall's consent.

5. E-invoice via Peppol is fine; send your Peppol ID or GLN and your reference.

Timing: lead time is normally about five weeks from approved drawings,
confirmed in the order confirmation. For a week's margin before the opening,
drawings would need approval by Friday 29 January.

Prices, all 18 mm birch plywood BB/BB, clear oil, assembled:
  4 × podium 400×400×1000 mm at 5,250 kr      21,000 kr
  2 × podium 600×600×800 mm at 5,800 kr       11,600 kr
  Sum                                         32,600 kr
  Pilot discount 20 %                         −6,520 kr
  Total ex VAT                                26,080 kr
  Delivery within Skåne                       [FRAKT, kr]
  25 % VAT is added.
Weight approx. 20 kg (400×400×1000) and approx. 27 kg (600×600×800) each.

We send drawings with all measurements. Nothing is built until you approve
them, and the invoice follows approval.
Payment terms: [BETALNINGSVILLKOR]. Quote valid until [GILTIG T.O.M.].

Best regards
[NAMN]
Sockel, Malmö
[E-MAIL] · [PHONE]
```

---

## B-2. V2 – 가격 먼저, 마지막에 다음 단계 (스웨덴어)

```
Ämne: Offert – 6 podier, [KONSTHALL], öppning 13 mars

Hej [FÖRNAMN],

Tack. Här är offerten.

Alla podier i 18 mm björkplywood BB/BB, klar olja, levereras monterade:
  4 st podium 400×400×1000 mm à 5 250 kr      21 000 kr
  2 st podium 600×600×800 mm à 5 800 kr       11 600 kr
  Summa                                       32 600 kr
  Pilotrabatt 20 %                            −6 520 kr
  Totalt exkl. moms                           26 080 kr
  Leverans till konsthallen                   [FRAKT, kr]
  Moms 25 % tillkommer. Offerten gäller t.o.m. [GILTIG T.O.M.].

Konstruktion: lådform, öppen i botten, stumfogar med dolda förbindningar
(Festool Domino). Vikt ca 20 kg respektive ca 27 kg per podium.

Leverans: inom Skåne kör vi själva, direkt till er i Malmö.

Bronsen: podierna är inte belastningsprovade, så jag kan inte säga att de
håller 35 kg eller ge någon annan siffra. Berätta vad verket väger och hur
det står mot skivan (fötter, bottenplatta, anliggningsyta). Vi kan rita in
en invändig regel eller tjockare topp på det podiet, men om bronsen ska stå
där är ert beslut så länge det inte finns ett provat värde.

Faktura: e-faktura via Peppol går bra; skicka ert Peppol-ID eller GLN.
Betalningsvillkor: [BETALNINGSVILLKOR].

Pilotvillkor: vi får fotografera podierna i rummet och publicera bilderna.
Konstverk visar vi bara med konstnärens och konsthallens samtycke.

Nästa steg: svara ja på offerten, så skickar jag ritningar med alla mått.
Inget byggs förrän du har godkänt dem, och fakturan kommer efter
godkännandet. Leveranstiden är normalt cirka fem veckor från godkända
ritningar, bekräftas i orderbekräftelsen. Med en veckas marginal före
öppningen behöver ritningarna vara godkända senast fredag 29 januari.

Vänliga hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

### V2 – English

```
Subject: Quote – 6 plinths, [KONSTHALL], opening 13 March

Hi [FIRST NAME],

Thanks. Here is the quote.

All podiums in 18 mm birch plywood BB/BB, clear oil, delivered assembled:
  4 × podium 400×400×1000 mm at 5,250 kr      21,000 kr
  2 × podium 600×600×800 mm at 5,800 kr       11,600 kr
  Sum                                         32,600 kr
  Pilot discount 20 %                         −6,520 kr
  Total ex VAT                                26,080 kr
  Delivery to the kunsthall                   [FRAKT, kr]
  25 % VAT is added. Quote valid until [GILTIG T.O.M.].

Construction: box form, open at the base, butt joints with concealed fixings
(Festool Domino). Weight approx. 20 kg and approx. 27 kg per podium.

Delivery: within Skåne we drive it ourselves, directly to you in Malmö.

The bronze: the podiums have not been load-tested, so I can't say they hold
35 kg or give any other figure. Tell me what the piece weighs and how it meets
the top (feet, base plate, contact area). We can draw in an internal rib or a
thicker top on that podium, but whether the bronze goes on it is your decision
as long as there is no tested value.

Invoice: e-invoice via Peppol is fine; send your Peppol ID or GLN.
Payment terms: [BETALNINGSVILLKOR].

Pilot condition: we may photograph the podiums in the room and publish the
photos. Artworks are only shown with the artist's and the kunsthall's consent.

Next step: reply yes to the quote and I'll send drawings with all measurements.
Nothing is built until you approve them, and the invoice follows approval.
Lead time is normally about five weeks from approved drawings, confirmed in
the order confirmation. With a week's margin before the opening, drawings
need approval by Friday 29 January.

Best regards
[NAMN]
Sockel, Malmö
[E-MAIL] · [PHONE]
```

---

## C. 자체 평가

| 기준 | V1 (질문 순서 답변) | V2 (가격 먼저 + 다음 단계) |
|---|---|---|
| 기술자에게 명확함 | **5** – 고객이 단 번호 그대로 답해서 하나씩 체크하기 쉬움. | **4** – 정보는 다 있지만 고객이 자기 질문 5개를 직접 찾아 맞춰봐야 함. |
| 하중 정직성 | **5** – "시험 안 됨, 수치 없음, 보강해도 시험값 아님, 결정은 귀측" 4가지를 다 말함. | **5** – "35 kg 견딘다고 말할 수 없다"를 직접 언급해서 오히려 더 분명함. |
| 'ja'라고 하기 쉬움 | **3** – 마지막이 프로세스 설명으로 끝나고, 명시적인 요청(행동)이 없음. | **5** – "Nästa steg: svara ja" 한 줄로 끝나서 할 일이 분명함. |
| 스웨덴어 자연스러움 | **4** – 자연스럽지만 번호 목록이 길어 약간 양식 같음. "tar mot skivan"은 구어적이지만 통함. | **4** – 짧은 라벨식 문단(Leverans:, Faktura:)이 현장 사람 말투에 잘 맞음. "kör vi själva"는 자연스러움. |
| 과잉 약속 위험 (높을수록 안전) | **4** – 리드타임/날짜는 조건부. 다만 3번 "Ja"가 배송을 확정처럼 들리게 함(실제로 스코네 내 직접 배송은 사실이므로 경미). | **4** – 같은 수준. 보강 제안 "rita in"이 조금 더 확정적으로 들림 → "kan titta på"가 안전. |

**선택:** V2의 구조(가격표 먼저 → 명확한 다음 단계)가 결정을 쉽게 만들지만, 고객이 질문을 번호로 보냈으므로 V1의 "질문별 답" 방식이 기술자에게 더 친절함. 최종본은 **V1 기반**(번호 답변 유지, 짧게 압축) + V2의 "35 kg라고 말할 수 없다"는 직설적 하중 문장 + V2의 "Nästa steg" 마무리.

### 최종 스웨덴어 버전

```
Ämne: Sv: Offert – 6 podier till utställningen 13 mars

Hej [FÖRNAMN],

Tack för svaret. Svar i samma ordning som dina frågor, priset längre ner.

1. Ja, de levereras monterade. Podierna är byggda som en låda, öppen i botten,
   med stumfogar och dolda förbindningar (Festool Domino).

2. Podierna är inte belastningsprovade än. Jag kan därför inte säga att de
   håller 35 kg, och jag ger ingen annan siffra heller. Skicka gärna bronsens
   exakta vikt och hur den står mot skivan: fötter, bottenplatta, hur stor yta.
   För det podiet kan vi i ritningsskedet titta på en invändig regel eller en
   tjockare topp. Det ger ändå inget provat värde, så om bronsen ska stå där
   är ert beslut.

3. Ja. Inom Skåne levererar vi själva, direkt till konsthallen.
   Frakt: [FRAKT, kr] exkl. moms.

4. 26 080 kr exkl. moms efter pilotrabatten, plus frakt. Pilotvillkoret är att
   vi får fotografera podierna i rummet och publicera bilderna. Konstverk visar
   vi bara med konstnärens och konsthallens samtycke.

5. E-faktura via Peppol går bra; skicka ert Peppol-ID eller GLN och er referens.

Alla i 18 mm björkplywood BB/BB, klar olja, monterade:
  4 st podium 400×400×1000 mm à 5 250 kr      21 000 kr
  2 st podium 600×600×800 mm à 5 800 kr       11 600 kr
  Summa                                       32 600 kr
  Pilotrabatt 20 %                            −6 520 kr
  Totalt exkl. moms                           26 080 kr
  Frakt inom Skåne                            [FRAKT, kr]
  Moms 25 % tillkommer.
Vikt ca 20 kg (400×400×1000) och ca 27 kg (600×600×800) per podium.
Betalningsvillkor: [BETALNINGSVILLKOR]. Offerten gäller t.o.m. [GILTIG T.O.M.].

Nästa steg: svara ja, så skickar jag ritningar med alla mått. Inget byggs
förrän du har godkänt dem, och fakturan kommer efter godkännandet.
Leveranstiden är normalt cirka fem veckor från godkända ritningar, bekräftas
i orderbekräftelsen. Med en veckas marginal före öppningen behöver
ritningarna vara godkända senast fredag 29 januari.

Vänliga hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

### 최종 – English

```
Subject: Re: Quote – 6 plinths for the exhibition on 13 March

Hi [FIRST NAME],

Thanks for your reply. Answers in the order you asked, prices further down.

1. Yes, they are delivered assembled. Each podium is built as a box, open at
   the base, with butt joints and concealed fixings (Festool Domino).

2. The podiums have not been load-tested yet. So I can't say they hold 35 kg,
   and I won't give any other figure either. Please send the bronze's exact
   weight and how it meets the top: feet, base plate, how large an area. For
   that podium we can look at an internal rib or a thicker top at the drawing
   stage. That still gives no tested value, so whether the bronze goes on it
   is your decision.

3. Yes. Within Skåne we deliver ourselves, directly to the kunsthall.
   Delivery: [FRAKT, kr] ex VAT.

4. 26,080 kr ex VAT after the pilot discount, plus delivery. The pilot
   condition is that we may photograph the podiums in the room and publish the
   photos. Artworks are only shown with the artist's and the kunsthall's consent.

5. E-invoice via Peppol is fine; send your Peppol ID or GLN and your reference.

All in 18 mm birch plywood BB/BB, clear oil, assembled:
  4 × podium 400×400×1000 mm at 5,250 kr      21,000 kr
  2 × podium 600×600×800 mm at 5,800 kr       11,600 kr
  Sum                                         32,600 kr
  Pilot discount 20 %                         −6,520 kr
  Total ex VAT                                26,080 kr
  Delivery within Skåne                       [FRAKT, kr]
  25 % VAT is added.
Weight approx. 20 kg (400×400×1000) and approx. 27 kg (600×600×800) each.
Payment terms: [BETALNINGSVILLKOR]. Quote valid until [GILTIG T.O.M.].

Next step: reply yes and I'll send drawings with all measurements. Nothing is
built until you approve them, and the invoice follows approval.
Lead time is normally about five weeks from approved drawings, confirmed in
the order confirmation. With a week's margin before the opening, drawings
need approval by Friday 29 January.

Best regards
[NAMN]
Sockel, Malmö
[E-MAIL] · [PHONE]
```

---

## D. 이 교환에서 배울 점

- **하중은 첫 질문 중 하나로 반드시 나온다.** 무거운 작품(브론즈, 석조)이 흔하므로, 크기별 하중 시험(정하중·편심하중)을 하기 전까지는 매 견적마다 "수치 없음"이라고 답해야 하고 이것이 수주의 가장 큰 걸림돌이 됨. 시험 결과가 생기면 FAQ와 컨피규레이터에 "권장 최대 하중"을 넣는 것이 최우선 과제.
- **사이트/FAQ에 미리 답해 둘 질문:** 조립 상태로 배송되는지, 구조(밑면 개방 박스, Domino), 개당 무게, 배송 지역과 배송비, e-faktura/Peppol 가능 여부, 오프닝 날짜 기준 도면 승인 마감일. 이 다섯 가지를 고객이 다 물었다는 것은 현재 랜딩 페이지가 이 정보를 충분히 보여주지 못한다는 뜻.
- **20 % 할인의 역할:** 가격보다 "처음 써보는 공급자"의 위험을 줄여주는 장치로 작동함(6 520 kr 포기 = 사진·레퍼런스 구입 비용). 다만 할인 범위(배송비 포함 여부), 촬영 조건(작품 노출은 작가·기관 동의), 파일럿 자리 수를 문서로 고정해야 매번 협상하지 않음.
- **YJ가 직접 정해야 할 것:** 실제 리드타임(공방 확인), 스코네 배송비 [FRAKT], 결제 조건, 견적 유효기간, Peppol 서비스 등록, 보강 옵션(내부 리브/두꺼운 상판)의 가격과 그것을 컨피규레이터 옵션으로 넣을지 여부.
- **일정은 거꾸로 계산해서 보여줘야 한다.** 기관은 오프닝 날짜로 생각하므로 "오프닝 날짜 입력 → 도면 승인 마감일 자동 표시"가 있으면 견적 왕복이 줄어듦. 이번에도 브리프의 날짜 계산(2월 5일 + 5주 = 3월 12일, 여유 없음)이 틀릴 뻔했으므로 이 계산은 사람 손보다 사이트가 하는 편이 안전함.
