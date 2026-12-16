# seller-rules.md — 개인(privatperson)이 스웨덴 공공기관에 물품을 판매·청구할 때의 규칙

조사일: 2026-12-15. 출처 URL을 각 항목 옆에 표기. 확인 못 한 것은 "미확인".
주의: 법률 자문이 아님. 일부 페이지는 검색 도구의 저장본(stored copy)을 통해 읽었음.

## 1. 개인사업자(enskild näringsverksamhet)와 F-skatt

- 개인이 사업적으로 판매(독립적·수익 목적·지속적)하면 enskild näringsverksamhet에 해당하고, "Du som bedriver enskild näringsverksamhet ska som regel vara godkänd för F-skatt." — https://skatteverket.se/foretag/drivaforetag/startaochregistrera/fochfaskatt
- 신청 방법: Verksamt.se에서 e-legitimation으로 신청하거나 서식 SKV 4620 제출. 사업은 독립적·수익지향적·지속적이어야 함. (같은 Skatteverket 페이지)
- **FA-skatt**: 다른 곳에 고용되어 A-skatt 소득이 있는 사람(= 룬드대 직원인 YJ)은 F-skatt 대신 FA-skatt를 받음. FA-skatt 보유자는 각 거래/청구서에 F-skatt 승인 사실을 서면으로 명시해야 함. (같은 페이지)
- F-skatt가 없는 사람에게 대금을 지급하는 고객은 통상 세금을 공제해야 하며, 수령자가 개인이면 arbetsgivaravgifter도 내야 함 → 공공기관이 "privatperson" 공급자를 꺼리는 이유. (같은 페이지). "30%" 수치는 이 페이지에서 확인되지 않음 → 미확인 (참고 링크: https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag/skatteavdragmed30procent.4.5c1163881590be297b511bc9.html, 내용은 읽지 않음).
- verksamt.se 개인사업자 안내 페이지: 접근 시도한 URL이 404였음 → verksamt.se 기준 등록 절차 상세(상호명, 사업자 등록 의무 등)는 미확인.
- 결론(근거 있는 범위): 공공기관에 인보이스를 보내는 "개인"이 되려면 사실상 enskild näringsverksamhet + F(A)-skatt 승인이 필요하다고 보는 것이 안전. 이것이 "privatperson으로 청구" 계획의 가장 큰 리스크.

## 2. 부가세(moms) 면세 한도

- 스웨덴 소규모사업자 면세: 해당 연도 스웨덴 내 연 매출 **120 000 SEK 이하**이고, 직전 두 해에도 이를 넘지 않아야 하며 사업장 소재지가 스웨덴이어야 함. — https://skatteverket.se/momsbefrielse
- 한도는 2025-01-01 이전에는 다른 금액이었음(금액 미확인; 같은 페이지는 변경 시점만 시사). 2025-03자 Skatteverket 자료: https://skatteverket.se/download/18.17b07b1e194a69bf2766291/1739189977329/Momsbefrielse_bland_smaf%C3%B6retag_2025_03.pdf (읽지 않음).
- 면세 시 moms를 청구하지 않으며, 청구서에 "undantagen från momsplikt"(면세) 취지를 기재해야 함. B2B 판매 시 간이 청구서 가능. 실수로 moms를 청구하면 SKV 4702로 신고·납부(정정 청구서를 곧바로 보내면 불필요). (같은 페이지)
- 한도를 넘는 판매부터 moms를 청구하고 moms 등록해야 함. 면세는 moms 등록 신청·자발적 과세 신청 시에도 종료. (같은 페이지)
- 웹사이트 "ex VAT"(exkl. moms) 표시에 대한 함의:
  - 면세 상태에서는 고객이 실제로 내는 금액 = 표시 가격(moms 0). "ex VAT" 표기는 오해 소지가 있으므로 "Pris: X SEK. Ingen moms debiteras (undantagen från momsplikt)" 식 문구가 정확(제안).
  - 120 000 SEK ≈ 3 500 SEK 벤치 약 34개 분량(단순 산술). 한도 초과 시 moms 등록 후 가격에 moms가 얹히거나 마진이 줄어듦. 공공기관은 보통 moms 공제 불가/대부분 불가이므로 moms가 붙으면 실질 가격 상승 — 이 부분 일반론은 출처 미확인.
  - 25% 세율은 이번 조사에서 출처를 확인하지 않음 → 미확인.

## 3. 공공기관 전자청구서(e-faktura / Peppol)

- 공급자는 공공부문에 e-faktura를 보내야 함. 전자청구서법(2018:1277), 2019-04-01 이후 개시된 공공조달(직접조달 포함, LOU/LUF/LUFS/LUK)에 적용. 구매기관이 해당 구매가 법 적용 대상인지 판단. — https://www.digg.se/en/knowledge-and-support/e-invoicing-for-suppliers-to-the-public-sector
- PDF·스캔 청구서는 e-faktura가 아님. 권장 표준은 Peppol BIS Billing 3. 자주 청구하면 Peppol 접속(certified access point) 권장. (같은 페이지) 보조: https://www.digg.se/en/knowledge-and-support/mandatory-e-invoicing-in-the-public-sector
- **저비용 경로**: 청구 건수가 적으면 고객의 "supplier portal / invoice portal"에 웹으로 직접 입력하는 방식도 요건을 충족. (DIGG 두 페이지 모두)
- 무료 Peppol 옵션 예: B2Brouter 무료 플랜은 국내 청구서 무제한, 수신자 최대 10곳(기업/기관), Peppol 국내 거래 무제한 발송, 3개월 보관. — https://www.b2brouter.net/se/gratis-elektronisk-fakturering/ (유료 요금표·약관·지속성은 미확인)
- 소액 구매 면제 여부: DIGG 페이지에는 소액 예외가 언급되지 않음 → 미확인. 각 기관이 포털/이메일 PDF 허용 여부를 개별 확인해야 함.
- 대학/미술관 개별 기관의 청구 포털 정책: 미확인.

## 4. 웹샵 표시 의무 (e-handel)

- 고객이 기관(법인)이면 소비자 보호법인 distansavtalslagen(2005:59) 2장은 적용 안 됨: 2장은 "konsument"(주로 사업 외 목적으로 거래하는 자연인) 계약에 적용. 즉 B2B 전용으로 명확히 운영하면 ångerrätt/표준 철회양식 의무는 비적용(해석, 법 원문 기준). — https://lagen.nu/2005:59
  - 단 개인 소비자도 주문 가능하게 열어두면 아래가 적용: 사업자 이름·사업자번호·전화·주소·이메일, 세금 포함 가격, 배송비, 결제·배송 조건, ångerrätt 여부와 표준 양식 등. (같은 출처 2 kap. 2 §, 2 a §)
- 전자상거래법(2002:562) 8 §: 이름, 설립지 주소, 이메일을 "간단·직접·상시"로 제공; 해당 시 사업자번호·moms 번호. 9 §: 가격은 명확하게, 세금·배송비는 별도 표기. — https://lagen.nu/2002:562
- 개인사업자의 "organisationsnummer"가 개인번호(personnummer)와 같은지, 웹에 공개해야 하는 주소 처리(프라이버시) 등 실무 사항: 이번 조사에서 출처 미확인.

## 5. 룬드대 직원이 룬드대(자기 고용기관)에 판매하는 경우

- 룬드대 bisysslor 지침: 부업은 신뢰를 훼손하면 안 되고 본업과 "klart åtskilda"(명확히 분리)되어야 함. 조달 등 공정성이 중요한 상황, 공급자 관계 위험이 있으면 상사가 신고를 요구해야 함. 위험이 있으면 jäv(förvaltningslagen) 고려, 위험 시 상위 기능이 평가. — https://www.medarbetarwebben.lu.se/sites/medarbetarwebben.lu.se/files/2026-01/lunds-universitets-riktlinjer-om-bisysslor.pdf
- 지침은 "직원이 대학에 판매하는 것"을 명시적으로 금지/허용하는지 말하지 않음 → 개별 사안은 소속 학부 HR에 문의하라고 안내하는 수준(문서에 HR 담당자 이름이 있으나 개인정보라 생략).
- 룬드대 bisyssla 평가 체크리스트: https://www.hr-webben.lu.se/sites/hr-webben.lu.se/files/2026-01/Checklista-bedomning-bisyssla_260116.pdf (읽지 않음)
- 참고: 타 대학(예: 예테보리대)은 "직원·근친 회사와의 거래" 처리 규정이 별도 존재: https://www.gu.se/sites/default/files/2024-04/GU%202021-2570%20Handl%C3%A4ggningsordning%20f%C3%B6r%20transaktioner%20med%20anst%C3%A4lldas%20eller%20n%C3%A4rst%C3%A5endes%20bolag.pdf — 룬드대 동등 규정 존재 여부는 미확인. Konkurrensverket 문서 "slutlig skrivelse 323-2017 lund"(https://www.konkurrensverket.se/contentassets/75810c9193fd416792b9953989c32bf3/slutlig-skrivelse-323-2017_lund.pdf)는 검색 결과로만 확인, 내용 미확인.
- 실무 결론(제안): 룬드대 내부 부서(YJ 본인 소속·인접 부서 포함)에는 판매하지 않거나, 판매 전 bisyssla 신고 및 jäv 회피(구매 결정에 YJ 관여 금지)를 서면 승인받을 것. 초기 파일럿은 룬드대 외 기관 중심이 안전.

## 결정 필요

1. 시작 형태: 개인(privatperson) 유지 vs. enskild näringsverksamhet 등록 + FA-skatt (룬드대 고용 소득이 있으므로 F가 아니라 FA). 공공기관 청구에는 등록 쪽이 사실상 필수에 가까움.
2. 가격 표기: "exkl. moms" vs. "ingen moms (momsbefriad)". 120 000 SEK 한도 모니터링 방식과 초과 시 가격 정책.
3. e-faktura 방식: 고객 포털 수기 입력 / 무료 Peppol 서비스(B2Brouter 등) / 회계 소프트웨어 중 선택. 대상 기관별 수용 방식 확인 필요.
4. 웹샵을 B2B 전용으로 못 박을지(소비자 규정 회피) 여부와 약관·사업자 정보 표기 범위(주소 공개 문제).
5. 룬드대 관련: 룬드대 부서에 판매할지, 한다면 bisyssla 신고 및 HR/jäv 사전 문의 여부.
