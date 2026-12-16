# Sockel 운영 대시보드 (시뮬레이션)

갱신 2026-12-16 15:20 UTC. 고객·주문·목공소 관련 숫자는 가정이며 실제 거래가 아니다.

## 현재 시점
- 단계: 0단계: 사실 확보 (시뮬레이션 운영 중)
- 가상 첫 주문에서 고객이 포디움 1개의 높이를 바꿔 21,840 kr이 됨(가정). 목공소에 가격·완성일 확인을 요청한 상태. 고객이 두 번 물은 배송비에는 아직 답하지 못함.
- 이번 방향: 7차: 유실된 6차 기록을 복구하고 푸시를 재개. 변경 요청 처리, 품목·판매 방식의 현재 최선을 표로 정리, 잠재 고객을 스웨덴 전역으로 확장.

## 핵심 지표
| 지표 | 값 | 비고 |
| --- | --- | --- |
| 가상 주문 | 1건 · 21,840 kr | 부가세 별도, 할인 20 % 후. 변경 전 21,440 kr. 전부 가정 |
| 가상 주문 마진 | 13.0 % | 목공소가 15,200 kr을 유지한다고 볼 때. 판을 통째로 사면 9.7 %. 변경 전 12.0 %, 목표 35 % |
| 기준 가격 | 벤치 1200 = 3,500 kr | 포디움 5,700 / 테이블 6,050 / 캐비닛 9,550 |
| 잠재 고객 | 32곳 | 공개 연락 경로 확인 27곳, 보류 2곳 |
| 보낸 [SIM] 메일 | 8통 | 전부 테스트 주소. YJ 답장 0 |
| 사이트 테스트 | 19개 통과 | 치수 바로가기 포함, sockel-lab.netlify.app 에 푸시됨 |

## 가상 영업 파이프라인
| 단계 | 건수 | 내용 |
| --- | --- | --- |
| 접촉 | 1 | S-01 시립 쿤스트할 유형 |
| 회신 | 1 | 가정: 포디움 6개 문의 |
| 견적 | 1 | 26,080 kr |
| 주문 | 1 | 가정: 5개, 변경 후 21,840 kr |
| 제작 | 0 | 가정: 목공소 15,200 kr·6주. 변경 1건(revision B) 확인 요청 중 |
| 납품 | 0 | 3월 5일까지. 조건: revision B 승인 1월 22일까지, 목공소 6주 유지 |

## 업무별 상태
| 업무 | 상태 | 지금 | 다음 |
| --- | --- | --- | --- |
| 사이트 | 진행 | 자주 쓰는 치수 바로가기 재구현(버튼에 가격 표시). cutmy·pickawood 화면 기록 | 제품 타일의 자체 3D 렌더 이미지, 높이 고르는 법 안내 |
| 가격·원가 | 주의 | S-01 마진 13.0 %(목공소 가격 유지 가정). 공임은 여전히 가정 | 목공소 실제 견적 확보(YJ), 할인율 10 % 결정 |
| 영업·마케팅 | 진행 | 변경 확인 메일과 목공소 revision B 메일 발송(테스트 주소) | 목공소가 값을 올린다고 가정 → 차액 처리와 고객 최종 확정 |
| 운영 | 진행 | AB 자본 25,000 kr·수수료 확인. 보험료는 공개 가격 없음. 운임은 별도 한 줄(공공 가구 계약 지침 근거) | 운임 수치를 출처와 함께 재확인, 전자청구서 서비스 |
| 품목·판매 방식 | 진행 | 판매 방식 7항목의 현재 최선과 품목 확장 순서 6개 정리(PLAN 9절) | 세트 구성 시험 설계, 아크릴 덮개 외주 단가 |
| 잠재 고객 | 진행 | 32곳(예테보리·스톡홀름 등 8곳 추가, 기존 3곳 연락 경로 확인) | 덴마크 판매 조건 조사, 열람 실패 4곳은 YJ 확인 |
| 복사본 배포 | 진행 | 예약 실행에서 sockel-lab 푸시 통과. 6차 유실분 복구 완료 | 팀 로그인 없이 볼지 결정 |

## YJ의 결정이 필요한 것
- 배송 방식과 요금(가상 고객이 두 번 물었고 두 번 다 답하지 못함). 권고: 견적서에 별도 한 줄, 소액 주문은 실비
- 목공소 실제 공임과 납기 확인
- FA-skatt 개인사업 등록 여부 (공공기관 청구의 전제)
- 3,500 kr이 부가세 별도인지 포함인지 (현재 별도로 가정)
- 부가세 자발적 등록 여부 (권고: 등록)
- 파일럿 할인율 (20 %는 마진 절반 이상 사용, 권고 10 %)
- 변경 규정 채택 여부: 도면 승인 전 변경은 가격만 재계산, 승인 후는 새 가격·새 납기
- 하중 시험 실시 여부 (경쟁 사이트는 "약 50 kg" 대략값을 공개)
- 책임보험 견적 받기(공개 가격 없음. 제조물책임 포함 여부를 명시해 문의)
- 룬드대 소속 기관 판매 여부 (인사 부서 확인)
- 최소 주문 금액 도입 여부 (권고: 두지 않고 운임 별도로 대신)
- WBP에 직접 확인: 배송비, 재단 서비스, 개인사업자 계정, 수령 시간

## 막힌 것
- 웹 열람: 주소를 직접 넣으면 PROVENANCE_REQUIRED("The user did not answer an earlier permission request in time ... Do not retry")로 실패(pickawood, formbar, plykea, mykilos, opendesk 첫 화면). 검색 결과 주소는 열림
- Malmö Konstmuseum·Malmö Museer 연락 페이지 "There was an error while fetching."(SERVER_ERROR), Blekinge museum·SMK ROBOTS_UNREACHABLE. 네 번째 실패라 YJ 확인 목록으로 넘김
- 6차 유실: 벤치마크 2곳의 이름과 기록, 배송 수치의 출처 URL
- 공개 자료에 없음: 보험료, enskild firma 등록비, F-skatt 처리 기간, 아크릴 덮개 400·500 mm 가격

## 세션별 방향과 성과 (최신순, 25점 만점, 다음 세션이 채점)
| 세션 | 시각(UTC) | 방향 | 성과 | 점수 |
| --- | --- | --- | --- | --- |
| 7차 | 12-16 14:52 | 6차 복구 후 변경 요청 처리와 판매 방식 구체화 | 저장소 복구·푸시 재개, 치수 바로가기 재구현 / 변경 확인 메일 2통(21,840 kr, 마진 13.0 %) / 품목·판매 방식 표, 잠재 고객 32곳 | 미채점 |
| 6차 | 12-16 12:55 | 목공소 답(가정)으로 일정·마진 재계산, 첫 실화면 벤치마크 | 승인 기한 1월 22일로 변경 메일 2통, 마진 12.0 % / 치수 바로가기(코드는 푸시 거부로 유실) / 잠재 고객 24곳, 배송 기준 수치 | 17 |
| 5차 | 12-16 00:30 | 운영 체계 확장 | 대시보드와 잠재 고객 목록 / 벤치마크·운영 선택지 문서 / 세션 상호 평가 도입 | 16 |
| 4차 | 12-15 18:51 | 가상 주문과 목공소 견적 요청 | 내부 재단표와 판 배치 / 주문 확인·목공소 메일 / 3차 오류 교정, 하중 조사 | 21 |
| 3차 | 12-15 13:50 | 첫 가상 견적 | 기관 주문 절차·FAQ·승인 기한 계산 / 견적 회신 26,080 kr / 낱장 마진 재계산 | 20 |
| 2차 | 12-15 12:00 | 실제 자재 단가와 역할 분담 | 벤치 1200 = 3,500 kr 역산 / 판매 규정·파일럿 14곳·메일 시안 / 첫 [SIM] 메일 | 18 |
| 1차 | 12-15 11:30 | 복사본 분리와 첫 진단 | lab 브랜치 분리 / 휴대폰 가격 바, 첫 화면 용량 1/5 / 성공 계획 초안 | 16 |

## 잠재 고객 (32곳)
| id | 기관 | 도시 | 유형 | 공개 연락 경로 | 적합도와 이유 | 상태 | 다음 행동 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P-01 | Malmö Konsthall | Malmö | 시립 쿤스트할 | info.konsthall@malmo.se | 5: 전시마다 좌대 재구성, 가까움 | 시뮬 접촉 | S-01 가상 건의 모델 기관 유형. 실제 접촉 전 목공소 견적 확보 |
| P-02 | Moderna Museet Malmö | Malmö | 국립 미술관 분관 | 웹 연락 양식(메일은 난독화) | 4: 순환 전시, 조달 절차 엄격 가능 | 미접촉 | 연락 양식 사용(대표 메일 공개 안 됨) |
| P-03 | Malmö Konstmuseum | Malmö | 시립 미술관 | 미확인 | 3: 연락 경로 미확인 | 미접촉 | 연락 경로 확인 |
| P-04 | Malmö Museer | Malmö | 시립 박물관 | 미확인 | 3: 벤치·전시대 수요 가능 | 미접촉 | 연락 경로 확인 |
| P-05 | Form/Design Center | Malmö | 디자인 센터 | form@formdesigncenter.com | 5: 합판 소재가 맥락과 맞음 | 미접촉 | 1차 파일럿 후보 |
| P-06 | Malmö Art Academy | Malmö | 대학(룬드대 소속) | 미확인 | 2: 이해충돌 확인 필요 | 보류 | 룬드대 인사 부서 확인 후 |
| P-07 | Skissernas Museum | Lund | 미술관(룬드대 연관 추정) | 웹 연락 페이지 | 2: 이해충돌 가능 | 보류 | 소속 확인 |
| P-08 | Lunds konsthall | Lund | 시립 쿤스트할 | lundskonsthall@lund.se | 4: 지자체 운영, 가까움 | 미접촉 | 1차 파일럿 후보 |
| P-09 | Kulturen i Lund | Lund | 문화사 박물관(협회) | info@kulturen.com | 4: 낮은 벤치·전시대 수요 | 미접촉 | 1차 파일럿 후보 |
| P-10 | Kunsthal Charlottenborg | København | 쿤스트할 | info@kunsthalcharlottenborg.dk | 3: 국경 간 부가세·배송 미확인 | 미접촉 | 덴마크 판매 조건 조사 후 |
| P-11 | Designmuseum Danmark | København | 디자인 박물관 | info@designmuseum.dk | 3: 맥락 적합, 덴마크 조건 미확인 | 미접촉 | 덴마크 판매 조건 조사 후 |
| P-12 | Danish Architecture Centre | København | 건축 센터 | info@dac.dk | 3: 모형용 좌대·테이블 | 미접촉 | 덴마크 판매 조건 조사 후 |
| P-13 | Statens Museum for Kunst | København | 국립 미술관 | 미확인 | 2: 연락 경로 미확인 | 미접촉 | 연락 경로 확인 |
| P-14 | Copenhagen Contemporary | København | 현대미술 센터(재단 운영) | contact@cphco.org | 3: 대형 공간, 덴마크 조건 미확인 | 미접촉 | 덴마크 판매 조건 조사 후 |
| P-15 | Vandalorum | Värnamo | 미술·디자인 박물관(소유 형태 미확인) | info@vandalorum.se / 연락 양식 | 5: 디자인 전시 병행이라 합판 맞춤 가구와 맞음(제안) | 미접촉 | 2차 파일럿 후보(스코네 밖: 팔레트 운임 확인 후) |
| P-16 | Hallands Konstmuseum | Halmstad | 지역 미술관 | info@hallandskonstmuseum.se | 4: 상설+기획 병행(제안) | 미접촉 | 2차 파일럿 후보 |
| P-17 | Växjö Konsthall | Växjö | 시립 쿤스트할 | konsthall@vaxjo.se | 4: 순환 전시로 좌대 수요(제안) | 미접촉 | 2차 파일럿 후보 |
| P-18 | Regionmuseet Kristianstad / Kristianstads konsthall | Kristianstad | 지역 박물관 + 시립 쿤스트할(같은 건물) | info@regionmuseet.se | 4: 한 건물에 두 전시 기능, 스코네 안(제안) | 미접촉 | 1차 파일럿 후보(스코네 직접 배송 범위) |
| P-19 | Wanås Konst | Knislinge | 재단(추정) | info@wanaskonst.se | 3: 야외 조각 중심으로 보여 실내 가구 수요 불확실(제안) | 미접촉 | 전시 성격 확인 |
| P-20 | Landskrona konsthall | Landskrona | 지자체(추정) | kontaktcenter@landskrona.se (시 대표 창구) | 3: 소규모, 전시 때만 개관(제안) | 미접촉 | 쿤스트할 자체 연락 경로 확인 |
| P-21 | Dunkers Kulturhus | Helsingborg | 아트센터(시 운영 추정) | kontaktcenter@helsingborg.se (시 대표 창구) | 5: 규모 큰 전시 공간으로 서술됨(제안) | 미접촉 | 2차 파일럿 후보. 전시 부서 직접 경로는 미확인 |
| P-22 | Kalmar konstmuseum | Kalmar | 미술관(유형 미확인) | info@kalmarkonstmuseum.se | 4: 순환 전시(제안) | 미접촉 | 2차 파일럿 후보(스코네 밖: 팔레트 운임 확인 후) |
| P-23 | Ystads konstmuseum | Ystad | 지자체(추정) | kommunen@ystad.se (시 대표 창구, 미술관 전용 주소 없음) | 3: 중소 규모(제안) | 미접촉 | 1차 파일럿 후보(스코네 직접 배송 범위) |
| P-24 | Blekinge museum | Karlskrona | 지역 박물관 | 미확인(전화만 제3자 사이트에 있음) | 2: 문화사 중심(제안) | 미접촉 | 연락 경로 확인(자체 사이트 열람 실패) |
| P-25 | Göteborgs Konsthall | Göteborg | 시립 쿤스트할 | goteborgs.konsthall@kultur.goteborg.se | 5: 전시 교체가 잦아 좌대 수요(제안) | 미접촉 | 3차 후보(스웨덴 전역: 팔레트 운임 확인 후) |
| P-26 | Röhsska museet | Göteborg | 시립(출처 상충, 확인 필요) | info.rohsskamuseet@kultur.goteborg.se | 5: 디자인·공예 맥락이 합판 가구와 맞음(제안) | 미접촉 | 3차 후보 |
| P-27 | Göteborgs konstmuseum | Göteborg | 시립 미술관 | info.konstmuseum@kultur.goteborg.se | 4: 기획전 빈도(제안) | 미접촉 | 3차 후보 |
| P-28 | Liljevalchs | Stockholm | 시립(법적 형태 미확인) | info.liljevalchs@stockholm.se | 4: 대형 전시가 많아 좌대·벤치 수량 가능(제안) | 미접촉 | 3차 후보 |
| P-29 | Bonniers Konsthall | Stockholm | 민간·재단(추정) | info@bonnierskonsthall.se | 4: 민간이면 구매 절차가 단순할 수 있음(추정) | 미접촉 | 3차 후보 |
| P-30 | Norrköpings Konstmuseum | Norrköping | 시립 미술관 | konstmuseet@norrkoping.se | 3: 중간 규모, 수요 미확인(제안) | 미접촉 | 3차 후보 |
| P-31 | Örebro konsthall | Örebro | 시립 쿤스트할 | konsthallen@orebro.se | 3: 소규모(제안) | 미접촉 | 3차 후보 |
| P-32 | Bildmuseet | Umeå | 대학 미술관(Umeå universitet 추정) | info@bildmuseet.umu.se | 3: 거리 멀고 대학 조달 절차(제안) | 미접촉 | 3차 후보 |
