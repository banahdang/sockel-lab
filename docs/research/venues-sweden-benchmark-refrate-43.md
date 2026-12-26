# Sockel 리서치 43차 (SIMULATED business) — 2026-12-26, 데스크 리서치만

## 1) 요약
1. 스코네 밖 공공 전시장 신규 후보 12곳(P-376…P-387)을 정리했다. `prospects.csv`의 SE 행과 기관명·도시를 대조해 중복은 없었다.
2. 대표 연락 경로는 12곳 중 5곳만 확인했다(Marabouparken, Tensta, Millesgården, Bohusläns museum, Örnsköldsvik은 전화만). 7곳은 "대표 경로 미확인"이다.
3. 2027년 4~9월 개막 일정은 Millesgården 1건만 확인했다(TORUN, 2027-04-17~09-19).
4. 벤치마크는 Slimline Warehouse(호주, 인쇄 포디움)와 BAUHAUS(독일, 합판 재단)를 읽었다. 둘 다 "맞춤 좌대 구성기"는 아닌 인접 사례다.
5. 2027-01-01 적용 referensränta는 미확인(게시 전으로 보임). 2026-07-01~12-31 값은 2.00 %. 검색·열람은 41회로 예산(약 35)을 넘겼다.

## 2) Task 1 — 신규 후보

```csv
id,기관,도시,국가,세그먼트,유형,전시 성격,구매 담당 역할,공개 연락 경로,출처 URL,적합도와 이유,상태,다음 행동,비고,확인일
P-376,Marabouparken konsthall,Sundbyberg,SE,공공 전시장,쿤스트할,현대미술 기획전,utställningstekniker (추정),info@marabouparken.se / +46 8 29 45 90,https://marabouparken.se/kontakta/?lang=en,"4: 기획전마다 좌대·진열대를 새로 짤 가능성, 말뫼에서 멂 (추정)",미접촉,대표 메일 사용 후보,2027 일정 미확인,2026-12-26
P-377,Tensta konsthall,Stockholm (Tensta),SE,공공 전시장,쿤스트할,현대미술 기획전·공공 프로그램,utställningstekniker (추정),info@tenstakonsthall.se / +46 8 36 07 63,https://www.tenstakonsthall.se/en/kontakt-och-nyheter,"4: 전시 교체가 있는 현대미술 공간, 예산은 작을 수 있음 (추정)",미접촉,대표 메일 사용 후보,2027 일정 미확인,2026-12-26
P-378,Millesgården Museum,Lidingö,SE,공공 전시장,"미술관(Konsthall, Konstnärshemmet)",조각·공예·디자인 기획전,utställningsproducent (추정),info@millesgarden.se / +46 8 446 75 90,https://www.millesgarden.se/en/about-millesgarden/contacts,"5: 2027 은공예 전시는 진열장·좌대 수요가 있을 법함, 조달 시점이 가까움 (추정)",미접촉,2027-04 개막 전 제안 시점 검토(1~2월) (추정),"TORUN – Timeless in Silver 2027-04-17~09-19 Konsthallen (https://www.millesgarden.se/en/exhibitions/coming-exhibitions)",2026-12-26
P-379,Bohusläns museum (The Contemporary Art Space 포함),Uddevalla,SE,공공 전시장,지역 박물관·미술 전시실,문화사 전시·현대미술 개인전·그룹전,utställningstekniker (추정),info@bohuslansmuseum.se / +46 522 65 65 00,https://www.bohuslansmuseum.se/en/,"4: 상설 미술 전시실과 박물관 전시를 함께 운영, 자체 제작실 여부 미확인 (추정)",미접촉,대표 메일 사용 후보,"전시실 설명: https://www.bohuslansmuseum.se/en/the-art-gallery/about-the-art-gallery/ ; 2027 일정 미확인",2026-12-26
P-380,Örnsköldsviks museum och konsthall,Örnsköldsvik,SE,공공 전시장,시립 박물관·쿤스트할,박물관·미술 전시,utställningsansvarig (추정),0660-886 00 (전화; 메일은 난독화),https://www.hogakusten.com/en/ornskoldsviks-museum-and-art-gallery,"3: 박물관과 쿤스트할 겸용, 거리가 멂 (추정)",미접촉,시 홈페이지에서 대표 메일 확인 필요,"쪽의 표기는 '46660-886 00'이며 +46 660 886 00으로 읽음 (추정); 2027 일정 미확인",2026-12-26
P-381,Södertälje konsthall,Södertälje,SE,공공 전시장,시립 쿤스트할,현대미술 기획전,utställningstekniker (추정),"대표 경로 미확인 (주소: Storgatan 15, 151 72 Södertälje; www.sodertaljekonsthall.se)",https://www.e-flux.com/directory/330314/sodertalje-konsthall/,"3: 본관 개보수와 임시 이전 안내가 있어 현재 공간 확인 필요, 재개관 때 수요 가능 (추정)",미접촉,공식 사이트 연락 쪽·이전 상황 확인,"2025년 Torekällberget 임시 전시 안내(Lunagallerian 개보수): https://sodertaljekonsthall.se/en/?p=13757 ; 현재 상태 미확인; 2027 일정 미확인",2026-12-26
P-382,Botkyrka konsthall,Norsborg (Botkyrka),SE,공공 전시장,시립 쿤스트할,현대미술 기획전,utställningstekniker (추정),"대표 경로 미확인 (주소: Fittjavägen 14, 145 51 Norsborg; www.botkyrkakonsthall.se)",https://www.e-flux.com/directory/64164/botkyrka-konsthall,"3: 지역 참여형 전시 공간, 구매 규모 작을 수 있음 (추정)",미접촉,공식 사이트 연락 쪽 확인,"출처는 저장본(2026-12-01); 2027 일정 미확인",2026-12-26
P-383,Skellefteå konsthall,Skellefteå,SE,공공 전시장,시립 쿤스트할,"전시·프로그램, 시 소장품",utställningstekniker (추정),대표 경로 미확인,https://www.visitskelleftea.se/en/301786/Skelleftea-Konsthall,"3: 시 미술 기관, 거리가 멂 (추정)",미접촉,시 홈페이지에서 대표 경로 확인,"P-155 Museum Anna Nordlander와 같은 도시의 별도 항목; 두 곳의 조직 관계 미확인; 2027 일정 미확인",2026-12-26
P-384,Sandvikens konsthall,Sandviken,SE,공공 전시장,시립 쿤스트할(추정),"전시·vernissage·강연",kultursekreterare 또는 konsthall 담당 (추정),"대표 경로 미확인 (메일 난독화; 주소: Köpmangatan 3, 811 39 Sandviken)",https://www.visitgavle.se/en/sandvikens-konsthall-sandvikens-art-gallery,"3: 정기 전시 공간, 규모·예산 미확인 (추정)",미접촉,시 홈페이지에서 대표 경로 확인,2027 일정 미확인,2026-12-26
P-385,Rackstadmuseet,Arvika,SE,공공 전시장,미술관,"지역 미술·공예·현대미술(검색 결과 제목 기준)",intendent 또는 utställningsansvarig (추정),대표 경로 미확인,https://www.rackstadmuseet.se/english/,"4: 공예 전시는 좌대·진열장 수요와 잘 맞음 (추정)",미접촉,공식 사이트 연락 쪽 확인,"전시 성격 근거: https://scanmagazine.co.uk/the-rackstad-museum-oasis-for-local-art-history-craftsmanship-and-contemporary-art/ (본문 미열람); 2027 일정 미확인",2026-12-26
P-386,Prins Eugens Waldemarsudde,Stockholm (Djurgården),SE,공공 전시장,미술관,회화·장식미술 기획전,utställningsproducent (추정),대표 경로 미확인,https://waldemarsudde.se/en/exhibitions/,"3: 전시 교체 잦음, 기존 제작 협력사와 엄격한 마감 기준 가능 (추정)",미접촉,공식 사이트 연락 쪽 확인,"출처 URL은 검색 결과로만 확인(본문 미열람); 2027 일정 미확인",2026-12-26
P-387,Jönköpings läns museum,Jönköping,SE,공공 전시장,지역(län) 박물관,"John Bauer 작품, 문화사·어린이 전시",utställningstekniker (추정),대표 경로 미확인,https://jkpg.com/en/jonkoping-huskvarna/jonkoping-county-museum,"3: 여러 전시를 운영하는 지역 박물관, 자체 제작실 여부 미확인 (추정)",미접촉,박물관 공식 사이트 연락 쪽 확인,"출처 쪽의 메일은 관광청 것이라 기록하지 않음; 2027 일정 미확인",2026-12-26
```

### 행별 출처
| id | 연락·존재 근거 | 열람 상태 |
|---|---|---|
| P-376 | marabouparken.se/kontakta | 본문 요약 열람 |
| P-377 | tenstakonsthall.se/en/kontakt-och-nyheter | 본문 요약 열람 |
| P-378 | millesgarden.se 연락 쪽 + coming-exhibitions | 본문 요약 열람 |
| P-379 | bohuslansmuseum.se/en + art gallery 쪽 | 저장본 요약 |
| P-380 | hogakusten.com | 본문 요약 열람 |
| P-381 | e-flux 디렉터리 + sodertaljekonsthall.se ?p=13757 | 요약(뒤 쪽은 저장본). e-flux 주소가 최신인지 미확인 |
| P-382 | e-flux 디렉터리 | 저장본 |
| P-383 | visitskelleftea.se | 저장본 |
| P-384 | visitgavle.se | 본문 요약 열람 |
| P-385 | rackstadmuseet.se/english | 저장본(연락처 없음) |
| P-386 | waldemarsudde.se/en/exhibitions | 검색 결과만. pew.bokorder.se는 웹샵 운영사 연락처라 쓰지 않음 |
| P-387 | jkpg.com | 본문 요약 열람 |

## 3) Task 2 — 벤치마크 (2곳, 모두 인접 사례. 요약 열람, 화면 조작 없음)

### A. Slimline Warehouse — Custom Wood Podiums (호주)
URL: https://slimlinewarehouse.com.au/lectbhprt/custom-wood-podiums
- 구성기: 본격 구성기는 없음. 인쇄 옵션(없음 / 사각 / 모양대로 재단)과 수량 선택. 치수 맞춤 아님.
- 값: 즉시 표시, 수량 구간가. 1개 $341.00, 2–5개 $323.95, 6–15개 $306.90, **inc GST**(제외가 표시 없음). 15개 초과는 전화.
- 주문: 장바구니·결제. 인쇄 파일은 결제 때 또는 뒤에 업로드 링크로.
- 옵션: 마감은 beech(black은 별도 상품). 배송비 추정기, 대형 주문은 결제 뒤 견적(업무시간 24시간 안 전화 확인). 캐스터·뚜껑·수령·조립은 언급 없음.
- 납기: AEST 15시 전 주문은 4일 내 발송으로 표시. 인쇄는 시안 승인 뒤 약 4영업일. 2026-12-24~2027-01-03 인쇄 중단.
- 하중: 사양표 "Max Load 20 kg"(제품 무게 22.4 kg).
- Sockel 채택안: ① 수량 구간 단가를 값 옆에 표로 ② 연말 휴무처럼 제작이 멈추는 기간을 상품 쪽에 날짜로 ③ "마감 시각 전 주문/승인이면 그날 생산" 식의 기준 시각 (이미 있는지는 확인 안 함).

### B. BAUHAUS — Multiplexplatte nach Maß (독일, 합판 재단. 가구 아님)
URL: https://www.bauhaus.info/zuschnittplatten/multiplexplatte-nach-mass/p/14453660 (저장본 2026-12-25)
- 구성기: 읽은 본문에는 치수 입력란이 보이지 않음(3.000 x 1.500 mm 표시, 두께 4~21 mm 선택). 화면에 구성기가 있는지는 미확인.
- 값: 63,10 €/m², **inkl. MwSt.**, 배송비 별도. 총액 즉시 계산 여부 미확인.
- 주문: 장바구니. 전화·문의 양식 상담 병행.
- 옵션: 마감·색·모서리 선택 안 보임, 조립 언급 없음, 수령은 일반 "Reservieren & Abholen" 안내만.
- 납기: 미확인(표시 없음).
- 하중: 수치 없음. "hoch belastbare Konstruktionsplatte" 문구만.
- 반품: "30 Tage Rückgabe" 문구. 재단품 제외 여부는 쪽에 없음.
- Sockel 채택안: ① 맞춤품의 취소·반품 가능 여부를 값 가까이에 명시(이 쪽은 일반 반품 문구만 있어 오해 여지 (추정)) ② 상품 쪽에 순중량 표시 ③ 구성기 옆 "상담하고 주문" 경로.

참고: 검색에서 나온 Melbourne 쪽(clavichord-finch-mnnl.squarespace.com)은 열어 보니 이미 BENCHMARK.md에 있는 The Plinth Store였다. Etsy 목록 529324794는 "This item is unavailable"이라 쓰지 못했다.

## 4) Task 3 — referensränta (공개 자료 요약, 법률 자문 아님)
- **2027-01-01 적용 값: 미확인.** Riksbank 통계 쪽에 2027-01-01 항목이 없다.
- 현재 값: **2.00 %**, 적용 2026-07-01 ~ 2026-12-31. 쪽의 최종 갱신일 2026-06-30.
- 출처: https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ (저장본 2026-12-26 11:40 UTC)
- 같은 쪽: 결정은 1월 1일·7월 1일 전 마지막 영업일에 게시. 따라서 2026-12-30 무렵 게시 예상 (추정). 그 뒤 다시 확인해야 한다.
- 참고: 2026-12-16 styrränta는 2 %로 동결(검색 결과 제목 기준: https://www.riksbank.se/sv/press-och-publicerat/nyheter-och-pressmeddelanden/pressmeddelanden/2026/styrrantan-oforandrad-pa-2-procent/ ). 이 값으로 2027 상반기 referensränta를 확정할 수는 없다.

## 5) 열람 실패 목록
- 오류 문구가 뜬 "열람 실패"는 없음.
- 내용 없음: https://www.etsy.com/listing/529324794 — "Sorry, this item and shop are currently unavailable"

## 6) 검색·열람 횟수
- 검색 19회, 쪽 열람 22회, 합계 **41회**(예산 약 35회를 6회 초과). Riksbank 쪽은 두 번 셈(긴 쪽의 뒷부분을 offset으로 이어 읽음. 실패 재시도는 아님).

## 7) 찾지 못한 것
- 대표 연락 경로: P-381, 382, 383, 384, 385, 386, 387 (P-380은 메일 미확인).
- 2027년 4~9월 일정: P-378 외 11곳. 곳마다 전용 일정 검색을 하지는 않았으므로 "없다"가 아니라 "못 찾았다"이다.
- Karlskrona konsthall: 검색 1회에서 해당 기관을 확인하지 못해 목록에서 뺐다.
- 목재(자작 합판) 맞춤 좌대를 온라인 구성기로 파는 새 사이트: 찾지 못함.
- 2027-01-01 referensränta.

## 8) 규칙 관련 자기 점검
- 예산 초과(41 / 약 35).
- 외부 연락·양식·가입 없음. 검색 결과에 나온 URL만 열었다(Riksbank offset 읽기는 같은 URL). 개인 메일·휴대전화는 기록하지 않았다.
- P-386의 출처 URL은 본문을 열지 않고 검색 결과만으로 적었다. P-385 전시 성격은 검색 결과 제목 수준이다.
- `/home/claude/sockel-lab`은 읽기만 했다. 프로젝트 문서는 검색·수정하지 않았다(과제 지시 범위 밖으로 판단).
