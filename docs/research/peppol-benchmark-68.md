# Sockel 조사 68: Peppol 발송 수단, 새 벤치마크

가격을 읽은 날: 2027-01-01 (일부는 도구의 저장 사본. 괄호에 사본 시점). 공개 웹페이지만 읽었고 접촉·가입·양식 제출은 없음. 세무·법률 자문 아님. 인용 문구는 웹 읽기 도구가 추출한 것이라 글자 단위 대조는 하지 않음.

## 결론
- 연 몇 장이면 구독 없이 보내는 길이 있음: **Inexchange Free**(무료, 연 e-invoice 12장까지, Peppol), **B2Brouter Basic**(0 SEK, 연 24 transactions까지, Peppol). 둘 다 계정 가입이 필요하고 실제 가입·발송은 해 보지 않음.
- 회계 프로그램에서 Peppol(BIS Billing 3) 발송을 업체 쪽 글로 확인: **Fortnox Fakturering Plus**. **Björn Lundén**은 Peppol 사용을 확인(요금제별 조건은 일부 미확인). **Spiris**는 e-faktura 발송은 확인, 읽은 쪽에 "Peppol"이 없어 Peppol 여부 미확인.

## A. 비교표

| 프로그램 | Peppol 발송이 되는 가장 싼 요금제 | 월 값 | 건당 | 출처 | 미확인 |
|---|---|---|---|---|---|
| Fortnox | Fakturering Plus (확인된 것) | 169 kr | e-faktura 3 kr | [Peppol 도움말](https://support.fortnox.se/produkthjalp/fakturering-plus/peppol), [가격표](https://www.fortnox.se/program/prislista/) | Standard(99 kr)·Enkel로도 Peppol이 되는지, 월 값의 부가세 포함 여부 |
| Björn Lundén | Lundify "Fakturering" (두 쪽을 합친 추론) | 159 kr, 부가세 별도 | e-faktura 3,50 kr | [가격](https://bjornlunden.com/se/priser/), [프로그램](https://bjornlunden.com/se/redovisning/faktureringsprogram/), [Peppol 공지](https://bjornlunden.com/se/ny-e-fakturering-i-bl-administration/) | 159 kr 요금제의 Peppol 발송을 한 문장으로 적은 곳, Lundify의 활성화 절차 |
| Spiris | "Fakturering" / "Starta" (전 요금제에 기능 포함) | 199 kr, 부가세 별도 | e-faktura till företag 3,90 kr | [가격](https://spiris.se/priser), [가격표](https://www.spiris.se/priser/prislista-foretagare) | **Peppol 경로인지**, Peppol 등록 필요 여부 |
| Bokio (요청자 확인분) | 청구 부가 기능 필요 | 이번에 읽지 않음 | 약 3 kr | 이번에 재확인 안 함 | 월 값(프로젝트 문서 `claude/sockel-dashboard.md`에는 약 364~389 kr) |
| Inexchange Free (구독 없음) | Free | 0 | 0 (연 12장까지) | [제품 쪽](https://inexchange.com/product/customer-invoice-free) (저장 시점 불명) | 초과 시 유료 값, 가입 심사 |
| B2Brouter Basic (구독 없음) | Basic | 0 SEK | 0 (연 24 transactions까지) | [가격](https://www.b2brouter.net/se/priser/) | 가입 조건 |

### 1. Fortnox
- Peppol은 Fakturering Plus의 도움말에 있고 형식은 "ett format som heter BIS Billing 3". 보내기에는 e-invoicing 활성화와 e-invoice 발송 설정 두 가지를 켬. 고객 카드에 Peppol ID를 넣을 수 있음. https://support.fortnox.se/produkthjalp/fakturering-plus/peppol (사본 2026-10-20)
- Peppol 디렉터리에 **수신자**로 올리는 선택지는 aktiebolag에만 보이며 개인사업자는 지원팀에 문의. 같은 출처. 발송에 디렉터리 등재가 필요하다는 말은 읽지 못함.
- 활성화: Settings에서 e-invoice 지원과 발송/수신을 켬. https://support.fortnox.se/produkthjalp/fakturering/aktivera-e-faktura (사본 2026-10-05). 활성화 비용은 두 도움말에 없음.
- 가격표: Fakturering Standard "99 kr/mån", Fakturering Plus "169 kr/mån", Bokföring & Fakturering "368 kr/mån"(2026-12-01부터 판매하는 새 묶음), "Skicka e-faktura 3 kr/st". 읽은 목록에 무료/Lite 요금제는 없음. Fakturering Enkel은 "Ingår alltid med Fortnox". https://www.fortnox.se/program/prislista/ (사본 2027-01-01 17:44 UTC)
- "Skicka e-faktura: 3 kr/st" https://www.fortnox.se/produkt/faktureringsprogram/e-faktura
- Bokföring & Fakturering 368 kr 묶음에서 Peppol이 되는지: 미확인.

### 2. Björn Lundén
- 가격 쪽 "Priser 2027": Lundify Fakturering 159 kr/mån, Easy(bokföring) 229, Total 449, BL Fakturering Plus 309 kr/mån, E-faktura 3,50 kr/st. "Moms tillkommer på alla priser." https://bjornlunden.com/se/priser/
- "Du betalar endast 3,50 kr per utgående och ingående e-faktura." 30일 무료, 해지 통보 기간 없음. https://bjornlunden.com/se/redovisning/faktureringsprogram/
- BL Administration은 "går över till att hantera e‑fakturor via Peppol"이며 Lundify는 이미 같은 방식. 절차: 버전 2026.3.102 이상 설치, 새 e-fakturering 활성화(이때 Peppol-ID 생성). 전환 기한 31 August(21 June 2026에서 연기). https://bjornlunden.com/se/ny-e-fakturering-i-bl-administration/ (사본 2026-12-29)
- Lundify는 앱·웹에서 e-faktura를 만들어 보냄. https://bjornlunden.com/se/e-fakturering/

### 3. Spiris
- 요금제 Starta 199, Driva 349, Skala 549, Växa 749, Lyfta 1249 kr/mån. "Samtliga funktioner ingår i alla abonnemang", 발송 방법에 e-faktura 포함. 최근 12개월 안에 시작한 회사는 Starta·Driva 6개월 무료. https://spiris.se/priser
- "e-faktura till företag" 3,90 kr/st, "Fakturering" 199 kr/månad, "Samtliga priser är ordinarie priser, exklusive moms". https://www.spiris.se/priser/prislista-foretagare
- 발송: 고객의 수신 가능 여부를 "Kontrollera"로 확인한 뒤 "skicka e-faktura". 내 계정의 별도 활성화 단계는 이 쪽에 없음. https://www.spiris.se/support/bokforing-fakturering/skicka-e-fakturor

### 4. 구독 없이
- Inexchange Free: "completely free of charge", 연 12 e-invoices, Peppol 발송, 1인 계정, 개인사업자·소기업 대상, 카드 불필요. https://inexchange.com/product/customer-invoice-free
- B2Brouter Basic: 0 SEK "för alltid", 연락처 10곳, Peppol 송수신, 각주의 상한 연 24 transactions(보낸 것·받은 것·세금 보고 포함). 유료 Professional 1375 SEK/년 + moms. https://www.b2brouter.net/se/priser/
- Pagero Free, Crediflow, Kivra(기업 대상 발송), 지자체 공급자 포털: 미확인(열지 않았거나 열지 못함).
- 계산(위 값으로, 연 6장, 부가세 별도): Inexchange·B2Brouter 0 kr, Lundify 1 929 kr, Fortnox Plus 2 046 kr(월 값의 부가세 여부 미확인), Spiris 2 411 kr. 무료 체험·신규 할인 제외.

## B. 벤치마크

**요청한 수준(구성기 + 값 + 기관 주문 절차)의 새 곳은 없음.** 새로 연 두 곳은 내용이 얕음.

### B-1. Crown Fine Art (국가: 쪽에 없음. 연락처 uae@crownfineart.com이라 UAE로 추정)
https://www.crownfineart.com/articles/new-range-bespoke-plinths-now-available (수정 시각 2025-05-20)
- 파는 것: "bespoke plinths", 바닥형·벽걸이형, 크기·모양·색 맞춤. 대상에 museums, art galleries, auction houses, private collections.
- 구성기·값: 없음. 납기: 없음. 개막일 칸: 없음. PO·청구 주문: 없음.
- 하중: 수치 없이 "designed for the secure display of valuable artworks".
- 주문: "Contact Us", "expert consultation, production, and installation services".
- 선택: 모양 다섯(반원·각진 벽걸이, 높은 직사각·작은 정사각·큰 직사각 바닥형).
- Sockel에 쓸 것: (1) 치수 전에 용도별 모양을 이름 붙여 고르게 하기(높은 / 작은 정사각 / 넓은). 벽걸이는 시험 전이라 권하지 않음.

### B-2. Doika (벨기에 도메인, 국가 표기는 쪽에 없음)
https://doika.be/en/collections/pedestals?page=2 (저장 시점 불명)
- 파는 것: 석재(Arduin)·코르텐강 받침 표준품. 전시 가구보다는 조각·정원용의 이웃 품목. 박물관 구매자 언급 없음.
- 값: 표시(예: Palis 40x40x120, 845,00, 통화 표기 없음).
- 납기: 품목별 "Delivery 2-3 weeks"(코르텐 품목은 표시 없음).
- 하중: 수치 없이 "Consider the height and weight capacity".
- 구성기·맞춤·개막일·PO: 없음.
- Sockel에 쓸 것: (2) 납기를 품목의 값 바로 옆에 한 줄로 두기(Sockel의 현재 표시 "승인 뒤 약 5주"는 임시값). 지금 화면에 이미 있으면 할 일 없음(화면 확인 안 함).

참고: 검색에 나온 Melbourne의 맞춤 포디움 쪽은 The Plinth Store(제외 목록)였음. cutmy.co.uk는 프로젝트 문서에 이미 있어 다시 열지 않음.

## 열람 실패 (오류 원문)
1. https://support.bjornlunden.com/se/manualer/efakturering-kom-igang-med-den-nya-peppol-losningen
   `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`
2. https://support.lundify.com/se/manualer/kom-igang-med-e-faktura-pa-lundify
   `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
3. https://inexchange.com/en/prices/customer-invoice
   `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`

재시도하지 않음.

## 웹 호출 수
34회(검색 10, 열기 24. 위 실패 3회와 다른 주소로 넘김 응답 포함). 지시한 약 30회를 조금 넘음.
