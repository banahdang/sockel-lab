# Sockel – mail 8 (시뮬레이션, 테스트 받은편지함 전용)

> 8차 총괄 메모: 아래 FINAL 두 통을 yjlih.inter@gmail.com 으로 발송함(2026-12-16). **발송본은 FINAL과 두 곳이 다르다.** (1) 고객 메일 제목과 납품 문단: "leverans senast 5 mars"를 "snickeriet har bekräftat att podierna är klara i tid för leverans senast 5 mars … Exakt leveransdag bokar jag … samtidigt som frakten bekräftas"로 바꿈(목공소가 확인한 것은 완성일이고 운송은 예약 전이라서). (2) 목공소 메일: "Vår skivplan är bifogad" → "Jag skickar gärna skivplanen som PDF"(첨부가 없으므로), "före er tillskärning" 추가.

숫자 확인:
- 고객가 그대로: 정가 27 300 kr − 파일럿 할인 20 % (5 460 kr) = 21 840 kr 부가세 별도. 부가세 25 % = 5 460 kr (포함 합계 27 300 kr, 7차와 동일).
- 목공소 작업비: 15 200 + 600 = 15 800 kr 부가세 별도.
- 판: 2500 × 1250 mm = 3,125 m²/장. 4장 = 12,5 m², 순면적 9,13 m² → 사용률 73,0 %. 5번째 판 1 131 kr (4장 4 524 kr ÷ 4).
- 마진 (내부용, 메일에는 쓰지 않음): 면적 기준 자재 3 800 kr → (21 840 − 15 800 − 3 800) / 21 840 = 10,3 %. 판 4장 통째 4 524 kr → 6,9 %. 판 5장 5 655 kr → 1,8 %.
- 날짜: 금 2027-01-22 승인 + 6주 = 금 2027-03-05 납품, 토 2027-03-13 개막. 요일 일치.
- 고객 메일에서 뺀 것: 판 수, 무게, 하중, 배송비 금액, 목공소 비용.

---

## 메일 A: 고객 (최종 확인)

### v1 (짧게, 표 형식)

Subject: Order [ORDERNUMMER]: revision B bekräftad, 21 840 kr exkl. moms, leverans senast 5 mars

Hej [FÖRNAMN],

Nu har tillverkningen bekräftat revision B. Här är den slutliga sammanställningen.

Ändring (ett podie):
  Före:  400 × 400 × 1000 mm
  Efter: 400 × 400 × 1200 mm

Pris (fast, samma som i mitt förra mail):
  Summa exkl. moms   21 840 kr
  Moms 25 %           5 460 kr
  Frakt              [FRAKT kr], separat rad, ingår inte ovan

Fraktbeloppet skickar jag skriftligt senast [DATUM], så att du har det före ert interna godkännande.

Leverans: senast fredag 5 mars 2027, monterade, till er godsmottagning vardagar 8–15. Datumet gäller under förutsättning att du svarar "godkänt" på revision B senast fredag 22 januari 2027.

Ändringar efter ditt godkännande ger nytt pris och nytt leveransdatum.

Faktura: e-faktura via Peppol med er referens [ER REFERENS].

Vänliga hälsningar
YJ
Sockel

### v2 (löptext, punkt för punkt)

Subject: Re: Revision B – slutlig bekräftelse [ER REFERENS]

Hej [FÖRNAMN],

Jag har fått bekräftelse från tillverkningen och kan nu ge dig det slutliga beskedet om revision B.

Ändringen gäller ett podie, som går från 400 × 400 × 1000 mm till 400 × 400 × 1200 mm. Övriga fyra podier är oförändrade.

Priset blir det jag skrev senast och ändras inte: 21 840 kr exkl. moms, moms 5 460 kr. Frakten är en separat rad, [FRAKT kr], som jag bekräftar skriftligt senast [DATUM].

Leveransen sker senast fredag 5 mars 2027, vardagar 8–15, om du godkänner revision B senast fredag 22 januari 2027. Tillverkningen har bekräftat det datumet på det villkoret. Ändringar efter godkännandet ger nytt pris och nytt leveransdatum.

Vi fakturerar via Peppol med er referens [ER REFERENS].

Svara gärna "godkänt" när du har gått igenom revision B.

Vänliga hälsningar
YJ
Sockel

### 평가 (1–5)

| Kriterium                              | v1 | v2 |
|----------------------------------------|----|----|
| Tydligt vad som ändrats                | 5  | 4  |
| Siffror korrekta                       | 5  | 5  |
| Vad mottagaren ska göra och när        | 4  | 4  |
| Längd                                  | 4  | 4  |
| Summa                                  | 18 | 17 |

v1 승. 금액이 결재용으로 그대로 옮겨 쓸 수 있게 정렬되어 있고, 납기 조건("godkänt" 1월 22일까지)이 납기 문장 바로 뒤에 붙어 있다. v2는 제목에 줄표(–)가 있고 "godkänt" 요청이 맨 끝에 있다. v1의 약점: 고객이 할 일이 별도 단락이 아니라 납기 단락 안에 있음. 아래 FINAL에서 고침.

### FINAL (v1 기반)

Subject: Order [ORDERNUMMER]: revision B bekräftad, 21 840 kr exkl. moms, leverans senast 5 mars

Hej [FÖRNAMN],

Nu har tillverkningen bekräftat revision B. Här är den slutliga sammanställningen.

Ändring (ett av podierna, övriga fyra oförändrade):
  Före:  400 × 400 × 1000 mm
  Efter: 400 × 400 × 1200 mm

Pris (fast, samma som i mitt förra mail):
  Summa exkl. moms   21 840 kr
  Moms 25 %           5 460 kr
  Frakt              [FRAKT kr], separat rad, ingår inte ovan

Fraktbeloppet skickar jag skriftligt senast [DATUM], så att du har det före ert interna godkännande.

Leverans: senast fredag 5 mars 2027, monterade, till er godsmottagning vardagar 8–15. Tillverkningen har bekräftat datumet under förutsättning att revision B är godkänd senast fredag 22 januari 2027.

Det jag behöver från dig: svara "godkänt" på revision B senast fredag 22 januari 2027.

Ändringar efter ditt godkännande ger nytt pris och nytt leveransdatum.

Faktura: e-faktura via Peppol med er referens [ER REFERENS].

Vänliga hälsningar
YJ
Sockel

---

## 메일 B: 목공소

### v1 (번호 매긴 항목)

Subject: Revision B: vi accepterar 15 800 kr, fråga om 4 eller 5 skivor

Hej [NAMN],

Tack för svaret.

1. Pris och datum
Vi accepterar 15 800 kr exkl. moms för de 5 podierna med revision B. Vi noterar att färdigdatumet för leverans fredag 5 mars 2027 står fast om vi skickar godkända ritningar senast fredag 22 januari 2027.

2. Antal skivor
Ni skriver att ni behöver 5 skivor 18 mm i stället för 4. Vår skivplan ger 4 skivor, och vi vill förstå skillnaden innan vi köper en femte. Våra antaganden:
  - 25 delar, nettoyta 9,13 m², skiva 2500 × 1250 mm
  - fiberriktning längs skivans längd på alla delar
  - sågspår upp till 8 mm
  - kantrensning 25 mm
Även med de marginalerna får vi plats på 4 skivor. Vår skivplan är bifogad.

Vad är det som kräver en femte skiva? Till exempel att fibrerna ska gå runt ett podie, skärordningen i er formatsåg eller avsättning för skadade kanter. Skicka gärna er egen skivplan.

3. Leverans av skivor
Vi levererar 4 skivor den [DATUM]. Om den femte behövs bestämmer vi senast [DATUM], när vi har sett er plan.

4. Ändringar framöver
Kostar en ändring före tillskärning alltid något hos er? Då kan vi säga det till våra beställare redan i offerten.

Vänliga hälsningar
YJ
Sockel

### v2 (짧은 줄글)

Subject: Revision B: 15 800 kr OK, varför 5 skivor?

Hej [NAMN],

Vi accepterar 15 800 kr exkl. moms och färdigdatumet för leverans 5 mars 2027 med godkända ritningar 22 januari 2027.

Om skivorna: vår plan ger 4 skivor 2500 × 1250 mm för 25 delar (9,13 m²), med fibrerna längs skivans längd, 8 mm sågspår och 25 mm kantrensning. Vad gör att ni behöver 5? Skicka gärna er plan. Vi levererar 4 skivor [DATUM] och bestämmer om den femte senast [DATUM].

Tar ni alltid betalt för ändringar före tillskärning?

Vänliga hälsningar
YJ
Sockel

### 평가 (1–5)

| Kriterium                              | v1 | v2 |
|----------------------------------------|----|----|
| Tydligt vad som ändrats                | 5  | 4  |
| Siffror korrekta                       | 5  | 5  |
| Vad mottagaren ska göra och när        | 4  | 3  |
| Längd                                  | 4  | 5  |
| Summa                                  | 18 | 17 |

v1 승. 판 배치 가정(결 방향, 톱날, 가장자리)이 목록으로 있어 목공소가 어느 항목이 다른지 바로 짚을 수 있고, 가능한 원인을 예로 들어 답하기 쉽다. v2는 짧지만 "varför 5 skivor?"가 따지는 말투로 읽힐 수 있고, 마지막 질문에 이유(고객에게 미리 알리기 위해)가 없다. v1의 약점: 목공소 답의 기한이 없음. 5번째 판 결정일 전에 답이 와야 하므로 FINAL에 기한을 넣음. "beställare"는 일반적 표현이라 판매가·할인·마진은 드러나지 않음.

### FINAL (v1 기반)

Subject: Revision B: vi accepterar 15 800 kr, fråga om 4 eller 5 skivor

Hej [NAMN],

Tack för svaret.

1. Pris och datum
Vi accepterar 15 800 kr exkl. moms för de 5 podierna med revision B. Färdigdatumet för leverans fredag 5 mars 2027 gäller, med godkända ritningar från oss senast fredag 22 januari 2027.

2. Antal skivor
Ni skriver att ni behöver 5 skivor 18 mm i stället för 4. Vår skivplan ger 4, och vi vill förstå skillnaden innan vi köper en femte. Våra antaganden:
  - 25 delar, nettoyta 9,13 m², skiva 2500 × 1250 mm
  - fiberriktning längs skivans längd på alla delar
  - sågspår upp till 8 mm
  - kantrensning 25 mm
Även med de marginalerna får allt plats på 4 skivor. Vår skivplan är bifogad.

Vad är det som kräver en femte skiva? Det kan vara något vi inte har räknat med, till exempel att fibrerna ska gå runt ett podie, skärordningen i er formatsåg eller avsättning för skadade kanter. Skicka gärna er skivplan senast [DATUM].

3. Leverans av skivor
Vi levererar 4 skivor den [DATUM]. Om en femte behövs bestämmer vi det senast [DATUM], när vi har sett er plan.

4. Ändringar framöver
Kostar en ändring före tillskärning alltid något hos er? Då kan vi säga det till våra beställare redan i offerten.

Vänliga hälsningar
YJ
Sockel

---

## 총괄에게

과잉 약속 가능성이 있는 문장:

1. 고객 메일 "Leverans: senast fredag 5 mars 2027 ... Tillverkningen har bekräftat datumet": 목공소는 제작 완료일만 확인했다. 운송(업체, 방식, 금액)은 아직 정해지지 않았으므로 3월 5일 **하역장 도착**은 우리 쪽 약속이다. 운송 예약 전에 보내면 위험.
2. 목공소 메일 "Om en femte behövs bestämmer vi det senast [DATUM]": 이 날짜가 목공소 재단 시작 이후면 판이 부족해 완성일이 밀릴 수 있다. [DATUM]은 목공소에 판 납품일 확인 후, 재단 시작 전으로 잡아야 한다. 그래야 고객 메일의 3월 5일이 유지된다.
3. 고객 메일 "Pris (fast, samma som i mitt förra mail)": 맞는 말이지만 차액(+600 kr 공임, 5번째 판 1 131 kr 가능성)은 전부 우리가 진다. 마진: 판 4장 통째 6,9 %, 5장이면 1,8 %. 배송비를 고객 별도 줄로 두지 않으면 적자 가능.
4. 고객 메일 "Fraktbeloppet skickar jag skriftligt senast [DATUM]": 고객에게 세 번째 "나중에" 답이다. 이번 [DATUM]은 실제 운송 견적을 받을 수 있는 날짜로만 적을 것. 6차 배송 기준 수치는 출처가 유실되어 쓰면 안 됨.
5. 고객 메일 "e-faktura via Peppol": 우리 Peppol 발송 수단(액세스 포인트)이 실제로 준비되어 있는지 확인 필요. 이전 메일에서 이미 받은 조건이지만 아직 검증 기록 없음.
6. 7차 FINAL의 "Ändringen ryms i samma antal skivor och ger ingen försening"은 지금 기준으로 사실이 아닐 수 있다(목공소는 5장이라고 함). 이번 메일에서는 판 수를 언급하지 않았고 납기는 목공소 확인 범위로만 적었다. 고객이 이 문장을 다시 인용하면 "판은 우리 부담, 납기는 1월 22일 승인 조건으로 확인됨"으로 답할 것.

하중 수치와 배송비 금액은 두 메일 모두에 없음.
