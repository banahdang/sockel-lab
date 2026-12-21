# 스웨덴 국내 팔레트 운임 공개자료 정리 (조사일 2026-12-21)
공개 자료 편집본이며 조언 아님. 모든 수치는 WebFetch 요약본 기준(원문 PDF 직접 대조 안 함).

## 1. 운임표: 출발 Zon 2(말뫼 21x) → 도착 구역 (DHL Service Point Inrikes Pall)
출처: https://www.ehandel.se/wp-content/uploads/2025/11/DHL-Service-Point-Inrikes-Pall-241101.pdf (제3자 호스팅 사본, DHL 원본 아님)
유효: 2024-11-01부터 "until further notice". 부가세 별도. 유가할증(DMT) 별도(당일 요율, 금액 미기재). 전자 접수(EDI 등)·표준라벨 전제.
출발 Zon 1~6, 8은 동일한 한 행을 공유 -> 말뫼(Zon 2) = Zon 1 행.

| 도착 구역 | 대표 지역 | 1 팔레트 | 2 팔레트 | 3 팔레트 | 반팔레트(1~6개, 개당 아님: 표기는 shipment당) |
|---|---|---|---|---|---|
| 1~6, 8 | Stockholm(1), Skåne(2), Göteborg(3) 등 | 780 | 1385 | 1994 | 429 |
| 7, 10 | (지역 미확인) | 902 | 1599 | 2302 | 498 |
| 9 | (지역 미확인) | 889 | 1577 | 2272 | 492 |
| 11 | (지역 미확인) | 1134 | 2015 | 2900 | 624 |
| 12 | Umeå 90x (Zon 12) | 1320 | 2341 | 3368 | 725 |

- 구역 매핑 출처: https://www.dhl.com/content/dam/dhl/local/se/dhl-freight/documents/pdf/se-freight-price-zones-in-sweden-sv.pdf (유효일 미기재): 21x=Zon2, 22-23x=Zon2, 41x=Zon3, 11x=Zon1, 90x=Zon12. Skåne 내부 = Zon2->Zon2 = 780.
- 주의: 사본 요약에서 Zon1->12 3팔레트 3368 vs Zon12->1 3372 불일치. 반팔레트 행의 "1~6개" 표기 의미(shipment당 가격인지)는 원문 대조 필요.
- 최대 과금중량 팔레트 800 kg / 반팔레트 400 kg. 1 shipment 최대 3팔레트 또는 반팔레트 6개.
- 제한: 별도 거리구간표(km)도 있으나 미추출.
- 우리 가정 "1 팔레트 + 반팔레트" 조합 가격(780+429=1209)은 문서가 조합 요율을 명시하지 않아 합산은 미확인(추정).

### DHL 기타 구역 표 (같은 문서의 Zon 7, 9~12 출발)
출발이 말뫼가 아니므로 생략(반송/반대방향 참고용). 필요 시 위 출처 참조.

## 2. 추가 서비스 (DHL, 유효 2026-11-01부터)
출처: https://dhl.com/content/dam/dhl/local/se/dhl-freight/documents/pdf/se-freight-price-list-additional-services-sv.pdf
부가세 포함 여부 미기재. 유가할증 여부 미기재. 요약기가 "열 순서를 서비스에 확실히 매핑하기 어렵다"고 경고 -> 아래는 원문 대조 필수.
- 바카겔뤼프트(bakgavellyft): 1,000-3,900 kg 무료; 3,901-14,040 kg 165 kr/pall (팔레트당 750 kg 환산). 우리 150 kg 화물은 무료 구간(해석 필요, 원문 확인).
- 인뵈르닝(inbärning), 건당: 1-25 kg 105; 26-150 kg 165; 151-299 kg 280; 300-999 kg 395; 1000-2500 kg 615. 팔레트당: 반 140, 전체 280. 지정 장소까지(anvisad plats): 26-150 kg 745; 151-299 kg 895.
- 통지(avisering): 105/135/135/115/…/175/175/200 kr 중 하나(제품별, 어느 열인지 미확인).
- 개인 수령자 배송(privatperson): 열 값 55/180/180/1245/…/250/250 (어느 열인지 미확인). 시간예약 별도.
- 업무시간 외 상/하차: 평일 260 kr (최소 1,560), 주말/공휴일 395 kr (최소 2,390).
- Sendify DSV System Pallet 페이지: 인뵈르닝 옵션 있음, 금액 미기재. https://help.sendify.com/en/dsv-system-pallet

## 3. 유가할증
- DHL: https://www.dhl.com/se-sv/home/vara-divisioner/frakt/kundservice/tillaggsavgifter.html 에는 비율 미기재(별도 PDF "Drivmedels- och Valutatillägg för Inrikes Vägtransporter..." 링크만). 기존 인지 58.7%(Pall)는 월 불명 -> 이번에도 재확인 못함: 미확인.
- DB Schenker(현 DSV 병합) 2025-12 국내: Gods(DB SCHENKERsystem 포함) 31.14%, Paket 9.05%, Termo 34.77%. 출처 https://www.dbschenker.com/resource/blob/2475450/5abd905a72683572fb3109dc766edc3c/dec-2025-dmt-sek-sve-data.pdf (2025년 12월 한정, 1년 전 자료). 2026 최신치 PDF는 못 찾음.
- DSV 국내 연료조정: 2026-12-05~2027-01-04 유효, 85.76%(Sweden domestic 및 E-parcel/E-pallet 동일 행), "dec -15" 연료수준 기준 오퍼 대상. 제품 세분 없음, 의미(기준 조정치인지 총률인지) 불명확 -> 사용 금물. https://docs.dsv.com/countries/sweden/vdb-och-marpol/inrikes-drivmedelsjustering-bas1512pdf/
- Fraktjakt/Sendify: 표시 가격에 유가할증 포함(Fraktjakt "all-inclusive", Sendify DSV System Pallet 가격에 포함).

## 4. 팔레트 규격·책임
- DHL Pall (https://www.dhl.com/se-sv/home/vara-divisioner/frakt/inrikes/eur-pall-foretag.html): 전체 120x80 cm, 높이 최대 220 cm, 800 kg, 건당 3개; 반 60x80, 높이 150 cm, 400 kg, 6개. 우리 조립 구조물(플린트 1.2 m + 팔레트)은 전체 팔레트 220 cm 이내, 반팔레트 150 cm 이내 -> 한도 내(단 반팔레트는 팔레트 높이 포함 150 cm 주의).
- PostNord Pallet (https://www.postnord.se/en/business/sending/large-heavy-and-bulky/postnord-pallet/): 전체 120x80, 1,000 kg, 북유럽 높이 2.2 m; 반 60x80x150, 500 kg; 1/4 60x40x120, 200 kg. 가격 미공개(계약고객용 가격표).
- Sendify DSV System Pallet: 15-220 cm 높이, 팔레트당 999 kg, 건당 최대 2,499 kg.
- 책임한도: DHL Freight 일반조건 2026-11-01, 국내 도로운송 10.1: 150 SEK/총 kg (https://www.dhl.com/content/dam/dhl/local/se/dhl-freight/documents/pdf/se-freight-general-terms-and-conditions-sv-01112026.pdf; 문서 절반만 읽음). DHL Service Point/Hemleverans Paket: 500 SEK/kg. PostNord·Schenker 한도: 미확인. Sendify: "무게 기준 한도", 금액 미기재.
- 예: 150 kg 화물 DHL 기본 책임 = 최대 22,500 SEK (150x150, 계산상 값).

## 5. 계약 없이 1팔레트 예약 가능?
- DHL: 페이지에 명시 없음, "Bli avtalskund"/견적요청 유도. 미확인.
- PostNord Pallet: 사업자 고객 전환 및 EDI 사전통지 요구. 계약 필요로 보임(명시 아님).
- Sendify(DSV System Pallet): 팔레트 개별 예약 가능한 중개 서비스로 보이나 비계약/개인 가능 여부는 해당 페이지에 미기재, 가격은 예약 화면에서만 표시.
- Fraktjakt: Basic 0 kr/월, 건당 요금만; "Send Packages & Pallets" 링크가 있으나 팔레트 상세·가격 없음. 사업자는 부가세 별도 표시. https://fraktjakt.se/om_fraktjakt/pricing?locale=en
- 중개 가격 공개(참고): offerta.se 가이드(2026-12-04): 국내 0-30 mil 300 kg 터미널-터미널 600-900 kr; 30-80 mil 500 kg 문전 1,200-1,900 kr; Stockholm-Malmö 700 kg 시간지정 1,600-2,400 kr. 부가세 여부 불명, 견적사 이익 사이트의 일반 범위, 출처 신뢰도 낮음. https://offerta.se/guider/flytt-och-transport/vad-kostar-en-palltransport

## 6. 소포 대안 (20-35 kg)
- Bring Hemleverans av paket(Home Delivery Parcel) 스웨덴 국내, 부가세 별도, 유가·유황할증 별도, 2026-07-01부터: 20 kg 556 / 25 kg 627 / 30 kg 699 / 35 kg 770 SEK. 최대 35 kg, 부피 0.25 m3 (치수 한계 미기재). 문서 제목 "개인 수신자 대상 소포" 가격표이므로 발송자 조건 불명. https://www.bring.se/nyapriser/Prislista-paket-till-privatpersoner_01072026.pdf
- DHL 소포 공개표(개인 직접결제): 1 kg 73 kr ~ 15-20 kg 199 kr; 20 kg 초과 가격 없음; 최대 길이 120 cm, 길이+폭+높이 200 cm; 부가세·유효일 미기재. https://www.dhl.com/se-sv/home/frakt/skicka-paket-nu-inom-sverige-och-eu/priser-och-leveranstider.html
- PostNord, DB Schenker parcel: 공개 목록가 확인 못함(Avropa 공공조달 가격표는 일반 민간용 아님).

## 운임표 자리값으로 쓸 수 있는 것 / 없는 것
쓸 수 있음(자리값, 라벨 "목록가 예시, 부가세·유가할증 별도, 확정 아님"):
- DHL Zon 2 출발 1팔레트: Skåne/Göteborg/Stockholm 780 kr, Umeå 1,320 kr; 반팔레트 429/725 (출처 있음, 단 2024-11 목록, 제3자 사본, 계약 전제 상품).
- Bring 20-35 kg 소포 556-770 kr(부가세·유가할증 별도, 2026-07 유효).
- 규격 한도(DHL 220/150 cm, 800/400 kg).
쓰면 안 됨:
- 유가할증 수치(DHL 미확인, Schenker 2025-12 한참 지난 값, DSV 85.76% 불명확).
- 추가요금 (열 매핑 불확실).
- "1 팔레트 + 반팔레트" 합산가(조합 요율 미확인).
- 비계약 예약 가능 여부, PostNord/Schenker/Sendify/Fraktjakt 팔레트 가격(미공개).
- offerta 범위(견적사 마케팅).
- 2026 기준 팔레트 목록가는 2024-11 목록 이후 개정 여부 불명 -> 실제 청구액은 계약·유가할증에 따라 크게 달라질 수 있음.

## 열람 실패·찾지 못함
- https://docs.dsv.com/countries/sweden/transportvillkor/s/priser-och-villkor-for-s-parcel-datapdf/ : 오류 문구 "PROVENANCE_REQUIRED ... The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry." (열람 실패)
- https://www.dbschenker.com/resource/blob/667598/b5d5c0...pdf : "REDIRECT DETECTED ... 302 Found" -> docs.dsv.com 로 이동(위 실패).
- DHL 유가할증 PDF(월별 DMT 58.7% 출처): 링크 URL 미확보, 검색 미발견.
- DHL 일반조건 PDF: 196,712자 중 앞 100,000자만 해석(나머지 미확인).
- PostNord/Schenker/Sendify/Fraktjakt 팔레트 공개 가격표, Schenker 2026 유가 PDF: 미확인.
