# Sockel 운영 대시보드 (시뮬레이션)

갱신 2026-12-23 01:35 UTC. 고객·주문·목공소 관련 숫자는 가정이며 실제 거래가 아니다.

## 현재 시점
- 단계: 0단계: 사실 확보 (시뮬레이션 운영 중)
- 사이트에 반영 안 됨: 29차 커밋도 올라가지 않음. 떠 있는 것은 24차의 6b46ca5(12-21 19:10 UTC). 25 ~ 29차가 배포를 기다림(25차의 사유는 "Skipped due to account credit usage exceeded"). 29차: 상업 갤러리 운영자로 걸어 봄(셋째 바퀴). 견본만 따로 요청하는 쪽(?sample)이 생겨 색을 먼저 보려는 사람이 메일을 쓰지 않아도 되고, 첫 화면에 갤러리용 묶음이 생기고, 근거 없거나 서로 어긋난 글 일곱 곳을 고침. 내부 화면에서 받은 주문 기록을 열어 단계를 보고 견적 초안(번호 SK-…-Q1)을 만듦. 조건 5 / 12, 고를 수 있는 것 18 / 24 그대로, 테스트 80개. (올린 커밋을 따로 빌드해 확인한 것.)
- 이번 방향: YJ 지시(12-20): 서비스가 웹사이트에서 끝나게 하고, 목공소와 자동으로 연계하고, 관리자 개입을 줄임. 잠재 고객은 상업 갤러리·가게·미술/디자인/건축 업종·대학생까지(docs/DIRECTION.md). 가상 주문 S-01·S-02는 더 잇지 않고 사례로만 씀. 12-21 추가 지시: 판단은 세션이 스스로 내리고, 보고마다 사이트 링크 https://sockel-lab.netlify.app 를 함께 줌.

## 핵심 지표
| 지표 | 값 | 비고 |
| --- | --- | --- |
| 사이트에 떠 있는 판 | 반영 안 됨 · 6b46ca5 | 검수 에이전트 둘의 판정(12-23 01:10 ~ 01:24 UTC, 여덟 번 읽음): 떠 있는 커밋 6b46ca5(24차, 12-21 19:10 UTC 배포, state ready) ≠ 푸시한 1254366·9aef8a9. 25 ~ 29차의 여덟 커밋이 미배포. 배포 목록은 읽지 못해 사유는 미확인(25차에 읽은 문구는 "Skipped due to account credit usage exceeded"). 떠 있는 판에는 29차 목록 1 ~ 9가 없음. 올린 커밋을 따로 빌드하면 10항목 가운데 9개 있음, 8번은 한 문장이 남아 있었고 같은 세션에 고쳐 둘째 검수가 확인. 검수가 찾은 결함 넷(남은 문장, 빈 줄 기록의 오류, 공백뿐인 견본 요청, "1 lines")도 고침. YJ가 할 일: Netlify 크레딧 한도 확인 뒤 Deploys에서 Trigger deploy(한 번이면 25 ~ 29차가 함께 올라감) |
| 메일 없이 끝나는 주문의 조건 | 5 / 12 | 29차: 새로 채운 조건 없음. 보강: 견본을 주문 없이 요청(?sample)해 "색을 먼저 보고 싶다"는 메일이 사라짐. 남은 것: 확정 값(단가표), 선택 사양 값, 운임표, 확정 날짜, 하중, 승인·결제, 상태 쪽(docs/AUTOMATION.md 3절) |
| 주문 한 건의 관리자 개입 | 현재 26회 / 목표 2회 | S-01에서 관리자가 쓴 메일 수(세션 표에서 셈, 가정). 사건을 빼면 19회. 목표는 표준 주문 기준이며 목공소 단가표·납기 규칙이 정해져야 가능. 29차: 받은 주문 기록에서 견적 초안이 바로 나옴(옮겨 적는 일 0, 모르는 값은 빈칸). 측정값은 그대로 |
| 고를 수 있는 선택 사양 | 18 / 24 | 29차: 수는 그대로. 견본을 주문과 떼어 요청할 수 있음(값·우편료는 빈칸, "답장에서"). 구성 둘 견주기는 만들지 않음(판단). 없는 것: 바퀴, 아크릴 덮개, 대여, 회수 등(모두 판단으로 닫음) |
| 품목 | 6종 | 포디움, 벤치, 전시 캐비닛, 전시 테이블, 진열 큐브(갤러리용으로만), 진열 받침. 29차: 그대로. 갤러리가 보는 값의 예(부가세·운임 별도, 18 mm): 400 × 400 × 1000 무마감 4,650 kr, 포개지는 셋 14,100 kr |
| 잠재 고객 | 196곳 | 공공 전시장 75 / 상업 갤러리 36 / 미술·디자인·건축 28 / 대학·학생 27 / 가게·진열 26 / 기타 4. 스웨덴 175, 덴마크 21. 보류 20곳(룬드대 소속 3 + SPARK + 29차의 덴마크 16), 기존 덴마크 5곳은 보류에 준함. 29차의 16곳: 코펜하겐의 상업 갤러리 7, 디자인 숍 4, 전시장 4, 학교 1. 적합도·구매 담당은 추정 |
| 사이트 테스트 | 80개 통과 | 29차에 5개 추가(주문 기록 읽기와 고친 합계 거절, 견적 번호, 견적 초안의 빈칸과 합계, 포개지는 세트의 최소 높이, 견본 요청의 번호와 사본). 1280·390 폭, 영어·스웨덴어에서 첫 화면·구성기·견본 쪽·보낸 뒤 화면·주문 화면 넘침 0, 화면 오류 0 |
| 기준 가격 | 벤치 1200 = 3,500 kr | 포디움 5,700 / 테이블 6,050 / 캐비닛 9,550 / 큐브 3,850 / 받침 1,950. 품목별 최저가(최소 치수·무마감): 받침 1,800 / 벤치 2,750 / 큐브 3,300 / 포디움 3,400 / 테이블 4,000 / 캐비닛 4,800. 작업 단가는 역산값(목공소 값 아님). 21차의 "가장 싼 포디움 4,250"은 높이 900의 값(정정) |
| 가상 주문(참고) | 1건 닫음 · −8.8 % | S-01 21,420 kr, −1,885 kr(전부 가정). S-02는 견적 전에서 멈춤(잇지 않음). 보낸 [SIM] 메일 31통(26차 1통: 자동 접수 확인 메일의 견본), 19~25·27~29차 0통 |

## 가상 영업 파이프라인 (참고, 18차에서 멈춤)
| 단계 | 건수 | 내용 |
| --- | --- | --- |
| 접촉 | 2 | S-01 시립 쿤스트할 유형. 17차: S-02 스코네 지역 박물관 유형에 첫 접촉(할인 10 %, 가정) |
| 회신 | 2 | S-01 가정: 포디움 6개 문의. 18차: S-02 가정: 벤치 4개와 포디움 6개, 60 kg, 9월 20일까지 수령, 배송. 견적 전(목공소 견적 요청과 고객 중간 회신을 보냄) |
| 견적 | 1 | 26,080 kr |
| 주문 | 1 | 가정: 5개, 변경 후 21,840 kr |
| 제작 | 1 | 가정: 완성·인도됨. 17차: 목공소 답(가정) 수리 비용 없음, 청구서 한 장 22,400 kr, 지급 30일. 청구서 대조 일치 |
| 납품 | 1 | 가정: 3월 3일 인도. 17차: 고객이 값 인하를 고름, 청구서 확정본 21,420 kr 부가세 별도(줄별 단가 + 값 인하 줄), S-01 닫음, 입금 대기 |

## 업무별 상태
| 업무 | 상태 | 지금 | 다음 |
| --- | --- | --- | --- |
| (가) 사이트 UX/UI | 진행 | 견본만 요청하는 쪽(?sample)과 들어가는 링크 넷, 첫 화면 갤러리 묶음(#galleries), 글 일곱 곳 정정, 포개지는 세트의 높이 안내. 잰 것: 주문 화면 390 폭 3,886 px, 첫 화면 390 폭 4,830 px. 가상 고객: 상업 갤러리 운영자(셋째 바퀴) | 가게 주인으로 걷기(셋째 바퀴). 주문 화면·첫 화면의 390 폭 줄이기, 화면마다 다른 제목 |
| (나) 서비스의 폭과 품목 | 진행 | 고를 수 있는 것 18 / 24, 품목 6종 그대로. 견본을 주문 없이 요청할 수 있음(값은 빈칸). 벤치마크: 견본 낱개 £5·뒤의 주문에서 차감(Made in Ply). 구성 둘 견주기는 만들지 않음 | 견본의 값이 오면 화면에 숫자와 "뒤의 주문에서 뺌"을 적음. 값의 폭은 목공소 단가표 뒤에 |
| (다) 목공소 자동 연계 | 진행 | 조건 5 / 12. 주문 기록을 다시 읽어 단계를 보이고 견적 초안을 만드는 내부 묶음, 견적 번호의 꼴(SK-…-Q1). 모르는 값은 빈칸 | 빈칸을 채워 고객용 견적서(스웨덴어·영어)로 내보내기와 quoted 날짜가 찬 기록 |
| (라) 잠재 고객과 광고 | 진행 | 196곳. 덴마크 16곳 추가(모두 보류). 코펜하겐 달력(3daysofdesign 2027-06-09 ~ 11, Enter 2027-08-26 ~ 29, CHART 2027은 추정). 갤러리용 검색 쪽 시안(opus)과 첫 화면의 줄인 묶음 | 스웨덴 남부로 돌아가 1차 후보 좁히기, 학교의 전시·작업장 담당 창구 |
| (마) 사업자·세무·운영 | 진행 | OPS 3번: 전자청구서의 요금제와 무료 경로. Malmö stad 포털 연 100건, Region Skåne·InExchange 연 12건, B2Brouter 연 24건 무료. 유료는 월 199 ~ 368 kr + 건당 3 kr. 세션의 순서: 포털 → 무료 서비스 → 회계 프로그램(자문 아님) | 4번(판재상의 공개 값 재확인), 이어서 5번 |
| 복사본 배포 | 막힘 | 29차 푸시(1254366, 고친 뒤 9aef8a9)도 반영 안 됨: 떠 있는 것은 6b46ca5(12-21 19:10 UTC). 사유는 이번에도 읽지 못함 | YJ: Netlify 크레딧 한도 확인 뒤 Trigger deploy. 30차: 떠 있는 커밋을 먼저 보고 25 ~ 29차 목록을 함께 검수 |

## YJ의 결정이 필요한 것
- (12-21부터) 판단은 세션이 내리고 docs/DIRECTION.md "세션이 내린 판단" 표에 적음. 이 목록에는 YJ만 아는 값과 실제 행동만 남기며, 남은 항목 가운데 세션이 판단할 수 있는 것은 세션마다 표로 옮김
- **Netlify 크레딧 한도**: 25차 배포가 "Skipped due to account credit usage exceeded"로 건너뛰어짐(12-21 19:21 UTC의 커밋부터). 팀 "YJ Lih's team"의 Billing·Usage에서 한도를 보고 충전하거나 요금제를 바꾸거나 다시 채워지는 날을 기다린 뒤, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 Trigger deploy. 그 전에는 사이트가 24차(6b46ca5)에 머묾 26차: 26차 푸시(dd45e7e)도 올라가지 않음. Trigger deploy 한 번이면 25·26차가 함께 올라감 27차: 27차 푸시도 올라가지 않으면 Trigger deploy 한 번으로 25·26·27차가 함께 올라감
- **첫 화면 사진(hero.jpg)이 누구의 작업인지**: 사진은 합판 벽 선반과 책 진열을 보이는데 Sockel은 벽 선반을 팔지 않음(27차 판단). Sockel·YJ의 작업이면 그대로 두고, 아니면 "참고 사진"이라고 적거나 직접 만든 렌더로 바꿈. 출처는 YJ만 앎
- 목공소 질문지(스웨덴어 18문항, docs/outreach/workshop-standing-terms-sv.md. 24차에 급행, 25차에 지급 조건 추가)를 실제로 보내기와 보낼 곳: 답이 오면 pricing.ts·options.ts·site.ts의 숫자만 바꾸면 됨. AUTOMATION 2절의 11항목도 이 질문지로 물음(세션 판단). 첫 실제 고객 접촉은 이 답과 운송 견적 뒤(세션 판단) 24차: 판은 목공소가 대는 것을 기본으로 묻고(세션 판단), 판재 값도 이 답으로 받음 25차: 선지출은 목공소에 인도 뒤 30일 지급을 17번으로 요청하는 것을 기본으로 함(세션 판단). 목공소가 받아 주지 않을 때 YJ가 먼저 낼 수 있는 금액은 YJ의 값 27차: 18번(책임보험 증서, 납품별 추적 정보, 포름알데히드 등급 증명, 결함 분담)을 더함
- 소비자에게 팔 때 주문 전에 보여야 하는 사업자 정보의 값(이름, 조직번호, 주소, 전화: Lag 2005:59 2 kap. 2 §). 개인에게 파는 것은 세션이 정함(판다). 값이 오면 주문 화면에 넣음 26차: 값이 없는 동안은 개인의 실제 주문을 견적 단계에서 이 정보와 함께 확인해야 함(사이트 고지에는 철회권·ARN·총액 순서를 넣어 둠) 27차: 자리를 만듦(src/config/site.ts의 seller: 이름·조직번호·주소·전화·메일). 다섯 값을 넣으면 주문 화면·보낸 뒤 화면·사본·주문서에 바로 나옴. 그때까지 화면은 "견적에서 알려 줌, 아직 등록 전"
- 사업체 이름과 사업자 형태: 이름만이라면 enskild firma도 상호 등록으로 "Sockel"을 쓸 수 있음. 다만 청구서의 부가세 번호에 personnummer가 실리고 책임이 개인에게 있음. 이를 피하려면 aktiebolag(자본 25,000 kr, 연차보고서·법인 신고가 해마다). 처음부터 aktiebolag으로 갈지, enskild firma로 시작해 옮길지(OPS 1번) 25차: "개인 이름·번호가 드러나지 않게"가 목적이면 enskild firma로는 채워지지 않음(청구서의 부가세 번호 = personnummer, 주민등록 주소는 검색 사이트에 남음). aktiebolag도 이사의 이름은 등기에 남음. 나중에 옮기면 F-skatt·부가세를 새로 등록해 번호가 한 번 바뀜. Bolagsverket 요금표 원문은 세션이 열 수 없음(봇 확인 화면): YJ가 직접 확인
- 하중 시험을 실제로 하기(벤치는 관람객이 앉는 좌석): 자체 정적 시험(절차 초안 있음, 시험용 벤치 1개 필요) 또는 공인 시험(RISE 등, 값 비공개). 시험 전에는 사이트에 수치를 넣지 않음. 공공조달 안내는 라벨이나 공인 성적서를 증빙으로 듦
- 재직 중 부업 신고: 교원이면 과목 분야와 관련된 부업을 대학에 알려야 한다는 공개 규정이 있음(요약 열람). 해당 여부는 YJ와 소속 기관이 판단
- 견적·확인서의 빈칸 값(25차에 "치수 공차 값" 항목과 합침): 숨은 하자 통지 기한(며칠), 치수 공차(목공소 질문지 8번의 답), 값의 유효기간(며칠), 수령 장소·시간대, 구성기의 납기 5주(임시값. 가정한 목공소는 6주). 공차·지급 일수·유효기간은 src/config/site.ts의 toleranceMm·paymentDays·quoteValidDays에 넣으면 주문 화면의 "Terms" 묶음에 바로 나옴 27차: "고객 지급 조건(일수)" 항목을 여기에 합침(끝까지 자리표시인 값, paymentDays 한 칸) 29차: "마감 견본의 값과 우편료"를 여기에 합침(src/config/options.ts의 sampleOption.priceKr. 값이 오면 견본 쪽 ?sample과 주문 화면에 숫자가 나옴)
- B2Brouter 무료에 가입해 Peppol 발송이 되는지 확인(공개 쪽 두 곳이 서로 다름) 29차: InExchange 무료(연 12건)도 같은 자리의 후보. 첫 고객이 Malmö stad면 그 포털이 연 100건 무료(요약 열람)
- F-skatt·부가세 등록을 실제로 신청하기: 무료, 처리 최대 6주(Skatteverket). 세션은 둘 다 등록을 전제로 사이트를 유지함. 1월 접촉·2월 청구를 원하면 지금 신청 28차: 등록 신청서에서 고를 것 둘: 신고 주기(연 / 분기)와 방식(청구서 / bokslutsmetoden). 세션의 전제는 분기 + bokslutsmetoden(OPS 2번 28차, 자문 아님). 덴마크 B2B가 한 건 생기면 연 신고 기한이 2월 26일로 당겨지고 매월 요약서가 생김
- 운송 견적 1건 받기(EUR 팔레트 1 + 반 팔레트 1, 약 150 kg, 말뫼 시내): 시뮬레이션은 2,900 kr로 가정하고 총액을 답했음. 실제 값이 없으면 첫 견적에 운임 줄을 넣을 수 없음. 22차: 공개 목록가는 말뫼 → 스코네·예테보리·스톡홀름 팔레트 1개 780 kr(2024-11, 할증 별도)이나 계약 없는 한 건에 적용되는지 모름: 운송사에 실제로 물을 것(계약 없이 한 건 예약, 현재 유가 할증, 팔레트 + 반 팔레트 값) 23차: 실내 반입(1층 / 계단·승강기)의 추가 값도 함께 물을 것 24차: 정해진 날 배송(시간 예약)의 값도 함께. 공개 목록가(2026-11-01)는 반입 팔레트당 280 kr, 시간 예약 295 / 685 kr이나 비계약 적용 여부 미확인 28차: 수리품 회수 한 건의 값도 함께(수리품은 운송사 회수가 기본: 세션 판단)
- 목공소 실제 공임과 납기, 그리고 재단 전 변경에 비용이 붙는지
- 책임보험 견적 2곳 받기(공개 가격 없음. 물을 항목 12개는 OPS 7번, 핵심은 외주 제작 제품의 보장 여부) 27차: 물을 것 7개를 더함(13 ~ 19: 자체 시험이 "통상의 시험"인지, 포름알데히드 제외, 2027-01-01 새 법, 목공소와의 분담 합의, 계약상 책임, 발생/청구 기준, 보관 문서). 첫 납품 전에 가입(세션 판단). 업무는 "외주 목공소가 만든 전시가구를 자기 이름으로 판매, 벤치 포함"으로 신고
- 룬드대 소속 기관 판매 여부 (인사 부서 확인)

## 막힌 것
- 29차 배포: 푸시한 1254366·9aef8a9가 올라가지 않음(떠 있는 것은 6b46ca5, 검수 에이전트 둘이 01:10 ~ 01:24 UTC에 여덟 번 확인). 배포 목록을 읽지 못해 사유는 미확인. 배포 주소 직접 열람은 "HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)". YJ가 크레딧 한도를 풀고 Trigger deploy 해야 함
- 29차 열람 실패 2건(InExchange 쪽: 권한 요청 시간 초과 "PROVENANCE_REQUIRED", 다시 시도하지 않음. 검색 결과가 아닌 redirect 주소여서 규칙 밖 1건으로 적음). 찾지 못함: CHART 2027 날짜, 3daysofdesign 2027의 주최 쪽 날짜, Spiris의 전자청구서 건당 값, B2Brouter 무료의 Peppol 포함 여부
- 28차 배포: 푸시한 9e25014와 그 뒤 고침이 올라가지 않음(떠 있는 것은 6b46ca5, 검수 에이전트가 19:11 ~ 19:32 UTC에 여섯 번 확인). 배포 목록을 읽지 못해 사유는 미확인. 배포 주소 직접 열람은 "HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)". YJ가 크레딧 한도를 풀고 Trigger deploy 해야 함
- 28차 열람 실패 3건: www4.skatteverket.se/rattsligvagledning 두 쪽("Request Rejected"), luminati.co.uk/mtm-vol/("Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."). 찾지 못함: 2027년 부가세 면제 한도의 변경 여부, 연 신고가 소득신고와 별도라는 문장, Österlen·Umeå·Lund의 공예 조합 숍, 업계 매체의 광고 값, 가게가 진열 가구를 사는 곳과 때
- 27차 배포: 푸시한 037e974·ac4c184가 올라가지 않음(떠 있는 것은 6b46ca5, 검수 에이전트 다섯 번 + 세션 13:21 UTC 한 번). 배포 목록을 읽지 못해 사유는 미확인. 배포 주소 직접 열람은 "HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)". YJ가 크레딧 한도를 풀고 Trigger deploy 해야 함
- 27차 열람 실패 5건: Länsförsäkringar 약관 PDF("ROBOTS_UNREACHABLE … robots.txt could not be read, so the page was not fetched."), riksdagen.se /_he01cu4/("SERVER_ERROR … There was an error while fetching."), webgate.ec.europa.eu의 GPSR PDF·nymek.se/inkopsvillkor.pdf("REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically."), sundsvall.se konst-25 쪽(404 쪽이 돌아옴, 원문 오류 문자열 없음). 찾지 못함: 외주 제작품을 명시한 보험 약관 문구, 실제 보험료, 자작·합판 계단형 받침과 포개지는 진열 탁자의 공개 값, 새 맞춤 구성기, 공공 전시장의 좌대 구매 시점, Västmanlands läns museum의 대표 경로
- 26차 배포: 푸시한 dd45e7e가 올라가지 않음(떠 있는 것은 6b46ca5, 07:09 ~ 07:21 UTC에 여섯 번 확인). 배포 목록을 읽지 못해 사유는 미확인. 25차의 36c2df7은 "Skipped due to account credit usage exceeded"였음. 배포 주소 직접 열람은 "HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)". YJ가 크레딧 한도를 풀고 Trigger deploy 해야 함
- 26차 열람 실패 9건: lidingo.se 행사 쪽 2건·lidingosidan.se·dalastudent.se·karenkonstfack.com·hallakonsument.se/lagar/e-handelslagen("Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."), kulturkoll.se·orebrostudentkar.se·konstforumnorrkoping.konstforeningar.se("ROBOTS_UNREACHABLE … robots.txt could not be read, so the page was not fetched."). 찾지 못함: 2027 졸업전 날짜(Konstfack·HDK-Valand 밖), 학교의 좌대 대여 규정·학생 1인당 예산, 미술·디자인 학교 학생회의 광고 값, Mecenat·Studentkortet 파트너 조건, 독일어권 좌대의 바퀴 추가 값, 벤치마크 두 곳의 모바일 화면
- 25차 열람 실패: Bolagsverket의 쪽·PDF 9건이 봇 확인 화면("What code is in the image?")으로 옴(풀지 않음), allabolag.se/info/om-informationen/("failed at its site (client_error)"), aktiebolags.lagen.nu·docs.topograph.co·ictus.se/produktion("REDIRECT DETECTED … 302 Found"), konkretstudio.se·pressrum.formdesigncenter.com("client_error"), arkitekten.se("robots_disallowed"), editochbjörnen.se·independentdekor.se·studiogoteborg.se("ROBOTS_UNREACHABLE"). 찾지 못함: Bolagsverket 2026 요금표 원문, 이사 주소의 공개 범위, CHART·Göteborg Design Festival 2027 날짜, 페어가 좌대를 주는지, 우메오·웁살라의 전시 설계 스튜디오, DXF를 내려받게 하는 좌대 사이트, 좌대 크기의 맞춤 덮개 값
- 24차 열람 실패 9건: gallerips.se, englesongallerier.com, mivafineart.com/sv, 3vaningen.se, gallerimajnabbe.se, galleriuddenberg.se("PROVENANCE_REQUIRED … The user did not answer an earlier permission request in time … Do not retry."), goteborg.com/en/near/galleri-ps와 cantonfair.net("Not fetched: ... failed at its site (robots_disallowed)"), nevvengallery.com/about("REDIRECT DETECTED ... 302", 따라가지 않음). 찾지 못함: 북유럽의 좌대 대여 업체, 같은 물건의 대여·판매 값, 바퀴·아크릴 덮개·운반 가방의 값, 페어가 좌대를 주는지, CHART·Enter·Stockholm Art Week 2027 날짜, 전시 설계 스튜디오(스톡홀름 밖), 예테보리 9곳의 대표 경로
- 23차 열람 실패 4건: wingardhs.se("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."), archello.com("failed at its site (client_error)"), holmen.com의 2025 여름 안내("failed at its site (client_error)"), svt.se 기사("failed at its site (robots_disallowed)"). 찾지 못함: 업계 단체·단체협약의 "28 ~ 31주" 문구, 스웨덴 목공소·합판 공급사의 휴업 공지, 정부의 2027 공휴일 쪽, Southern Sweden Design Days·예테보리 디자인 행사·Stockholm Craft Week 2027 날짜, 웁살라·우메오·린셰핑의 후보, 대표 경로 6곳
- 22차 열람 실패 5건: goteborg.com/platser/galleri-linden/, gallerips.se, docs.dsv.com S parcel 가격 PDF("PROVENANCE_REQUIRED … Do not retry."), cantonfair.net("Not fetched: ... failed at its site (robots_disallowed)"), dbschenker.com PDF("REDIRECT DETECTED ... 302 Found", 따라가지 않음). 찾지 못함: 계약 없는 한 건 팔레트 발송 가능 여부, 현재 유가 할증, 팔레트 + 반 팔레트 조합가, PostNord·Schenker·Sendify·Fraktjakt 팔레트 공개가, Svenska Galleriförbundet 회원 목록, 예테보리 상업 갤러리의 대표 경로, Stockholm Art Week·Malmö Gallerihelg 2027 날짜
- 21차 열람 실패 3건: liu.se 기사 2건("Not fetched: … failed at its site (client_error), and nothing of the page was retrieved."), Kungl. Konsthögskolan 졸업전 지침 PDF("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."). 찾지 못함: 2027 졸업전 날짜 7곳과 Malmö Gallerihelg 2027, 학교의 좌대 대여 여부, 학생회·게시판 광고 조건, Mecenat 값, 포개지는 세트·아크릴 덮개·바퀴·둥글림 추가금의 공개 값, Adda/Kommentus 계약 본문, SFS 2026:245 본문
- 20차 열람 오류 0건(요약 응답). 검색 결과에 URL이 없어 열지 않은 곳 9곳(formargruppen.se, absmaland.com, slvrbrgs.com, stadstudio.se, forstbergling.com, bellevilleark.se, keramisktcenter.se, formex.se, fojab.se Contact). 찾지 못함: 스웨덴·북유럽 맞춤 구성기 판매자(세 번째), 소매 진열 업체의 주문 흐름, Malmö Gallerihelg·Konstfack·Malmö universitet 2027 날짜, Fortnox·Spiris의 Peppol 명시와 요금제별 값, 2026년에 유효한 팔레트 운임과 말뫼의 구역, 전시 디자인·제작 업체, 새 후보 9곳의 대표 경로
- 19차 열람 실패 3건: businesswith.se/tjanst/wint ("Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."), hurbra.se/?p=28242 (같은 문구), blogg.mau.se/k3/?p=1279 ("REDIRECT DETECTED ... 302 Found", 따라가지 않음). 찾지 못함: 스웨덴어권 구성기 판매자, 헬싱보리의 사설 상업 갤러리, 2027 졸업전·Malmö Gallerihelg 날짜, 스웨덴의 클릭당 광고 값, 아크릴 덮개만의 값, 포개지는 세트의 값, 결산·신고 대행 금액, 갤러리 5곳의 대표 경로
- 18차 열람 실패 1건: eurofins.com 가구 하중 시험 안내("Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."). 찾지 못함: 독일어권 좌대 제작사(두 번째), Artplinths 배송 조건·하중 수치의 시험 근거, 인증 없는 "시험 하중" 표기 안내, EN 16139 최종판의 값, RISE 시험 값, 새 후보 2곳의 2027년 일정, 첫 청구서 전 값 인하 처리(17차 추론)
- 17차 열람 실패 3건: opendesk.cc, clicknetherfield.co.uk, www.rian.se ("PROVENANCE_REQUIRED … The user did not answer an earlier permission request in time … Do not retry."). 찾지 못함: 값 인하의 공개 산정 사례, 첫 청구서 전의 값 인하 처리 안내, RIAN·Gummifabrikens konsthall 운영 주체, Karlshamn·Sölvesborg 대표 메일(난독화)
- 16차 열람 실패 2건: https://spaceproduction.se/ ("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time."), mogd-nuxthub-new.pages.dev ("REDIRECT DETECTED 302", 따라가지 않음). 법조문은 lagen.nu·riksdagen.se 모두 요약만 돌려줌("I can't reproduce those sections verbatim")
- 찾지 못함(16차): 스웨덴어권 전시 가구·진열장 업체 사이트(업종 검색어 6개), Nässjö Konsthall 운영 주체·연락 경로(두 번째), Karlshamns konsthall 대표 메일(난독화), RIAN·Blickfånget 운영 주체, Pickawood의 공유 기능·부가세 표시, 청구서 필수 항목(대조 전)

## 세션별 방향과 성과 (최신순, 25점 만점, 다음 세션이 채점)
| 세션 | 시각(UTC) | 방향 | 성과 | 점수 |
| --- | --- | --- | --- | --- |
| 29차 | 12-23 00:52 | 상업 갤러리 운영자로 걸어(셋째 바퀴), 색을 먼저 보려는 사람이 메일 없이 견본만 요청하게 하고, 사이트의 글을 사실과 서로에 맞추고, 받은 주문 기록에서 견적 초안이 바로 나오게 함. 조건 5 / 12, 고를 수 있는 것 18 / 24 | 견본만 요청하는 쪽(?sample)과 들어가는 링크 넷, 첫 화면 갤러리 묶음, 글 일곱 곳 정정, 포개지는 세트의 높이 안내(테스트 80개) / 내부 화면에서 주문 기록을 열어 단계를 보고 견적 초안을 만듦, 견적 번호의 꼴(SK-…-Q1) / 잠재 고객 196곳(덴마크 16, 보류), 전자청구서의 요금제와 무료 경로, 갤러리용 검색 쪽 시안 | 미채점 |
| 28차 | 12-22 18:52 | 시립 전시장의 전시 기술자로 걸어(둘째 바퀴), 짠 사람이 고른 것이 링크 하나로 보내는 사람에게 넘어가게 하고, 값에 든 것과 재는 법을 구성기에 적고, 틀린 말("to the millimetre")을 고침. 조건 5 / 12, 고를 수 있는 것 18 / 24 | 주문 링크에 선택 싣기, 값에 든 것 한 줄, 재는 법 한 문장, 내려받기 접기(390 폭 2,721 px), 긴 주문서의 쪽 넘김, 첫 화면 설계자 묶음(테스트 75개) / 주문 기록의 status·dates와 접수 양식에 기록 함께 보내기, 보낸 뒤 화면의 단계 이름 여섯 / 잠재 고객 180곳(가게·진열 15), 부가세 정리, 스웨덴 안의 견줄 값(포디움 3,108 SEK 대 5,100 kr) | 21 |
| 27차 | 12-22 12:52 | 진열대가 필요한 가게 주인으로 걸어(둘째 바퀴), 여러 개를 한 번에 담고 주문 전체를 한 장으로 승인받게 함. 판매자 정보의 자리를 만듦. 조건 5 / 12, 고를 수 있는 것 18 / 24 | 구성기의 수량("Add 6 to order"), 주문서 한 장 내려받기, 판매자 정보의 자리, "Company or organisation"(테스트 70개) / 내부 화면의 주문 기록 한 파일(.json)과 상태 단계 이름, 목공소 질문지 18번, 벽 선반 등의 ROI 재검토(두지 않음) / 잠재 고객 165곳(북부·중부 공공 전시장 15), 외주 제작품의 제품 책임과 보험(새 법 2027-01-01 시행) | 20 |
| 26차 | 12-22 06:52 | 졸업 전시를 앞둔 대학생으로 걸어(둘째 바퀴), 구성한 것을 남에게 보여 줄 한 장과 개인 구매자의 조건이 사이트에 남게 하고 휴대폰의 첫 화면을 줄임. 조건 5 / 12, 고를 수 있는 것 18 / 24 | 사양서 한 장 내려받기, 첫 화면 접는 묶음(390 폭 6,449 → 4,226 px), 개인 구매자의 조건을 보낸 뒤 화면과 요청 사본에(테스트 66개) / 바퀴·아크릴 덮개의 값과 ROI(두지 않음), 자동 접수 확인 메일 견본 1통, 소비자 판매 규정 정리 / 잠재 고객 150곳(대학·학생 12), 2027 졸업전 날짜, 학생회 광고 값(쓰지 않음) | 20 |
| 25차 | 12-22 00:52 | 건축·디자인 사무소 직원으로 걸어(둘째 바퀴), CAD에 바로 얹는 도면과 보내기 전에 읽는 조건이 메일 없이 나오게 하고 길어진 주문 양식을 접음. 조건 5 / 12, 고를 수 있는 것 18 / 24 | CAD용 도면 DXF(구성기·주문·보낸 뒤 화면), "Terms" 묶음(지급·공차·값·변경, 숫자는 빈칸), 선택 사양 접는 묶음(390 폭 2,853 → 2,309 px, 테스트 64개) / 주문 기록을 둘 곳 비교표, 목공소 질문지 17번(지급 조건), 조건 값의 자리 둘 / 잠재 고객 138곳(전시 설계·제작 스튜디오 9, 지역 공공 전시장 6), 등기에 공개되는 개인 정보, 운반용 덮개의 ROI(두지 않음) | 21 |
| 24차 | 12-21 18:52 | 아트페어 부스를 준비하는 상업 갤러리 운영자로 걸어, 운송과 날짜의 질문이 화면에서 끝나게 함. 조건 5 / 12, 고를 수 있는 것 18 / 24 | 주소의 우편번호에서 운송 구역 읽기, 정해진 날 배송, 급행 선택지, "오늘 승인하면 약 …" 날짜(테스트 60개) / 내부 화면의 구역·운임 줄과 운송사 추가 서비스 목록가, 작업 지시서의 새 줄, 목공소 질문지 16번 / 잠재 고객 123곳(예테보리 15), 2027 아트페어 달력, 대여·회수의 ROI(두지 않음) | 20 |
| 23차 | 12-21 12:52 | 시립 전시장의 전시 기술자로 걸어, 여러 점짜리 기관 주문이 메일 없이 넘어가게 함. 조건 5 / 12, 고를 수 있는 것 16 / 23 | 주문 전체 도면 한 파일, 주문 링크 복사, 반입 범위 선택, 여름 휴업 알림, 받침 세 높이 세트(테스트 55개) / 좁은 포디움 도면의 아래 줄 잘림 수정(20차부터 있던 결함), 목공소 질문지 15번 / 잠재 고객 108곳(미술·디자인·건축 12), 여름·연말 휴업의 관행과 2027 달력 | 22 |
| 22차 | 12-21 06:52 | 진열대가 필요한 가게 주인으로 걸어, 첫 화면에서 값을 바로 보게 하고 가장 싼 품목(진열 받침)을 더함. 가게에는 값이 맞지 않는다고 판단. 조건 5 / 12, 고를 수 있는 것 15 / 22 | 진열 받침(1,800 kr부터, 품목 6종), 첫 화면 품목마다 "From" 값, 3D 화면 옆 도면 단추(테스트 49개) / 수령·인도 확인서를 주문에서 채우기와 운임 자리값 표(내부 화면), 승인 링크·상태 쪽 설계 / 잠재 고객 96곳(스톡홀름 상업 갤러리 11), 말뫼 출발 팔레트 목록가, 소매 진열 4곳 벤치마크 | 21 |
| 21차 | 12-21 00:52 | 졸업 전시를 앞둔 대학생으로 걸어, 개인이 실제 낼 값과 가장 싼 구성을 구성기에서 바로 보게 하고 보낸 뒤 사본을 남김. 조건 5 / 12, 고를 수 있는 것 15 / 22 | 구성기의 부가세 포함 보기, 가장 싼 구성 한 번 누르기, 첫 화면 학생 묶음, 요청의 사본 내려받기(390 폭 넘침 두 곳 수정) / 포개지는 세트와 모서리 선택지(테스트 44개), 목공소 질문지 14문항 / 잠재 고객 85곳(대학·학생 10), 2027 졸업전 달력, 공공 구매자의 좌석 증빙(EN 16139) | 21 |
| 20차 | 12-20 18:52 | 건축·디자인 사무소 직원으로 걸어 "자기 도면에 얹을 도면, 모형 받침 높이, 직접 칠하기"를 사이트에서 끝나게 함. 조건 5 / 12 | 치수 도면 SVG 내려받기(구성기·주문·보낸 뒤 화면), 무마감 선택지, 전시 테이블 높이 400~·깊이 ~1200과 가운데 레일(테스트 40개) / 내부 화면의 목공소 합계 상한 표, 운임표의 틀, 목공소에 한 번에 물을 질문지(스웨덴어 12문항, 보내지 않음) / 잠재 고객 75곳(가게·진열 7, 미술·디자인·건축 7), 2027 달력, 회계 프로그램의 Peppol 발송 | 19 |
| 19차 | 12-20 12:52 | 방향 전환 뒤 첫 세션: 메일 없이 끝나는 주문의 조건을 세고(4 / 12), 주문 화면에서 고를 수 있는 것을 늘림 | 주문 화면 6건: 보낸 뒤 줄별 요약과 "견적이 답할 것", 청구 방식·납작 포장·견본·놓이는 방식, 개인에게 부가세 포함 값과 철회권 고지 / 작업 지시서·재단표를 주문에서 바로(테스트 36개), 진열 큐브와 ROI(값이 공개 값의 4~5배) / AUTOMATION.md·MARKETING.md 첫 판, 잠재 고객 61곳(세그먼트 열), 회계 프로그램·대행 값 | 20 |
| 18차 | 12-20 06:52 | S-02 회신(가정) 뒤 고객 견적을 내지 않고 목공소 견적 요청을 먼저, 하중은 수치 없이 답함. 첫 화면에 정해진 것과 아직 아닌 것을 한곳에 | 목공소 견적 요청 11문항·고객 중간 회신 메일 2통(정가 46,850 kr, 할인 뒤 42,165 kr, 판 6장, 목공소 합계 상한 27,407 / 33,732 / 42,165 kr) / 첫 화면 "정해진 것 / 아직 아닌 것" 묶음(영어·스웨덴어), S-02 주문 테스트(29개) / 좌대 전문 2곳 열람(Artplinths: 두께별 하중 공개), 자체 정적 하중 시험 절차 초안, 견적 요청 양식 스웨덴어 문안, 잠재 고객 51곳 | 18 |
| 17차 | 12-20 00:52 | 주문 한 건을 끝까지 닫고(값 인하 기준, 청구서 확정본, 회고) 두 번째 가상 건을 할인 10 %로 시작 | 값 인하·청구서 통지와 S-02 첫 접촉 메일 2통, S-01 최종 −1,885 kr(−8.8 %): 적자의 5,460 kr이 할인 20 % / 주문 화면의 색·결 맞춤 체크 칸, 인쇄 요약의 줄 번호, 요청서의 줄별 값(테스트 28개) / 청구서 필수 항목 대조(Skatteverket), 회고와 받아 둘 것 8가지, NUSSLI 열람, 잠재 고객 49곳 | 20 |
| 16차 | 12-19 18:52 | 인도(가정) 뒤 눌린 자국 한 건을 외관 기준과 나눠 처리하고 청구를 한 번에 맞게 준비, 주문 한 건의 손익을 한 표로 | 수리/값 인하 선택·목공소 질문 4개 메일 2통, 청구서 초안과 하자 처리 기준(납품 0 → 1, 결과 −1,465 kr 그대로) / 주문 화면의 수령·반입 안내 한 줄과 가장 무거운 전시물 칸(테스트 27개) / 주문 기록 양식·견적 요청 양식 개정본, Köplagen·ALOS 05 요약, 부업 규정, Pickawood 열람, 잠재 고객 48곳 | 19 |
| 15차 | 12-19 12:52 | 목공소 서면 확인(가정) 뒤 수령일을 처음 "확정"으로 알리고 수령 당일 절차를 글로 닫음, 늦게 온 판은 숫자로 비교해 반품 | 수령 확정·수령 당일 순서 메일 2통, 절차서 20단계와 수령 확인서 최종 문안(늦게 온 판 4장은 반품, 이 주문 −1,465 kr·−6.7 %) / 영업일 계산에 스웨덴 휴일, 인쇄 요약에 개막일·받아야 하는 날, 안내 문구 수정(테스트 26개) / 벤치마크 3곳 열람(cutmy: 하중 약 50 kg), 지자체 청구 근거 2건, 화물보험 값의 예, 잠재 고객 46곳 | 20 |
| 14차 | 12-19 06:52 | 목공소 조달 발주로 날짜를 지키고(가정) 적자를 숫자로 드러냄, 주문 화면에 "늦어도 받아야 하는 날", 벤치마크 열람 재개 | 판 4장 목공소 조달 발주·수령 계획 유지 메일 2통(합계 22,400 kr, 이 주문 −560 ~ −1,465 kr 적자, 할인 10 %였다면 8.8 %) / 주문 화면 "늦어도 받아야 하는 날" 칸과 영업일 계산, 청구 시점 문구 중립화(테스트 25개) / 벤치마크 2곳 본문 열람(Modulor, Market Stall Co: 하중 80 kg 공개), 룬드대 구매 조건(net 30일·Peppol만), 1차 후보 3곳 일정 재확인 | 20 |
| 13차 | 12-18 00:52 | 판 납품 2주 지연(가정)을 날짜와 한계값으로 계산하고 고객에게 먼저 알림, 주문 화면에 무게 합계 | 목공소 질문 5개·수령일 미확정 사전 통지 메일 2통(그대로 밀리면 개막 전날, 대체 판 한계 장당 +379 kr) / 주문 화면 무게 합계(테스트 24개), 12차 참조 코드 안내 줄의 위치 오류 수정 / 소매 판재 비교(1,519 kr 별도·2~3주)와 공공 선금 불가 근거, Kristianstad·Höganäs 일정 보강 | 19 |
| 12차 | 12-17 18:52 | 제작 지시와 수령 예약·청구 준비, 흩어진 안내를 첫 화면 한곳에 | 재단 시작 지시·수령 예약 확인 메일 2통(제작 0 → 1, 판 납품일과 선지출 약 2만 kr이 빈칸으로 드러남) / 고객 화면 3건: 첫 화면 제작·인도·구매 묶음, 인쇄 요약의 인도 방식, 참조 코드 안내 / B2Brouter 연 24건·Peppol 여부 상충, 운송사 책임 8.33 SDR/kg, 잠재 고객 44곳 | 19 |
| 11차 | 12-17 12:52 | 맞춤 선택의 값을 원가에서 계산하고 직접 수령의 조건을 글로 정함, 주문 화면에 인도 방식 선택 | 맞춤 +2,500 kr·직접 수령 조건·수령 확인서 메일 2통(맞춤이면 마진 8.2 %) / 주문 화면의 배송/직접 수령 선택, 인쇄 요약의 외관 기준 4줄 / F-skatt 무료·최대 6주, ALOS 05 기본 DDP 확인, 잠재 고객 40곳(4~9월 개막 공개 2곳) | 19 |
| 10차 | 12-17 06:52 | 네 번 미룬 운임 포함 총액을 답하고 외관 기준을 고객에게 공개, 고객 화면 개선 | 총액 24,740 kr 통지·목공소 책임 나누기 메일 2통(마진 6.9 % 유지) / 고객 화면 4건: 납기 한 줄, 범위 밖 안내, 외관 FAQ, 세트 바로가기(400×400 세 높이 판 3 → 2장), 테스트 23개 / 보험 질문 12개·BB 등급 출처, 잠재 고객 36곳 | 20 |
| 9차 | 12-17 00:52 | "왜 5장인가"를 계산으로 재현하고 재단 기준을 글로 정함, 운송 견적 요청 | 재단 기준 통지·운송 견적 요청 메일 2통, 판 4장 확정(마진 6.9 %) / 내부 재단표에 결 방향·맞춤 판 수·화물 목록, 테스트 22개 / 말뫼 Zon 2·연료 할증 58.7 %, 1차 후보 전시 일정, Solits 구성기 가격 미표시 확인 | 19 |
| 8차 | 12-16 18:52 | 목공소 인상·판 추가 요구(가정) 처리와 운임 출처 복구 | 고객가 유지·목공소 수락 메일 2통, 마진 6.9 %(판 5장이면 1.8 %) / 포디움 화면 전시물 높이 계산, 테스트 21개 / 운임 출처(DHL 표)·전자청구서 무료 경로·덴마크 조건·Solits 구성기 확인 | 20 |
| 7차 | 12-16 14:52 | 6차 복구 후 변경 요청 처리와 판매 방식 구체화 | 저장소 복구·푸시 재개, 치수 바로가기 재구현 / 변경 확인 메일 2통(21,840 kr, 마진 13.0 %) / 품목·판매 방식 표, 잠재 고객 32곳 | 19 |
| 6차 | 12-16 12:55 | 목공소 답(가정)으로 일정·마진 재계산, 첫 실화면 벤치마크 | 승인 기한 1월 22일로 변경 메일 2통, 마진 12.0 % / 치수 바로가기(코드는 푸시 거부로 유실) / 잠재 고객 24곳, 배송 기준 수치 | 17 |
| 5차 | 12-16 00:30 | 운영 체계 확장 | 대시보드와 잠재 고객 목록 / 벤치마크·운영 선택지 문서 / 세션 상호 평가 도입 | 16 |
| 4차 | 12-15 18:51 | 가상 주문과 목공소 견적 요청 | 내부 재단표와 판 배치 / 주문 확인·목공소 메일 / 3차 오류 교정, 하중 조사 | 21 |
| 3차 | 12-15 13:50 | 첫 가상 견적 | 기관 주문 절차·FAQ·승인 기한 계산 / 견적 회신 26,080 kr / 낱장 마진 재계산 | 20 |
| 2차 | 12-15 12:00 | 실제 자재 단가와 역할 분담 | 벤치 1200 = 3,500 kr 역산 / 판매 규정·파일럿 14곳·메일 시안 / 첫 [SIM] 메일 | 18 |
| 1차 | 12-15 11:30 | 복사본 분리와 첫 진단 | lab 브랜치 분리 / 휴대폰 가격 바, 첫 화면 용량 1/5 / 성공 계획 초안 | 16 |

## 잠재 고객 (196곳)
| id | 기관 | 도시 | 세그먼트 | 유형 | 공개 연락 경로 | 적합도와 이유 | 상태 | 다음 행동 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P-01 | Malmö Konsthall | Malmö | 공공 전시장 | 시립 쿤스트할 | info.konsthall@malmo.se | 5: 전시마다 좌대 재구성, 가까움 | 시뮬 접촉 | S-01 가상 건의 모델 기관 유형. 실제 접촉 전 목공소 견적 확보 |
| P-02 | Moderna Museet Malmö | Malmö | 공공 전시장 | 국립 미술관 분관 | 웹 연락 양식(메일은 난독화) | 4: 순환 전시, 조달 절차 엄격 가능 | 미접촉 | 연락 양식 사용(대표 메일 공개 안 됨) |
| P-03 | Malmö Konstmuseum | Malmö | 공공 전시장 | 시립 미술관 | 미확인 | 3: 연락 경로 미확인 | 미접촉 | 연락 경로 확인 |
| P-04 | Malmö Museer | Malmö | 공공 전시장 | 시립 박물관 | 미확인 | 3: 벤치·전시대 수요 가능 | 미접촉 | 연락 경로 확인 |
| P-05 | Form/Design Center | Malmö | 공공 전시장 | 디자인 센터 | form@formdesigncenter.com | 5: 합판 소재가 맥락과 맞음 | 미접촉 | 1차 파일럿 후보. 2027년 1월 개막 3건은 납기상 늦음: 4월 이후 전시를 겨냥 |
| P-06 | Malmö Art Academy | Malmö | 대학·학생 | 대학(룬드대 소속) | 미확인 | 2: 이해충돌 확인 필요 | 보류 | 룬드대 인사 부서 확인 후 |
| P-07 | Skissernas Museum | Lund | 공공 전시장 | 미술관(룬드대 연관 추정) | 웹 연락 페이지 | 2: 이해충돌 가능 | 보류 | 소속 확인 |
| P-08 | Lunds konsthall | Lund | 공공 전시장 | 시립 쿤스트할 | lundskonsthall@lund.se | 4: 지자체 운영, 가까움 | 미접촉 | 1차 파일럿 후보 |
| P-09 | Kulturen i Lund | Lund | 공공 전시장 | 문화사 박물관(협회) | info@kulturen.com | 4: 낮은 벤치·전시대 수요 | 미접촉 | 1차 파일럿 후보. 2027 일정은 공개 쪽으로 확인 불가(세 번) → YJ가 직접 보거나 접촉 때 물음. 본관 개조 기간의 전시 공간 확인 |
| P-10 | Kunsthal Charlottenborg | København | 공공 전시장 | 쿤스트할 | info@kunsthalcharlottenborg.dk | 3: 국경 간 부가세·배송 미확인 | 미접촉 | 보류에 준함: 스웨덴 실적 뒤 부가세 번호 보유 여부부터 확인(OPS 8번) |
| P-11 | Designmuseum Danmark | København | 공공 전시장 | 디자인 박물관 | info@designmuseum.dk | 3: 맥락 적합, 덴마크 조건 미확인 | 미접촉 | 보류에 준함: 스웨덴 실적 뒤 부가세 번호 보유 여부부터 확인(OPS 8번) |
| P-12 | Danish Architecture Centre | København | 공공 전시장 | 건축 센터 | info@dac.dk | 3: 모형용 좌대·테이블 | 미접촉 | 보류에 준함: 스웨덴 실적 뒤 부가세 번호 보유 여부부터 확인(OPS 8번) |
| P-13 | Statens Museum for Kunst | København | 공공 전시장 | 국립 미술관 | 미확인 | 2: 연락 경로 미확인 | 미접촉 | 연락 경로 확인 |
| P-14 | Copenhagen Contemporary | København | 공공 전시장 | 현대미술 센터(재단 운영) | contact@cphco.org | 3: 대형 공간, 덴마크 조건 미확인 | 미접촉 | 보류에 준함: 스웨덴 실적 뒤 부가세 번호 보유 여부부터 확인(OPS 8번) |
| P-15 | Vandalorum | Värnamo | 공공 전시장 | 미술·디자인 박물관(소유 형태 미확인) | info@vandalorum.se / 연락 양식 | 5: 디자인 전시 병행이라 합판 맞춤 가구와 맞음(제안) | 미접촉 | 2차 파일럿 후보(스코네 밖: 팔레트 운임 확인 후) |
| P-16 | Hallands Konstmuseum | Halmstad | 공공 전시장 | 지역 미술관 | info@hallandskonstmuseum.se | 4: 상설+기획 병행(제안) | 미접촉 | 2차 파일럿 후보 |
| P-17 | Växjö Konsthall | Växjö | 공공 전시장 | 시립 쿤스트할 | konsthall@vaxjo.se | 4: 순환 전시로 좌대 수요(제안) | 미접촉 | 2차 파일럿 후보 |
| P-18 | Regionmuseet Kristianstad / Kristianstads konsthall | Kristianstad | 공공 전시장 | 지역 박물관 + 시립 쿤스트할(같은 건물) | info@regionmuseet.se | 4: 한 건물에 두 전시 기능, 스코네 안(제안) | 미접촉 | 1차 파일럿 후보. 5월 개막 Minnesvärt와 5월 2일 뒤 쿤스트할 다음 전시가 납기상 가능(가구 수요 미확인): 접촉은 1월 말~2월 첫 주 |
| P-19 | Wanås Konst | Knislinge | 공공 전시장 | 재단(추정) | info@wanaskonst.se | 3: 야외 조각 중심으로 보여 실내 가구 수요 불확실(제안) | 미접촉 | 전시 성격 확인 |
| P-20 | Landskrona konsthall | Landskrona | 공공 전시장 | 지자체(추정) | kontaktcenter@landskrona.se (시 대표 창구) | 3: 소규모, 전시 때만 개관(제안) | 미접촉 | 쿤스트할 자체 연락 경로 확인 |
| P-21 | Dunkers Kulturhus | Helsingborg | 공공 전시장 | 아트센터(시 운영 추정) | kontaktcenter@helsingborg.se (시 대표 창구) | 5: 규모 큰 전시 공간으로 서술됨(제안) | 미접촉 | 2차 파일럿 후보. 같은 건물의 Helsingborgs konsthall(P-50)과 한 번에 접촉할지 판단 |
| P-22 | Kalmar konstmuseum | Kalmar | 공공 전시장 | 미술관(유형 미확인) | info@kalmarkonstmuseum.se | 4: 순환 전시(제안) | 미접촉 | 2차 파일럿 후보(스코네 밖: 팔레트 운임 확인 후) |
| P-23 | Ystads konstmuseum | Ystad | 공공 전시장 | 지자체(추정) | kommunen@ystad.se (시 대표 창구, 미술관 전용 주소 없음) | 3: 중소 규모(제안) | 미접촉 | 1차 파일럿 후보. 2027-06-05 개막 John E. Franzén이 납기상 가능한 전시(가구 수요는 미확인): 접촉은 2~3월 |
| P-24 | Blekinge museum | Karlskrona | 공공 전시장 | 지역 박물관 | 미확인(전화만 제3자 사이트에 있음) | 2: 문화사 중심(제안) | 미접촉 | 연락 경로 확인(자체 사이트 열람 실패) |
| P-25 | Göteborgs Konsthall | Göteborg | 공공 전시장 | 시립 쿤스트할 | goteborgs.konsthall@kultur.goteborg.se | 5: 전시 교체가 잦아 좌대 수요(제안) | 미접촉 | 3차 후보. 3월 개관은 납기상 늦음: 개관 뒤 두 번째 전시를 겨냥 |
| P-26 | Röhsska museet | Göteborg | 공공 전시장 | 시립(출처 상충, 확인 필요) | info.rohsskamuseet@kultur.goteborg.se | 5: 디자인·공예 맥락이 합판 가구와 맞음(제안) | 미접촉 | 3차 후보 |
| P-27 | Göteborgs konstmuseum | Göteborg | 공공 전시장 | 시립 미술관 | info.konstmuseum@kultur.goteborg.se | 4: 기획전 빈도(제안) | 미접촉 | 3차 후보 |
| P-28 | Liljevalchs | Stockholm | 공공 전시장 | 시립(법적 형태 미확인) | info.liljevalchs@stockholm.se | 4: 대형 전시가 많아 좌대·벤치 수량 가능(제안) | 미접촉 | 3차 후보 |
| P-29 | Bonniers Konsthall | Stockholm | 공공 전시장 | 민간·재단(추정) | info@bonnierskonsthall.se | 4: 민간이면 구매 절차가 단순할 수 있음(추정) | 미접촉 | 3차 후보. 2027-08-25 개막 Leif Engström이 4~9월 창의 유일한 개막: 접촉은 4~5월 |
| P-30 | Norrköpings Konstmuseum | Norrköping | 공공 전시장 | 시립 미술관 | konstmuseet@norrkoping.se | 3: 중간 규모, 수요 미확인(제안) | 미접촉 | 3차 후보 |
| P-31 | Örebro konsthall | Örebro | 공공 전시장 | 시립 쿤스트할 | konsthallen@orebro.se | 3: 소규모(제안) | 미접촉 | 3차 후보 |
| P-32 | Bildmuseet | Umeå | 공공 전시장 | 대학 미술관(Umeå universitet 추정) | info@bildmuseet.umu.se | 3: 거리 멀고 대학 조달 절차(제안) | 미접촉 | 3차 후보 |
| P-33 | Uppsala konstmuseum | Uppsala | 공공 전시장 | 시립 미술관(Uppsala kommun) | konstmuseum@uppsala.se | 3: 기획전 병행, 수요 미확인(제안) | 미접촉 | 3차 후보(스웨덴 전역: 팔레트 운임 확인 후) |
| P-34 | Västerås konstmuseum | Västerås | 공공 전시장 | 시립 미술관(추정) | konstmuseet@vasteras.se | 3: 중간 규모(제안) | 미접촉 | 3차 후보 |
| P-35 | Eskilstuna konstmuseum | Eskilstuna | 공공 전시장 | 시립 미술관(추정) | konstmuseet@eskilstuna.se | 3: 응용미술 병행이라 좌대 수요 가능(제안) | 미접촉 | 3차 후보 |
| P-36 | Borås Konstmuseum | Borås | 공공 전시장 | 시립 미술관(Borås Stad) | 미확인(단체 예약 주소만 공개) | 3: 비엔날레 때 수량 가능(제안) | 미접촉 | 일반 연락 경로 확인 |
| P-37 | Teckningsmuseet i Laholm | Laholm | 공공 전시장 | 시립(Laholms kommun 운영, Region Halland 지원) | teckningsmuseet@laholm.se | 4: 남부, 드로잉 전시라 낮은 전시대·벤치 수요 가능(제안) | 미접촉 | 2차 파일럿 후보(할란드: 팔레트 운임 확인 후) |
| P-38 | Tomelilla konsthall | Tomelilla | 공공 전시장 | 시립(추정) | konsthallen@tomelilla.se | 4: 스코네 안, 연중 순환전(제안) | 미접촉 | 1차 파일럿 후보(스코네 직접 배송 범위). 2027 4~9월 일정은 접촉 때 물음 |
| P-39 | Mjellby konstmuseum | Halmstad | 공공 전시장 | 시립(추정) | direkt@halmstad.se (시 대표 창구, 미술관 전용 아님) | 3: P-16과 같은 권역(제안) | 미접촉 | 미술관 자체 연락 경로 확인 |
| P-40 | Kulturcentrum Ronneby konsthall | Ronneby | 공공 전시장 | 시립(추정) | 미확인(자체 쪽 열람 실패) | 4: 전시 교체가 잦고 디자인·공예 병행(제안) | 미접촉 | 연락 경로 확인 |
| P-41 | Axel Ebbes konsthall (Trelleborgs museer) | Trelleborg | 공공 전시장 | 시립(Trelleborgs kommun) | kontaktcenter@trelleborg.se (시 대표 창구, 전용 주소 아님) | 2: 단일 작가 상설 중심이라 새 전시 가구 수요가 작아 보임(제안) | 미접촉 | trelleborgsmuseer.se 에서 기획전 여부 확인 |
| P-42 | Österlens museum | Simrishamn | 공공 전시장 | 시립(Simrishamns kommun) | osterlens.museum@simrishamn.se | 3: 스코네 안, 지역사 전시 재구성 수요 가능, 규모 작음(제안) | 미접촉 | 2월 말 전시 종료 뒤의 다음 전시 일정 확인 |
| P-43 | Kulturparken Småland (Smålands museum) | Växjö | 공공 전시장 | 미확인(소유 형태가 쪽에 없음) | information@kulturparkensmaland.se | 4: 여러 박물관과 기획전, 스코네 밖이라 운임 부담(제안) | 미접촉 | 2차 파일럿 후보(스코네 밖: 팔레트 운임 확인 후). P-17과 같은 도시 |
| P-44 | Höganäs Museum och Konsthall / Höganäs kulturhus 전시홀 | Höganäs | 공공 전시장 | 시립(Höganäs kommun) | kommunen@hoganas.se (시 대표 창구) | 4: 2027년 프로그램 확정, 도자·공예 중심, 스코네 안(제안) | 미접촉 | 월별 일정은 공개 쪽으로 확인 불가(두 번 실패) → YJ가 직접 열어 보거나 접촉 때 물음 |
| P-45 | Nässjö Konsthall (Kulturhuset Pigalle) | Nässjö | 공공 전시장 | 시립(추정) | 미확인(두 번째 시도: nassjo.se 쪽이 검색에 나오지 않음. 주소 Mariagatan 2만 확인) | 3: 전시 교체가 잦음, 스코네 밖이라 운임 부담, 예산 규모 미확인(제안) | 미접촉 | Nässjö kommun 대표 창구를 YJ가 확인하거나 접촉 때 물음. 3차 후보(스몰란드: 팔레트 운임 확인 후) |
| P-46 | Karlshamns konsthall | Karlshamn | 공공 전시장 | 협회 운영(Karlshamns Konstförening, 회원 약 300명: guidebook-sweden.com) | 대표 전화 +46 454-171 15(visitblekinge.se). 메일은 난독화되어 미확인. 협회 사이트 karlshamnskonstforening.se(열람 안 함) | 2: 협회 운영이면 구매 예산이 작을 수 있음(제안) | 미접촉 | 협회 사이트에서 대표 메일 확인 |
| P-47 | RIAN designmuseum | Falkenberg | 공공 전시장 | 디자인 박물관(운영 주체 미확인) | 대표 전화 0346-88 61 25. 박물관 전용 메일은 미확인(관광 안내 turinfo@falkenberg.se만 확인). 사이트 www.rian.se(열람 안 함) | 4: 디자인 전시가 연 3회 바뀌어 좌대·벤치 수요가 되풀이될 수 있음, 할란드라 운임 부담(제안) | 미접촉 | 운영 주체와 대표 메일은 접촉 때 전화로 물음(두 번째도 미확인). 2차 후보(할란드: 팔레트 운임 확인 후) |
| P-48 | Gummifabrikens konsthall / Konsthallen Blickfånget (Gummifabriken) | Värnamo | 공공 전시장 | 시립(추정, 운영 주체 미확인) | Värnamo kommun 대표 창구 0370-37 70 00(전용 경로 미확인) | 3: 작은 홀이라 수량이 작음, P-15 Vandalorum과 같은 도시(제안) | 미접촉 | 운영 주체와 전용 연락 경로 확인. 3차 후보 |
| P-49 | Sölvesborgs Konsthall | Sölvesborg | 공공 전시장 | 협회 + 시(Sölvesborgs Konstförening과 시 문화·여가 부서 공동 운영: visitblekinge.se) | 대표 전화 +46 456-14739. 메일은 난독화되어 미확인 | 4: 전시 교체가 잦고 시와 연결됨, 블레킹에라 운임 부담, 협회 예산 규모 미확인(제안) | 미접촉 | 대표 메일과 2027년 일정 확인. 2차 후보(블레킹에: 팔레트 운임 확인 후) |
| P-50 | Helsingborgs konsthall | Helsingborg | 공공 전시장 | 시립(추정: 보도자료 연락처가 시 문화 부서. 명시 문장은 미확인) | 시 대표 창구 kontaktcenter@helsingborg.se / 042-10 50 00. 자체 연락 쪽 helsingborgskonsthall.se/om-oss/kontakta-oss/ (열람 안 함) | 4: 새로 연 전시장이라 전시 가구를 갖춰 가는 시기일 수 있음, 스코네 안(제안) | 미접촉 | 자체 연락 쪽에서 대표 경로 확인, 2027년 전시 일정 확인. P-21과 같은 건물: 접촉은 한 번에 |
| P-51 | Skånes konstförening | Malmö | 공공 전시장 | 비영리 협회(1904년 설립) | info@skaneskonst.se / 040 10 33 80 | 3: 말뫼 안이라 직접 인도 가능, 협회라 구매 예산이 작을 수 있음(제안) | 미접촉 | 2027년 전시 일정 확인. 협회 구매는 공공 절차가 아님: 지급 조건을 따로 물음 |
| P-52 | Galleri GKM Siwert Bergström | Malmö | 상업 갤러리 | 상업 갤러리(1984년~, 예약 방문제) | office@gkm.se / https://www.gkm.se/contact/ | 3: 조각을 다루나 주력은 평면·판화(제안) | 미접촉 | 조각 전시 일정 확인 |
| P-53 | Galleri Final | Malmö | 상업 갤러리 | 상업 갤러리(추정: 아트페어 참가) | info@gallerifinal.se (자체 사이트의 About. 주소 Kungsgatan 31) | 2: 매체 미확인(제안) | 미접촉 | 조각·입체 전시 여부 확인 |
| P-54 | Gustus Butik & Galleri | Malmö | 상업 갤러리 | 상점 겸 갤러리 | 대표 경로 미확인 | 4: 조각·도자 중심이라 포디움 수요가 맞음. 지금 운영하는지 미확인(제안) | 미접촉 | 운영 여부와 자체 채널 확인 |
| P-55 | Loyal Gallery | Lund | 상업 갤러리 | 상업 갤러리 | https://www.loyalgallery.com/about (사이트 문의. 메일은 난독화) | 2: 평면 중심일 수 있음(제안) | 미접촉 | 이전 뒤의 전시 프로그램 확인 |
| P-56 | Galleri Arnstedt | Östra Karup | 상업 갤러리 | 사설 갤러리 | info@galleriarnstedt.se | 4: 조각을 다룸. 실내 포디움 수요는 미확인(제안) | 미접촉 | 2027년 4월 재개관 전시 확인 |
| P-57 | Galleri Fågel | Trelleborg | 상업 갤러리 | 갤러리(상업 여부 미확인) | 대표 경로 미확인(자체 사이트 gallerifagel.com 열람 안 함) | 3: 조각을 다루나 규모 미확인(제안) | 미접촉 | 자체 사이트에서 대표 경로 확인 |
| P-58 | Galerie Leger | Malmö | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 2: 정보 부족, 운영 여부 미확인(제안) | 미접촉 | 운영 여부 확인 |
| P-59 | Malmö universitet, 디자인 과정(제품·그래픽·시각 커뮤니케이션) | Malmö | 대학·학생 | 대학 학과 | 학과 공개 창구 미확인 | 3: 졸업전용 포디움 수요 가능, 학생은 소비자라 값에 민감(제안) | 미접촉 | 학과·학생회의 공개 창구와 2027 졸업전 날짜 확인 |
| P-60 | Industridesignskolan (LTH) 졸업전 | Lund | 대학·학생 | 대학 학과(룬드대) | 학과 행사 쪽 | -: 보류 | 보류 | 룬드대 인사 부서 확인 후 |
| P-61 | Österlenskolan för konst och design | Skåne(소재지 미확인) | 대학·학생 | 미술·디자인 학교 | 대표 경로 미확인 | 2: 졸업전·가구 구매 여부 미확인(제안) | 미접촉 | 학교 사이트에서 대표 경로와 전시 일정 확인 |
| P-62 | Moderna Museet Malmö 뮤지엄 숍 | Malmö | 가게·진열 | 미술관 숍(P-02와 같은 기관) | info.malmo@modernamuseet.se / 040-685 7937 (웹숍 연락 페이지의 Malmö 숍 항목) | 3: 진열대·테이블 수요 가능하나 국가 기관 조달 절차 가능성(제안) | 미접촉 | P-02와 한 번에 접촉할지 판단. 숍의 구매 권한이 별도인지 미확인 |
| P-63 | Nordiska Galleriet Malmö 쇼룸 | Malmö | 가게·진열 | 디자인 가구 쇼룸(체인) | 쇼룸 전화 +46 40-685 95 01 / 사이트 연락 양식. 일반 메일은 사이트에 노출되지 않음(난독화된 Press 링크뿐) | 3: 쇼룸 진열용 좌대·테이블 수요 가능, 체인이라 본사 구매 절차 가능성(제안) | 미접촉 | 연락 양식 경로 확인 |
| P-64 | Formargruppen | Malmö | 가게·진열 | 공예가 협동조합 숍 겸 갤러리 | 대표 경로 미확인(웹사이트 formargruppen.se가 안내 페이지에 표기됨. 열람 안 함) | 4: 도자·유리 공예를 계속 진열해 좌대·낮은 전시대 수요가 맞음. 조합 예산은 작을 수 있음(제안) | 미접촉 | 웹사이트에서 대표 메일 확인 |
| P-65 | AB Småland | Malmö | 가게·진열 | 라이프스타일·콘셉트 스토어(카페 병설) | 대표 경로 미확인(사이트 absmaland.com. 메일은 난독화. 전화는 휴대 번호 대역이라 기록하지 않음) | 3: 소품을 진열하는 콘셉트 스토어라 디스플레이 수요 가능, 규모 미확인(제안) | 미접촉 | 사이트 문의 경로 확인 |
| P-66 | SLVRBRGS | Malmö | 가게·진열 | 콘셉트 스토어 | 대표 경로 미확인(사이트 slvrbrgs.com 표기. 열람 안 함) | 3: 콘셉트 스토어라 진열대 수요 가능, 취급 품목 미확인(제안) | 미접촉 | 사이트에서 대표 경로 확인 |
| P-67 | Höganäsgruppen | Höganäs | 가게·진열 | 도예가·예술가 협동조합 숍 | 대표 경로 미확인(웹사이트 keramisktcenter.se/hoganasgruppen/가 안내 페이지에 표기됨. 열람 안 함) | 3: 도자 진열이라 좌대 수요가 맞으나 조합 예산·규모 미확인, 스코네 안(제안) | 미접촉 | 웹사이트에서 대표 경로 확인 |
| P-68 | Gudrun Sjödén 말뫼 매장 | Malmö | 가게·진열 | 패션 체인 매장 | skomakaregatan@gudrunsjoden.se / 040-23 63 55 (매장 페이지) | 2: 의류 매장이라 좌대보다 행거 중심일 것(제안) | 미접촉 | 우선순위 낮음. 매장 인테리어를 본사가 정하는지 미확인 |
| P-69 | Tengbom Malmö | Malmö | 미술·디자인·건축 업종 | 건축 사무소(Tengbom) 말뫼 지사 | 대표 전화 +46 10 30 30 600. 지사 일반 메일은 페이지에 없음(담당 개인 연락처는 있으나 기록하지 않음) | 3: 건축 모형 좌대·쇼룸 테이블 수요 가능, 대형 사무소라 구매 절차 가능성(제안) | 미접촉 | 대표 메일 확인 |
| P-70 | White arkitekter Malmö | Malmö | 미술·디자인·건축 업종 | 건축 사무소(White) 말뫼 사무소 | 대표 전화 +46 40 660 93 00. 일반 메일 없음(개인별 메일 링크만 있어 기록하지 않음) | 3: 모형 좌대 수요 가능, 대형 사무소(제안) | 미접촉 | 대표 메일 확인 |
| P-71 | Stadstudio | Malmö | 미술·디자인·건축 업종 | 건축·디자인 사무소(약 10명) | 대표 경로 미확인(웹사이트 stadstudio.se. Nyhamnen의 Saltimporten 사무실. Form/Design Center 프로필에는 Form/Design Center 자체 연락처만 있음) | 3: 모형 좌대·회의 테이블 수요 가능, 규모 작아 수량 작음(제안) | 미접촉 | 웹사이트에서 대표 경로 확인 |
| P-72 | Förstberg Ling | Malmö | 미술·디자인·건축 업종 | 건축 사무소 | 대표 경로 미확인(웹사이트 forstbergling.com. 페이지에 업체 메일·전화 없음) | 3: 모형 좌대 수요 가능, 소규모(제안) | 미접촉 | 웹사이트에서 대표 경로 확인 |
| P-73 | Belleville arkitektkontor | Malmö | 미술·디자인·건축 업종 | 건축 사무소 | 대표 경로 미확인(웹사이트 bellevilleark.se. 페이지에 업체 메일·전화·주소 없음) | 2: 소규모 사무소라 수량 작음(제안) | 미접촉 | 우선순위 낮음. 웹사이트 확인 후 판단 |
| P-74 | FOJAB arkitekter 말뫼 사무소 | Malmö | 미술·디자인·건축 업종 | 건축 사무소(FOJAB) 지사 | 대표 경로 미확인(사이트 fojab.se에 Contact 메뉴가 있음. 해당 페이지는 열람 안 함) | 3: 모형·쇼룸 가구 수요 가능, 인테리어·디자인 역량 강화를 공표(제안) | 미접촉 | Contact 페이지에서 말뫼 사무소 대표 경로 확인 |
| P-75 | Kvänum 말뫼 쇼룸 | Malmö | 미술·디자인·건축 업종 | 주방 가구 쇼룸 | 쇼룸 전화 +46 40 24 00 12. 일반 메일 없음(직원별 메일만 있어 기록하지 않음) | 2: 쇼룸 소품 진열 수요 가능하나 제조사 쇼룸이라 자체 제작 가능성(제안) | 미접촉 | 우선순위 낮음 |
| P-76 | Konstfack | Stockholm(Hägersten) | 대학·학생 | 미술·디자인·공예 대학 | 대표 경로 미확인(보도자료에 개인 홍보 담당자만 있어 기록하지 않음. 학교 사이트 konstfack.se는 열람 안 함) | 3: 졸업전 규모가 크고 장소가 여럿이라 좌대 수요 가능. 학생이 개인 구매자라 값에 민감(제안) | 미접촉 | 학교 사이트에서 졸업전 안내와 대표 경로 확인 |
| P-77 | Beckmans Designhögskola | Stockholm(Lidingö 졸업전 장소) | 대학·학생 | 디자인 대학(사립) | 대표 경로 미확인(졸업전 페이지에 주소와 뉴스레터 가입만 있음) | 3: 디자인 전 분야 졸업전이라 좌대·작업대 수요 가능. 개인 부담이면 값에 민감(제안) | 미접촉 | 학교 사이트에서 대표 경로 확인 |
| P-78 | HDK-Valand, Göteborgs universitet(예술 학사·석사) | Göteborg | 대학·학생 | 미술·디자인 대학 학부(예테보리대) | 대학 대표번호 031-786 00 00(평일 8-16.30). 관람 문의용 메일 publik@hsm.gu.se(페이지에 관객 안내용으로 표기) | 4: 2027 일정이 공개돼 접근 시점을 잡기 쉬움. 공예·디자인·미술 졸업전이 모두 있음(제안) | 미접촉 | 관람 문의 메일이 구매 문의에 맞는지 확인, 학과 창구 찾기 |
| P-79 | HDK-Valand Campus Steneby(공예·디자인) | Dals Långed(졸업전은 Uddevalla) | 대학·학생 | 공예·디자인 캠퍼스(예테보리대) | 대학 대표번호 031-786 00 00 | 2: 공예 학교라 학생이 직접 제작할 가능성이 높음(제안) | 미접촉 | 2027 날짜가 나오면 재확인 |
| P-80 | Umeå School of Architecture(Umeå universitet) | Umeå | 대학·학생 | 건축 대학 | Umeå universitet 대표번호 +46 90-786 50 00, 연락 페이지 umu.se/en/contact-us/ | 3: 건축 학생 모형 좌대 수요 가능. 거리가 멀어 배송 부담(제안) | 미접촉 | 대표 경로로 학과 창구 확인 |
| P-81 | Umeå Institute of Design(Umeå universitet) | Umeå | 대학·학생 | 디자인 대학 | 대표 경로 미확인(페이지에 Staff·Press 안내 링크만, 메일·전화 없음). 대학 대표번호는 P-80 출처 참조 | 3: 제품·교통 디자인 졸업전이라 좌대·테이블 수요 가능(제안) | 미접촉 | 대표 경로 확인 |
| P-82 | KTH Arkitekturskolan | Stockholm | 대학·학생 | 건축 대학 | kommunikation-abe@kth.se(해당 페이지의 담당 기능 메일), KTH 대표번호 +46 8 790 60 00 | 3: 건축 학생 모형 좌대 수요 가능(제안) | 미접촉 | arch.kth.se에서 2027 일정 확인(미확인) |
| P-83 | Chalmers 건축·토목공학과(ACE) 건축 졸업전 | Göteborg | 대학·학생 | 건축 대학 | Chalmers 대표번호 +46 31 772 10 00(학과 단독 창구 없음) | 3: 열흘 이상의 전시라 모형·패널 좌대 수요 가능(제안) | 미접촉 | 2027 일정과 학과 창구 확인 |
| P-84 | Malmstens(Linköpings universitet) | Lidingö(Stockholm 근교) | 대학·학생 | 가구 제작·디자인 대학 과정 | LiU 대표 메일 infocenter@liu.se(페이지에 표기). 직원별 메일은 기록하지 않음 | 2: 가구 제작 학교라 학생이 직접 만들 가능성이 높음. 경쟁 관계일 수도 있음(제안) | 미접촉 | 우선순위 낮음. 학생이 좌대를 어떻게 마련하는지 공개 자료 더 찾기 |
| P-85 | Kungl. Konsthögskolan(KKH) | Stockholm | 대학·학생 | 미술 대학 | 대표 경로 미확인(kkh.se 사이트는 열람 안 함) | 3: 미술 졸업전은 좌대 수요가 크지만 지침에 대여 규정이 있을 수 있음(제안) | 미접촉 | 문서를 다시 열람할 수 있으면 대여·예산 규정 확인 |
| P-86 | Cecilia Hillström Gallery | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@chgallery.se | 4: 조각·오브젝트 작가 보유, 좌대 수요 가능(제안) | 미접촉 | 전시 일정 확인 후 대표 이메일로 제안 검토 |
| P-87 | Galleri Flach | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@galleriflach.com | 3: 조각 작가(혼합재료) 있으나 회화 비중 큼(제안) | 미접촉 | 전시 사진으로 좌대 사용 실태 확인 |
| P-88 | Björkholmen Gallery | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@bjorkholmengallery.com | 3: 조각 병행하나 회화 중심(제안) | 미접촉 | 조각 전시 시기 확인 |
| P-89 | Berg Gallery | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@berggallery.se | 4: 소재·오브젝트 지향이라 좌대 수요 가능성(제안) | 미접촉 | 전시 이력에서 오브젝트·도자 비중 확인 |
| P-90 | Saskia Neuman Gallery | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@saskianeuman.com | 4: 도자·조각 작가 보유(제안) | 미접촉 | 조각 전시 일정 확인 |
| P-91 | Galleri Magnus Karlsson | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@gallerimagnuskarlsson.com | 3: 1990년 설립 중견, 조각 전시 시 수요 가능하나 확인 필요(제안) | 미접촉 | 조각 전시 여부 확인 |
| P-92 | Wetterling Gallery | Stockholm | 상업 갤러리 | 현대미술 갤러리 | info@wetterlinggallery.com | 3: 프로젝트 스페이스 팝업 전시, 매체 구성은 미확인(제안) | 미접촉 | 전시 이력에서 입체 작업 비중 확인 |
| P-93 | Galleri Glas | Stockholm | 상업 갤러리 | 유리 중심 현대미술 갤러리 | info@galleriglas.se | 4: 유리 오브젝트는 좌대 필수 품목(제안) | 미접촉 | 유리 작품 전시 사진 확인 |
| P-94 | Galleri Hammar | 미확인 (검색결과 제목에 stockholm 표기, 열람 페이지에는 없음) | 상업 갤러리 | 온라인/오프라인 아트 판매 | info@gallerihammar.se | 2: 매체·도시 미확인, 회화 판매 위주로 보임(제안) | 미접촉 | 우선순위 낮음, 매체 확인 후 판단 |
| P-95 | Gerdman Gallery | Stockholm | 상업 갤러리 | 현대미술 갤러리 | 대표 경로 미확인 | 3: 조각 작가 있음(제안) | 미접촉 | 갤러리 자체 웹사이트에서 대표 경로 재확인 |
| P-96 | Carl Kostyál (Stockholm 공간 Hospitalet) | Stockholm / London | 상업 갤러리 | 현대미술 갤러리(런던 본점) | 대표 경로 미확인(페이지에 갤러리 이메일 존재 언급은 있으나 주소 미확인) | 3: 스톡홀름 공간 보유, 입체 비중 미확인(제안) | 미접촉 | kostyal.com 연락 페이지 확인 |
| P-97 | ArkDes (Arkitektur- och designcentrum) | Stockholm | 미술·디자인·건축 업종 | 국립 건축·디자인 센터 | info@modernamuseet.se (ArkDes 소개 페이지에 기재된 대표 주소) | 3: 건축·디자인 전시 상설 기관이라 전시 가구 수요 가능성은 있으나 공공기관이라 조달 절차 가능성(추정) | 미접촉 | 전시 기획 담당 부서 확인 후 소개 자료 준비 |
| P-98 | Konsthantverkarna | Stockholm | 미술·디자인·건축 업종 | 공예가 협동 조직·갤러리/숍 | info@konsthantverkarna.se / https://konsthantverkarna.se/kontakt/ | 4: 공예품을 상시 전시·판매하는 공간이라 받침대·진열대 수요 적합(추정) | 미접촉 | 전시 공간 사진 확인 후 플린스·테이블 샘플 제안 검토 |
| P-99 | Svenskt Tenn | Stockholm | 미술·디자인·건축 업종 | 디자인 인테리어 숍·쇼룸 | https://www.svenskttenn.com/mc/en/services/contact-customer-service/ (고객 서비스 링크) | 3: 고급 쇼룸이라 진열 가구 수요는 가능하나 자체 제작 비중 여부 미확인 | 미접촉 | 매장 진열 방식 공개 자료 추가 확인 |
| P-100 | Svensk Form (Föreningen Svensk Form) | Stockholm | 미술·디자인·건축 업종 | 디자인·공예 협회 | 대표 경로 미확인 (공개 이메일·문의 페이지 없음; 우편 Box 204, 101 24 Stockholm) | 3: 전시 제작·행사(Stockholm Craft Week, Ung Svensk Form) 주관으로 간접 수요 가능 | 미접촉 | 지역 협회(13개 중 비스톡홀름) 명단 확인 |
| P-101 | Form Us With Love | Stockholm | 미술·디자인·건축 업종 | 디자인 스튜디오 | info@formuswithlove.se / https://www.formuswithlove.se/contact/ | 4: 전시를 반복 기획하고 2027년 2월 페어에 맞춘 전시 수요 가능(추정) | 미접촉 | 2027년 2월 전시 계획 공개 여부 확인 |
| P-102 | Stockholm Design Lab | Stockholm | 미술·디자인·건축 업종 | 브랜드·디자인 스튜디오 | https://www.stockholmdesignlab.se/contact (문의 페이지) | 2: 그래픽·브랜드 중심이라 직접 구매보다 전시 제작 파트너 소개 쪽(추정) | 미접촉 | 낮은 우선순위; 파트너 채널로 검토 |
| P-103 | Note Design Studio | Stockholm | 미술·디자인·건축 업종 | 인테리어·전시 디자인 스튜디오 | info@notedesignstudio.se | 4: 박물관·전시 공간 설계 이력이 많아 맞춤 받침대 수요 적합(추정) | 미접촉 | 전시 설계 담당에 샘플 제안 방식 검토 |
| P-104 | Lammhults Design Group Stockholm showroom | Stockholm | 미술·디자인·건축 업종 | 가구 브랜드 쇼룸 | 대표 경로 미확인 (열람 페이지에 쇼룸 연락처 없음) | 2: 자체 브랜드 가구 쇼룸이라 외부 전시 가구 수요 제한적(추정) | 미접촉 | 공식 사이트에서 연락 경로 확인 |
| P-105 | Studio L6 (Abstracta 쇼룸) | Göteborg | 미술·디자인·건축 업종 | 오피스 가구 쇼룸 | 대표 경로 미확인 (웹사이트 studiol6.se만 기재; 지역 영업 담당 개인명 있음) | 2: 자체 브랜드 쇼룸이라 수요 제한적, 행사용 진열 가능성(추정) | 미접촉 | studiol6.se 확인 |
| P-106 | Wingårdh Arkitektkontor | Göteborg | 미술·디자인·건축 업종 | 건축사무소 | 대표 경로 미확인 (웹사이트 wingardhs.se는 열람 실패) | 2: 모형 전시·갤러리 여부 확인 못 함 | 미접촉 | 공식 사이트 접근 방법 재검토 |
| P-107 | Tham & Videgård Arkitekter | Stockholm | 미술·디자인·건축 업종 | 건축사무소 | 대표 경로 미확인 (웹사이트 tvh.se만 확인) | 2: 모형 제작은 있을 수 있으나 공개 근거 미확인 | 미접촉 | 공식 사이트 확인 |
| P-108 | Kjellander Sjöberg Arkitekter | Stockholm | 미술·디자인·건축 업종 | 건축사무소 | 대표 경로 미확인 (웹사이트 kjellandersjoberg.se만 확인) | 2: 전시 근거 없음 | 미접촉 | 공식 사이트 확인 |
| P-109 | Nevven Gallery | Göteborg | 상업 갤러리 | 상업 갤러리 | info@nevvengallery.com | 3: 조각·설치 전시라 좌대·받침 수요 가능성 높음; 상업 갤러리 | 미접촉 | 연락 전 최신 전시와 페어 참가 여부 확인 |
| P-110 | Galleri PS | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 (gallerips.se 존재; 미열람) | 2: 조각 포함 혼합 전시; Sockerbruket 위치 | 미접촉 | 공식 사이트에서 일반 연락처 확인 |
| P-111 | Galleri Lindén | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 2: 조각·오브제 취급으로 좌대 수요 가능; 연락처 미확인 | 미접촉 | 공식 사이트·연락처 검색 |
| P-112 | Galleri Engleson | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 (englesongallerier.com 존재; 미열람) | 1: 취급 장르 미확인; 우선순위 낮음 | 미접촉 | 전시 성격 확인 후 판단 |
| P-113 | Miva Fine Art | Göteborg | 상업 갤러리 | 상업 갤러리 | 대표 경로 미확인 (mivafineart.com 존재; 미열람) | 1: 팝/회화 중심으로 보임; 오브제 비중 미확인 | 미접촉 | 사이트에서 전시 성격 확인 |
| P-114 | Galleri Cora Hillebrand | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 2: 매체 미확인; 현대미술 취급 | 미접촉 | 공식 연락처 검색 |
| P-115 | Galleri Backlund | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 1: 정보 부족 | 미접촉 | 공식 사이트 검색 |
| P-116 | Galleri Kim Anstensen | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 1: 정보 부족 | 미접촉 | 공식 사이트 검색 |
| P-117 | V2 Alleri | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 2: 도자·조각·주얼리 진열에 좌대 수요 가능 | 미접촉 | 공식 연락처 검색 |
| P-118 | Rivercity Gallery | Göteborg | 상업 갤러리 | 상업 갤러리(추정) | 대표 경로 미확인 | 2: 유리·조각 취급; 회화 비중 큼 | 미접촉 | 공식 연락처 검색 |
| P-119 | Göteborgs Konstförening (Galleri Majnabbe 포함) | Göteborg | 기타 | 미술협회 운영 갤러리(상업성 미확인) | Info@gallerimajnabbe.se (Galleri Majnabbe) | 2: 조각·도자 포함 다매체; 전시 빈도 높아 반복 수요 가능 | 미접촉 | 일반 문의 주소 확인 후 접근 검토 |
| P-120 | 3:e Våningen | Göteborg | 기타 | 대형 전시공간(비상업 가능성; 미확인) | info@3vaningen.se | 2: 대형 전시 공간이라 가구 수요 가능; 구매 권한 미확인 | 미접촉 | 전시 일정 확인 후 대여·구매 가능성 탐색 |
| P-121 | Galleri 54 | Göteborg | 기타 | 작가 운영 갤러리 | info@galleri54.com | 1: 비상업·소규모; 예산 제한 가능성 | 미접촉 | 우선순위 낮음; 필요 시 정보 제공 |
| P-122 | Galleri Box | Göteborg | 기타 | 작가 운영 갤러리 | info@galleribox.se | 1: 비상업·소규모; 설치 중심 | 미접촉 | 우선순위 낮음 |
| P-123 | Four (Galleri Four) | Göteborg | 상업 갤러리 | 주얼리 전문 갤러리 | info@fourgallery.com | 2: 소형 오브제 진열 쇼케이스·좌대 수요 가능성 | 미접촉 | 소형 좌대·진열대 제안 검토 |
| P-124 | SPARK (건축·예술 협업 플랫폼 겸 전시 공간) | Malmö | 미술·디자인·건축 업종 | 비영리 회원 협회, 전시 공간 | info@sparkmalmo.org | 3: 상설 전시 공간이라 좌대 수요 가능, 비영리라 예산 작을 수 있음(추정) | 보류 | 보류. LTH와의 관계 확인 후 판단 |
| P-125 | Karlssons Modell & Arkitektur | Malmö | 미술·디자인·건축 업종 | 건축 모형 제작소 | info@karlssonsmodell.se | 3: 모형을 올리는 받침·진열대를 함께 납품할 여지(추정). 소규모 | 미접촉 | 받침 동반 수요 여부 확인 |
| P-126 | Modellrepro Anders Olsson AB | Mölnlycke(예테보리 근교) | 미술·디자인·건축 업종 | 건축·전시 모형 제작 업체 | 회사 전화 031-21 60 81 (메일은 개인 이름 주소뿐이라 기록하지 않음) | 3: 전시 모형 납품에 좌대·받침이 따라갈 수 있음. 자체 제작 가능성도 있음(추정) | 미접촉 | 좌대를 직접 만드는지 확인 |
| P-127 | TSOI (dekorsnickeri·scenografi) | Tollarp(Skåne) | 미술·디자인·건축 업종 | 무대장치·전시 장식 목공 제작사 | info@tsoi.se | 2: 자체 목공으로 podier를 만든다고 적어 경쟁 관계에 가까움(하청·협력 여지만, 추정) | 미접촉 | 우선순위 낮음. 협력처 관점에서만 검토 |
| P-128 | LYON Produktion AB | Torslanda(Göteborg) | 미술·디자인·건축 업종 | 전시 설계·제작 스튜디오 | 대표 경로 미확인 (개인 이름 메일과 휴대전화만 게시) | 4: 박물관 전시를 설계·제작해 치수 맞춤 좌대의 직접 구매 또는 외주 가능(추정) | 미접촉 | 회사 대표 경로가 생기는지 확인 |
| P-129 | Fotograf Ristenstrand AB | Norrköping | 미술·디자인·건축 업종 | 사진·그래픽·전시 제작 업체 | 대표 경로 미확인 (개인 이름 메일과 휴대전화만 게시) | 3: 전시 제작을 하므로 좌대 외주 가능, 1인 규모로 보임(추정) | 미접촉 | 대표 경로 확인 |
| P-130 | Molnhavet Design Studio | Örebro(페이지 메타 키워드에만 표기, 확인 필요) | 미술·디자인·건축 업종 | 전시 설계 스튜디오 | info@molnhavet.se | 4: 설계자가 치수를 정해 발주하는 유형과 맞음(추정) | 미접촉 | 소재지 확인 후 설계자용 소개 자료 대상 |
| P-131 | Ictus Exhibitions (Ictus AB) | Göteborg(Billdal) | 미술·디자인·건축 업종 | 전시 부스·전시물 제작 업체 | 대표 경로 미확인 (개인 이름 메일과 휴대전화만 게시) | 2: 자체 생산을 하고 부스 중심이라 외주 수요 낮음(추정) | 미접촉 | 우선순위 낮음 |
| P-132 | Svensk Form Örebro län (지역 협회) | Örebro | 미술·디자인·건축 업종 | 디자인·공예 지역 협회 | orebro@svenskform.se | 2: 전시 빈도 불명, 회원 디자이너에게 닿는 통로(추정) | 미접촉 | 행사 목록 확인 |
| P-133 | Östergötlands museum | Linköping | 공공 전시장 | 주립(län) 박물관 | info@ostergotlandsmuseum.se / 013-23 03 00 | 3: 전시가 많아 좌대·벤치 수요 가능, 공공 조달(추정) | 미접촉 | 전시 담당 부서 확인 |
| P-134 | Upplandsmuseet | Uppsala | 공공 전시장 | 주립(län) 박물관 | 대표 전화 018-16 91 00, 문의 양식 https://www.upplandsmuseet.se/kontakta-oss/ | 3: 기획전 수요 가능, 공공 조달(추정) | 미접촉 | 전시 담당 확인 |
| P-135 | Konstmuseet i Skövde | Skövde | 공공 전시장 | 시립 미술관 | konst@skovde.se / 0500-49 80 99 | 4: 전시 교체가 잦아 좌대 재구성 수요 가능(추정) | 미접촉 | 자체 사이트에서 좌대 제작 방식 확인 |
| P-136 | Konsthallen Trollhättan | Trollhättan | 공공 전시장 | 시립 쿤스트할 | konsthallen@trollhattan.se / 0520-49 64 53 | 3: 기획전용 좌대 수요 가능, 규모 작음(추정) | 미접촉 | 전시 일정 확인 |
| P-137 | Alingsås konsthall | Alingsås | 공공 전시장 | 시립 쿤스트할 | konsthall@alingsas.se | 3: 기획전용 좌대 수요 가능, 규모 작음(추정) | 미접촉 | 현행 주소 확인 |
| P-138 | Textilmuseet (Borås) | Borås | 공공 전시장 | 시립 섬유 박물관 | textilmuseet@boras.se / 033-35 89 50 | 3: 전시대·작업대 수요 가능, 공공 조달(추정) | 미접촉 | 전시 담당 확인 |
| P-139 | Umeå konsthögskola (Umeå universitet) | Umeå | 대학·학생 | 미술 대학 | 대표 경로 미확인 (방문 주소 Östra Strandgatan 28 B만 확인) | 3: 미술 졸업전은 좌대 수요가 맞음. 거리 멀어 팔레트 운임 | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-140 | Linnéuniversitetet, Institutionen för design | Växjö | 대학·학생 | 대학 학과 | info@lnu.se / +46 772-28 80 00 (대학 대표) | 3: 이틀 야외·공용 공간 전시로 보임(추정). 좌대 수요 불확실 | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-141 | Textilhögskolan, Högskolan i Borås | Borås | 대학·학생 | 대학 | a1@hb.se / 033-435 40 11 (교육 행정), 교환대 033-435 40 00 | 2: 섬유·패션이라 마네킹·행거 중심일 수 있음(추정). 전시장이 박물관(P-138)이라 가구는 박물관이 낼 수 있음(추정) | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-142 | Mittuniversitetet, 디자인 (Designdagen) | Sundsvall | 대학·학생 | 대학 | 010-142 80 00 (대학 대표). 일반 메일 미확인 | 2: 하루 행사라 구매보다 대여·차용 가능성(추정). 거리 부담 | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-143 | Jönköping University (JTH, Produktutveckling med möbeldesign) | Jönköping | 대학·학생 | 대학 과정 | registrator@ju.se / 036-10 10 00 (대학 공식 대표) | 2: 페어 부스용 좌대 가능성. 가구 전공은 직접 제작 가능성(추정) | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-144 | Konstskolan Idun Lovén | Huddinge(Flemingsberg) | 대학·학생 | 사립 미술학교(회화·조각) | info@idunloven.se / 08-660 66 99 (9-12시) | 4: 교내 연례전 + 조각 과정 + 3D 갤러리 페이지. 학교 비품 구매 가능성(추정) | 미접촉 | 2027 봄 전시 날짜와 보유 좌대 여부 확인 |
| P-145 | Gerlesborgsskolan (Stockholm·Bohuslän) | Lidingö / Hamburgsund | 대학·학생 | 예비 미술학교 | info@gerlesborgsskolan.se / stockholm@gerlesborgsskolan.se / 010-303 39 50 | 4: 두 캠퍼스에서 학교 주관 전시. 한 번 사면 매년 재사용 가능(추정) | 미접촉 | 2027 봄 전시 날짜와 보유 좌대 여부 확인 |
| P-146 | Nyckelviksskolan | Lidingö | 대학·학생 | 미술·공예·디자인 학교 | post@nyckelviksskolan.se | 4: 공예·입체 비중이 커 좌대 수요 적합(추정) | 미접촉 | 2027 봄 전시 날짜와 보유 좌대 여부 확인 |
| P-147 | Östra Grevie folkhögskola (konst & design) | Vellinge(전시는 Malmö) | 대학·학생 | folkhögskola | info@ostragreviefolkhogskola.com / 040-55 62 00 | 5: 말뫼에서 외부 장소 전시 2회 + 가을 Gallerihelg 참가. 직접 인도 가능. 예산은 작을 것(추정) | 미접촉 | 말뫼 전시 장소와 2027 날짜 확인. 학교 비품 구매 여부 확인 |
| P-148 | Capellagården | Vickleby(Öland) | 대학·학생 | 공예·디자인 학교 | info@capellagarden.se / 0485-361 32 (10-12시) | 2: 가구 목공 과정이 있어 자체 제작 가능성 높음(추정) | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-149 | Stenebyskolan (Stiftelsen/YH 과정, HDK-Valand Steneby와 구분) | Dals Långed | 대학·학생 | 공예 학교(직업대학 과정 포함) | info@steneby.se / +46 531 710 00 | 2: 전시 규모는 크나 목공·가구 과정 보유(자체 제작 추정) | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-150 | Forsbergs Skola | Stockholm | 대학·학생 | 디자인·커뮤니케이션 사립학교 | info@forsbergsskola.se / +46 8 652 39 40 | 2: 그래픽 중심이면 패널·테이블 정도(추정) | 미접촉 | 우선순위 낮음. 2027 날짜가 나오면 재확인 |
| P-151 | Norrbottens museum | Luleå | 공공 전시장 | 주립(län) 박물관 (추정) | norrbottens.museum@norrbotten.se / 0920-24 35 02 | 2: 시내 본관이 개조로 휴관 중이라 당장 수요 불확실, 재개관 때는 기회 가능 (추정) | 미접촉 | 재개관 일정 확인 |
| P-152 | Havremagasinet länskonsthall | Boden | 공공 전시장 | 지역(län) 쿤스트할, Region Norrbotten 운영 | info@havremagasinet.se | 4: 연 3회 교체라 좌대 재구성 수요 가능 (추정) | 미접촉 | 2027 전시 일정 확인 |
| P-153 | Konsthallen, Kulturens hus | Luleå | 공공 전시장 | 쿤스트할 (시립 여부 미확인) | konsthallen@lulea.se / +46 920-45 40 80 | 4: 현대미술 기획전용 좌대 수요 가능 (추정) | 미접촉 | kulturenshus.com의 전시 일정 확인 |
| P-154 | Västerbottens museum | Umeå | 공공 전시장 | 주립(län) 박물관 (추정) | 대표 전화 +46 90-20 20 300 (메일은 난독화되어 미확인) | 3: 전시 분야가 넓어 좌대·벤치 수요 가능, 공공 조달 (추정) | 미접촉 | vbm.se에서 대표 메일과 2027 일정 확인 |
| P-155 | Museum Anna Nordlander | Skellefteå | 공공 전시장 | 미술관 (운영 주체 미확인) | 대표 전화 +46 910-73 55 00 (메일 미확인) | 3: 미술 전시라 좌대 수요 가능, 규모 미확인 (추정) | 미접촉 | 자체 사이트(konstmuseet.com)에서 대표 메일과 일정 확인 |
| P-156 | Jamtli | Östersund | 공공 전시장 | 박물관(주립 län 박물관으로 추정), Nationalmuseum Jamtli 분관 포함 | info@jamtli.com / 063-15 01 00 | 5: 미술·디자인 전시가 있어 좌대·전시 테이블 수요 가능성이 높음 (추정) | 미접촉 | 전시 담당 부서와 2027 일정 확인 |
| P-157 | Länsmuseet Västernorrland | Härnösand | 공공 전시장 | 주립(län) 박물관 | hej@vnmuseum.se / +46 611 886 00 | 3: 지역 박물관의 전시대·벤치 수요 가능, 공공 조달 (추정) | 미접촉 | 전시 일정 확인 |
| P-158 | Sundsvalls museum (Kulturmagasinet) | Sundsvall | 공공 전시장 | 시립 박물관 (sundsvall.se 게시 기준 추정) | kulturmagasinet@sundsvall.se / 060-19 18 00 | 3: 시립 전시장의 좌대 수요 가능, 공공 조달 (추정) | 미접촉 | 현행·예정 전시 쪽 확인 |
| P-159 | Länsmuseet Gävleborg | Gävle | 공공 전시장 | 주립(län) 박물관 | 연락 쪽 https://lansmuseetgavleborg.se/kontakt/ (대표 메일은 난독화되어 미확인, 게시 전화는 휴대전화 번호라 기록하지 않음) | 5: 대형 기획 공간과 미술 컬렉션이라 좌대 수요 가능성이 높음 (추정) | 미접촉 | 대표 메일 확인, 전시 일정 확인 |
| P-160 | Dalarnas museum | Falun | 공공 전시장 | 주립(län) 박물관 (추정) | info@dalarnasmuseum.se / +46 23-666 55 00 | 3: 기획전 전시대 수요 가능 (추정) | 미접촉 | 예정 기획전 쪽 확인 |
| P-161 | Värmlands Museum | Karlstad | 공공 전시장 | 주립(län) 박물관 (추정) | museet@varmlandsmuseum.se / +46 54-701 19 00 | 4: 미술 컬렉션 전시가 있어 좌대 수요 가능 (추정) | 미접촉 | 스웨덴어 기획전 쪽에서 일정 확인 |
| P-162 | Kristinehamns konstmuseum | Kristinehamn | 공공 전시장 | 미술관 (시립으로 추정) | 대표 전화 +46 550-882 00 (메일은 난독화되어 미확인) | 4: 미술 기획전용 좌대 수요 가능 (추정) | 미접촉 | kristinehamn.se 미술관 쪽에서 대표 메일과 2027 일정 확인 |
| P-163 | Sörmlands museum | Nyköping | 공공 전시장 | 주립(län) 박물관 (추정) | receptionenmuseet@regionsormland.se | 4: 대형 기획전을 하며 2027년 4월 뒤 교체 수요 가능 (추정) | 미접촉 | 2027-04-25 뒤 다음 전시 확인 |
| P-164 | Gotlands Museum / Gotlands konstmuseum | Visby | 공공 전시장 | 지역 박물관 + 미술관 | info@gotlandsmuseum.se / 0498-29 27 00 | 5: 새 미술관에 좌대·벤치·전시 가구가 새로 필요할 수 있음, 시점은 미확인 (추정) | 미접촉 | 새 미술관의 개관 시점과 가구 조달 방식 확인 |
| P-165 | Örebro läns museum | Örebro | 공공 전시장 | 주립(län) 박물관 | info@olm.se | 4: 2027년 말 재개관 예정이라 전시 가구를 새로 갖출 수 있음 (추정) | 미접촉 | 재개관 전시의 설계·조달 일정 확인 |
| P-166 | Nationalmuseum Shop | Stockholm | 가게·진열 | 미술관 숍 | shop@nationalmuseum.se / 대표 +46 8 519 543 00 | 3: 진열 공간을 늘렸다고 적음. 국립기관 조달 절차 가능성 (추정) | 미접촉 | 진열대 조달이 숍 재량인지 확인 |
| P-167 | Moderna Museet 뮤지엄 숍 (Stockholm) | Stockholm | 가게·진열 | 미술관 숍 | butik.info@modernamuseet.se / 08-5202 3506 | 3: 큰 미술관 숍, 국립기관 조달 (추정) | 미접촉 | P-62(말뫼 숍)와 한 창구인지 확인 |
| P-168 | Röhsska museet, The Museum Shop | Göteborg | 가게·진열 | 미술관 숍 | butik.rohsska@kultur.goteborg.se / 대표 +46 31 368 31 50 | 4: 디자인 맥락이 합판 진열대와 맞음 (추정) | 미접촉 | P-26과 함께 접촉 여부 판단 |
| P-169 | Vandalorum Butik | Värnamo | 가게·진열 | 미술·디자인 박물관 숍(웹숍 있음) | butik@vandalorum.se / +46 370-30 22 11 (숍) | 5: 디자인 상품 폭이 넓고 숍 전용 창구가 있음 (추정) | 미접촉 | P-15와 묶어 숍 진열대 수요 문의 준비 |
| P-170 | Artipelag Design Shop | Stockholm 근교(소재지 미확인) | 가게·진열 | 아트센터 디자인 숍 | butik@artipelag.se / 08-570 130 40 | 4: 유리·공예 브랜드를 소개하는 디자인 숍 (추정) | 미접촉 | 매장 진열 방식 확인 |
| P-171 | Nordiska museet, Museum Shop | Stockholm | 가게·진열 | 박물관 숍 | museibutiken@nordiskamuseet.se / +46 8 519 546 26 | 4: 공예품 종류가 많아 낮은 받침·진열 테이블 수요 가능 (추정) | 미접촉 | 숍 진열 사진 확인 |
| P-172 | Historiska museet, Museum Shop | Stockholm | 가게·진열 | 박물관 숍 | butiken@historiska.se / +46 8 519 556 44 | 3: 소품 진열 중심, 국립기관 조달 (추정) | 미접촉 | 우선순위 중간 |
| P-173 | Uppsala konstmuseum, Museibutiken | Uppsala | 가게·진열 | 시립 미술관 숍 | 안내 데스크 018-727 24 82 (숍 전용 메일 없음) | 3: 디자인·공예품 진열, 규모 미확인 (추정) | 미접촉 | P-33(konstmuseum@uppsala.se)과 한 번에 |
| P-174 | Bildmuseet, Museum shop/webshop | Umeå | 가게·진열 | 대학 미술관 숍 | butik.bildmuseet@umu.se | 2: 작은 숍, 멀고 대학 조달 (추정) | 미접촉 | 우선순위 낮음 |
| P-175 | Blås & Knåda | Stockholm (Hornsgatan 26A) | 가게·진열 | 공예가 공동 운영 숍 겸 갤러리(1975년~) | info@blasknada.com | 5: 도자·유리는 받침이 필수이고 전시가 상시 (추정) | 미접촉 | 진열 방식과 받침 교체 주기 확인 |
| P-176 | Lerverk | Göteborg (Postgatan 8A, Kronhusbodarna) | 가게·진열 | 공예 협동조합 숍 겸 갤러리 | info@lerverk.se / +46 31 131349 | 5: 월 단위 전시 교체로 큐브·받침 재구성 수요 (추정) | 미접촉 | 1차 후보. 자체 사이트에서 운영 여부 확인 |
| P-177 | Kaleido Konsthantverk | Uppsala (Kungsängsgatan 7) | 가게·진열 | 공예가·작가가 소유·운영하는 숍 겸 갤러리 | info@kaleido.nu / 018-10 32 20 | 4: 숍과 갤러리를 함께 운영 (추정) | 미접촉 | 전시 공간의 받침 수요 확인 |
| P-178 | Handkraft Butik och Galleri | Trollhättan (Magasinsgatan 1) | 가게·진열 | 지역 공예가 약 20명의 숍 겸 갤러리 | handkrafttrollhattan@outlook.com | 3: 품목이 다양해 낮은 진열대 수요, 예산은 작을 수 있음 (추정) | 미접촉 | 현행 연락처 확인 |
| P-179 | Östergötlands Hemslöjd 매장 (Hemslöjden i Östergötland) | Linköping (Storgatan 41) | 가게·진열 | 수공예협회 소유 매장(Östgöta Hemslöjd AB 운영) | info@hemslojdeniostergotland.se / 013-12 97 93 | 3: 수백 명 공예가의 상품을 진열, 협동조합은 아님 (추정) | 미접촉 | 매장 개편 계획 확인 |
| P-180 | Floramor & Krukatös | Göteborg (Kaserntorget 8) | 가게·진열 | 꽃·도자 상점(자체 공방) | info@floramorochkrukatos.se / +46 31 136 613 | 3: 역사적 공간의 도자 진열, 맞춤 치수 가치가 있을 수 있음 (추정) | 미접촉 | 매장 사진 확인 |
| P-181 | Galleri Bo Bjerggaard | Frederiksberg | 상업 갤러리 | 현대미술 갤러리 | info@bjerggaard.com | 2: 조각 전시가 있으나 회화 중심 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 조각 전시 좌대 수요 확인 |
| P-182 | Galleri Susanne Ottesen | København | 상업 갤러리 | 현대미술 갤러리 | galleri@susanneottesen.dk | 2: 장소특정 작업 전시, 좌대 사용은 미확인 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 입체 작업 전시 빈도 확인 |
| P-183 | Martin Asbæk Gallery | København | 상업 갤러리 | 현대미술 갤러리 | gallery@martinasbaek.com | 3: 조각 포함, 아트페어 참가로 좌대 반복 수요 가능 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 페어 부스용 좌대 조달 방식 확인 |
| P-184 | Hans Alf Gallery | København | 상업 갤러리 | 현대미술 갤러리 | info@hansalf.com | 3: 조각이 주력 분야 중 하나 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 좌대 규격·페어 일정 확인 |
| P-185 | V1 Gallery (V1 SALON 포함) | København | 상업 갤러리 | 현대미술 갤러리와 매장 | mail@v1gallery.com | 3: 공간 3곳과 매장, 진열 가구 수요 가능 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; V1 SALON 진열대 수요 확인 |
| P-186 | BORCH Editions | København | 상업 갤러리 | 판화 공방·출판·갤러리 | info@borcheditions.com | 1: 평면 작품 중심, 판화 진열 테이블 정도 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 진열 테이블 수요 확인 |
| P-187 | Galerie Mikael Andersen | København | 상업 갤러리 | 현대미술 갤러리 | cph@mikaelandersen.com | 2: 현대미술 갤러리, 조각 비중 미확인 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 조각 전시 빈도 확인 |
| P-188 | KLASSIK (Flagship Store) | København | 가게·진열 | 빈티지 가구 매장 | klassik@klassik.dk | 2: 가구·오브제 진열용 단 수요 가능 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 진열 방식과 외주 구매 여부 확인 |
| P-189 | Studio Oliver Gustav | København | 가게·진열 | 아트·디자인 스튜디오 겸 쇼룸 | mail@olivergustav.com | 1: 자체 맞춤 가구를 팔아 외부 구매 가능성 낮음 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 자체 제작 여부 확인 |
| P-190 | STILLEBEN | København | 가게·진열 | 디자인 상점 | stilleben@stilleben.dk | 3: 작은 오브제를 진열하는 매장, 라이저·큐브 적합 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 진열대 교체 주기 확인 |
| P-191 | FRAMA | København | 가게·진열 | 디자인 브랜드 스튜디오 스토어 | frama@framacph.com | 2: 설치·행사가 있으나 자체 가구 브랜드 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 자체 제작 여부 확인 |
| P-192 | Officinet (Danske Kunsthåndværkere & Designere) | København | 공공 전시장 | 공예·디자인 협회 전시 공간 | info@dkod.dk | 3: 오브제 전시 중심, 좌대 직접 수요 가능 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 좌대를 협회가 보유하는지 전시 작가가 마련하는지 확인 |
| P-193 | Nikolaj Kunsthal | København | 공공 전시장 | 시립 쿤스트할 | nikolajkunsthal@kff.kk.dk | 2: 시 산하 기관이라 조달 절차 가능성 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 시 조달 규정·EAN 청구 요구 여부 확인 |
| P-194 | Overgaden Institute for Contemporary Art | København | 공공 전시장 | 비영리 현대미술 기관 | overgaden@overgaden.org | 3: 전시 교체형 비영리 공간 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 2027 전시 일정과 좌대 재고 확인 |
| P-195 | Kunstforeningen GL STRAND | København | 공공 전시장 | 미술협회 전시관 | info@glstrand.dk | 2: 전시관이나 입체 전시 비중 미확인 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 좌대 수요·재고 확인 |
| P-196 | Det Kongelige Akademi (Royal Danish Academy) 전시 | København | 대학·학생 | 건축·디자인 학교 전시동 | info@kglakademi.dk | 2: 졸업전 수요 가능, 공공 조달·내부 목공실 변수 (추정) | 보류 | 국경 간 부가세 처리(상대의 CVR/VAT 번호)와 덴마크 배송비 확인; 전시 담당 경로와 조달 절차 확인 |
