# S-01 · 주문 확정 메일 + 목공소 견적 요청 메일 (시뮬레이션 초안)

> 총괄 검토(2026-12-15 4차): 점검 담당이 찾은 날짜 표현 1건을 고침(3월 5일은 개막 8일 전이므로 "en vecka" → "drygt en vecka"). 그 외 숫자는 계산값과 일치.
> 시뮬레이션 문서입니다. 아무것도 발송하지 않았고 누구에게도 연락하지 않았습니다.
> 대괄호 `[...]`는 YJ만 채울 수 있는 값입니다: [NAMN], [E-POST], [TELEFON], [FRAKT, kr], [BETALNINGSVILLKOR], [ORDERNUMMER], [VERKSTAD], [FÖRNAMN], 그리고 고객이 보낸 [ER REFERENS], [PEPPOL-ID].
> 메일 본문 속 금액에서 천 단위 구분은 좁은 띄어쓰기(U+202F, 줄바꿈 안 되는 thin space)입니다: 21 440 kr.

## 상황 요약 (가정)

고객은 6대 중 5대만 주문함. 35 kg 브론즈는 하중 수치가 없어서 자기네 기존 받침대에 올리기로 함.

| 항목 | 값 |
|---|---|
| 4 × Podium 400×400×1000, 각 5,250 kr | 21,000 kr |
| 1 × Podium 600×600×800 | 5,800 kr |
| 합계 | 26,800 kr |
| 파일럿 할인 20 % (가구만) | −5,360 kr |
| 할인 후, 부가세 제외 | 21,440 kr |
| 배송(스코네 내) | [FRAKT, kr] 별도 |
| 부가세 25 % | 별도 |
| 무게 | 약 20 kg × 4 + 약 27 kg × 1, 전체 약 108 kg (개별 값 반올림 때문에 단순 합 107과 1 kg 차이. 검증된 값 108을 그대로 씀) |
| 도면 승인 마감 | 2027년 1월 29일 금요일 |
| 납품 목표 | 늦어도 2027년 3월 5일 금요일 (목공소 확정 후 확정) |
| 개막 | 2027년 3월 13일 토요일 |

요일은 모두 달력으로 확인함.

---

# 메일 1: 고객에게 보내는 주문 확정 + 도면 승인 요청

## 버전 A

```
Ämne: Orderbekräftelse – Podium till utställningen 13 mars

Hej [FÖRNAMN],

Tack för din beställning! Vi är glada att få leverera till er utställning.

Härmed bekräftar vi följande order:

4 st. Podium 400×400×1000 mm à 5 250 kr = 21 000 kr
1 st. Podium 600×600×800 mm à 5 800 kr = 5 800 kr
Pilotrabatt 20 %: −5 360 kr
Totalt: 21 440 kr

Bifogat finner du ritningarna. Vänligen granska dem noggrant och godkänn
dem senast 29/1. Efter godkännande startar produktionen, som tar cirka
fem veckor, och vi levererar fredag 5 mars till er lastkaj.

Vi förstår att ni valde att inte ta det sjätte podiet eftersom vi inte
har något belastningsvärde. Vi arbetar på att ta fram ett sådant och
räknar med att ha det klart under våren.

Som avtalat gäller pilotrabatten mot att vi får fotografera podierna i
rummet och publicera bilderna. Konstverk visas bara med konstnärens och
konsthallens samtycke.

Fakturan skickas som e-faktura via Peppol efter godkännandet.

Tveka inte att höra av dig om du har frågor!

Med vänliga hälsningar
[NAMN]
Sockel
```

### 버전 A 평가

| 기준 | 점수 | 근거 |
|---|---|---|
| 다음 행동이 분명한가 | 2 | 승인 요청이 문단 중간에 묻혀 있음. "답장으로 승인하면 된다"는 말이 없음. 납품 시간대(평일 8–15시) 확인 요청이 아예 빠짐. 도면 첨부 표시 `[BILAGA]`도 없음. |
| 숫자가 검증값과 동일한가 | 3 | 금액 자체는 맞음. 하지만 "Totalt 21 440 kr"에 부가세 제외라는 말이 없고, 배송비 [FRAKT, kr]와 부가세 25 % 별도가 빠져서 고객이 21,440 kr을 최종 금액으로 오해할 수 있음. 합계 26 800 kr 줄도 없음. 주문번호·고객 참조번호·Peppol-ID 없음. |
| YJ만 아는 것을 약속했는가 | 1 | 가장 큰 문제. (1) "vi levererar fredag 5 mars"는 목공소가 확정되지 않았는데 날짜를 확정함. (2) "cirka fem veckor"에서 "normalt"가 빠져 고정 약속처럼 읽힘. (3) "räknar med att ha det klart under våren"은 하중 수치 일정을 약속함. 금지 사항. |
| 길이 | 4 | 약 170단어. 짧지만 필요한 내용이 빠진 결과이기도 함. |
| 자연스러운 스웨덴어 | 2 | "Bifogat finner du", "Vänligen granska", "Tveka inte att höra av dig"는 영어 번역투이거나 딱딱한 상투어. 날짜 "29/1"은 이 맥락에서 "fredag 29 januari"로 써야 함. |
| 톤 | 2 | "Vi är glada att få leverera", 느낌표 두 개 → 지금까지 쓴 담백한 톤과 맞지 않음. 여섯 번째 받침대 부분은 "Vi förstår att..."로 시작해서 약간 변명처럼 들림. |

합계 14 / 30

## 버전 B

고친 점: 고객이 할 일 두 가지에 번호를 붙여 맨 앞쪽에 둠. 금액표에 합계·할인·부가세 제외·배송비·부가세를 모두 넣음. 납품일은 "계획"으로 쓰고 목공소 확정 후 확정한다고 명시함. 리드타임은 "normalt cirka fem veckor"로 씀. 하중 시험은 날짜 없이 허용된 문장만 씀. 번역투 상투어를 모두 뺌.

```
Ämne: Orderbekräftelse [ORDERNUMMER] – 5 st. Podium, ritningar att godkänna

Hej [FÖRNAMN],

Tack. Här är orderbekräftelsen på fem Podium i björkplywood BB/BB med
klar olja.

Order [ORDERNUMMER] · Er referens: [ER REFERENS]

Antal  Artikel                              À-pris        Summa
4      Podium 400×400×1000 mm, klar olja    5 250 kr    21 000 kr
1      Podium 600×600×800 mm, klar olja     5 800 kr     5 800 kr
-------------------------------------------------------------------
       Summa möbler                                     26 800 kr
       Pilotrabatt 20 % (gäller möblerna)               −5 360 kr
       Summa efter rabatt, exkl. moms                   21 440 kr
       Leverans till lastkajen, Skåne                 [FRAKT, kr]
       Moms 25 % tillkommer.

Ritningarna är bifogade. Två saker behöver jag från dig:

1. Ett skriftligt godkännande av ritningarna senast fredag 29 januari.
   Det räcker att du svarar på det här mejlet. Inget tillverkas innan
   ritningarna är godkända.
2. Bekräftelse på leveransen: lastkajen, vardagar 8–15. Vi planerar att
   leverera senast fredag 5 mars, drygt en vecka före öppningen. Tillverkningen
   tar normalt cirka fem veckor från godkända ritningar, och exakt dag
   bekräftar jag när verkstaden har bekräftat sin tid.

Fakturan kommer efter godkännandet, som e-faktura via Peppol till
[PEPPOL-ID] med er referens. Betalningsvillkor: [BETALNINGSVILLKOR].

Pilotrabatten gäller som vi kom överens om: vi får fotografera podierna
i rummet och publicera bilderna, och konstverk syns bara med konstnärens
och konsthallens samtycke.

Att ni inte ställer bronsen på ett Podium utan testat värde är rimligt.
Vi planerar att provbelasta podierna och hör av oss när det finns ett
testat värde.

[BILAGA: ritningar, 2 sidor]

Hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

### 버전 B 평가

| 기준 | 점수 | 근거 |
|---|---|---|
| 다음 행동이 분명한가 | 5 | 고객이 할 일 두 가지에 번호가 있고 마감일과 방법(이 메일에 답장)이 있음. |
| 숫자가 검증값과 동일한가 | 5 | 21 000 / 5 800 / 26 800 / −5 360 / 21 440, 배송비 별도, 부가세 25 % 별도, 1월 29일, 3월 5일 모두 검증값과 같음. |
| YJ만 아는 것을 약속했는가 | 5 | 납품일은 "planerar"이고 목공소 확인 후 확정한다고 씀. 리드타임에 "normalt cirka". 하중은 숫자도 날짜도 없음. 결제 조건과 배송비는 자리표시자로 남김. |
| 길이 | 4 | 표 제외 약 205단어로 기준(약 220) 안. 2번 항목이 조금 길어서 한 문장 정도 줄일 여지가 있음. |
| 자연스러운 스웨덴어 | 4 | 번역투는 없어짐. 다만 "Tack. Här är orderbekräftelsen…"은 조금 뚝 끊기는 느낌이고, 마지막 문단의 "testat värde"가 두 번 반복됨. |
| 톤 | 5 | 담백하고, 여섯 번째 받침대를 빼기로 한 고객 판단을 방어적이지 않게 인정함. |

합계 28 / 30

## 최종판

버전 B를 바탕으로 작은 수정 세 가지: 첫 문장을 더 자연스럽게 다듬음("Tack för beskedet."), 2번 항목에서 납품 문장을 짧게 정리함, 마지막 문단의 "testat värde" 반복을 없앰. 표 제외 약 200단어.

### Svenska

```
Ämne: Orderbekräftelse [ORDERNUMMER] – 5 st. Podium, ritningar att godkänna

Hej [FÖRNAMN],

Tack för beskedet. Här är orderbekräftelsen på fem Podium i björkplywood
BB/BB med klar olja.

Order [ORDERNUMMER] · Er referens: [ER REFERENS]

Antal  Artikel                              À-pris        Summa
4      Podium 400×400×1000 mm, klar olja    5 250 kr    21 000 kr
1      Podium 600×600×800 mm, klar olja     5 800 kr     5 800 kr
-------------------------------------------------------------------
       Summa möbler                                     26 800 kr
       Pilotrabatt 20 % (gäller möblerna)               −5 360 kr
       Summa efter rabatt, exkl. moms                   21 440 kr
       Leverans till lastkajen, Skåne                 [FRAKT, kr]
       Moms 25 % tillkommer.

Ritningarna är bifogade. Två saker behöver jag från dig:

1. Ett skriftligt godkännande av ritningarna senast fredag 29 januari.
   Det räcker att du svarar på det här mejlet. Inget tillverkas innan
   ritningarna är godkända.
2. Bekräftelse på leveransen: lastkajen, vardagar 8–15. Vi planerar
   leverans senast fredag 5 mars, drygt en vecka före öppningen. Tillverkningen
   tar normalt cirka fem veckor från godkända ritningar. Exakt dag
   bekräftar jag när verkstaden har bekräftat sin tid.

Fakturan kommer efter godkännandet, som e-faktura via Peppol till
[PEPPOL-ID] med er referens. Betalningsvillkor: [BETALNINGSVILLKOR].

Pilotrabatten gäller som vi kom överens om: vi får fotografera podierna
i rummet och publicera bilderna, och konstverk syns bara med konstnärens
och konsthallens samtycke.

Att ni inte ställer bronsen på ett Podium utan testat värde är rimligt.
Vi planerar att provbelasta podierna och hör av oss när vi har ett
sådant värde.

[BILAGA: ritningar, 2 sidor]

Hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

### English

```
Subject: Order confirmation [ORDERNUMMER] – 5 Podium, drawings for approval

Hi [FÖRNAMN],

Thanks for letting me know. Here is the order confirmation for five
Podium in birch plywood BB/BB with clear oil.

Order [ORDERNUMMER] · Your reference: [ER REFERENS]

Qty    Item                                 Unit price      Total
4      Podium 400×400×1000 mm, clear oil     5,250 SEK  21,000 SEK
1      Podium 600×600×800 mm, clear oil      5,800 SEK   5,800 SEK
--------------------------------------------------------------------
       Furniture subtotal                               26,800 SEK
       Pilot discount 20% (furniture only)              −5,360 SEK
       Total after discount, excl. VAT                  21,440 SEK
       Delivery to the loading dock, Skåne             [FRAKT, kr]
       25% VAT is added.

The drawings are attached. I need two things from you:

1. Written approval of the drawings by Friday 29 January. A reply to
   this email is enough. Nothing is built before the drawings are
   approved.
2. Confirmation of delivery: the loading dock, weekdays 8–15. We plan
   to deliver by Friday 5 March at the latest, just over a week before the
   opening. Production normally takes about five weeks from approved
   drawings. I will confirm the exact day once the workshop has
   confirmed its schedule.

The invoice follows approval, as an e-invoice via Peppol to [PEPPOL-ID]
with your reference. Payment terms: [BETALNINGSVILLKOR].

The pilot discount applies as agreed: we may photograph the plinths in
the room and publish the photos, and artworks are only shown with the
artist's and the kunsthall's consent.

It makes sense not to put the bronze on a Podium without a tested
value. We plan to load-test the plinths and will tell you when we have
one.

[BILAGA: ritningar, 2 sidor]

Best regards,
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

메모: 영어판의 "Podium"은 제품명으로 쓴 것이고, 문장 속 일반명사는 "plinths"로 둠. 스웨덴어판의 "podierna"는 Podium의 정상적인 복수 한정형이며, 금지어(sockel, monter)는 쓰지 않음.

---

# 메일 2: 목공소 [VERKSTAD]에 보내는 견적·리드타임 요청 (첫 연락)

## 버전 A

```
Ämne: Förfrågan om tillverkning

Hej!

Jag driver Sockel, ett företag som säljer utställningsmöbler till museer.
Vi har fått en order på fem podier till en konsthall och letar efter en
snickeriverkstad som kan tillverka dem. Kunden betalar drygt 21 000 kr
så vi behöver ett pris som ligger klart under det.

Podierna är i 18 mm björkplywood med klar olja och Domino-fogar,
4 st. 400×400×1000 och 1 st. 600×600×800.

Kan ni ge oss ett pris och säga hur snabbt ni kan leverera? Vi behöver
dem i början av mars.

Med vänliga hälsningar
[NAMN]
```

### 버전 A 평가

| 기준 | 점수 | 근거 |
|---|---|---|
| 다음 행동이 분명한가 | 2 | "가격과 속도를 알려 달라"뿐임. 항목별 분해, 합판 공급 두 가지 경우, 도면 승인일 기준 완성일, 반복 소량 주문 질문이 모두 빠짐. |
| 숫자가 검증값과 동일한가 | 2 | 재단 목록·조립 방식·Domino 개수·면적·원장 수가 없어 견적을 낼 수 없음. "början av mars"도 기준 날짜(1월 29일 승인)가 없음. |
| YJ만 아는 것을 약속했는가 | 1 | 판매가("drygt 21 000 kr")를 드러내고 목표가("klart under det")까지 암시함. 금지 사항. 또 "Vi har fått en order"는 아직 목공소 견적도 없는데 확정된 일처럼 씀. 이 메일의 의도는 "2월에 계획된 작업의 견적 요청"이어야 함. |
| 길이 | 3 | 짧지만 견적에 필요한 정보가 없어서 답장이 질문으로 돌아올 것. |
| 자연스러운 스웨덴어 | 3 | 문장 자체는 자연스러움. 제목 "Förfrågan om tillverkning"은 너무 모호함. |
| 톤 | 3 | 담백하지만 "klart under det"는 첫 연락에서 가격을 깎으려는 인상을 줌. |

합계 14 / 30

## 버전 B

고친 점: 판매가·마진·목표가를 전부 뺌. "견적 요청이며 아직 주문 아님"을 명시함. 견적 가능한 수준의 재단 목록과 구조를 붙임. 질문을 번호로 정리하고 가격 항목 분해, 합판 공급 두 가지 경우, 1월 29일 승인 기준 최단 완성일, 5–15개 반복 소량 주문 의향을 물음.

```
Ämne: Offertförfrågan – 5 st. Podium i björkplywood, tillverkning februari 2027

Hej,

Jag heter [NAMN] och driver Sockel i Malmö. Jag säljer måttbeställda
utställningsmöbler i björkplywood till museer och konsthallar och lägger
ut tillverkningen på en snickeriverkstad. Jag söker nu en verkstad att
arbeta med och undrar om [VERKSTAD] vill lämna pris och leveranstid på
jobbet nedan.

Det är en offertförfrågan för ett jobb som är planerat till februari
2027, inte en beställning.

Jobbet gäller fem Podium, lådor öppna i botten: 4 st. 400×400×1000 mm
och 1 st. 600×600×800 mm. Skärlista och konstruktion finns nedan.
Ritningar som PDF skickar jag gärna.

Det jag behöver veta:

1. Pris per podiumtyp, uppdelat på tillskärning, Domino och montering,
   oljning och emballering.
2. Pris i två varianter: a) jag levererar 4 skivor 18 mm björkplywood
   BB/BB 2500×1250, b) ni köper in skivorna.
3. Tidigaste datum då alla fem kan vara klara för hämtning om
   ritningarna godkänns fredag 29 januari.
4. Om ni kan tänka er återkommande småserier på 5–15 st. åt gången.
5. Vilken klar olja ni brukar använda.

Transporten till kunden sköter jag själv.

SKÄRLISTA
18 mm björkplywood BB/BB. Mått längd × bredd i mm.
Ytfanérets fiberriktning längs längden.

Podium 400×400×1000, 4 st.
  Topp            400 × 400    4 st.
  Framsida        982 × 400    4 st.
  Baksida         982 × 400    4 st.
  Vänster sida    982 × 364    4 st.
  Höger sida      982 × 364    4 st.

Podium 600×600×800, 1 st.
  Topp            600 × 600    1 st.
  Framsida        782 × 600    1 st.
  Baksida         782 × 600    1 st.
  Vänster sida    782 × 564    1 st.
  Höger sida      782 × 564    1 st.

Totalt 25 delar, 8,82 m² netto. Ryms på 4 skivor 2500×1250
(rader längs skivan, 4 mm sågspår antaget).

KONSTRUKTION
- Låda öppen i botten, stumma fogar.
- Toppen täcker hela fotavtrycket. Fram- och baksida går i full
  bredd under toppen. Sidorna sitter mellan fram- och baksida.
- Dold Festool Domino: 8 fogade kanter per podium, cirka 200 mm
  delning, minst 2 per kant. 28 st. per podium, 140 st. totalt.
- Klar olja på alla ytor, båda sidor av varje del.
- Färdigmonterade och emballerade för transport.
- Vikt cirka 20 kg (400×400×1000) och cirka 27 kg (600×600×800),
  totalt cirka 108 kg.

Hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

### 버전 B 평가

| 기준 | 점수 | 근거 |
|---|---|---|
| 다음 행동이 분명한가 | 5 | 답해야 할 질문 다섯 개에 번호가 있음. 날짜 기준(1월 29일 승인)도 명확함. |
| 숫자가 검증값과 동일한가 | 5 | 부재 25개, 8,82 m², 원장 4장, 절단 폭 4 mm, Domino 28 / 140개, 무게 20 / 27 / 108 kg 모두 검증값과 같음. |
| YJ만 아는 것을 약속했는가 | 5 | 판매가·마진·목표가 없음. 주문 확정이라고 하지 않음. 고객 이름이나 기관도 밝히지 않음. |
| 길이 | 4 | 재단 목록 제외 약 190단어로 기준 안. 다만 도입 문단의 "lägger ut tillverkningen på en snickeriverkstad"와 "söker nu en verkstad"가 겹침. |
| 자연스러운 스웨덴어 | 4 | 대체로 자연스러움. 5번 질문은 문장 형식이 나머지 질문과 달라 살짝 어색함("Vilken klar olja ni brukar använda" → 질문 목록 안에서는 괜찮지만 물음표 형태로 통일하면 더 좋음). 회신 기한이 없음. |
| 톤 | 5 | 담백하고 사업 상황을 솔직하게 밝힘(제작을 외주한다는 점). 가격 압박 없음. |

합계 28 / 30

## 최종판

버전 B를 바탕으로 작은 수정: 도입 문단의 중복을 하나로 합침. 5번 질문 형식을 통일함. 회신 희망일을 추가함. 1월 29일 승인 일정을 고려해서 "1월 중순까지" 정도로 하되 날짜는 YJ가 정하도록 자리표시자로 둠. 가격과 리드타임은 이 사업의 가장 큰 미지수이므로 회신 기한이 있는 편이 좋다고 판단함. 재단 목록 제외 약 190단어.

```
Ämne: Offertförfrågan – 5 st. Podium i björkplywood, tillverkning februari 2027

Hej,

Jag heter [NAMN] och driver Sockel i Malmö. Jag säljer måttbeställda
utställningsmöbler i björkplywood till museer och konsthallar, och
tillverkningen lägger jag ut. Nu söker jag en verkstad att arbeta med
och undrar om [VERKSTAD] vill lämna pris och leveranstid på jobbet
nedan.

Det är en offertförfrågan för ett jobb som är planerat till februari
2027, inte en beställning.

Jobbet gäller fem Podium, lådor öppna i botten: 4 st. 400×400×1000 mm
och 1 st. 600×600×800 mm. Skärlista och konstruktion finns nedan.
Ritningar som PDF skickar jag gärna.

Det jag behöver veta:

1. Pris per podiumtyp, uppdelat på tillskärning, Domino och montering,
   oljning och emballering.
2. Pris i två varianter: a) jag levererar 4 skivor 18 mm björkplywood
   BB/BB 2500×1250, b) ni köper in skivorna.
3. Tidigaste datum då alla fem kan vara klara för hämtning, om
   ritningarna godkänns fredag 29 januari.
4. Kan ni tänka er återkommande småserier på 5–15 st. åt gången?
5. Vilken klar olja brukar ni använda?

Transporten till kunden sköter jag själv. Ett svar senast [DATUM] vore
till stor hjälp.

SKÄRLISTA
18 mm björkplywood BB/BB. Mått längd × bredd i mm.
Ytfanérets fiberriktning längs längden.

Podium 400×400×1000, 4 st.
  Topp            400 × 400    4 st.
  Framsida        982 × 400    4 st.
  Baksida         982 × 400    4 st.
  Vänster sida    982 × 364    4 st.
  Höger sida      982 × 364    4 st.

Podium 600×600×800, 1 st.
  Topp            600 × 600    1 st.
  Framsida        782 × 600    1 st.
  Baksida         782 × 600    1 st.
  Vänster sida    782 × 564    1 st.
  Höger sida      782 × 564    1 st.

Totalt 25 delar, 8,82 m² netto. Ryms på 4 skivor 2500×1250
(rader längs skivan, 4 mm sågspår antaget).

KONSTRUKTION
- Låda öppen i botten, stumma fogar.
- Toppen täcker hela fotavtrycket. Fram- och baksida går i full
  bredd under toppen. Sidorna sitter mellan fram- och baksida.
- Dold Festool Domino: 8 fogade kanter per podium, cirka 200 mm
  delning, minst 2 per kant. 28 st. per podium, 140 st. totalt.
- Klar olja på alla ytor, båda sidor av varje del.
- Färdigmonterade och emballerade för transport.
- Vikt cirka 20 kg (400×400×1000) och cirka 27 kg (600×600×800),
  totalt cirka 108 kg.

Hälsningar
[NAMN]
Sockel, Malmö
[E-POST] · [TELEFON]
```

참고: [DATUM]은 원래 지정된 자리표시자 목록에 없는 새 자리표시자입니다. YJ가 회신 기한을 정해서 넣거나, 원하지 않으면 그 문장을 지우면 됩니다. 1월 29일 승인 → 3월 5일 납품 일정을 지키려면 1월 중순 이전에 목공소 답을 받아야 합니다.

### YJ를 위한 한국어 요약 (메일 2)

- 제목: 견적 요청, Podium 5개, 2027년 2월 제작 예정.
- 소개: 나는 Malmö의 Sockel을 운영하며 박물관·쿤스트할레에 맞춤 전시 가구를 팔고 제작은 외주로 맡긴다. 함께 일할 목공소를 찾고 있다.
- 이것은 2월 예정 작업에 대한 견적 요청이며 아직 주문이 아니다.
- 물어보는 것 다섯 가지: (1) 받침대 종류별 가격을 재단 / Domino+조립 / 오일 마감 / 포장으로 나눠서, (2) 합판을 우리가 4장 공급하는 경우와 목공소가 사는 경우 두 가지 가격, (3) 1월 29일 도면 승인 시 다섯 개 모두 픽업 가능한 가장 빠른 날짜, (4) 5–15개 단위 반복 소량 주문을 받을 의향, (5) 평소 쓰는 클리어 오일 제품.
- 고객까지 운송은 YJ가 직접 한다. 회신 희망일 [DATUM].
- 판매가, 마진, 목표가, 고객 이름은 일부러 쓰지 않았다.
- 첨부된 재단 목록과 구조 설명은 위 검증값 그대로다.

---

# 배울 점

- 여섯 번째 받침대를 잃은 비용은 정가 5,800 kr, 할인 후 4,640 kr (주문의 약 18 %, 21,440 / 26,080 기준). 이유는 가격이 아니라 하중 수치가 없었기 때문이다. 박물관 고객에게 시험된 하중값은 "있으면 좋은 정보"가 아니라 주문 조건이다. 하중 시험이 매출에 직접 연결되는 첫 번째 개선 과제다.
- 목공소 가격과 리드타임을 모르는 상태에서는 고객에게 납품일을 "계획"이라고만 말할 수 있다. 도면 승인 마감(1월 29일)이 목공소 확정보다 앞서 있으면 위험하다. 목공소 견적 메일은 고객 메일과 같은 날 보내야 하고, 1월 중순까지 답을 받아야 한다.
- 파일럿 할인 5,360 kr은 사진 사용권의 대가로 쓰는 마케팅 비용이다. 이 금액만큼 가치 있는 사진을 실제로 확보하도록 촬영 일정과 작품 노출 동의 절차를 지금부터 챙겨야 한다.
- 지자체 고객은 처음부터 참조번호와 Peppol-ID를 보냈다. 공공 고객에게 e-faktura via Peppol 발행 능력은 선택이 아니라 기본 조건이다. 첫 송장 전에 발행 경로를 시험해 두는 것이 좋다.
- 다섯 개(약 108 kg, 원장 4장) 규모의 작업은 목공소 입장에서 작다. "5–15개 반복 소량 주문" 질문에 대한 답이, 이 사업이 외주 생산으로 굴러갈 수 있는지를 판단하는 핵심 데이터가 된다.
