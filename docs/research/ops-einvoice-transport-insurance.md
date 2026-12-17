# S12 운영 조사: 전자세금계산서 / 운송보험 (조사일 2026-12-17)
주의: 모든 WebFetch 결과는 "페이지 원문을 소형 모델이 요약한 답변"이다(원문 직접 열람 아님). 따라서 "요약 열람"으로 표기.

## 1. 전자송장 (스웨덴 공공부문)
### (a) B2Brouter 무료 플랜 — 두 페이지가 서로 다름 (미확정)
- 출처 https://www.b2brouter.net/global/pricing (요약 열람): Basic 무료 "Up to 24 transactions per year"(발송 송장+수신 송장+세무신고 합산). 사용자 1, 연락처 10, 은행계좌 1. "Peppol ready", 국내 송장 Peppol 발송 체크, 국제 송장 미포함, 국제 송장 Peppol 수신 체크. 무제한 송장 저장·일일 백업 포함, "법적 송장 아카이브(legal archive)"는 미포함. 미포함: 예산, 반복/간이/정정 송장, SEPA, 국제 송장, 사설망 제출, SMTP 설정. Professional 연 110 EUR+세금(무제한 거래).
- 출처 https://www.b2brouter.net/global/free-einvoice/ (요약 열람): 24건/년, 연락처 최대 10, 월 9 EUR부터 유료. 이 페이지는 "Peppol 등 네트워크 연결"을 유료 기능으로 나열 → pricing 페이지와 상충. 보관기간 명시 없음, 사용자 수 제한 명시 없음.
- 결론: 24건/년(합산)은 두 페이지 일치. Peppol 발송 포함 여부는 상충 → 미확인(가입 화면/지원 문의로 확인 필요). 스웨덴 국내 송장이 "national"에 해당하는지, 법정 보관(스웨덴 회계법 7년 등) 충족 여부는 미확인 — "legal archive 미포함"이므로 별도 보관 필요 가능성.

### (b) 구매자 Peppol ID 확인
- 출처 https://www.b2brouter.net/se/vad-ar-ett-peppol-id-och-hur-hittar-man-det/ (요약 열람): 스웨덴 Peppol ID = 접두 0007 + 10자리 조직번호 (0007:orgnr). 고객 이름/조직번호를 directory.peppol.eu 에서 검색. Region Stockholm, Region Skåne 같은 대형 기관은 GLN(ICD 0088) 사용 → 부서 단위 도달.
- 예시(실제 지자체 게시): Ystad 0007:2120001181 (https://ystad.se/link/b07b9b62d8f0431f90573fa3d5dd5069.aspx, 요약 열람); Trollhättan 0007:2120001546 (https://www.trollhattan.se/en/homepage/business-and-jobs/upphandling/electronic-invoicing/, 요약 열람).
- directory.peppol.eu, DIGG, SFTI 페이지 자체는 열람하지 않음 → 해당 기관 지침은 미확인. (DIGG 검색결과 URL https://digg.se/en/ovrigt/fragor-och-svar/how-to-send-invoices-to-us 는 미열람.)

### (c) 지자체에 보낼 송장 필수 정보
- Ystad kommun (https://ystad.se/link/b07b9b62d8f0431f90573fa3d5dd5069.aspx, 요약 열람): 송장에 지자체의 "referensnummer" 기재 필수. 주문번호/주소는 필수라고 명시 안 됨.
- Trollhättan (위 URL, 요약 열람): 구매자가 제공하는 5자리 숫자 참조코드를 모든 송장에 기재, 코드 없으면 주문자에게 문의. E-faktura(유럽 표준) 필수, PDF 불인정. 별도 주문번호 요건 언급 없음.
- Lund/Helsingborg/Kristianstad 지자체 페이지는 검색에서 직접 확인되지 않음 → 미확인. (Lund 검색결과는 Lunds universitet 것뿐이라 지자체 아님.) 일반화 주의: 지자체마다 참조코드 형식이 다름. 원칙은 "주문 시 beställarreferens/referenskod를 요청해 그대로 기재".

## 2. 운송보험 (DDP 납품)
### 운송인 기본 책임
- 출처 https://www.transportforetagen.se/contentassets/cb4164bd829e4af4bc863ed75727243e/nsab-2015---svenska-kommentarer-2019.pdf (요약 열람): NSAB 2015 §21 A 멸실·손상 8.33 SDR/kg(총중량), 지연 §21 B 운임 한도, §21 C 기타 손해 100 000 SDR/건(운송 계약 당사자일 때), §24 중개 시 50 000 SDR/건·500 000 SDR/사고, 8.33 SDR/kg. §21 D 별도 합의 가액으로 한도 상향 가능. §2: 특정 운송수단 합의 시 해당 법정 규칙 우선. 이 문서에는 kr/kg 환산이나 vägtransportlagen의 법정 한도 수치가 없음.
- 출처 https://www.dsv.com/sv-se/insikter/expertutlatanden/varuforsakring (요약 열람): 국제 도로(CMR) 8.33 SDR/kg 등.
- vägtransportlagen(국내 도로) kr/kg 한도: 미확인(검색에서 원문 미확보; riksdagen.se/lagen.nu 는 차단 도메인이라 시도 안 함). 환산 금액도 SDR 환율 미확인이라 기재 안 함.

### 화물보험이 추가하는 것
- If 가이드 https://www.if.se/globalassets/se/dokument/foretag/transport/transportforsakring-guide.pdf (요약 열람): all-risks("Institute Cargo Clauses (A)에 상응"). 연간 계약 또는 단건. 운송인 책임이 면책/금액 제한될 수 있음; 예: 200만 kr 기계 100 kg → 운송인 보상 9 996 kr, 차액 약 1 990 004 kr. 면책: 물건 고유 성질, 포장 불량, 지연, 전쟁, 파업. 자기부담금·보험료: 페이지에 없음(미확인). 박람회·전시용 보험 존재 언급.
- DSV: 보험료는 물품가액·성질·경로·운송수단에 따름, 공개 요율 없음. 면책금 언급 없음.
- PostNord 계약고객 https://www.postnord.se/siteassets/pdf/villkor/forsakringsomfattning-for-avtalskunder_5_2026-2.pdf (요약 열람): 자기부담금 없음("utan självrisk"); 보험료는 신고가액에 따름, 요율은 postnord.se/priser 참조(미열람 → 미확인). 한도: 국제 소포 25 000 SEK; PostNord Parcel 등 13 000 EUR; PEX Bud 등 2 000 000 SEK; 발송 1건당 상한 2 000 000 SEK. 제외: 520 EUR 초과 귀중품(예술품 포함), 중고/손상품 등. → 맞춤 합판 가구는 팔레트/그룹지 서비스 적용 여부 별도 확인 필요(미확인).
- Länsförsäkringar, Trygg-Hansa, Schenker 요율: 열람 안 함 → 미확인. (Schenker 육상 varuförsäkring PDF 검색결과: https://wwwtest.dbschenker.com/resource/blob/664134/2344d71c6f94335c99d7f3089d0a5b94/varufoersaekring-land-se--data.pdf 미열람.)

### 제안(제안) 
DDP면 위험이 인도 시점까지 판매자에게 있음 → 운송인 책임(8.33 SDR/kg)만으론 가구 가치에 못 미칠 수 있으므로 건당 또는 연간 화물보험 견적을 If 등에서 받는 것을 권장.

## 실패/차단 URL (verbatim)
- 아래 4건 모두 WebFetch 오류: {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}
  https://www.trelleborg.se/uppleva-och-gora/museer/trelleborgs-museum ; https://osterlensmuseum.se ; https://kulturparkensmaland.se (세 건 동일 문구) ; https://dunkerskulturhus.se (문구: "The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings.")
- https://beta.dunkerskulturhus.se/utstallningar/ → {"error_type":"ROBOTS_UNREACHABLE","source":"target","message":"This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. Possible causes: the site had an error or did not answer in time, or the web address does not exist."}
- http://turism.hassleholm.se/hassleholm-kulturhus/hassleholm-kulturhus/hassleholm-kulturhus/utstallningshall.html → 위와 동일한 ROBOTS_UNREACHABLE 문구
- https://www.hoganas.se/besok--upplev/konst-kultur-och-evenemang/hoganas-museum---kkam.html → "Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."
- https://www.hoganas.se/besok--upplev/kulturhus/utstallningar.html → 동일한 client_error 문구
