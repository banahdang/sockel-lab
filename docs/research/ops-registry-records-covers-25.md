# OPS 25차: 등기 공개 정보 / 주문 기록 / 운반 덮개 값

- 조사일 2026-12-22. 공개 자료 정리이며 세무·법률 자문 아님. 연락·가입·제출 없음.
- 열람 표시: **요약** = WebFetch 요약 응답(원문 전체를 직접 읽은 것이 아님). 이번 열람은 모두 요약이며 "전문" 열람은 없음. **저장본** = 도구가 저장본이라고 표시. **제목만** = 검색 결과의 제목·URL만 봄.
- "(추정)" = 총괄의 판단·계산이며 출처의 진술이 아님.

## 1. 등기에 공개되는 개인 정보

### 1-1. enskild firma 와 aktiebolag

| 항목 | enskild firma | aktiebolag |
| --- | --- | --- |
| 식별번호 | 조직번호 = 소유자 personnummer [S1][S2] | 회사 고유 조직번호. 개인 번호가 청구서에 실리지 않음 [S3] |
| 부가세 번호 | SE + personnummer 10자리 + 01 [S3] | 회사 번호 기반 |
| 검색 가능성 | SCB 기업등록부 API에 personnummer가 `peOrgNr`로 들어가고, 이름은 본인 이름, 소재지는 주민등록 코뮌(민간 안내, 저장본) [S4]. 반면 다른 민간 글은 "allabolag·Bolagsverket에서는 회사처럼 검색되지 않는다"고 함 [S3]. **두 설명의 범위가 달라 확정 못 함** | 이사: 성명, personnummer(없으면 생년월일), 우편주소, 다르면 거주지(hemvist)를 신고 [S5]. 한 로펌 글은 등기에 성명과 personnummer가 보인다고 함 [S6] |
| 집 주소 | 주민등록 주소는 SPAR를 거쳐 Hitta·Merinfo 등에 나옴. 등기 주소를 바꿔도 이 주소는 남음 [S7] | 신고 항목은 위와 같음 [S5] |
| 별도 주소·c/o | 가능. 등록 주소는 사는 곳이 아니어도 되고 särskild postadress를 쓸 수 있음(Synlighetsverket가 Bolagsverket를 인용한 2차 요약) [S7] | 우편주소와 거주지를 따로 적는 구조 [S5]. 거주지까지 가려지는지는 미확인 |

- Riksdag 서면 질의 2021/22:1248: enskild firma의 조직번호가 personnummer라는 점이 문제로 제기됐고, 재무장관 답은 "enskild firma는 법인이 아니어서 소유자의 personnummer로 식별한다"였으며 대체 번호 계획은 언급하지 않음 [S1, 요약].
- 상호 등록을 하면 상업등기에 이름·personnummer·우편주소가 들어감. Synlighetsverket는 Bolagsverket가 이를 온라인 검색으로 직접 공개하지는 않는다고 적음 [S7].
- 검색 서비스 삭제: utgivningsbevis가 있는 서비스라도 IMY는 직접 지워 줄 수 없고, 운영자에게 GDPR 삭제를 요청하라고 안내 [S8, 저장본]. Merinfo 프로필은 BankID로 삭제 요청 가능하다는 민간 안내 [S3]. 삭제해도 청구서에는 번호가 남음 [S3].
- 등기 개인정보의 법적 틀: 영업·신용·직접마케팅 등 목적의 제공 가능, 등기 정보에는 GDPR 제한권(18조) 미적용 [S5, 저장본].

### 1-2. 2024 ~ 2026 변화
- Bolagsverket 공개 서비스에서 personnummer·주소를 숨기기로 한 변경: **찾지 못함**(Bolagsverket 쪽이 봇 확인 화면이라 원문 확인 불가. 없다는 뜻이 아님).
- **실소유자(verklig huvudman) 등록부**: 전면 공개 규정은 EU 법원 판결로 효력을 잃었고, 새 법은 당국·자금세탁방지 의무자·"정당한 이익"이 있는 사람(Bolagsverket 심사, 언론·시민단체 포함)에게만 제공. 증명 유효 3년. 시행 예정 2026-07-01 [S9, 위원회 보고서 2025/26:FiU35 요약]. Bolagsverket에 "이제 접근을 신청해야 한다"는 소식 제목이 있음 [S10, 제목만].

### 1-3. Bolagsverket 요금·기간 (2026)
**Bolagsverket 요금표 원문은 열지 못함(봇 확인 화면).** 아래는 2차 자료.

| 항목 | 값 | 출처 |
| --- | --- | --- |
| enskild firma 상호 신규 등록 | 약 1,200 kr | redovisning.ai(민간, Bolagsverket를 출처로 표기) [S11] |
| aktiebolag 신규, 전자 / 종이 | 1,900 / 2,200 kr | 같은 곳 [S11]. 기존 기록에 2,400 kr라는 다른 민간 값도 있음 |
| aktiebolag 상호 변경(참고) | 2,200 kr | verksamt.se 웨비나 문답 2025-10 [S12, 저장본] |
| aktiebolag 처리 | 담당자 배정까지 약 7일, 보완 요청이 있으면 더 걸림 | 같은 곳 [S12] |
| enskild firma 등록 처리 기간 | 미확인 | |

2025-06-19부터 신규·변경 요금이 바뀌었다는 Bolagsverket 소식이 있음 [S13, 제목만. 본문 열람 실패].

### 1-4. enskild firma → aktiebolag 전환 (Skatteverket [S14][S15], 요약)
1. aktiebolag을 먼저 만들어 Bolagsverket에 등록.
2. 회사가 사업의 자산·부채를 넘겨받음. 차액은 보통 본인이 회사에 받을 채권(차용증 권장).
3. 시가보다 싸게 넘기면 원칙은 인출 과세. 예외(과세 없음)는 모두 충족해야 함: 회사가 스웨덴에서 사업소득 과세 대상 / 사업 전체 또는 사업 부문 전체 이전 / 모든 주식이 kvalificerade / 회사에 이월 결손 없음.
4. periodiseringsfond는 조건부 이전(같은 금액 출자), expansionsfond는 79.4 % 출자와 신고.
5. 전환 자체에는 부가세 없음. 일부 재고·부동산은 매입세액 조정 서류 필요.
6. 예납세 신고(SKV 4314) 다시 제출.
7. 개인사업 쪽: F-skatt·부가세(해당하면 고용주) 말소. verksamt.se 전자서비스 또는 SKV 4639 [S15].
- 새 회사는 **자기 F-skatt를 신청하고 부가세를 따로 처리** [S16, 신규 AB에 대한 설명. 전환 사례를 직접 말한 것은 아님]. 즉 번호를 옮길 수 없고 새로 등록(추정).

## 2. 주문 기록을 둘 곳 비교표

"손일" 열은 지금(Netlify Forms 알림을 읽고 손으로 정리)과 견준 **추정**.

| 선택지 | 값·한도 | API·읽기 | GDPR·위치 | 주문당 손일(추정) |
| --- | --- | --- | --- | --- |
| (a) Netlify Forms만 | 크레딧 요금제: 접수 무료·무제한 [N1][N2]. 옛(legacy) 무료: 사이트당 월 100건 [N3]. 보존 기간 미확인 | `GET /forms/{id}/submissions` [N4]. 상태를 쓰는 기능은 확인 못 함 | 저장 위치 공식 확인 못 함(포럼 답변자는 미국일 것이라 함) [N5] | 줄지 않음. 상태를 적을 곳이 따로 필요 |
| (b1) Netlify Blobs + Function | 무료 요금제 월 300 크레딧, 넘으면 충전 없는 하드 한도 [N2]. 함수 10 크레딧/GB-시, 배포 15 크레딧/회 [N6]. Blobs 별도 요율 표시 없음. 객체 5 GB [N7] | 함수에서 읽기·쓰기 [N7] | 기본 저장 지역 us-east-2. `eu-central-1`(프랑크푸르트)은 **모든 호출에 region 지정** 필요 [N7]. 함수 지역 선택은 Pro 이상 [N8] | 승인 누름 기록 -1. 상태 변경 화면을 만들어야 함, 바꾸는 손 1회/단계 |
| (b2) Netlify Database + Function | 무료: DB 3개, 48 compute unit/기간, 저장 5 GB, 전송 5 GB. 10 크레딧/CU, 저장은 당분간 무료 [N9] | SQL | 지역 표시 없음 [N9] | (b1)과 같음. 이 규모에는 과함(추정) |
| (c) Google Sheets + Apps Script | 개인 계정: 실행 6분, 동시 30, 메일 수신자 100/일, URL Fetch 20,000/일(Workspace는 1,500, 100,000) [G1]. 개인 계정 사용료 값은 미확인. Workspace Starter $7/사용자·월(세금 별도) [G2] | 웹 앱으로 JSON 반환(이번에 문서 확인 안 함) | Starter에는 데이터 지역 표시 없음, Enterprise만 [G2] | 표에서 상태 칸 고치기 1회/단계. 접수→표 자동화를 만들면 옮겨 적기 -1 |
| (d1) Airtable | 무료: base당 1,000행, **월 1,000 API 호출**(초과 시 1회 30일 유예 뒤 차단), 5 req/s. Team $20(연)/$24(월)·사용자, 50,000행·100,000호출 [A1][A2] | REST | EU 저장 미확인 | 상태 1회/단계. 상태 쪽 조회마다 호출을 쓰므로 캐시 필요(추정) |
| (d2) Baserow | 무료: workspace당 3,000행, 2 GB. Premium $10(연)/$12(월)·사용자 [B1] | REST·webhook [B1]. 호출 한도 숫자 미확인 | 클라우드는 **독일(EU)** 저장 [B2] | (d1)과 같음 |
| (d3) Notion | API 분당 180회(Business 미만) [T1]. 무료 요금제의 블록 한도는 미확인 | REST | EU 저장은 Enterprise만 [T2] | (d1)과 같음 |

### (e) 회계 프로그램을 기록으로 쓰기

| 제품 | 고객이 링크로 견적 승인 | 주문 상태 | 값 | API |
| --- | --- | --- | --- | --- |
| Bokio | **없음**: 고객은 Bokio에서 승인할 수 없고 직접 상태를 바꿔야 함 [K1] | 견적 상태를 수동 변경 | 269(연납)~599 kr/월, 부가세 표기 없음. Basic은 청구 기능 89 kr 추가 [K2] | 공개 REST. Plus·Premium·Business에 비공개 연동 포함, Basic은 추가금 [K2][K3] |
| Spiris | 견적 화면의 승인 도움말에는 링크 승인이 없음: 밖에서 받은 승인을 사용자가 "Godkänn" 처리 [V1]. 별도 서명 서비스(BankID) **22 kr/서명 + SMS 3 kr**, 정기료 없음 [V2] | 견적 Skickad→Godkänd [V1] | 199~1,249 kr/월, Offert & Order 129 kr/월, Integration 119 kr/월(Starta·Driva), 부가세 표기 없음 [V3] | 가격 쪽에 API 언급 없음 [V3] |
| Fortnox | 견적 기능 도움말에 링크 승인 언급 없음 [F1]. **Arkivplats의 e-signering**으로 PDF를 BankID 서명받는 것은 가능(PDF만) [F2]. 견적 화면에서 바로 되는지 미확인 | 견적→주문→청구 [F1] | 부가세 별도: Offert & Order 109, Arkivplats 109, Fakturering 99~169, Integration 209 kr/월, 서명 19 kr/건 [F3, 저장본] | 연동에는 integration 라이선스(월 요금) 필요 [F4] |

- 회계 프로그램 세 곳 모두 **고객용 주문 상태 쪽**은 찾지 못함. `?status=SK-1234`가 직접 읽으려면 API와 함수가 별도로 필요(추정).
- 손일(추정): Bokio = 승인 확인 뒤 상태 바꾸기 +1. Spiris·Fortnox 서명 = PDF 올리기·서명 요청 +1, 승인 추적 -1.

**현재 최선(추정, 결정은 YJ)**
- 첫 주문 전에는 만들지 않는다는 기존 판단 유지.
- 만들 때는 (b1) Netlify Blobs + Function: 새 공급자·가입이 늘지 않음. 조건: `region: "eu-central-1"`을 모든 호출에 지정, 상태 쪽에는 개인 정보를 내보내지 않음, 추측할 수 없는 열쇠를 붙임(`SK-1234`만으로는 남의 주문을 열 수 있음).
- 표를 손으로 고치고 싶으면 Baserow(EU 저장).
- 먼저 확인할 것: 사이트의 Netlify 요금제가 크레딧형인지 legacy인지. 크레딧형 무료는 한도에 걸리면 충전 불가.

## 3. 운반용 덮개·포장 값

| 물건 | 값 | 부가세 | 출처 |
| --- | --- | --- | --- |
| 맞춤 패딩 덮개(3/10/20 mm, 벨크로·끈), 영국, 납기 5~6주 | **£27.00부터**(치수·옵션으로 계산), 배송 £3.99부터 | 표기 없음 | [C1] |
| 기성 패딩 덮개(TV·소파·액자용), 영국 | £56.99 ~ £134.99 | 표기 없음 | [C2] |
| flyttfilt 1400×2100 mm, Hornbach 스웨덴 | **69 kr**(150장 이상 58.38 kr) | **포함**, 배송 별도 | [C3] |
| pallkrage 80×120 cm, Hornbach 스웨덴 | **199 kr/단** | **포함**, 배송 별도 | [C4] |
| 참고: 작품 보관 덮개 105×105 cm(폴리프로필렌, 패딩 표시 없음), 네덜란드 | €23.75 | 표기 없음 | [C5] |

한 점당 범위(추정)
- 낮은 안: flyttfilt 1~2장 = 69~138 kr(부가세 포함. 25 % 가정 시 별도 약 55~110 kr).
- 맞춤 안: £27 이상(하한일 뿐이며 좌대 크기의 실제 값은 쪽에서 계산해야 함. 확인 안 함).
- pallkrage는 점당이 아니라 팔레트당: 단 수 × 199 kr, 뚜껑·팔레트 값 별도(미확인).
- 환율 환산은 하지 않음.

## 열람 실패

1. Bolagsverket 쪽·PDF: 오류 문구 대신 **봇 확인 화면**이 옴. 문구 "What code is in the image?"(support ID 표시). 풀지 않았고 같은 URL을 다시 열지 않음. 대상:
   - bolagsverket.se/download/…/971.pdf, …/914.pdf, …/816e.pdf
   - …/andradeavgifterfornyregistreringsochandringsanmalningarfran19juni2025.5663.html
   - …/utlamnandeavpersonnummersabehandlarvipersonuppgifter.2147.html(저장본)
   - …/startaenskildnaringsverksamhet.821.html(저장본)
   - …/varahandlaggningstider.2081.html(저장본)
   - …/vanligafragorfranallmanhetenomverklighuvudman.2543.html(저장본)
   - …/nubehoverduansokaomtillgangtilluppgifteromverkligahuvudman.6147.html
2. https://www.allabolag.se/info/om-informationen/ : "Not fetched: https://www.allabolag.se/info/om-informationen/ failed at its site (client_error), and nothing of the page was retrieved."
3. https://aktiebolags.lagen.nu/ : "REDIRECT DETECTED … Status: 302 Found" (따라가지 않음)
4. https://docs.topograph.co/essentials/sweden : "REDIRECT DETECTED … Status: 302 Found" (따라가지 않음)

열렸으나 내용이 없던 곳: verksamt.se 허가 안내 3쪽(요금·기간 없음), Biltema flyttfilt(값 없음), palband.com(£0.00 표시, 값 아님), lagar.se 2장(이사 항목 없음).

## 찾지 못함·미확인

- Bolagsverket 2026 요금표 원문, enskild firma 처리 기간.
- Bolagsverket의 personnummer·주소 비공개 변경 여부.
- allabolag·ratsit가 enskild firma의 personnummer를 실제로 어디까지 보여 주는지.
- SCB 무료 데이터에 enskild firma가 personnummer째 포함되는지의 **공식** 확인(SCB 쪽은 항목만 나열하고 말하지 않음 [S17]).
- aktiebolag 이사의 거주지 주소를 제3자가 받을 수 있는 범위.
- Netlify Forms 보존 기간, Forms·Database의 저장 지역, DPA 내용.
- Airtable의 EU 저장, Baserow의 API 호출 한도, Google Sheets 개인 계정의 데이터 지역.
- Fortnox 견적에서 바로 서명 요청이 되는지, Fortnox 비공개 연동의 라이선스 값.
- 좌대 크기의 맞춤 패딩 덮개 실제 견적가, EU 공급사의 패딩 덮개 공개가, pallkrage 뚜껑 값.

## 출처

- [S1] https://www.riksdagen.se/sv/dokument-och-lagar/dokument/skriftlig-fraga/organisationsnummer-for-enskild-firma_h9111248/ (요약)
- [S2] https://synlighetsverket.se/en/insights/skydda-hemadressen-enskild-firma (요약)
- [S3] https://bissniss.se/artiklar/organisationsnummer-enskild-firma (요약)
- [S4] https://bolagskvarnen.se/guider/scb-foretagsregister-via-api/ (요약, 저장본)
- [S5] https://lagen.nu/2005:559 (요약, 저장본, 118,370자 중 앞 100,000자)
- [S6] https://vlolawfirm.com/records/principal-sweden (요약)
- [S7] = [S2]
- [S8] https://www.imy.se/privatperson/dataskydd/vi-guidar-dig/utgivningsbevis/ (요약, 저장본)
- [S9] https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/utlamnande-av-uppgifter-ur-registret-over-verkliga_hd01fiu35/html/ (요약)
- [S10] https://bolagsverket.se/omoss/nyheter/nyhetsarkiv/nyhetsarkiv2026/nyhetsarkiv2026/nubehoverduansokaomtillgangtilluppgifteromverkligahuvudman.6147.html (제목만)
- [S11] https://redovisning.ai/aktuellt/bolagsverket-avgifter-2026 (요약)
- [S12] https://verksamt.se/sites/default/files/2025-10/webbinarium-fragor-och-svar-starta-eget-20-oktober-2025.pdf (요약, 저장본)
- [S13] https://bolagsverket.se/omoss/nyheter/nyhetsarkiv/nyhetsarkiv2025/nyhetsarkiv2025/andradeavgifterfornyregistreringsochandringsanmalningarfran19juni2025.5663.html (제목만)
- [S14] https://www.skatteverket.se/foretag/drivaforetag/andraochombilda/ombildaenskildnaringsverksamhettillaktiebolag.4.70ac421612e2a997f85800085368.html (요약)
- [S15] https://www.skatteverket.se/foretag/drivaforetag/andraochombilda/ombildaenskildnaringsverksamhettillaktiebolag/avregistrera.4.70ac421612e2a997f85800085655.html (요약)
- [S16] https://verksamt.se/sites/default/files/2024-09/webbinarium-fragor-och-svar-5-september-2024_0.pdf (요약)
- [S17] https://www.scb.se/vara-tjanster/bestall-data-och-statistik/foretagsregistret/vardefulla-datamangder--grundlaggande-foretagsinformation/ (요약)
- [N1] https://docs.netlify.com/manage/forms/usage-and-billing/ (요약, 저장본)
- [N2] https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/ (요약)
- [N3] https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-legacy-plans/legacy-pricing-plans/ (요약, 저장본)
- [N4] https://www.netlify.com/blog/2021/12/17/handling-form-submissions-via-the-netlify-api/ (요약, 저장본, 2021년 글)
- [N5] https://answers.netlify.com/t/privacy-policy-where-does-netlify-store-form-data/128605 (요약, 저장본, 사용자 답변)
- [N6] https://www.netlify.com/pricing.md (요약, 저장본)
- [N7] https://docs.netlify.com/build/data-and-storage/netlify-blobs.md (저장본, 지역·한도 부분을 검색해 읽음)
- [N8] https://docs.netlify.com/build/functions/configuration/ (요약, 저장본)
- [N9] https://docs.netlify.com/build/data-and-storage/netlify-database/billing-and-usage/ (요약, 저장본)
- [G1] https://developers.google.com/apps-script/guides/services/quotas (요약, 저장본)
- [G2] https://workspace.google.com/pricing (요약, 저장본 2026-10-27, 달러 표시)
- [A1] https://support.airtable.com/articles/2277136852-airtable-plans-overview (요약, 저장본)
- [A2] https://support.airtable.com/articles/7735693959-managing-api-call-limits-in-airtable (요약, 저장본)
- [B1] https://baserow.io/pricing (요약, 저장본)
- [B2] https://baserow.io/blog/baserow-data-residency (요약, 저장본)
- [T1] https://developers.notion.com/reference/request-limits (요약, 저장본)
- [T2] https://www.notion.com/help/data-residency (요약, 저장본)
- [K1] https://www.bokio.se/hjalp/fakturera-kunder/offerter/kan-min-kund-godkanna-offerten-genom-bokio/ (요약)
- [K2] https://www.bokio.se/priser/ (요약, 저장본)
- [K3] https://nordsynk.se/bokio-api (요약, 민간)
- [V1] https://support.spiris.se/fakturering/sv-se/content/online-help/sales-quotes-accept.htm (요약)
- [V2] https://www.spiris.se/signering (요약)
- [V3] https://www.spiris.se/priser (요약)
- [F1] https://support.fortnox.se/produkthjalp/offert-order/kom-igang-med-fortnox-offert-order (요약)
- [F2] https://support.fortnox.se/produkthjalp/arkivplats/e-signering (요약)
- [F3] https://www.fortnox.se/produkt/prislista (요약, 저장본)
- [F4] https://support.fortnox.se/hantera-fortnox/integrationer/kop-av-integration (요약)
- [C1] https://bags4everything.co.uk/product/rectangular-square-shape-cover/ (요약)
- [C2] https://removalboxes.online/product-category/padded-covers/ (요약)
- [C3] https://www.hornbach.se/p/flyttfilt-1400x2100mm/10637143/ (요약)
- [C4] https://www.hornbach.se/p/pallkrage-80x120cm-natur/12053361/ (요약)
- [C5] https://momaa.org/shop-modern-african-art/art-storage-cover-with-velcro-closure-105-x-105-cm/ (요약)
