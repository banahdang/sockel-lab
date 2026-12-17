# 벤치마크 S9 (2026-12-17)

모든 내용은 WebFetch가 반환한 렌더링된 페이지 텍스트의 요약본(작은 모델 경유)에 기반. 검색 스니펫만 본 것은 별도 표시.

## 1. Solits / podierochmontrar.se
열람 URL: /kreativ-design/ , /163-podium-rund/ , /210000000-ekpodium.html , /podium-vitrinkåpa-designa (Egen design)

**제품 페이지 (Ekpodium, 맞춤 원목)**
- 가격: 맞춤품 "SEK 0 exkl. moms" / "SEK 0 inkl. moms" 로 표시됨(= 맞춤 가격 미표시). 연관 고정 사이즈: 20x20x60 cm 1 788 SEK, 30x30x115 cm 4 980 SEK (moms 표기 미확인).
- 사이즈: 20/25/30 cm 정사각, 높이 60-115 cm. "max. ca 10 % avvikelse" (가로세로 약 10% 오차).
- 소재: "Massiv ek", 무처리. 두께 미확인. 하중: "obegränsad".
- 납기: "22-25 arbetsdag(ar)", 연관 품목 9-30 영업일. 겨울엔 더 걸릴 수 있다고 경고.
- 옵션: 플라스틱 가구 발. 무게 "0 kg"(플레이스홀더로 보임).
- 둥근 podium 페이지(/163-podium-rund/): 주로 플라스틱, 가격/두께/하중/납기 미기재. 흰색·검정·지정색.
- /kreativ-design/: "Anpassningar - vår styrka", "Många tillgängliga från lagret", 전화·메일·채팅 위젯, 결제 로고(PayPal, Visa, Mastercard, bank transfer).

**Egen design 컨피규레이터**
- 모델 선택(Podie, Skåppodium, Industriella podier) → RAL 색상 목록(약 200개) → 치수 "Längd x bredd x höjd" (최소/최대 범위 미확인).
- 상판 선택, 쇼케이스 커버(높이, 도어 방향 "Högerhängd/Vänsterhängd dörr"), 받침 여부("always add extra 5 cm" 높이 추가), 조명 1/2/4 스팟 LED(6000K, 커버 미선택 시 "Passar inte i vald vitrinkåpa"), 턴테이블, 전선 색(흰/검정).
- 바퀴: 없음/미확인. 가격 갱신 방식: 미확인(가격 수치 안 보임). 가격 표기 "exkl. forsända, exkl. moms".
- 주문: 이름/메일/전화/코멘트 입력 후 "Sänd i varukorg"; "frågor besvaras ... inom några timmar" 취지. 즉 견적형 장바구니에 가깝다. 결제 로고는 카드/PayPal/계좌이체; 기관용 청구서(faktura) 여부 미확인.

**배송 페이지**: /content/8-försända-hämta — 열람 실패 (배송비 규칙·택배 기간 미확인).

## 2. 갤러리/박물관 플린스 전문 제조사
전문 제조사(영국/독일)를 찾지 못함. 영국 검색 결과는 전부 cutmy(제외 대상) 또는 Crown Fine Art(물류 업체), 독일어 검색은 eBay/1stDibs 등 무관한 결과뿐. 대체로 아래 두 곳을 봄(플린스 전문은 아님, 한계 명시).

**Gallery Products (galleryproducts.co.uk/products/bespoke-solutions/)** — 갤러리 설치·방책 업체, 렌더링 텍스트 확인
- 메뉴: Home; About Us; Services(Design and development, Precision manufacturing, Installation, Load testing, Refurbishment); Products(Barrier systems, Picture hanging, Bespoke solutions); Quality; Projects; Contact.
- 컨피규레이터 없음, 견적형: "Got a project you’d like to discuss? Please get in touch".
- 가격·하중표·마감 샘플 없음. 신뢰요소: ISO9001:2015 인증, 고객명 National Gallery, Tate Britain, Leighton House Museum, Sotheby's. 회사번호 없음, 후기 없음. 주문은 연락 기반.

**Crown Fine Art (crownfineart.com/articles/new-range-bespoke-plinths-now-available)** — 뉴스 글
- 메뉴: Services, About Us, Projects, News, Contact. "fully customisable options" 문구, 가격·하중·샘플·회사번호 없음, 주문은 이메일 문의만.

## 3. Tylko (FAQ 페이지만 열람; 컨피규레이터 자체는 미열람)
- "adjust colour, depth, dimensions, and add-on features — all in real time"; "view the accurate price instantly".
- 범위 초과 치수 처리, 저장/공유: 미확인(FAQ에 언급 없음).
- 납기: 전 제품 주문제작, 생산 기간은 컨피규레이터의 "Ships in" 표시(결제 시점부터), 배송은 독일 등 약 2주, 그 외 2~3주, 주문 후 메일로 예상 도착일 안내.

## 열람 실패
- https://www.podierochmontrar.se/content/8-försända-hämta : `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`

## Sockel과의 차이와 구현 후보
1. 가격 표시: Solits는 맞춤품에 "SEK 0 exkl. moms/inkl. moms"가 노출되고 컨피규레이터에도 금액이 안 보임. Sockel은 즉시 가격(moms 제외)이 강점이므로 홈·카드·컨피규레이터 모두 "exkl. moms"와 "inkl. moms 토글"을 병기.
2. 컨피규레이터 요약 패널에 "납기: N영업일"을 가격 옆에 고정 표시(Tylko의 "Ships in" 방식). 값은 내부 규칙으로 계산.
3. 범위 밖 치수 입력 시 막지 말고 "이 크기는 맞춤 견적 요청" 버튼으로 전환(Solits는 범위 안내 없음, Gallery Products는 전부 문의형이라 중간 경로가 비어 있음).
4. 하중 표기: 경쟁사는 "obegränsad" 같은 모호한 문구. 높이·상판 크기별 허용 하중 표를 제품 페이지에 자체 시험/계산 근거와 함께 게시(수치는 사내 확정값만).
5. 신뢰 섹션: Gallery Products처럼 인증·고객명 영역을 두되, 사실로 확인된 것만 (납품 사례, 사업자번호, F-skatt 등 사내 보유 정보). 없으면 만들지 않음.
6. 주문 흐름: Solits는 "장바구니로 보내기"+문의 폼. Sockel은 "청구서로 주문" 단계를 3스텝 화면(구성→기관 정보→확인)으로 시각화하고 결제 로고 대신 "faktura 30일" 같은 내부 정책 문구 사용.
7. 치수 오차 고지: Solits "max. ca 10 % avvikelse"와 대비해 Sockel은 "치수 ±N mm 보장"을 명시(실제 공차 확정 후).
