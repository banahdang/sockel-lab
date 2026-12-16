# Sockel 운영 조사 (ops8) - 조사일 2026-12-16

원칙: 열어본 페이지에서 확인된 값만 기재. 확인 못한 것은 "미확인". 일부 페이지는 WebFetch가 요약본(저장 사본)을 돌려줬으므로 표 내용은 요약 기준이며 원문 PDF/페이지 재확인을 권장.

## Q1. 스웨덴 국내 운임

### Q1(a) 팔레트 운임

| 항목 | 값 | 출처 URL | 비고 |
|---|---|---|---|
| DHL Pall(Service Point Inrikes Pall) 1팔레트, 출발 Zon 1 -> 도착 Zon 1~6, 8 | 780 SEK/건 | https://www.ehandel.se/wp-content/uploads/2025/11/DHL-Service-Point-Inrikes-Pall-241101.pdf | 2024-11-01부터 유효("until further notice"). 부가세 제외(SEK per shipment, excl. VAT). 연료할증(DMT) 별도 가산. 이전 세션의 "1팔레트 약 780 kr"은 이 표와 일치 |
| 같은 표, 2팔레트 (Zon 1 -> Zon 1~6, 8) | 1 385 SEK/건 | 위와 동일 | 이전 세션의 "2팔레트 약 1 385 kr"과 일치 |
| 같은 표, 3팔레트 | 1 994 SEK (Zon 1~6, 8) | 위와 동일 | Zon 7: 902/1 599/2 302, Zon 9: 889/1 577/2 272, Zon 10: 902/1 599/2 302, Zon 11: 1 134/2 015/2 900, Zon 12: 1 320/2 341/3 368 |
| 같은 표, 하프팔레트 1~6개 | 개당 429 SEK (Zon 1~6, 8) | 위와 동일 | Zon 7: 498, Zon 9: 492, Zon 10: 498, Zon 11: 624, Zon 12: 725 |
| DHL Pall 중량/규격 제한 | 팔레트당 최대 청구중량 800 kg, 하프 400 kg; 최대 3팔레트(또는 하프 6개) | 위와 동일 | 최대 높이: 해당 표에는 기재 없음. 규격 초과 시 DHL Stycke 용적 규칙 적용 |
| 전자 데이터 조건 | 운송 데이터를 전자적으로(EDI/인터넷/PDF코드 417) 보낼 때의 가격, 표준 운송라벨(STE) 필요 | 위와 동일 | 소규모 발송인에게 이 가격이 그대로 적용되는지는 미확인 |
| Malmö/Göteborg/Stockholm이 각각 어느 Zon인지 | 미확인 | 구역표 PDF: https://www.dhl.com/content/dam/dhl/local/se/dhl-freight/documents/pdf/se-freight-price-zones-in-sweden-sv.pdf (검색결과에서 확인, 열람하지 않음) | 따라서 Malmö->Göteborg/Stockholm 구간 가격은 확정 불가 |
| DHL 부가 서비스: 연료할증 | 고정 요율 없음, "dhl.se/freight에서 현재 할증 확인" | https://www.dhl.com/content/dam/dhl/local/se/dhl-freight/documents/pdf/se-freight-price-list-additional-service-en.pdf | 모든 서비스에 적용. 요율은 미확인 |
| DHL: 테일리프트(bakgavellyft) | 1 000~3 900 kg 건은 무료(한 서비스), 3 901~14 040 kg은 155 SEK/팔레트 | 위와 동일 | 100~200 kg 소량 건에 대한 요율은 미확인 |
| DHL: 도착 통지(avisering) | 건당 약 105~165 SEK(서비스별); 서면 통지 39 SEK; 기사 사전통보 53 SEK | 위와 동일 | 일부 팔레트 서비스는 포함 |
| DHL: 시간지정 배송 | 2시간 초과 구간 최소 286 SEK; 2시간 이내 최소 676 SEK; 고정 배송일 286 SEK/건 | 위와 동일 | 가격표 전체 2024-11-01부터 유효. 부가세 언급 없음 |
| DHL: 운반 반입(carry-in) | 하프 135 SEK, 풀 270 SEK | 위와 동일 | 청구중량 환산: 1팔레트=780 kg로 기재됨 (이전 "780" 숫자와 혼동 가능, 별개 값) |
| PostNord Pallet 규격 | 풀/특수 최대 1 000 kg, 하프 500 kg, 쿼터 200 kg; 높이 최대 2.2 m(북유럽)/2.0 m(그 외 유럽) | https://www.postnord.se/en/business/sending/large-heavy-and-bulky/postnord-pallet/ | 하프 0.6x0.8x1.5 m. 가격 숫자 없음, 부가세 언급 없음, 테일리프트 언급 없음. SMS/메일 통지 유료(금액 미기재) |
| Bring / DB Schenker / Fraktjakt / Sendify / Shiplink 스웨덴 국내 팔레트 가격 | 미확인 | (공개 가격표를 열람하지 못함) | Fraktjakt 가격계산기 URL만 검색결과로 확인: https://www.fraktjakt.se/services/price_calculation?locale=en (열람 안 함) |

### Q1(b) 밴 렌탈 (Malmö/Skåne)

| 항목 | 값 | 출처 URL | 비고 |
|---|---|---|---|
| 이전 세션의 "밴 약 995 kr/일" | 확인 불가 | - | Circle K/OKQ8/Hertz/Mabi 소비자용 공개 가격 페이지에서 995 kr를 찾지 못함 |
| Mabi 단기임대 skåpbil 일 요금 (공공기관 프레임워크 가격표) | 1 205 SEK/일 (전기차 +15%: 1 386), 주말 3 615, 주 6 024, 월(30일) 17 195 | https://www.avropa.se/globalassets/bilagor/1.-aktuella-rao/fordonsforhyrning-2023/mabi-sverige/2026-04-08--prisjustering-2026---bilaga-priser-korttidsforhyrning_mabi.pdf | Avropa(공공조달) 계약가라 개인사업자 일반 가격 아님. 표가 깨져 열 해석은 추정. "med fri körsträcka"(주행거리 무제한) 표기. 밴 전용 km 요금 없음(편도 이관 요금 36 SEK/km만 별도). 유효기간 미기재, 파일명상 2026-04-08 가격조정 |
| Circle K 일반 임대약관 | 일 요금/포함 km/km 요금 없음 | https://www.circlek.se/media-assets/uploads/2024-04/Allm%C3%A4nna%20hyresvillkor%202024_1.pdf | 정비 초과 시 25 SEK/mil(10 km) 만 기재 |
| momondo Malmö 렌터카 | skåpbil 카테고리 없음. 참고: Minibuss 평균 1 247 kr/일, 최저 909 kr/일 | https://www.momondo.se/hyrbil/Malmoe-34151 | 밴 가격 아님(미니버스). 제공사/포함 km 미확인 |
| OKQ8, Hertz(소비자가), Biltema 밴 일 요금 | 미확인 | - | 직접 열람하지 못함 |

## Q2. Peppol 전자송장 (공공부문)

| 항목 | 값 | 출처 URL | 비고 |
|---|---|---|---|
| 법적 요건 (lag 2018:1277) | 공공조달로 계약한 공급자는 전자송장 발송 의무. 2019-04-01 이후 시작된 조달에 적용. PDF/스캔은 전자송장 아님. 구매자(공공기관)가 대상 여부 결정 | https://www.digg.se/en/knowledge-and-support/e-invoicing-for-suppliers-to-the-public-sector 및 https://www.digg.se/en/knowledge-and-support/the-law-and-regulation-on-e-invoices | DIGG는 Peppol BIS Billing 3 권장. 미이행 시 DIGG가 이행 명령, 과태료 가능. 수신 기관의 Peppol 등록 규정(MDFFS 2019:1)은 2019-12-01부터 |
| 소량 발송 시 DIGG 안내 | 송장이 적으면 고객에게 포털이 있는지 문의, 사이트에 직접 입력하는 공급자/송장 포털 가능. 자주 보내면 Peppol 인증 공급자 이용 | https://www.digg.se/en/knowledge-and-support/e-invoicing-for-suppliers-to-the-public-sector | 페이지에 무료 옵션 언급 없음. "구매자 포털이 흔한 무료 수단인지"는 이 페이지로는 일반화 불가(미확인) |
| B2Brouter 무료 플랜 (Basic) | 0 SEK, 연간 최대 24 트랜잭션(발송/수신 송장 또는 세무신고 합산), 연락처 10개, Peppol 송수신 포함, 월 한도 기재 없음 | https://www.b2brouter.net/se/priser/ | 유료: Professional 1 375 SEK/년, Business 3 700 SEK/년(부가세 제외). 스웨덴 공공부문 대상 무료 포털로 소개: https://www.b2brouter.net/se/gratis-e-faktura-till-svenska-offentliga-sektorn-med-leverantorsportalen-b2brouter/ (가격 숫자 없음). Peppol BIS Billing 3 필수, 2021-04-01부터 Svefaktura는 Peppol 불가 |
| Fortnox e-faktura | 발송 3 kr/건, 수신 4,90 kr/건 | https://www.fortnox.se/program/plustjanster/fortnox-e-faktura | Fakturering Standard 99 kr/월, Plus 169 kr/월 (https://www.fortnox.se/prislista, 2026-12-16 사본). Peppol 명시 없음, 월/연 한도 미확인 |
| Bokio | e-faktura 건당 3 kr(카드로 사후청구); Premium/Business/Plus 플랜 필요(Basic 불가) | https://www.bokio.se/fakturering/e-faktura/ 및 https://www.bokio.se/hjalp/e-faktura/vanliga-fragor-om-e-faktura/ | Peppol-ID 개념 및 Bokio 지원팀이 생성해준다는 설명 있음. 첨부파일 불가. 플랜 월 요금은 미확인(bokio.se/priser 미열람) |
| Visma eEkonomi / Spiris | 미확인 | https://www.spiris.se/support/bokforing-fakturering/skicka-e-fakturor | 해당 페이지에 Peppol, 가격, 플랜 언급 없음 |
| InExchange | 미확인 | https://inexchange.com/en/prices/customer-invoice | 열람 실패(아래 참조) |
| Pagero, Crediflow, Kivra(Peppol 발송 여부), SFTI 목록 포털 | 미확인 | - | 조사하지 못함 |

## Q3. 덴마크 박물관에 판매 (스웨덴 -> 덴마크)

| 항목 | 값 | 출처 URL | 비고 |
|---|---|---|---|
| 구매자가 덴마크 사업자(유효 VAT번호) | 무부가세 판매 가능. 조건: 판매자 유효 VAT번호, 구매자가 타 EU국 VAT 등록 및 유효 번호 제공, 스웨덴->타 EU국 운송 증빙 | https://www.skatteverket.se/skatter/mervardesskattmoms/momsskattesatsereu.4.18e1b10334ebe8bc8000782.html | 구매자 VAT번호는 판매일에 EU VIES로 확인해야 하며 다른 서비스 확인은 불인정: https://www.skatteverket.se/4.dfe345a107ebcc9baf80004581.html |
| 운송 증빙 | 판매자가 운송 수배 시 운송장+운임송장, 또는 독립된 2자 이상 운송서류(서명 CMR 등). 자가 차량 운송에는 이 추정규칙 비적용. 구매자가 운송 시 구매자 도착확인서(배송 익월 10일까지) | 위 momsskattesatsereu 페이지 | 자가 차량으로 직접 배송 시 증빙 방법은 미확인 |
| 송장 요건 | 배송 익월 15일까지 발행, 구매자 VAT번호 기재, 면세 사유 문구: "Undantagen från skatteplikt"/"Exempt", "10 kap. 42 § ML", 또는 "Article 138 of the VAT directive". 정식 송장에는 판매자/구매자 VAT번호, 이름·주소, 일자, 일련번호 | 위 페이지 및 https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momslagensregleromfakturering | "Omvänd skattskyldighet/reverse charge" 문구: Skatteverket 페이지에서 서비스 판매에만 "Omvänd betalningsskyldighet/Reverse charge"로 나옴. 물품 판매에서 필수라는 근거는 확인 못함 |
| 신고 | 부가세 신고서 35번 항목 + periodisk sammanställning | momsskattesatsereu 페이지 | |
| Periodisk sammanställning | 물품은 월 단위 제출(서비스는 분기, 혼합이면 월). 기한: 전자 25일/종이 20일(기간 종료 익월). 내용: 구매자 VAT번호(구분자 없이), SEK 총액(신용전표 포함), 번호당 1행. 지연 시 1 250 SEK 과태료 가능 | https://skatteverket.se/foretag/moms/deklareramoms/periodisksammanstallning.4.58d555751259e4d661680001093.html | |
| 구매자가 VAT번호 없는 공공기관/박물관 | 미확인 | - | Skatteverket 두 페이지(momsskattesatsereu, 4.dfe345...)는 이 경우를 다루지 않음. 이 경우 처리(스웨덴 부가세 부과 여부, 비과세 법인 취급)는 확인 못함 |
| EU 원거리판매 문턱 | EU 전체 연 10 000 EUR (99 680 SEK로 표기). 비과세 구매자 대상 판매에 적용; 초과 시 초과 판매부터 도착국 부가세율 적용; 이하면 스웨덴 부가세. 도착국 신고는 국가별 VAT 등록 또는 OSS | https://www.skatteverket.se/skatter/mervardesskattmoms/troskelvarden.4.18e1b10334ebe8bc80005545.html | 이 문턱이 VAT번호 없는 박물관(법인)에 적용되는지는 페이지에서 확인 못함(미확인) |
| 소규모 사업자 면세(EU 내) 참고 | EU 전체 연 매출 100 000 EUR 이하 등, EX번호, 분기별 sammanställning | https://www.skatteverket.se/foretag/moms/sarskildamomsregler/handelmedandralander/momsundantagnardusaljertillandraeulander.4.386bd4b919276cc86c42a92.html | 이 페이지는 "스웨덴 사업자가 타 EU국에서 받는 소규모 면세" 관련이며 Sockel이 해당되는지 미확인 |
| skat.dk (덴마크 측 설명) | 구매자가 자국에서 VAT를 계산·납부, 판매자는 구매자 VAT번호를 확인해 송장에 기재 | https://skat.dk/erhverv/moms/moms-ved-handel-med-udlandet/moms-ved-handel-med-virksomheder/moms-ved-handel-med-lande-i-eu/moms-ved-salg-af-varer-og-ydelser-i-eu | 덴마크 판매자 관점 페이지. 박물관의 VAT 등록 여부는 미확인 |
| 덴마크 공공부문 전자송장 | 2019-04-18부터 모든 공공기관이 EN 16931 준수 전자송장 수신. 국가 포맷 OIOUBL(UBL 2.1 기반), Peppol BIS Billing 3.0도 지원. NemHandel이 B2G 인프라 | https://ec.europa.eu/digital-building-blocks/wikis/display/DIGITAL/eInvoicing+in+Denmark | 페이지가 "UNVERIFIED" 표기, 날짜 불일치 있음. EAN/GLN은 수신자 식별자 목록에 나오나 공공부문 필수와의 연결은 확인 못함 |
| NemHandel 의무 | 2005년부터 덴마크 공공기관에 전자송장 보낼 때 NemHandel 이용이 의무 | https://erhvervsstyrelsen.dk/nemhandel-faelles-digital-infrastruktur | 표준: OIOUBL과 Peppol BIS. 외국 공급자 송신 방법은 페이지에 없음(미확인) |

## 미확인
- Q1: Malmö->Malmö/Göteborg/Stockholm 구체 운임(Zon 매핑 미확인), 100~200 kg 소량 건 가격, 연료할증 요율, 테일리프트 요율(소량), 최대 높이(DHL), Bring/Schenker/Fraktjakt/Sendify/Shiplink 가격.
- Q1: "밴 약 995 kr/일"의 출처. 780 kr과 1 385 kr는 DHL Pall 표(2024-11-01, 부가세 제외, Zon 1->1~6/8)와 일치하나, 소규모 발송인 적용 여부 미확인. Malmö의 Zon 번호도 미확인.
- Q1: 소비자/중소기업용 밴 일 요금과 포함 km (Circle K, OKQ8, Hertz, Biltema). Mabi 1 205 kr는 공공조달 계약가.
- Q2: Visma eEkonomi, InExchange, Pagero, Crediflow, Kivra, SFTI 포털의 가격/한도. Fortnox/Bokio의 Peppol 명시 여부와 월/연 한도. 구매자 자체 포털이 흔한 무료 수단인지.
- Q3: VAT번호 없는 박물관/공공기관 판매의 부가세 처리와 10 000 EUR 문턱 적용 여부, 물품 판매 송장의 "reverse charge" 문구 필수 여부, 자가 차량 배송 증빙, 덴마크 박물관의 EAN/NemHandel 요건 세부, 덴마크 측 요건(skat.dk)의 스웨덴 판매자 적용.

## 열람 실패(오류 문구 그대로)
- https://www.skatteverket.se/foretagorganisationer/moms/momsvidhandelmedeulander/mervardesskattsatsereu.4.18e1b10334ebe8bc8000782.html (URL을 잘못 타이핑함): {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}
- https://inexchange.com/en/prices/customer-invoice (inexchange.se/en/priser/kundfaktura에서 302 리다이렉트된 주소): {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}
