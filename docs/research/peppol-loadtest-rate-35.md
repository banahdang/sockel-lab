# OPS 리서치 35: Peppol ID, 정적 하중 시험, 기준금리 (열람일 2026-12-24)

Sockel은 시뮬레이션 사업이다. 이 문서는 공개 자료의 요약이며 세무·법률 자문이나 안전 인증이 아니다. 외부 연락, 가입, 양식 제출은 하지 않았다.

표기: **[열람]** 쪽을 열어 읽음(도구가 쪽을 요약해 돌려주는 방식이며 일부는 저장본), **[요약 열람]** 검색 결과 요약만 봄, **[미확인]** 읽은 근거가 없음.

## 1. 전자청구서 안내 문장의 확인

현재 문장(`src/i18n.tsx` 460행, 1097행): "Swedish Peppol IDs are usually 0007: followed by the organisation number; a GLN has 13 digits. Your finance office knows it. The organisation number above is then required."

### 결론
**틀린 곳은 없다. 그대로 두어도 된다.** 다만 두 가지가 빠져 있어 보완을 권한다. (1) 하이픈 없이 10자리로 쓴다는 점, (2) GLN도 Peppol ID로 쓸 때는 앞에 `0088:`을 붙이며, 공공 구매자 가운데 GLN을 쓰는 곳이 있다는 점이다.

### a) 0007
- Peppol BIS Billing의 EAS 코드 목록은 0007을 "Organisationsnummer (Swedish legal entities)", 0088을 Global Location Number(2025-Q2판 표기는 "EAN Location Code")로 둔다. [열람]
- Upphandlingsmyndigheten 안내는 `0007:5512345678`을 스웨덴 조직번호의 예로 들고, SFTI와 함께 조직번호(0007)를 우선 쓰라고 권한다. [열람] 이 쪽에는 하이픈이나 자릿수 규칙이 적혀 있지 않았다.
- "하이픈 없이"의 근거: Norrminds 해설 글은 번호를 "utan bindestreck"으로 쓴다고 적는다. Qvalia 도움말은 `556123-4567`의 등록값이 `5561234567`이라고 한다. Fortnox 도움말의 예는 `0007:5564696291`이다. [열람, 모두 민간 자료] OpenPeppol의 참가자 식별자 코드 목록(자릿수·검증 규칙이 있을 쪽)은 열리지 않았다.

### b) 다른 코드
- **0088(GLN)**: Skåne와 Göteborg의 실제 표기에서 13자리다(아래). Pagero 도움말은 GLN이 "보통 13자리"라고 적는다. [열람]
- **9955(SE:VAT)**: **쓰지 않는다.** OpenPeppol 코드 목록 변경 기록 v8.4(2023-02-24)에 "Removed 9955 - SE:VAT - Swedish VAT number - per 31.07.2023. Use 0007 instead."라고 되어 있다. 현재 EAS 목록에도 없다. [열람] Tickstar 글에는 9955가 아직 남아 있으나 옛 자료로 보인다(추정).

### c) 공공 구매자가 적는 방식 (쪽에 보이는 그대로)
| 기관 | 표기 | URL |
| --- | --- | --- |
| Transportstyrelsen(국가기관) | Organisation number `202100-6099`, Peppol ID `0007:2021006099` | https://www.transportstyrelsen.se/sv/om-oss/kontakta-oss/fakturor-till-transportstyrelsen/ [열람, 2026-12-09 저장본] |
| Region Skåne | Peppol `0088: 7381000004407`, 조직번호 `232100-0255` (Folktandvården Skåne AB는 `0088: 7322730300032`) | https://www.skane.se/en/about-us/doing-business-with-us/invoicing-and-e-trade/ [열람] |
| Göteborgs Stad | 행정부서: `0088:7381035001884`(N060 Intraservice), 조직번호 `212000-1355`. 시 산하 회사: `0007:5565370888` 형태도 병기 | https://goteborg.se/wps/portal/start/foretag-och-organisationer/upphandling-och-inkop/for-leverantorer-till-goteborgs-stad/fakturera-goteborgs-stad [열람] |
| Statens historiska museer | 본문 `0007:2021004953`, 바닥글 `0007-2021004953`, GLN `7340093213134` | https://shm.se/faktura/ [열람] |

- 실제 쪽의 표기는 고르지 않다. Göteborg 표에는 `0007: 5561203398`(공백), `0007:556442-1716`(하이픈)도 있었다. 고객이 복사해 넣으면 공백·하이픈이 섞일 수 있으므로 입력값을 엄격히 거절하지 않는 편이 낫다(세션 제안).
- **Malmö stad**: 연 100건까지 무료인 InExchange 청구 포털 안내는 확인했으나, 열람한 쪽에는 Peppol ID·GLN이 없었다. [열람, 저장본] 첫 고객 후보인 Malmö의 ID는 [미확인].

### d) 개인사업자(enskild näringsidkare)
- Upphandlingsmyndigheten: personnummer가 조직번호인 개인사업자는 personnummer 등록을 피하려고 GLN을 쓸 수 있다. [열람] 따라서 개인사업자의 0007 ID는 personnummer를 담게 된다(개인정보 문제). 형식 자체가 달라진다는 근거는 읽지 못했다.
- Fortnox: Peppol 수신자 등록 설정은 aktiebolag에만 있고 enskild firma는 지원팀에 문의하라고 한다. [열람]
- Sockel이 개인사업자로 **보내는** 쪽이 될 때의 발신 ID에도 같은 고려가 필요할 수 있다(추론).

### 권장 문구(선택적 보완)
- EN: "Swedish Peppol IDs are usually 0007: followed by the 10-digit organisation number, without the hyphen. Some public buyers use a GLN instead, written 0088: followed by 13 digits. Your finance office knows which. The organisation number above is then required."
- SV: "Svenska Peppol-ID är oftast 0007: följt av organisationsnumret med 10 siffror, utan bindestreck. Vissa offentliga köpare använder i stället GLN, som skrivs 0088: följt av 13 siffror. Er ekonomiavdelning vet vilket som gäller. Organisationsnumret ovan är då obligatoriskt."
- 자리표시 `0007:5560000000`은 형식 예시로는 맞다.

### 근거(URL, 열람/요약 열람)
- https://docs.peppol.eu/poacc/billing/3.0/2025-Q2/codelist/eas [열람, 저장본]
- https://docs.peppol.eu/poacc/billing/3.0/upcoming/codelist/eas/ [열람]
- https://docs.peppol.eu/edelivery/codelists/changelog.html [열람, 저장본]
- https://www.upphandlingsmyndigheten.se/digitalisering-och-e-handel/peppol/instruktion-for-val-av-peppol-id/ [열람]
- https://support.fortnox.se/produkthjalp/fakturering-plus/peppol [열람]
- https://norrminds.com/artiklar/peppol-id/ [열람]
- https://qvalia.com/help/peppol-participant-identifier-schemes/ [열람]
- https://www.tickstar.com/article/peppol-bis-iso6523-codes [열람]
- https://www.thomsonreuters.com/sv-se/help/pagero/online/settings/common-questions-about-gln-number [열람]
- https://malmo.se/Om-Malmo-stad/Inkop-och-leverantorer/Fakturera-Malmo-stad.html [열람, 저장본]
- 기관 사례의 URL은 c) 표에 있음

### 미확인
- SFTI와 DIGG의 원문(열리지 않음).
- OpenPeppol 참가자 식별자 목록의 0007 자릿수·검사숫자 규칙. 자리표시 번호가 검사숫자 규칙을 통과하는지도 확인하지 않음.
- Malmö stad의 Peppol ID 또는 GLN.
- 0007과 0088 가운데 스웨덴 수신자에게 어느 쪽이 더 흔한지의 통계.

## 2. 벤치와 포디움의 내부 정적 하중 시험

### 공개 시험 성적서에 보이는 값
EN 16139(비가정용 좌석), 시험 방법 EN 1728. 아래는 규격 본문이 아니라 **성적서에 적힌 값**이다.

| 시험 | L1 | L2 |
| --- | --- | --- |
| 좌면(+등받이) 정적 하중, 10회 | 좌면 1,600 N (등 560 N, 최소 410) | 좌면 2,000 N (등 650 N) |
| 좌면 앞모서리 정적 하중, 10회 | 1,300 N | 1,600 N |
| 좌면·등 반복 내구 | 좌면 1,000 N / 등 300 N, 100,000회 | 같은 하중, 200,000회 |
| 앞모서리 반복 내구(2013판 성적서) | 800 N, 50,000회 | 800 N, 100,000회 |
| 좌면 충격(낙하 높이) | 240 mm | 300 mm |

- L1 출처: RISE(Borås)의 Götessons Sandy 성적서, Kurage Lay Low 푸프 성적서(EN 1728:2012, L1). L2 출처: Arbour 2·3인 소파 성적서(2,230 mm, L2). [열람]
- **2025년판이 있다.** Catas에 따르면 앞모서리 내구 횟수가 L1 40,000 / L2 80,000으로 줄었고 몇 가지 시험이 추가·삭제됐다. 좌면 정적 하중의 변경은 언급되지 않았다. [열람, 저장본] 변경이 없다고 단정할 수는 없다.
- Möbelfakta 요구(2026-09-01, ver. 18.2): 공공 공간 좌석은 SS-EN 16139:2025 L1 이상(2013판은 2027-12-31까지 인정), 시험 성적서는 인정 기관·시험소·회사의 것. [열람, 저장본]

EN 12520(가정용 좌석, 110 kg 이하 사용자 전제):
- EN 12520:2024 성적서: 좌면 1,300 N / 등 450 N 10회, 앞모서리 1,300 N 10회, 좌면·등 내구 1,000 N / 300 N 25,000회, 앞모서리 내구 800 N 20,000회, 좌면 충격 180 mm. [열람, 저장본]
- 관람객용 벤치는 가정용이 아니므로 내부 시험의 기준으로는 EN 16139 쪽이 맞다(세션 판단, 적용 규격은 시험 기관에 확인할 것).

### 내부 시험에 주는 의미 (제안이며 규격 적합을 뜻하지 않음)
- 1,600 N은 정지 질량으로 약 163 kg, 2,000 N은 약 204 kg에 해당한다(9.81 m/s² 환산, 계산값).
- "10회"는 하중을 얹었다 내리는 반복이다. 1회 누름 시간, 하중 패드의 크기·위치, 벤치의 좌석 위치 수와 동시 재하 방식은 읽은 자료에서 확인되지 않았다.
- 정적 하중만으로는 내구, 충격, 전도 안정성(Kurage 성적서는 EN 1022:2023을 함께 적용)을 대신하지 못한다. 내부 시험 결과를 "EN 16139 시험"이라고 표시해서는 안 된다(세션 판단).

### 시험 기관
- RISE Research Institutes of Sweden(Borås)은 EN 16139 가구 성적서를 실제로 발행했다(위 Götessons 건). [열람] Signera of Sweden도 계약용 제품을 RISE에서 시험한다고 적는다. [열람]
- 가구 시험 서비스를 설명하는 RISE의 공식 쪽과 가격은 찾지 못했다.

### 포디움 판매자의 하중 표시
| 판매자 | 표시 | 결정 방법 설명 |
| --- | --- | --- |
| [Plinth Supply](https://plinthsupply.com/blogs/journal/display-plinth-faq) | 16인치 상판 중앙 하중 200 lb, 크기에 따라 달라짐 | 시험 방법·안전율 없음 |
| [Exhibition Plinths(영국)](https://exhibitionplinths.co.uk/shop/exhibition-plinth-600mm-high-300mm-square/) | 600 mm 높이, 고르게 분포한 100 kg(12 mm MDF) | 없음 |
| [Market Stall Co(호주)](https://marketstallco.com.au/shop/new/plinth-with-shadow-line/) | 80 kg까지, 초과는 보강 선택(+$65) | 없음 |
| [Luminati(영국)](https://www.luminati.co.uk/museum-display-case-plinth/) | 50 kg | 없음 |

네 곳 모두 [열람]. 열람한 범위에서는 **시험 방법을 밝힌 곳이 없었다.** 중앙 하중인지 분포 하중인지의 조건을 함께 적는 것이 참고할 점이다. 포디움 전용 시험 규격은 이번에도 찾지 못했다(없다고 확인한 것은 아님).

### 근거(URL, 열람/요약 열람)
- https://gotessons.com/storage/37C5700255BBF1365099DADD9AA759431A4D8F31799C145297B559594A87ABD0/e80807cb3e0f4fe18dc0074a2db5d2c6/pdf/media/d5212a6bfbc2459d8c0e280e23ed1046/1185169A-Rev1-Gotessons-Sandy-outer-section.pdf [열람]
- https://kurage.com/wp-content/uploads/BBC-24-180-Lay-Low-Pouffe.pdf [열람]
- https://bushellinteriors.com/wp-content/uploads/2021/05/Arbour_2_and_3_Seater_Certificate_EN_16139.pdf [열람]
- https://catas.com/en/news/non-domestic-seating-available-the-new-version-of-standard-en-16139/ [열람]
- https://moebelix.a.bigcontent.io/v1/static/PIvwlMwxAv2A8-RMPd3VCkDg/ai-09090007-01-02-03.pdf [열람]
- https://p.globalsources.com/IMAGES/PDT/SPEC/461/K1173113461.pdf [열람, 옛 판 EN 12520 성적서: 같은 주요 값 1,300 N]
- https://webstore.ansi.org/preview-pages/bsi/preview_30320769.pdf [열람, BS EN 12520:2015 미리보기: 110 kg 전제만 확인, 하중값 없음]
- https://mobelfakta.se/media/gffaxdoo/1011_kravspecifikation_2026-09-01_18_2.pdf [열람]
- https://www.signera.se/nyheter/2025/9/18/test-av-produkter [열람]
- 판매자 4곳의 URL은 표에 있음

### 미확인 (규격을 사야 확정되는 것)
- EN 16139:2025, EN 12520:2024, EN 1728 본문의 현행 하중표와 합격 판정 기준.
- 여러 사람이 앉는 벤치, 등받이 없는 벤치의 재하 위치·수·순서.
- 하중 패드 치수, 유지 시간, 시험 전 조건, 허용 변형.
- RISE의 비용과 소요 기간, 필요한 시편 수.

## 3. Riksbank 기준금리(referensränta)

- **2027-01-01부터의 값에 대한 Riksbank 공식 발표는 찾지 못했다.**
- 현재 공식값: **2.00 %** (2026-07-01 ~ 12-31). Riksbank 표의 갱신 표시는 2026-06-30. [열람, 2026-12-23 저장본]
- 2차 자료: finanstid.se는 2026-12-16의 정책금리 동결(2 %)에 따라 2027년 상반기 기준금리가 2 %, 연체이자가 10 %가 된다고 적는다. [열람, 저장본] 공식 확정값으로 인용하지 말 것.

### 근거(URL, 열람/요약 열람)
- https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ [열람]
- https://www.riksbank.se/sv/press-och-publicerat/nyheter-och-pressmeddelanden/nyheter/2026/referensrantan-faststalld-till-200-procent/ [열람, 앞부분만: 2026 하반기 2.00 %]
- https://finanstid.se/drojsmalsrantan-blir-10-procent-forsta-halvaret-2027-efter-riksbankens-besked [열람]

### 미확인
- 2027년 상반기 기준금리의 공식 확정값과 발표일. 2027년 1월 초에 Riksbank 표를 다시 볼 것.

## 열람 실패·찾지 못함

오류 문구는 도구가 돌려준 그대로다. 우회 시도는 하지 않았고, 다른 독립 출처를 검색했다.

- https://docs.peppol.eu/edelivery/codelists/v9.7/Peppol%20Code%20Lists%20-%20Participant%20identifier%20schemes%20v9.7.html : "Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."
- https://docs.peppol.eu/edelivery/codelists/v9.5/Peppol%20Code%20Lists%20-%20Participant%20identifier%20schemes%20v9.5.html : "Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."
- 다음 네 쪽은 모두 "ROBOTS_UNREACHABLE: This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. Possible causes: the site had an error or did not answer in time, or the web address does not exist."
  - https://www.statskontoret.se/om-statskontoret/kontakt/e-faktura-till-statskontoret/
  - https://prod.digg.se/e-handel-och-e-faktura/peppol/anslut-till-peppol/instruktion-for-val-av-peppol-id
  - https://sfti.se/download/18.42336a32177c8ab158d7725d/1616148057702/Parties%20and%20the%20use%20of%20party%20information_1.pdf
  - https://sfti.se/sfti/kurserochstod/handledningar/svenskhandledningforpeppolbisehandel/meddelandegemensamt/identifierare.97500.html
- https://www.ambientedirect.com/chameleon/public/DOC-9099/9099.pdf : "REDIRECT DETECTED ... Status: 302 Found"(https://www.connox.de/ 로 이동, 따라가지 않음).
- https://www.riksbank.se/en-gb/statistics/interest-rates-and-exchange-rates/reference-rate/ : 첫 시도 "The small, fast model that reads the content quoted too long a passage, so its answer was dropped. Try again with a prompt that asks for facts, not exact wording." 다시 요청해 열렸으나 앞부분에 수치가 없었다.
- https://skatteverket.se/foretag/drivaforetag/startaochregistrera/organisationsnummer.4.361dc8c15312eff6fd235d1.html : 열렸으나 개인사업자 내용 없음.
- https://www.ri.se/en/what-we-do/test-demo/mechanical-reliability-and-life : 열렸으나 가구 시험 내용 없음.
- https://gs1.se/en/standards-and-services/global-location-number-gln/ : 열렸으나 자릿수 언급 없음.
- 찾지 못함: Malmö stad의 Peppol ID/GLN, RISE의 가구 시험 서비스 쪽과 가격, 포디움 시험 규격, 시험 방법을 밝힌 포디움 판매자, 2027년 기준금리의 Riksbank 발표.
