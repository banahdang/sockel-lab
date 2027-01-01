# 65차 리서치 (sonnet 에이전트 둘, 2027-01-01). 모든 값은 도구 요약으로 읽음

## A. 벤치마크
# 벤치마크: Luminati (영국, 전시 좌대·진열 plinth)

확인일: 2027-01-01. 1곳만 열람(웹 호출 한도 30회 소진). 북유럽 업체는 찾지 못했고 유럽(영국) 업체로 대신함. BENCHMARK.md에 luminati.co.uk 도메인은 없음.
아래 인용은 모두 **도구 요약에 실린 문구**이며 원문 페이지를 직접 대조하지 않았음.

출처
- https://www.luminati.co.uk/display-plinths/custom-display-plinths/
- https://www.luminati.co.uk/flat-pack-plinth-display/

| 항목 | 확인 내용 |
|---|---|
| 구성기/고정 치수 | 구성기 설명 없음. 상품은 고정 치수, 맞춤은 별도 문의: "Simply tell us your required dimensions, and we'll build a tailored solution." 예시 상품은 300×300×400mm, 300×300×800mm 두 가지 |
| 가격 표시 | 목록: "From £137.66 £114.72 Ex VAT" 또는 "Price on Application". 상품 쪽: £348.82와 "£290.68 Ex VAT" 병기. 큰 숫자가 VAT 포함이라는 표시는 없음(비율 1.2이므로 포함가로 추정) |
| 주문 방식 | 상품 쪽에 "Add to cart"와 "Bespoke Enquiry" 둘 다. 맞춤은 문의 양식·이메일·전화(월-금 8:30-17:00) |
| 선택·생략 옵션 | 로고 유/무, 색(Black/White), 높이(400/800mm), 수량. 별도 부가 항목은 없음. 목록 필터에는 조명·덮개·소재(plywood 포함) |
| 최소 금액 | 맞춤 작업은 최소 £250 ex VAT |
| 납기 | 기간 미기재. "Lead time commences from receipt of suitable artwork" |
| 운송 | "SPEND £125 EX VAT FOR FREE UK* DELIVERY ON SELECTED ITEMS" (별표 조건은 두 쪽에서 확인 안 됨) |
| 휴무 안내 | 12/24~1/3 주문은 "will be processed on the 4th of January 2027" |
| 보내기 전 요약 | 장바구니 담기 후 팝업에 품목과 "ex VAT" 소계. 로고 주문은 확인 메일의 주문번호를 붙여 아트워크를 메일로 보냄. 결제 단계 화면은 보지 않음 |

## 작은 맞춤 제작 사이트가 따라 할 만한 것
1. 같은 상품 쪽에 표준 치수 "바로 담기"와 "맞춤 문의"를 나란히 두기.
2. 맞춤 최소 주문 금액을 쪽에 미리 밝히기.
3. 휴무 기간 주문의 처리 시작일을 날짜로 알리기.

## 따라 하지 말 것
- VAT 포함가에 라벨이 없음, 납기 기간이 없음, 무료 배송 조건이 설명되지 않음. 세 가지는 명시하는 편이 낫다.

## B. 회계 프로그램 값
# 회계 프로그램 공개 가격 재확인 (2027-01-01)

대상: 청구서가 연 몇 건이고 공공기관에 Peppol 전자청구서를 보내야 하는 enskild firma / 작은 aktiebolag.

**열람 방식**: 아래 값은 모두 WebFetch 도구의 응답(쪽 본문의 요약과 인용)으로 읽었고 원문 전체를 직접 읽지 않았다. 일부는 도구의 저장본(괄호에 수집 시각, UTC).

## 표

| 서비스 / 요금제 | 값 | 부가세 | Peppol 전자청구서 | 무료 요금제 |
| --- | --- | --- | --- | --- |
| Bokio **Premium** (전자청구서가 되는 가장 싼 요금제) | 359 kr/월(연 결제, 4,308 kr/년), 분기 결제 409 kr/월 | 별도 | Peppol 언급 없음. e-faktura 건당 3 kr | 확인 안 됨(14일 체험) |
| Bokio **Basic** (가장 싼 요금제) | 269 kr/월(연 결제, 3,228 kr/년), 분기 결제 319 kr/월 | 별도 | 쪽끼리 다름(아래 1) | 위와 같음 |
| Fortnox **Bokföring & Fakturering** | 368 kr/월 (2026-12-01부터 판매) | 별도 | Peppol 언급 없음. 보내기 3 kr/건, 받기 4,90 kr/건. 필요한 요금제 표시 없음 | 확인 안 됨(신규 창업 첫 반년 무료) |
| Fortnox **Bokföring** (장부만) | 199 kr/월 | 별도 | 위와 같음 | 위와 같음 |
| Spiris **Starta** (Bokföring & Fakturering) | 199 kr/월 (청구 19 kr/st, 장부 100건/년 뒤 35 kr/건). 계속 쓰면 12개월 약정 | 표시 없음 | 요금 쪽에는 언급 없음. Spiris 블로그는 PEPPOL BIS Billing 3 충족이라고 씀(요금제 지정 없음). 전자청구서 건당 값 미확인 | 상시 무료는 확인 안 됨(12개월 이내 신규 회사는 6개월 0 kr, Starta·Driva) |

Spiris의 다른 요금제: Driva 349, Skala 549, Växa 749, Lyfta 1 249 kr/월(Växa·Lyfta는 급여 포함).

## 앞선 기록(2026-12-20)과 대조

| 앞선 값 | 지금 |
| --- | --- |
| Bokio 269 ~ 599 kr/월 (부가세 표기 없음) | **변동 없음**. 가격표 쪽은 "Priserna inkluderar inte mervärdesskatt (moms)" → 부가세 별도로 확인 |
| Bokio 연차보고서 서비스 1,795 kr | **변동 없음** (aktiebolag, 별도 청구) |
| Fortnox 장부 199 kr/월 | **변동 없음** (부가세 별도) |
| Fortnox 장부 + 청구 368 kr/월 | **변동 없음** (부가세 별도) |
| Fortnox K2 제출 건당 200 kr | **변경: 200 → 209 kr** (2027-01-01부터라고 예고). 쪽은 이 값이 Bokslut & Skatt för byråer와 Bolagshanteraren Plus에만 적용된다고 함. 일반 사업자가 직접 낼 때의 값은 미확인 |
| Spiris 199 ~ 1,249 kr/월 (부가세 표기 없음) | **변동 없음**. 부가세 표기는 여전히 확인 안 됨 |

## 주의할 점
1. Bokio: 전자청구서 안내 쪽은 "Premium, Business eller Plus"가 필요하다고 하고, 요금 쪽 요약은 네 요금제 모두 3 kr/st로 보인다. 앞선 기록은 Basic에 Fakturering 추가(89 kr/월)가 필요하다고 적었다. 89 kr 추가 항목은 가격표에 있으나, 그것으로 Basic에서 전자청구서가 되는지는 이번에 확인 안 됨.
2. 앞선 기록(OPS.md 114행)은 Fortnox 온라인판도 Peppol 발송을 명시한다고 적었으나, 이번에 읽은 Fortnox 두 쪽(prislista, e-faktura)에서는 Peppol이 보이지 않았다. 다른 쪽에 있을 수 있어 "틀렸다"는 뜻은 아니다.
3. 개인사업·소규모에게 어느 요금제가 맞는지는 장부 건수·청구 수에 따라 달라진다.

## 출처
- Bokio 가격표: https://www.bokio.se/hjalp/bokio-medlemskap/priser-och-prenumeration/prislista-for-bokios-tjanster/
- Bokio 요금: https://www.bokio.se/priser/ (저장본 2026-12-31 13:52)
- Bokio e-faktura: https://www.bokio.se/fakturering/e-faktura/
- Fortnox 가격표: https://www.fortnox.se/prislista (저장본 2026-12-31 22:40)
- Fortnox e-faktura: https://www.fortnox.se/produkt/faktureringsprogram/e-faktura
- Spiris 요금: https://spiris.se/priser (저장본 2026-12-31 17:39)
- Spiris 장부·청구: https://www.spiris.se/ekonomiplattform/bokforing-fakturering
- Spiris 청구: https://www.spiris.se/ekonomiplattform/bokforing-fakturering/fakturering (저장본 2026-12-28 17:40)
- Spiris FAQ: https://www.spiris.se/ekonomiplattform/bokforing-fakturering/fakturering/faq (저장본 2026-11-30 07:41)
- Spiris 블로그: https://www.spiris.se/blogg/fakturering/lagkrav-e-faktura

열람 실패: 없음. 웹 호출 15회(한도 14회를 1회 넘김. 마지막 검색의 결과는 위 내용에 쓰지 않음).

이 문서는 공개 자료를 모아 정리한 것이며 세무·법률 자문이 아니다.

## C. 가게·진열 후보(원본 5행. 저장소에는 넷만 넣음: Skattkammaren은 적합도 2라 뺌)
```
id,기관,도시,국가,세그먼트,유형,전시 성격,구매 담당 역할,공개 연락 경로,출처 URL,적합도와 이유,상태,다음 행동,비고,확인일
P-553,Steninge Glashytta,"Halmstad (Gullbrandstorp, Vilshäradsvägen 2)",SE,가게·진열,유리 공방(직접 구매 가능),"유리 제작 관람·체험, 유리 제품 판매. 매장 진열 방식은 미확인",유리 장인·대표 (추정),"대표 경로 미확인 (웹 www.steningeglashytta.se, 열람 안 함)",https://www.arrivalguides.com/en/Travelguide/HALMSTAD/art/steninge-glashytta-8306,4: 유리 작품은 좌대·큐브 진열과 잘 맞음(추정). 영업 지속 여부 미확인,미접촉,공식 사이트에서 영업 여부·대표 경로 확인,관광 안내 쪽 본문을 도구 요약으로 읽음(게시 시점 미확인),2027-01-01
P-554,Perstorp 101,Halmstad 권역 (Getinge 인근),SE,가게·진열,농가 인테리어 상점(작은 카페 겸업),"엄선한 인테리어 소품, 식물·꽃. 러스틱한 분위기",가게 주인 (추정),"대표 경로 미확인 (웹 https://www.perstorp101.se/, 열람 실패)",https://www.destinationhalmstad.se/en/experience/shopping/unique-home-furnishings---flea-markets-and-second-hand-shops,3: 자작 합판 진열대가 분위기에 맞을 수 있음(추정). 규모 작음(추정),미접촉,"대표 경로가 휴대전화뿐인지 확인, 그렇다면 목록에서 제외",Destination Halmstad 본문을 도구 요약으로 읽음. 자체 사이트는 열람 실패,2027-01-01
P-555,Mia's Inspiration och Inredning,Halmstad 권역 (Eldsberga 외곽),SE,가게·진열,인테리어·꽃 상점(개조한 마구간),"가구·소품과 꽃, 계절마다 상품 교체",가게 주인 (추정),"대표 경로 미확인 (웹 https://miasinspiration.com/butik/, 열람 실패)",https://www.destinationhalmstad.se/en/experience/shopping/unique-home-furnishings---flea-markets-and-second-hand-shops,3: 계절 교체 진열에 라이저·큐브 수요 가능(추정),미접촉,"대표 경로가 휴대전화뿐인지 확인, 그렇다면 목록에서 제외",Destination Halmstad 본문을 도구 요약으로 읽음. 자체 사이트는 열람 실패,2027-01-01
P-556,Holms Magasin,Linköping (시 남쪽 근교),SE,가게·진열,미술·공예 부티크(개조한 곡물 창고),지역 작가의 목공·가죽·섬유·장신구·사진과 농산물. 강좌·전시·마켓 운영,매장 운영자 (추정),대표 경로 미확인 (관광 안내 쪽에 '웹사이트 방문' 링크만 있고 주소는 안 보임),https://visitlinkoping.se/en/se-och-gora/holms-magasin,4: 여러 작가 상품과 전시를 함께 운영해 진열대 수요 가능(추정),미접촉,공식 사이트를 검색해 대표 경로 확인,"visitlinkoping 본문을 도구 요약으로 읽음(저장본, 수집 시점 미상)",2027-01-01
P-557,Skattkammaren,"Linköping (Bergs Slussar, Göta 운하)",SE,가게·진열,소형 상점,"자체 디자인 상품, 장신구, 의류, 골동품, 재활용품",가게 주인 (추정),대표 경로 미확인 (관광 안내 쪽에 '웹사이트 방문' 링크만 있고 주소는 안 보임),https://visitlinkoping.se/en/se-och-gora/skattkammaren,"2: 작은 매장, 운하 관광철 영업일 가능성(추정)",미접촉,공식 사이트·영업 시기 확인,"visitlinkoping 본문을 도구 요약으로 읽음(저장본, 수집 시점 미상)",2027-01-01
```
