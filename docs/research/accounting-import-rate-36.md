# Sockel ops 36: 청구서 초안을 회계 프로그램에 옮기는 길, 2027 referensränta

조사일 2026-12-24. 공개 자료 정리이며 세무·법률 자문이 아님. 읽기만 했고 연락·가입·구매 없음.
표기: **[열람]** = 페이지를 WebFetch로 엶(도구가 본문을 요약해 돌려주며, 일부는 저장된 사본, 긴 페이지는 일부만). **[요약 열람]** = 검색 결과만 봄.

## Q1. 비교표

**결론: Fortnox·Spiris·Bokio의 기본 기능에서 고객 청구서(kundfaktura)를 파일로 가져오는 방법은 확인되지 않음.** 파일 가져오기가 확인된 것은 고객·상품 등록부(와 회계 전표)뿐. 청구서를 만들려면 API, 유료 외부 앱(Fortnox·Spiris), 또는 손 입력.

| 프로그램 | (a) 청구서 파일 가져오기 | (b) 형식·필드 | (c) 요금제 | (d) 한도 | 출처 |
|---|---|---|---|---|---|
| **Fortnox** 기본 | 없음으로 판단: 표준 가져오기 틀이 artikel·kund·leverantör·tillgång 네 가지뿐 | 고객·상품: CSV, TXT, TSV, TAB, XLSX, XLS. 화면에서 열을 필드에 끌어 맞춤(고정 열 이름은 확인 안 함). 상품 갱신에는 artikelnummer 필요 | Fakturering Standard 99 kr/월 또는 Plus 169 kr/월(부가세 별도, 청구서당 요금 따로) | 파일당 10,000행 | [F1][F2][F3][F4] [열람] |
| Fortnox + API | 파일 아님. `POST /3/invoices` | `CustomerNumber`(먼저 고객 생성), `InvoiceDate`, `DueDate`, `InvoiceRows[ArticleNumber, DeliveredQuantity, Price]` (제3자 예시, 필수 여부 미확인). scope `invoice` | Fakturering + Integration 라이선스 209 kr/월("Missing license"면 주문해야 함). 자작 연동에도 꼭 필요한지는 미확인 | 분당 300회(5초에 25회) | [F4][F5][F6][F7] [열람] |
| Fortnox + 외부 앱 | **있음**: Imexta("Importera fakturor", CSV·Excel, 열 매핑), eXupp(Excel 틀) | eXupp 행: 청구서·주문·고객·행 글·상품·수량·가격·VAT율·할인 등(정확한 열 이름 미확인) | Imexta 200 kr/월부터, eXupp 149 kr/월부터. 둘 다 + Integration 209 kr/월 + Fortnox 요금제 | 미확인 | [F8][F9] [열람] |
| **Spiris** 기본 | 없음: 가져오기 목록은 SIE 4, 계정과목표(CSV), artikel·kostnadsställe·kund·leverantör(CSV). Kundfakturor는 내보내기에만 있음 | 고객 CSV: 열 이름·순서가 정확해야 함(아래) | Starta 199, Driva 349, Skala 549 kr/월 | 행 수 한도 미확인. 같은 번호를 바꾸면 새 기록 생성 | [S1][S2][S3][S4] [열람] |
| Spiris + API | 파일 아님. `POST /v2/customerinvoices`. 운영자 답변(2025-06): 글 파일을 API로 바로 가져올 수는 없음 | `CustomerId`(GUID), `InvoiceDate`, `Rows[Text, Quantity, UnitPrice, VatPercent]` (제3자 안내). 초안 전용 endpoint는 미확인 | 가격표: Skala 이상 포함, Starta·Driva는 +119 kr/월. 비교 쪽은 "모든 plan에서 추가 기능"이라 상충(2025 포럼은 89 kr/월) | 분당 600회(client·endpoint별, 제3자) | [S4][S5][S6][S7] [열람] |
| Spiris + Imexta | **있음**: CSV·Excel·Google Sheets | 열 매핑(상세 미확인) | 파트너 쪽에 값 없음(연동 추가 기능 필요 여부 미확인) | 미확인 | [S8] [열람] |
| **Bokio** 기본 | **없음**: 밖에서 만든 청구서는 수입 전표의 증빙으로만 올릴 수 있고 Bokio 청구서처럼 관리되지 않음. 미수금은 reskontra 기초잔액으로 | 고객: 표에서 복사해 붙여넣기(고객번호, 이름, 유형 Company/Private, 조직번호, VAT번호, 주소, 담당자, 메일, 전화, 언어 SE/EN, 지급 조건 등). 상품: CSV 내용을 붙여넣고 열 지정 | Premium 359, Business 459, Plus 599 kr/월부터(청구 포함). Basic 269 + 청구 89 | 미확인 | [B1][B2][B3][B4] [열람] |
| Bokio + API | 파일 아님. `POST /v1/companies/{companyId}/invoices`, 새 청구서는 `draft`, publish 때 번호 부여 | 필수: `invoiceDate`, `lineItems`. 예시 필드: `type`, `customerRef`, `currency`, `dueDate`; 행 `itemType, productType, unitType, quantity, description, unitPrice, taxRate`. 참조: `buyerReference`, `orderNumberReference` 등 | 자작(private) 연동: Premium·Business·Plus 포함. Basic은 개발 문서 "불가", 가격 쪽 "+89 kr(지금 beta 무료)"로 상충 | 미확인 | [B5][B6][B7][B4] [열람] |
| **Billecta** | 파일 가져오기 확인 안 됨 | API `POST /v1/invoice/action` → 미확정(unattested) 초안, `PUT /v1/invoice/attest/{id}`로 확정 | 11 kr/청구서, 약정 없음 | 미확인 | [L1][L2] [열람, 일부만] |
| **Kleer** | 파일 가져오기 언급 없음 | 시간 보고·계약·재청구에서 자동 생성, 수동, "öppet API" | Kleer Finance에 포함(값 미확인) | 미확인 | [K1] [열람] |

### Spiris 고객 CSV 열 (표의 순서) [S3]
`IsActive, CustomerNumber, Name, IsPrivatePerson, Corp.ID no., InvoiceAddress1, InvoiceAddress2, InvoicePostalCode, InvoiceCity, InvoiceCountryCode, SalesDocumentLanguage, EdiGlnNumber, VatNumber, Telephone, MobilePhone, EmailAddress, CcEmailAddresses, WwwAddress, Note, ForceBookkeepVat, ReverseChargeOnConstructionServices, ContactPersonName, ContactPersonEmail, ContactPersonPhone, ContactPersonMobile, TermOfDeliveryCode, DeliveryMethodCode, DeliveryCustomerName, DeliveryAddress1, DeliveryAddress2, DeliveryPostalCode, DeliveryCity, DeliveryCountryCode, TermsofPaymentCode, CurrencyCode, PayToAccount, DiscountPercentage, CustomerLabels`
- 필수: `CustomerNumber, Name, InvoicePostalCode, InvoiceCity, InvoiceCountryCode`. `TermsofPaymentCode`는 코드 값(예: 40 = 30일). Peppol ID 열은 없음(GLN은 `EdiGlnNumber`).
- 상품 CSV [S2]: `IsActive, SendToWebshop, Number, Name, ... ArticleAccountCoding(필수), Unit(필수), NetPrice(부가세 별도), PurchasePrice ...`

### SIE
- SIE는 회계 자료 교환 형식: 종류 1·2·3(잔액), 4(전표, 가져오기용 4I). 4I는 청구 시스템 같은 보조 시스템이 만든 **전표**를 회계에 넣는 데 쓰며 파일 이름 예가 `FAKT.SI` [E1][E2] [열람].
- 따라서 SIE로는 고객 청구서(고객·품목 행·지급 조건)가 생기지 않고 분개만 들어감(사양 설명에서 도출한 판단). Sockel 청구서 초안 옮기기에는 맞지 않음.

## Sockel에 뜻하는 것
- "청구서 파일 내보내기 → 가져오기"는 세 프로그램의 기본 기능으로는 만들 수 없음. 사이트에 청구서용 CSV/SIE 내보내기를 먼저 만들 이유는 없음.
- 연 몇 건 규모라면 가장 적은 일은 **프로그램에서 직접 청구서를 만들고 사이트 초안을 복사해 넣는 것**(판단). 초안을 입력 화면 순서(고객 → 참조/PO → 행 → VAT → 지급 일수)로 보여 주고 값별 복사를 두면 충분.
- 고객 입력을 줄이려면 고객 CSV 내보내기가 후보. Spiris는 위 열 이름 그대로 가능하나, 주문 기록에 우편번호·도시·국가 코드가 나뉘어 있어야 함. Bokio는 표에서 복사·붙여넣기. 상품 가져오기는 맞춤 치수 품목에는 이득이 작음(판단).
- Peppol ID는 확인한 고객 가져오기 열(Spiris, Bokio)에 없음: 가져온 뒤 손으로 확인·입력한다고 가정할 것. Fortnox 고객 가져오기에는 "E-dokument" 묶음이 있으나 Peppol ID 열이 있는지는 미확인.
- 자동화가 필요해지면 API가 정석. Bokio는 `draft`가 문서에 명시돼 "초안을 보내고 사람이 확인 후 publish"에 맞고, Premium(359 kr/월부터)에 자작 연동 포함. Fortnox는 요금제 + Integration 209 kr/월, Spiris는 Starta 199 + 119 kr/월 또는 Skala 549 kr/월. API 토큰 보관과 서버 쪽 실행이 필요하므로 지금 규모에는 과함(판단).
- 코드 없이 파일 가져오기를 원하면 Fortnox + Imexta/eXupp뿐 아니라 Spiris + Imexta도 가능하다고 되어 있으나 월 고정비가 더 붙음.
- 요금의 부가세 포함 여부는 Fortnox(별도) 외에는 확인 못 함. 가입 전에 원 가격표를 다시 볼 것.

## Q2. Riksbank referensränta
- **2027-01-01부터의 값: 2027 값 미확인** (2026-12-24 현재 공식 발표를 찾지 못함).
- 최신 공식 값: **2,00 %, 2026-07-01 ~ 2026-12-31** [R1][R2] [열람]. 직전 기간(2026-01-01 ~ 06-30)도 2,00 % [R3] [열람].
- 발표 시점: 언론(finanstid)은 새해 전 마지막 영업일(2026년 12월 말)에 발표한다고 씀. 같은 매체의 다른 기사는 12-16 정책금리 동결(2 %)을 근거로 2027 상반기 2 %(dröjsmålsränta 10 %)라고 씀: **공식 발표가 아니므로 값으로 쓰지 않음** [R4][R5] [열람].
- 할 일: 2027년 1월 첫 작업 때 [R1] 계열의 Riksbank 새 소식이나 [R6]에서 확인.

## 출처
- F1 https://support.fortnox.se/produkthjalp/fakturering/mallar-och-exempelfiler-till-importfunktionen
- F2 https://support.fortnox.se/produkthjalp/fakturering/import-av-artikelregister
- F3 https://support.fortnox.se/produkthjalp/fakturering/import-av-kundregister
- F4 https://www.fortnox.se/produkt/prislista
- F5 https://www.apideck.com/blog/how-to-integrate-with-the-fortnox-api (제3자)
- F6 https://www.fortnox.se/developer/faq
- F7 https://fortnox.se/developer/guides-and-good-to-know/rate-limits-for-fortnox-api
- F8 https://www.fortnox.se/integrationer/integration/automatisera-mera/imexta
- F9 https://www.fortnox.se/integrationer/integration/reverendus-ab/exupp-excel
- S1 https://support.spiris.se/bokforing-fakturering/en-se/content/online-help/settings-import-export.htm
- S2 https://support.spiris.se/bokforing-fakturering/en-se/content/online-help/settings-import-export-records-article.htm
- S3 https://support.spiris.se/bokforing-fakturering/en-se/content/online-help/settings-import-export-records-customer.htm
- S4 https://www.spiris.se/priser
- S5 https://support.spiris.se/bokforing-fakturering/sv-se/content/faq/general-comparison-table-variants.htm
- S6 https://forum.spiris.se/t5/Diskussion-i-Bokforing/Import-av-kundfakturor/m-p/254217
- S7 https://www.apideck.com/blog/spiris-visma-eaccounting-api-integration (제3자)
- S8 https://www.spiris.se/integrationer/partner/imexta
- B1 https://www.bokio.se/hjalp/fakturera-kunder/skapa-faktura/kan-jag-importera-kundfakturor/
- B2 https://www.bokio.se/hjalp/fakturera-kunder/kunder-artiklar/importera-och-exportera-kunder/
- B3 https://www.bokio.se/hjalp/fakturera-kunder/kunder-artiklar/importera-och-exportera-artiklar/
- B4 https://www.bokio.se/priser/
- B5 https://docs.bokio.se/docs/how-to-use-invoice-api
- B6 https://docs.bokio.se/reference/post-invoice
- B7 https://docs.bokio.se/docs/price-plan-requirements
- L1 https://docs.billecta.com/reference
- L2 https://www.billecta.com/faktureringsprogram/for-smaforetag
- K1 https://www.kleer.se/ekonomisystem/faktureringsprogram/
- E1 https://sie.se/format-en/
- E2 https://sie.se/wp-content/uploads/2026/02/SIE_filformat_ver_4C_2025-08-06.pdf
- R1 https://www.riksbank.se/sv/press-och-publicerat/nyheter-och-pressmeddelanden/nyheter/2026/referensrantan-faststalld-till-200-procent/
- R2 https://lagen.nu/2026:1490 (SFS 2026:1490)
- R3 https://www.riksbank.se/sv/press-och-publicerat/nyheter-och-pressmeddelanden/nyheter/2025/referensrantan-faststalld-till-200-procent2/
- R4 https://finanstid.se/rantebeskedet-i-morgon-avgor-drojsmalsrantan-forsta-halvaret-2027
- R5 https://finanstid.se/drojsmalsrantan-blir-10-procent-forsta-halvaret-2027-efter-riksbankens-besked
- R6 https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ (값 표는 읽힌 범위 밖)

## 열람 실패
- https://www.riksbank.se/sv/rss/nyheter : "Not fetched: https://www.riksbank.se/sv/rss/nyheter failed at its site (client_error), and nothing of the page was retrieved."
- https://www.kleer.se/kunskapsbank/faq/fakturering/ : "Not fetched: https://www.kleer.se/kunskapsbank/faq/fakturering/ failed at its site (client_error), and nothing of the page was retrieved."

## 찾지 못함
- Fortnox·Spiris·Bokio에서 Peppol BIS Billing 3 / Svefaktura XML을 **판매** 청구서로 가져오는 기능(지원 문서를 찾지 못함. 없다는 명시 문장도 못 봄).
- Fortnox 공식 API 문서의 청구서 필드 정의(https://api.fortnox.se/apidocs 는 열었으나 읽은 범위에 없음).
- Fortnox 고객·상품 가져오기의 고정 열 이름, 자작 연동의 Integration 라이선스 필요 여부.
- Billecta·Kleer의 파일 가져오기와 한도, Kleer 가격.
- 2027 상반기 referensränta의 공식 값.
