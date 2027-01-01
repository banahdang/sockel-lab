# 재검토 기록

6시간마다 운영 세션이 맨 위에 한 항목씩 추가한다.

## 2027-01-01 18:52 UTC (68차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 67차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 또 ba69314에 머물러 있어 첫 `git push`는 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → `git fetch`·`merge --ff-only`로 09bbf98에 맞춘 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신 시각(01-01 13:15 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, published 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건(`-lt 20270201`) 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 브랜치가 새로 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(212 → 217개). 메일 0통.

평가(67차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 67차의 판단은 하나를 빼고 유지: "Peppol의 현재 최선은 Bokio"는 **수정**(구독 없는 포털, OPS 68차 절).

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(열한째 바퀴. 포디움 400 × 400 × 1000 여섯, 벤치 1500 둘, 캐비닛 하나 = 49 400 kr 부가세 별도, 3월 20일 개막, 40 kg 조각, 시의 조직번호, Peppol, 배송. 구성기 → 주문 → 날짜 → 조직번호 → Peppol → 보내기. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0, 겹치는 id 0). **opus 비평을 받음**(`docs/design/critique-68.md`, 10위까지). 스크립트 `docs/design/walk-68.cjs`, 결과 `docs/design/walk-68.txt`, 화면 `docs/design/strip-load68-390-sv.png`(왼쪽 날짜 띠, 오른쪽 구성기의 하중 칸), `conf68-1280-en.png`. 찾은 막힘과 고친 것:
1. **"40 kg을 올려도 되나"가 구성기에서는 "주문 화면에서 적으라", 주문 화면에서는 닫힌 "More choices" 안**(비평 67의 7위, 비평 68의 2위) → 구성기의 값 아래에 칸 `#config-load-kg`: "Heaviest object you plan to place on it, in kg (optional)" / "Tyngsta föremål som ska stå på den, i kg (valfritt)". 주문 화면의 칸과 같은 값이라 주문에 채워져 도착하고(그 묶음이 열려 있음), 합계 옆 줄이 "Heaviest object: 40 kg. Not load tested yet, … The answer can be no. Change the weight"로 되받음. 하중 수치는 어디에도 없음.
2. **개막일을 적으면 "Is that day an opening?"이라 묻고 답할 길이 없음**(비평 67의 2위, 비평 68의 3위의 일부) → 합계 옆 날짜 아래 단추 둘 `#strip-kind`: "It is the opening day" / "It is the last day we can receive the pieces"(수령이면 "… we can collect"). 날짜가 하나일 때만 보임. 둘째를 누르면 그 날짜가 양식의 "Latest day you can receive the pieces"로 옮겨 가고 개막일 칸은 빔. 띠의 날짜 칸은 그 뒤로 받는 날을 고침.
3. **받는 날을 적으면 "Approving the drawings on 5 February 2027 would be too late"**(비평 68의 1위: 바로 위 회색 상자의 "Not before 5 February"와 같은 날짜가 반대 뜻으로 읽힘. 실제로는 다섯 주가 남아 있음) → "There is room: for the pieces to be with you by 12 March 2027, approve the drawings some days before 5 February 2027. That day is counted from the production time alone, with no days for the carrier yet; the quote gives the carrier's days and the last day to approve." / "Det finns utrymme: …". 계산과 색(검정, 초록 아님)은 그대로.
걷기에서 본 그 밖의 것(고치지 않음): 비평 68의 4위(승인용 주문서가 "보내기 전의 승인"인지 "견적의 승인"인지), 5위("Quote wanted by"가 닫힌 묶음 안), 6위(조직번호를 적기 전에는 PDF가 골라져 있고, 참조 칸이 뒤늦게 위에 나타남. Peppol ID를 조직번호에서 미리 채우는 것은 "대개 0007:"이라는 관행이라 하지 않음), 7위(390 폭에서 양식이 2 448 px에서 시작), 8위(합계 아래 회색 글), 9위(주소보다 문 폭이 먼저, 쿤스트할은 하역장이 있는데 "street door"가 골라져 있음), 10위(벤치 쓰임의 "Not decided"). 개인 구매자의 견적서·답 쪽의 스웨덴어는 아직 "ni"(67차가 넘긴 것, 이번에도 하지 않음).

바꾼 것
- 사이트(가): 위 1 ~ 3.
- 서비스의 폭(나): 고를 수 있는 것 **41 / 47 그대로**(있던 선택지의 자리와 답하는 방법). 품목 7종 그대로, 새 품목 후보 없음. PLAN 68차.
- 자동 연계(다): 코드 변경 없음. 하중 값은 같은 접수 필드(`heaviestObjectKg`)로, 받는 날만 있는 요청은 `deadline=`(빈 값)·`receiveBy=…`로 나감(POST로 확인). 조건 6 / 12, 관리자 개입 그대로. AUTOMATION 68차 절.
- 잠재 고객(라): **558곳 그대로**(새로 확인한 곳 0). 대학·학생의 졸업전: 2027 날짜를 공지한 학교는 읽은 쪽 가운데 없음. 2026 날짜 다섯(Umeå konsthögskola 05-10 ~ 24, UID 06-03, Designdagen 05-28, Konstfack 05-13 ~ 24, LTU 건축 2025-05-23)으로 2027을 추정 → 학생 요청은 3월 하순까지 와야 함. 제목만 본 셋은 넣지 않고 닫음. MARKETING 68차 절.
- 운영(마): Peppol 발송: **Fortnox Fakturering Plus(169 kr/월 + 3 kr/건)가 업체 도움말로 확인**, Björn Lundén Lundify(159 kr + 3,50 kr, 추론)·Spiris(199 kr + 3,90 kr, "Peppol" 낱말 미확인), **구독 없는 길: Inexchange Free(연 12장까지 0 kr), B2Brouter Basic(연 24건까지 0 kr)**. 현재 최선을 구독 없는 포털로 수정. OPS 68차 절.
- 벤치마크: Crown Fine Art, Doika. 쓸 것 없음(둘 다 하중을 수치 없이 말하고 묻지 않음). BENCHMARK 68차 절.
- 테스트 217개(+5: "session 68" 묶음). 61차 묶음의 한 줄(`stripLeaves`의 글)을 새 글로 고침.

내린 판단(DIRECTION 표에 6줄): 하중은 구성기에서도 묻는다 / 날짜가 하나면 무슨 날인지 단추로(두 칸을 합치지는 않음) / 받는 날의 판정은 "There is room …"(61차 글 수정) / 벤치 쓰임의 미리 고름은 그대로 / Peppol의 현재 최선은 구독 없는 포털(67차 수정, 가입은 YJ) / 제목만 본 셋은 닫음.

### 검수 목록 (68차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2027-01-01에 잼. **자리는 문서 좌표이고, 쪽을 연 그대로의 상태.** 날짜에서 나오는 값(2월 5일, 2월 13일, 4월 15일)은 **2027-01-01에 열었을 때**의 것. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 항목마다 새 탭(또는 `sessionStorage.clear()`)에서 시작. 따라 할 스크립트: `docs/design/walk-68.cjs`)
TECH = `?order&items=podium.400.400.1000.18.birch.domino*6~bench.1500.400.450.18.birch.domino*2~cabinet.600.500.1000.18.birch.domino*1`
1. 구성기 `?p=podium&w=400&d=400&h=1000&t=18&f=birch`: 값 아래(“Included: …” 문단 다음)에 묶음 `#config-load`, 그 안에 라벨 **"Heaviest object you plan to place on it, in kg (optional)" / "Tyngsta föremål som ska stå på den, i kg (valfritt)"**와 칸 `#config-load-kg`(자리값 "kg"). 칸의 자리: 1280에서 (287, 2068) 84 × 40, 390에서 (286, 2316) 84 × 40, 320에서 (216, 2553) 84 × 40. 아래 글 `#config-load-hint`: "No load test has been done, so there is no figure in kg. Give the weight here: it goes with your order, and the quote answers whether this build carries it. The answer can be no." / "Inget belastningsprov är gjort, så det finns ingen siffra i kg. Ange vikten här: den följer med beställningen, och offerten svarar om konstruktionen bär den. Svaret kan bli nej.". 옛 문단 "Something heavy going on it? …"은 없음.
2. 그 칸에 `4x0`을 적으면 값이 `40`(숫자만, 네 자리까지), 아래 글이 "40 kg goes with your order. You can change it here or on the order page." / "40 kg följer med beställningen. Vikten kan ändras här eller på beställningssidan.".
3. 이어서 "Add to order" / "Lägg till i beställning": 주문 화면의 `[name=heaviestObjectKg]` 값이 40이고 그 칸이 든 묶음("More choices …")이 열려 있음. 합계 옆 줄 `#load-line`: **"Heaviest object: 40 kg. Not load tested yet, benches included, so the quote answers whether the build carries it. The answer can be no."** + 단추 `#load-goto` "Change the weight" / "Tyngsta föremål: 40 kg. Möblerna är inte belastningsprovade än, det gäller även bänkarna, så offerten svarar om konstruktionen bär det. Svaret kan bli nej." + "Ändra vikten". 무게가 없으면 옛 글("Not load tested yet, benches included. Tell us the heaviest object under More choices …" + "Go to that field").
4. 같은 탭에서 `?p=bench`를 열면 `#config-load-kg`에 40이 남아 있음.
5. `TECH`: 날짜가 없으면 `#strip-kind` 없음. `#strip-deadline`에 2027-03-20을 적으면 묶음 `#strip-kind`(1280에서 (64, 2036) 687 × 40, 390에서 (20, 1802) 350 × 86, 320에서 (20, 2177) 280 × 94)에 단추 둘: `#strip-kind-opening` **"It is the opening day" / "Det är öppningsdagen"**(aria-pressed true), `#strip-kind-receive` **"It is the last day we can receive the pieces" / "Det är sista dagen vi kan ta emot möblerna"**(false). 판정은 옛 그대로 "Not an answer yet: …".
6. `#strip-kind-receive`를 누르면: 눌림이 바뀌고, 양식의 `input[name=deadline]`이 비고 `input[name=receiveBy]`가 2027-03-20, `#strip-deadline`은 2027-03-20 그대로. 판정 `#strip-verdict`(class `strip-note`): **"There is room: for the pieces to be with you by 20 March 2027, approve the drawings some days before 13 February 2027. That day is counted from the production time alone, with no days for the carrier yet; the quote gives the carrier's days and the last day to approve."** / "Det finns utrymme: för att möblerna ska vara hos er senast 20 mars 2027 behöver ritningarna godkännas några dagar före 13 februari 2027. Den dagen är räknad enbart på produktionstiden, utan dagar för frakten än; offerten anger fraktdagarna och sista dag att godkänna.". 쪽의 어디에도 "would be too late" / "är för sent"가 이 판정으로는 나오지 않음.
7. 그 상태에서 `#strip-deadline`을 2027-03-12로 고치면 `receiveBy`가 2027-03-12(개막일 칸은 빈 채). `#strip-kind-opening`을 누르면 `deadline`이 2027-03-12, `receiveBy`가 빔.
8. 개막일 2027-03-20을 적고 `#receive-quick-7`("A week before (Fri 12 March)")을 누르면(날짜 둘) `#strip-kind`가 없고 판정이 "There is room: for the pieces to be with you by 12 March 2027, approve the drawings some days before 5 February 2027. …".
9. 수령: `?order&items=podium.300.300.900.18.raw.domino*1&buyer=private`에서 "Collection near Malmö (no freight)" / "Hämtning nära Malmö (ingen frakt)"를 누르고 `#strip-deadline`에 2027-05-20: 둘째 단추가 **"It is the last day we can collect" / "Det är sista dagen vi kan hämta"**. 누르면 판정(class `strip-ok`) "In time for 20 May 2027, if the drawings are approved by 15 April 2027. The quote confirms the dates." / "Hinner till 20 maj 2027, om ritningarna godkänns senast 15 april 2027. Offerten bekräftar datumen.".
10. `TECH`에서 `#strip-deadline`에 2027-03-12, `#strip-kind-receive`, 조직·이름·메일·주소를 채워 보내면 POST에 `deadline=`(빈 값)과 `receiveBy=2027-03-12`, 보낸 뒤 화면(`#order-done-heading`)이 뜸.
11. `npm test` 217개 통과. 그 가운데 "session 68" 묶음 다섯.
12. 화면 오류 0, 가로 넘침 0, 겹치는 id 0: 1280 영어·390 스웨덴어·320 영어의 구성기(1번), `TECH`의 주문 화면(6번의 상태), 보낸 뒤 화면.

### 검수 결과
- (검수 뒤에 적음)

막힌 것(오류 문구)
- 첫 푸시 시험: "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again."(작업 폴더가 63차 커밋에 머물러 있었음. 권한 문제 아님, fetch 뒤 통과).
- 리서치(sonnet, 회계·벤치마크): 웹 호출 34, 열람 실패 3(support.bjornlunden.com, support.lundify.com, inexchange.com/en/prices/customer-invoice): `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`. Lundify의 Peppol 발송 문장, Spiris의 Peppol 경로, Inexchange의 한도 초과 값은 미확인.
- 리서치(sonnet, 잠재 고객): 웹 호출 32, 오류 문구 0. 2027 졸업전 날짜 0, 새 후보 확인 0. KKH의 PDF는 "this page's text is 131048 characters long and the answer above covers only characters 0 to 100000".
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 비평 68은 화면 캡처만 본 것(보낸 뒤 화면, 승인용 주문서는 보지 않음). 비평 68의 4 ~ 10위와 3위의 나머지(날짜 칸 하나로 합치기)는 하지 않음. 개인 구매자의 견적서·답 쪽은 아직 "ni". 새 스웨덴어 글은 원어민 검토가 아님.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (69차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 작업 폴더가 옛 커밋에 머물러 있을 수 있으니 fetch·ff부터. 검수 68이 남긴 것.
- 사이트: 가상 고객은 **상업 갤러리 운영자**(열한째 바퀴). 비평 68의 9위(배송 묶음: 주소 먼저, 문 폭은 "Carried indoors"일 때만 또는 링크로), 6위(참조 칸을 청구 방식 아래로), 8위(합계 아래 회색 글을 왼쪽 정렬 세 줄로), 4위(승인용 주문서의 이름과 "지금 / 견적과 함께" 두 때), 5위("Quote wanted by"를 판정 아래로). 날짜 칸을 한 곳으로 합치는 것은 판정 갈래의 테스트를 먼저 쓰고 나서. 개인 구매자의 견적서·답 쪽 "du".
- 서비스의 폭: 41 / 47의 남은 여섯 가운데 세션이 값 없이 열 수 있는 것이 있는지.
- 자동 연계: 개인 구매자의 견적을 내부 화면에서 화면으로 걷기.
- 잠재 고객: 공공 전시장(아직 없는 län).
- 운영: 6번(납품)의 남은 것.

## 2027-01-01 12:52 UTC (67차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 66차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 또 ba69314에 머물러 있어 첫 `git push`는 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → `git fetch`·`merge --ff-only`로 22c7815에 맞춘 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신 시각(01-01 07:18 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, published 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건(`-lt 20270201`) 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(207 → 212개). 메일 0통.

평가(66차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 66차의 판단은 모두 유지. 66차가 테스트로만 본 것(견적서의 답 링크에 `pk`·`pn`)은 이 세션이 내부 화면에서 실제 파일로 확인: 적은 대로.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(열한째 바퀴. 5월 20일 개막, 포디움 300 × 300 × 900 하나, 무마감, 자기 돈으로 삼(개인), 말뫼 근처에서 직접 수령, 주로 휴대폰. 첫 화면 → Students 탭 → 단추 → 구성기 → 주문 → 수령 → 날짜 → 보내기 → 보낸 뒤 화면. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0, 겹치는 id 0). **opus 비평을 받음**(`docs/design/critique-67.md`, 10위까지). 스크립트 `docs/design/walk-67.cjs`(탐색용 `walk-67a/b/c.cjs`), 결과 `docs/design/walk-67.txt`, 화면 `docs/design/order67-390-sv.png`, `order67-1280-en.png`, `sent67-390-sv.png`. 찾은 막힘과 고친 것:
1. **스웨덴어에서 개인 구매자를 "du"와 "ni"로 섞어 부름**("Du betalar …" 바로 아래 "Ni hämtar nära Malmö", "Vilka dagar och tider kan ni hämta?", 보낸 뒤 "Ni betalar mot faktura", "Era val") → 개인 구매자의 주문 화면과 보낸 뒤 화면은 주문 글 전체가 "du" 꼴(`src/core/du.ts`의 `duForm`·`duDict`: ni → du, er/era/ert → din/dina/ditt/dig). 회사는 그대로 "ni". 남긴 하나: "Beställer ni tillsammans, till exempel som klass?"(여럿에게 하는 말).
2. **Students 탭은 수령을 권하는데 주문은 배송으로 열림**(비평 67의 5위: 주소 칸이 필수, 하역 방식 넷, 받는 시간) → Students의 두 단추가 `hand=collect`를 싣고, 그 탭이 아직 주문 화면을 연 적이 없으면 주문이 **수령으로 열림**(필수 칸이 이름·메일·확인 칸 셋). "Delivery" 한 번이면 배송. 탭의 글: "The buttons below start a new order on collection; one press on the order page changes it to delivery."
3. **"가장 싼 포디움" 단추가 같은 쪽의 "From 3 400 kr"보다 비싼 것으로 감**(비평 4위), "더 작은 포디움"이라는데 300 × 300이 이미 최소 → 단추 **"Start with 300 × 300 × 900, unfinished" / "Börja med 300 × 300 × 900, obehandlad"**, 글은 "a lower plinth (300 × 300 mm is already the smallest footprint)".
4. **개인에게 "To our loading dock"** → 개인 구매자에게는 하역 방식 셋(하역장 없음. 링크로 이미 하역장이 골라져 온 경우만 보임).
5. **혼자 13 kg 한 점을 가지러 오는 사람에게 문 폭 칸과 "밴이나 리프트"**(비평 8위) → 개인 + 수령이면 문 폭 칸 없음(값이 이미 있으면 남음). 무게 줄의 "Useful when you book a van or a lift."는 25 kg부터.
6. **개인의 청구서가 어떤 꼴로 오는지 없음**(비평 9위) → 개인 안내에 "as a PDF to your e-mail" / "som PDF till din e-post".
길이: 학생 주문(390 스웨덴어, 연 그대로) **4 698 → 4 180 px**, 1280 영어 3 997 → 2 617 px(수령으로 열려 주소·하역·받는 시간·문 폭이 빠짐).
걷기에서 본 그 밖의 것(고치지 않음): 비평 1위(보낸 뒤 답하는 날·자동 접수 메일·물을 곳 없음: 값과 실제 발송은 YJ의 것, decisions의 "견적을 며칠 안에"), 2위(개막일을 적으면 "In time: ready to collect by 20 May"가 초록으로 뜨고 "Is that day an opening?"에 답할 단추가 없음, 날짜를 두 곳에서 물음), 3위(390 폭에서 양식이 약 1 900 px 아래에서 시작: 이미 있는 아래 띠 "fill bar"로만 감), 6위(수령 장소·시간: YJ의 값), 7위(하중 물음이 접힌 묶음 안), 9위의 확인 칸 문장(법률 문장이라 손대지 않음), 10위(작은 글씨, 구성기 위의 품목 단추 일곱). 승인용 주문서·견적서 같은 문서의 스웨덴어는 개인에게도 아직 "ni".

바꾼 것
- 사이트(가): 위 1 ~ 6.
- 서비스의 폭(나): 고를 수 있는 것 **41 / 47 그대로**(새 선택지 없음). 품목 7종 그대로. **새 품목 후보 "미디어 좌대"(뒤가 열리고 안에 선반이 있어 프로젝터·플레이어를 넣는 좌대)의 ROI를 봄: 넣지 않음**(값이 적힌 전용 제품을 찾지 못했고, 찾은 수요 근거는 "좌대 위에 모니터·프로젝터를 올린다"까지. 그 쓰임은 포디움 + 케이블 구멍으로 이미 됨). PLAN 67차.
- 자동 연계(다): **내부 화면을 화면으로 걸음**(57차 뒤 처음): 사무소 주문을 보내 그 `orderRecord`를 `?order&internal`에 붙여 넣고 칸 여섯(고객, 운임, 완성일, 유효일, 지급 일수, 공차)을 채워 견적서를 내려받음 → 파일의 답 링크에 `pk=podium.3~table.1&pn=Kv%20Exempel%2C%20showroom`이 있고, 그 링크의 답 쪽이 "Project: Kv Exempel, showroom", "4 pieces: 3 × Podium, 1 × Display table."을 보임. 코드 변경 없음. 조건 6 / 12, 관리자 개입 그대로. AUTOMATION 67차 절.
- 잠재 고객(라): **556 → 558곳, 제외 2 → 3**. 스웨덴 중부의 미술·디자인·건축 업종: 찾던 6 ~ 10곳에 못 미쳐 **둘**(P-557 Konsthantverkarna Örebro, 적합도 5 / P-558 Gästriklands Hemslöjdsförening, 적합도 2). 검색 제목만 본 셋은 넣지 않음. **P-554 Perstorp 101은 제외**(자체 연락 쪽에 휴대전화와 개인 이름의 메일뿐). MARKETING 67차 절.
- 운영(마): 회계 프로그램의 Peppol 발송: **업체 쪽에서 "PEPPOL BIS Billing 3, 공공 부문 발송"을 읽은 것은 Bokio뿐**(Basic 269 kr/월(연 결제) + 청구 추가 89 kr, 또는 Premium 359 kr, 건당 3 kr → 월 2 ~ 10건이면 약 364 ~ 389 kr, 부가세 별도. 도구 요약). Fortnox(0 또는 99 kr + 3 kr/건)와 Björn Lundén(159 kr + 3,50 kr/건)은 더 쌀 수 있으나 그 요금제에서 Peppol 발송이 되는지 읽지 못함. Spiris는 건당 값 미확인. OPS 67차 절.
- 벤치마크: The Plinth Store(호주, 맞춤 좌대, 값 없음, 양식 → 견적), Discount Displays의 AV 캐비닛(영국, 좌대 아님). 쓸 것 없음. BENCHMARK 67차 절.
- 테스트 212개(+5: "session 67" 묶음).

내린 판단(DIRECTION 표에 9줄): 스웨덴어의 개인 구매자는 "du" / Students 단추는 수령으로 시작 / 개인에게 하역장 없음 / 개인 + 수령이면 문 폭 칸 없음, 밴 문장은 25 kg부터 / 개인의 청구서는 PDF 메일 / 미디어 좌대는 넣지 않음 / 날짜 묶음 다시 짜기(비평 2위)와 하중 칸(7위)은 68차로, 확인 칸 문장은 그대로 / P-554 제외, 제목만 본 셋은 넣지 않음 / Peppol은 "현재 최선 Bokio"로 적되 가입·결정은 YJ.

### 검수 목록 (67차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2027-01-01에 잼. **자리는 문서 좌표이고, 쪽을 연 그대로의 상태.** 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 항목마다 새 탭(또는 `sessionStorage.clear()`)에서 시작할 것: 수령으로 시작하는 것은 그 탭이 주문 화면을 연 적이 없을 때만임. 따라 할 스크립트: `docs/design/walk-67.cjs`)
ONE = `?order&items=podium.300.300.900.18.raw.domino*1&buyer=private`
ARCH = `?order&items=podium.400.400.900.18.birch.domino*2~podium.400.400.1100.18.birch.domino*1~table.1800.800.750.18.birch.domino*1&buyer=organisation`
1. 첫 화면(`?lang=en` / `?lang=sv`)에서 "Students" / "Studenter" 탭을 누르면 단추 `#student-start`: **"Start with 300 × 300 × 900, unfinished" / "Börja med 300 × 300 × 900, obehandlad"**. 자리: 1280에서 (64, 4046) 328 × 49, 390에서 (20, 4316) 341 × 49, 320에서 (20, 4606) 280 × 68. `href`가 `&buyer=private&hand=collect`로 끝남.
2. 같은 탭(`#students`)의 글: "The buttons below start a new order on collection; one press on the order page changes it to delivery." / "Knapparna nedan börjar en ny beställning med hämtning; ett tryck på beställningssidan ändrar till leverans." 그리고 "What lowers it is unfinished birch, a lower plinth (300 × 300 mm is already the smallest footprint), and collecting it yourself." / "Det som sänker det är obehandlad björk, ett lägre podium (300 × 300 mm är redan den minsta bottenytan) och att hämta själv."
3. `#student-start`를 누르고 구성기에서 "Add to order" / "Lägg till i beställning"을 누르면 주문 화면에서 눌려 있는 단추가 "Private" / "Privatperson"과 "Collection near Malmö (no freight)" / "Hämtning nära Malmö (ingen frakt)". `textarea[name="deliveryAddress"]`, `#access-choices`, `#narrowest-mm`가 없음. 필수 칸은 `name`, `email`, `consumerAck` 셋. 쪽 길이: 1280 영어 2 617 px, 390 스웨덴어 4 180 px, 320 영어 4 729 px.
4. 그 화면에서 "Delivery" / "Leverans"를 누르면 주소 칸과 `#access-choices`의 단추 **셋**("To the street door (standard)", "Carried indoors, ground floor", "Carried indoors, stairs or lift" / "Till porten (standard)", "Inbärning, markplan", "Inbärning via trappa eller hiss"), `#narrowest-mm`가 다시 보임. "Company or organisation" / "Företag eller organisation"을 누르면 단추 넷(하역장 포함).
5. 390 스웨덴어, 3번의 화면(개인 + 수령): `#handover-note`가 "Ingen fraktrad. Du hämtar nära Malmö på en tid vi bokar tillsammans; …", 칸의 이름 "Vilka dagar och tider kan du hämta?", 맨 위 건너뛰기 링크(`.skip-link`) "Hoppa till dina uppgifter". 쪽의 글에 낱말 ni / er / era / ert는 "Beställer ni tillsammans, till exempel som klass?"의 한 번뿐.
6. 이름·메일을 적고 확인 칸을 누른 뒤 보내면: POST에 `handover=collect`, `customerType=private`. 보낸 뒤 화면(390 스웨덴어)에 "Du betalar mot faktura efter att du har fått möblerna", 머리말 "Dina val", 글에 ni / er / era / ert가 0번.
7. `ARCH`(회사, 스웨덴어): 건너뛰기 링크 "Hoppa till era uppgifter"(회사는 그대로 "ni" 꼴), 주소 칸이 있음(배송으로 열림), `#access-choices`의 단추 넷.
8. 무게 줄(`.weight-line`): 3번의 화면에서 "Calculated weight of the order: about 13 kg. Worked out from the plywood, not weighed, and without packaging."(밴 문장 없음) / "Beräknad vikt för beställningen: cirka 13 kg. Uträknad från plywooden, inte vägd, och utan emballage.". `ARCH`에서는 "… about 96 kg. … Useful when you book a van or a lift.".
9. 3번의 화면의 개인 안내: "… we send an invoice then, as a PDF to your e-mail, and you pay it by bank transfer …" / "… vi skickar då en faktura som PDF till din e-post, och du betalar den med banköverföring …".
10. 주문 화면을 이미 연 탭은 바뀌지 않음: `ARCH`를 연 뒤 같은 탭에서 `?p=podium&hand=collect`를 열어도 `sessionStorage`의 `sockel-order-choices-v1`이 ""(배송) 그대로. 빈 탭에서 `?p=podium&hand=collect`를 열면 "handover.collect".
11. 내부 화면(코드 변경 없음, 66차의 링크를 화면으로 확인): `ARCH`에서 묶음을 열어 `#project-name`에 "Kv Exempel, showroom"을 적고 필수 칸을 채워 보낸 뒤, POST의 `orderRecord` 값을 `?order&internal`(새 탭)의 `#record-paste`에 붙여 넣고 `#q-customer`, `#q-amount-freight`(1200), `#q-ready`(2027-03-12), `#q-valid`(2027-01-29), `#q-paydays`(30), `#q-tolerance`(1)를 채우면 `#quote-missing`이 "Nothing blank. Total 23 850 kr ex VAT. …", `#quote-final`로 받은 .html 파일(약 4.4 kB)의 답 링크에 `pk=podium.3~table.1&pn=Kv%20Exempel%2C%20showroom`. 그 링크를 열면 `#answer-summary-project` "Project: Kv Exempel, showroom", `#answer-summary-pieces` "4 pieces: 3 × Podium, 1 × Display table. Sizes and finishes as listed in the quote.".
12. `npm test` 212개 통과. 그 가운데 "session 67" 묶음 다섯(du 꼴의 규칙 / 개인이 만나는 스웨덴어 주문 글에 회사 꼴이 남지 않음 / `hand=collect`만 읽음 / Students 단추와 글 / 밴 문장은 25 kg부터와 PDF 청구서).
13. 화면 오류 0, 가로 넘침 0, 겹치는 id 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면(Students 탭), 3번의 주문 화면, 보낸 뒤 화면.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 9c9639d는 빌드로 검수(목록 13 / 13 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 **9c9639d**를 새 폴더에 복제·빌드해(테스트 212개, "session 67" 다섯) 1280 영어·390 스웨덴어·320 영어로 봄: **목록 13 / 13 있음**(다름·없음 0), 자리와 쪽 길이의 차이 1 px 미만, 견적서 .html이 실제로 받아짐, 화면 오류 0, 가로 넘침 0, 겹치는 id 0. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. "du" 꼴로 생긴 틀린 스웨덴어는 개인의 주문 화면(묶음을 모두 연 상태)과 보낸 뒤 화면에서 찾지 못함(원어민 검토 아님). 보고 전문 `docs/design/verify-67.md`.
- 검수가 찾은 목록 밖 결함 다섯(높음 0, 중간 0, 낮음 5)과 한 것(**이 고침들은 독립 검수 없이 이 세션이 테스트 212개·빌드와 따로 쓴 확인(390 스웨덴어)으로만 봄**. 배포가 없어 크레딧이 들지 않음):
  1. **낮음** 주문 화면을 이미 연 탭에서 Students 단추를 누르면 배송으로 열려 탭의 글("start your order on collection")과 어긋남 → 동작은 그대로(이미 고른 것을 말없이 바꾸지 않음), 글을 "The buttons below start a **new** order on collection; …" / "Knapparna nedan börjar en ny beställning med hämtning; …"로.
  2. **낮음** 개인 + 수령에서 문 폭 칸의 값을 지우는 순간 칸이 사라지고 초점을 잃음 → 한 번 적은 칸은 남음(확인: 지운 뒤에도 칸이 있고 초점이 `narrowest-mm`).
  3. **낮음** 회사로 하역장을 고른 뒤 개인으로 바꾸면 하역장이 골라진 채 남고 "din lastkaj"가 보임 → 개인으로 바뀌면 "Till porten (standard)"로 돌아가고 하역장 단추는 없음(확인: 단추 셋, 쪽에 "lastkaj" 없음). 링크로 하역장이 실려 온 개인 주문도 같음(검수 목록 4번의 "링크로 온 경우만 보임"은 이제 해당 없음).
  4. **낮음** Students 단추만 누르고 나가 다른 탭(갤러리)의 단추로 주문해도 같은 브라우저 탭에서는 개인·수령이 유지됨 → 고치지 않음(개인 표시는 37차부터 같은 동작이고, 주문 화면에서 한 번씩 누르면 바뀜).
  5. **낮음(글)** Students 탭의 "one delivery, and one freight line to split."가 수령으로 시작하는 것과 맞지 않음 → "one collection, or one delivery with one freight line to split." / "en hämtning, eller en leverans med en fraktrad att dela på.".
- 검수가 바로잡은 기록: 위에 "승인용 주문서의 스웨덴어는 개인에게도 아직 ni"라고 적었으나 **주문 화면에서 받는 승인용 주문서는 이미 "du" 꼴**(같은 사전을 씀). 아직 "ni"인 것은 답 쪽과 내부 화면이 만드는 견적서.
- 검수가 보지 못한 것: 배포 주소(보류 중), 실제 Netlify Forms, 실제 휴대폰·Safari·Firefox·낭독기, 인쇄 결과, 개인 주문의 견적서와 답 쪽, 원어민 수준의 스웨덴어.

막힌 것(오류 문구)
- 첫 푸시 시험: "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again."(작업 폴더가 63차 커밋에 머물러 있었음. 권한 문제 아님, fetch 뒤 통과).
- 첫 Bash 호출 두 번: "This is not a judgement against Bash. Repeat the identical Bash call once now; it will be reviewed with the repository it runs in."(같은 호출을 한 번 더 해 통과).
- 리서치(sonnet, 잠재 고객): 웹 호출 33(상한 약 30을 3 넘김), 열람 실패 1: regionvastmanland.se의 PDF `{"error_type":"PROXY_REJECTED","source":"proxy","message":"The WebFetch proxy rejected the request (HTTP 403): url exceeds the maximum fetchable length"}`. 목표 6 ~ 10곳에 못 미쳐 확인한 새 후보 둘.
- 리서치(sonnet, 회계·벤치마크): 웹 호출 33, 열람 실패 1: spiris.se의 FAQ "Not fetched: … failed at its site (client_error), and nothing of the page was retrieved.". Fortnox·Spiris·Björn Lundén의 Peppol 발송 요금제는 미확인. 값이 적힌 미디어 좌대는 찾지 못함.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). "du" 꼴은 규칙으로 바꾼 것이고 원어민 검토가 아님(이 세션이 바뀐 글 62줄을 읽어 봄). 승인용 주문서·견적서·답 쪽의 스웨덴어는 개인에게도 아직 "ni". 비평 67의 1·2·3·6·7·10위는 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (68차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 작업 폴더가 옛 커밋에 머물러 있을 수 있으니 fetch·ff부터. 검수 67이 남긴 것.
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(열한째 바퀴). 비평 67의 2위(날짜 묶음 하나로: 먼저 "개막일 / 받을 수 있는 마지막 날"을 고르게 하고 초록은 받는 날에만), 7위(하중 칸을 구성기의 "Object height" 옆에), 10위(구성기 위 품목 단추 일곱을 "Podium · Change"로). 개인 구매자의 문서(승인용 주문서, 견적서, 답 쪽)도 "du"로. 비평 65의 10위, 비평 63의 2·10위.
- 서비스의 폭: 새 품목 후보는 쉼(미디어 좌대 닫음). 41 / 47의 남은 여섯 가운데 세션이 값 없이 열 수 있는 것이 있는지.
- 자동 연계: 개인 구매자의 견적을 내부 화면에서 화면으로 걷기(판매자 정보 빈칸의 꼴).
- 잠재 고객: 대학·학생(스웨덴 중부·북부의 졸업전 2027 날짜). 중부의 미술·디자인·건축 업종은 검색 제목만 본 셋(Galleri R, Arkitektgruppen i Gävle, Västmanlands läns hemslöjdsförbund)을 읽기.
- 운영: Fortnox·Björn Lundén의 어느 요금제에서 Peppol 발송이 되는지 한 번 더, 또는 6번(납품)의 남은 것.

## 2027-01-01 06:52 UTC (66차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 65차 항목의 "다음에 볼 것"과 검수 65가 남긴 것. **푸시 권한 통과**(작업 폴더가 또 ba69314에 머물러 있어 첫 `git push`는 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → `git fetch`·`merge --ff-only`로 c377ef0에 맞춘 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신 시각(01-01 01:15 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건(`-lt 20270201`) 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치는 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(202 → 207개). 메일 0통.

평가(65차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 65차의 판단은 유지, 하나 수정(P-555를 제외로: 65차가 적어 둔 기준대로). 65차의 독립 검수 없는 고침 넷은 이 세션이 지금 빌드에서 `SHOP`으로 다시 봄(`#assembled-line`의 글, "Put the finishes back" 뒤의 초점이 가는 닫힌 줄, 보낸 뒤의 "The next step is ours …"): 적은 대로.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(열째 바퀴. 의뢰인의 쇼룸에 포디움 400 × 400 × 900 둘과 400 × 400 × 1100 하나, 전시 테이블 1800 × 800 × 750 하나, 투명 오일, 회사, 말뫼 배송. 첫 화면 → 주문 → 참조·동료 사본 적기 → 전자청구서로 바꿔 봄 → CAD 파일 받기 → 납작 포장을 골랐다 되돌림 → 보내기 → 견적의 답 쪽. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0, 겹치는 id 0). opus 비평은 받지 않음(판단: 비평 65의 남은 것을 닫는 세션). 스크립트 `docs/design/walk-66.cjs`, 결과 `docs/design/walk-66.txt`, 화면 `docs/design/order66-1280-en.png`, `order66-390-sv.png`, `answer66-390-sv.png`. 찾은 막힘과 고친 것:
1. **작은 구매자도 큰 조직용 칸을 지나야 함**(비평 65의 1위: 참조·PO, 동료 사본, 견적을 받고 싶은 날, 다시 운반이 필수 칸 사이에 열려 있음) → 닫힌 한 묶음 `#special-cases`: **"For larger organisations and special cases" / "För större organisationer och särskilda fall"**(개인은 "Special cases" / "Särskilda fall"), 머리말 아래 "All optional: reference or PO number, a copy to a colleague, a day for the quote, pieces that travel again.". 값을 적으면 "2 filled in" / "2 ifyllda", 값이 있는 채로 열면 열린 채 뜸. 전자청구서를 골랐거나 공공 조직번호면 참조 칸만 예전 자리(조직번호 아래)에 열려 있음. 닫힌 묶음 안의 틀린 사본 주소로 보내면 묶음이 열리고 보내지지 않음.
2. **합계와 양식 사이에 파일 단추 넷**(비평 65의 7위) → 인쇄와 CAD(DXF)는 묶음 `#order-downloads` 안으로, 머리말 **"More files: CAD (DXF), print or save as PDF, drawings as SVG, 3D model, piece list" / "Fler filer: CAD (DXF), skriv ut eller spara som PDF, ritningar som SVG, 3D-modell, möbellista"**. 열린 단추는 승인용 주문서 하나.
3. **납작 포장을 고른 뒤 합계 옆에서 되돌아갈 수 없음**(검수 65의 낮음 5) → `#assembled-back` **"Assembled instead" / "Monterade i stället"**. 누르면 줄이 "The pieces come assembled, ready to use."로 돌아가고 초점이 "Flat-packed instead?"로 감.
4. **첫 화면 03 단계가 조립·인도를 말하지 않음**(비평 65의 4위) → "Made to order in plywood by our workshop. The pieces come assembled and ready to use: delivered to your door, or collected near Malmö." / "Tillverkas på beställning i plywood av vår verkstad. Möblerna är monterade och färdiga att använda: levererade till dörren, eller hämtade nära Malmö." 주 수는 적지 않음(판단).
5. **답 쪽이 어느 주문의 견적인지 번호로만 알 수 있음**(56차부터 넘어옴) → 견적서의 답 링크가 `pk`(품목별 수)와 `pn`(프로젝트 이름)을 싣고, 답 쪽 요약이 `#answer-summary-project` "Project: Kv Exempel, showroom" / "Projekt: …"와 `#answer-summary-pieces` "4 pieces: 3 × Podium, 1 × Display table. Sizes and finishes as listed in the quote." / "4 möbler: 3 × Podium, 1 × Utställningsbord. Mått och ytbehandling enligt offertens rader.". 맞지 않는 목록이면 요약 전체가 없음.
걷기에서 본 그 밖의 것(고치지 않음): 회사의 390 폭 주문 화면은 가게 주문 5 304 px, 이 주문 5 425 px로 여전히 김(청구 방식 묶음, 문 폭·받는 시간, 날짜 묶음). 묶음을 모두 열고 채우면 6 948 px. 첫 화면 예시 값의 부가세 기준(비평 65의 10위)은 그대로.

바꾼 것
- 사이트(가): 위 1 ~ 4.
- 서비스의 폭(나): 고를 수 있는 것 **41 / 47 그대로**. 품목 7종 그대로, 새 품목 검토 없음(세 세션째). PLAN 66차.
- 자동 연계(다): 위 5. 조건 6 / 12, 관리자 개입 그대로. AUTOMATION 66차 절.
- 잠재 고객(라): **556곳 그대로, 제외 1 → 2**. P-553 Steninge Glashytta와 P-556 Holms Magasin의 대표 메일을 읽음(제3자 목록·관광 안내 쪽, 현행 미확인). P-554 Perstorp 101은 여전히 미확인. **P-555 Mia's Inspiration och Inredning은 제외**(읽은 범위에서 휴대전화뿐). Helsingborg·Kalmar는 이름 아홉이나 일반 연락 경로 확인 0 → 넣지 않음. MARKETING 66차 절.
- 운영(마): 보험(제품 책임)의 공개 값 예: **가구·제품 판매업 기준의 보험료는 찾지 못함**. 비교 사이트의 "från" 월 245 ~ 345 kr(컨설팅 AB 예시, 사이트 스스로 미검증), enskild firma 연 약 2 000 ~ 5 000 kr(2차 출처). If: produktansvar 포함, självrisk 10 000 kr. prisbasbelopp 2027 = 59 600 kr(SCB). 외주 제작품의 보장 여부는 미확인. OPS 66차 절.
- 벤치마크: Modulor(독일)의 표준 좌대: 값 옆에 "incl. VAT / excl. shipping", 장바구니, 2 ~ 3일. 쓸 것은 이미 있는 것뿐. BENCHMARK 66차 절.
- 테스트 207개(+5: "session 66" 넷과 검수 뒤의 하나).

내린 판단(DIRECTION 표에 9줄): 큰 조직용 칸 넷을 닫힌 한 묶음으로 / 참조는 Peppol·공공이면 밖에 / 문 폭·받는 시간·청구 방식은 그대로 / 인쇄·CAD는 파일 묶음 안, 주문서만 열린 단추 / 03 단계에 주 수는 적지 않음 / 답 링크는 품목별 수와 프로젝트 이름까지만 / 공휴일의 처리일은 적지 않음(YJ의 값) / P-555 제외, 새 이름 아홉은 넣지 않음 / opus 비평은 67차에.

### 검수 목록 (66차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2027-01-01에 잼. **자리는 문서 좌표이고, 쪽을 연 그대로의 상태**(묶음을 따로 열지 않음). 닫힌 묶음 안의 요소는 `getBoundingClientRect`가 크기를 돌려주므로 보이는지는 `checkVisibility()`로 볼 것. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-66.cjs`)
ARCH = `?order&items=podium.400.400.900.18.birch.domino*2~podium.400.400.1100.18.birch.domino*1~table.1800.800.750.18.birch.domino*1&buyer=organisation`
SHOP = `?order&items=riser.300.300.150.18.raw.domino*6~cube.400.400.400.18.birch.domino*2&buyer=organisation`
ANS = `?answer=SK-20270101-AB12-Q1&total=28450&until=2027-01-20&n=4&ho=d&fr=1200&rd=2027-02-12&pd=30&pk=podium.3~table.1&pn=Kv%20Exempel%2C%20showroom`
1. `ARCH`에서 `#special-cases`가 닫힌 채. 머리말 `#special-cases .more-title`: "For larger organisations and special cases" / "För större organisationer och särskilda fall", `#special-cases-hint`: "All optional: reference or PO number, a copy to a colleague, a day for the quote, pieces that travel again." / "Allt är valfritt: referens eller inköpsordernummer, kopia till en kollega, dag för offerten, möbler som ska flyttas igen.". 자리(`#special-cases-summary`): 1280에서 (854, 2273) 388 × 48, 390에서 (20, 4454) 350 × 64, 320에서 (20, 5059) 280 × 80. 닫힌 동안 `input[name="reference"]`(양식 안), `#copy-to`, `#quote-by`, `#travel-choices`는 보이지 않음. 머리말을 누르면 넷이 보임.
2. 열어 참조에 "PO 4471", `#copy-to`에 주소를 적으면 `#special-cases-hint`가 "2 filled in" / "2 ifyllda". `#invoice-peppol`을 누르면 참조 칸이 묶음 밖에 있고 값 "PO 4471"이 그대로, 안내는 "1 filled in" / "1 ifyllt". `#invoice-email`을 누르면 다시 묶음 안, 값 그대로.
3. 필수 칸을 채우고 `#copy-to`에 "kollega"(주소 아님)를 적은 뒤 묶음을 닫고 보내기를 누르면: 보내지지 않고(POST 0) 묶음이 열림. 주소를 고치면 보내지고 POST에 참조와 사본 주소가 있음.
4. `ARCH`의 합계 아래에 열린 파일 단추는 `#order-sheet` 하나(1280에서 (64, 2240) 306 × 39, 390에서 (20, 2107) 350 × 56). `#order-downloads`는 닫힌 채, 머리말 "More files: CAD (DXF), print or save as PDF, drawings as SVG, 3D model, piece list" / "Fler filer: CAD (DXF), skriv ut eller spara som PDF, ritningar som SVG, 3D-modell, möbellista". 열면 단추 다섯(인쇄, `#order-dxf`, SVG 도면, `#order-obj`, `#piece-list`), `#order-dxf`를 누르면 .dxf 파일이 받아짐(약 14 kB).
5. `#assembled-goto`를 누르고 `#packing-choices`의 둘째 단추(납작 포장)를 누르면 `#assembled-line` 안에 `#assembled-back` "Assembled instead" / "Monterade i stället"(1280에서 (638, 2049) 112 × 40, 390에서 (261, 1882) 109 × 40). 누르면 줄이 "The pieces come assembled, ready to use. Flat-packed instead?"로 돌아가고 초점이 `#assembled-goto`, `#packing-choices`의 눌린 단추는 "Assembled" / "Monterade".
6. `ARCH`의 `buyer=private`: 묶음의 머리말 "Special cases" / "Särskilda fall", 안내 "All optional: a day for the quote, pieces that travel again." / "Allt är valfritt: dag för offerten, möbler som ska flyttas igen.", 양식 안에 참조 칸 없음(`form.order-form input[name="reference"]`. `index.html`의 숨은 Netlify 양식에는 같은 이름의 칸이 있음).
7. 첫 화면(`?lang=en` / `?lang=sv`)의 03 단계: "Made to order in plywood by our workshop. The pieces come assembled and ready to use: delivered to your door, or collected near Malmö." / "Tillverkas på beställning i plywood av vår verkstad. Möblerna är monterade och färdiga att använda: levererade till dörren, eller hämtade nära Malmö.". 자리(그 단계의 상자): 1280에서 (866, 2260) 350 × 158, 390에서 (20, 2848) 350 × 158, 320에서 (20, 2843) 280 × 182.
8. `ANS`(오늘이 2027-01-20 전일 때): `#answer-summary-project` "Project: Kv Exempel, showroom" / "Projekt: Kv Exempel, showroom"(1280에서 (97, 643) 464 × 20, 390에서 (53, 583) 302 × 20), `#answer-summary-pieces` "4 pieces: 3 × Podium, 1 × Display table. Sizes and finishes as listed in the quote." / "4 möbler: 3 × Podium, 1 × Utställningsbord. Mått och ytbehandling enligt offertens rader.". `pk=podium.9~table.1`로 바꾸면 `#answer-summary`가 없음. `&pk=…&pn=…`을 지우면 예전 문장 "4 pieces, as listed in the quote.".
9. `SHOP`(65차의 주문)의 주문 화면 길이: 390 스웨덴어에서 5 304 px(65차 5 858), 1280 영어에서 3 130 px.
10. `npm test` 206개 통과. 그 가운데 "session 66" 묶음 넷(답 링크의 `pk`·`pn`과 되읽기 / 맞지 않는 `pk`면 요약 없음 / 두 말의 글 / 첫 화면 03 단계). 견적서에 실리는 링크는 화면이 아니라 테스트로만 봄.
11. 화면 오류 0, 가로 넘침 0, 겹치는 id 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, `ARCH`(칸을 채운 뒤)와 보낸 뒤 화면, `ANS`.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 1d29b5c는 빌드로 검수(목록 11 / 11 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **1d29b5c**를 새 폴더에 복제·빌드해(테스트 206개, "session 66" 넷) 1280 영어·390 스웨덴어·320 영어로 봄: **목록 11 / 11 있음**(다름·없음 0), 자리 수치는 모두 0 px 차이, .dxf 파일이 실제로 받아짐, 화면 오류 0, 가로 넘침 0, 겹치는 id 0. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. 보고 전문 `docs/design/verify-66.md`.
- 검수가 찾은 목록 밖 결함 셋(높음 0, 중간 0, 낮음 3)과 한 것(**이 고침들은 독립 검수 없이 이 세션이 테스트 207개·빌드·`walk-66.cjs`와 따로 쓴 확인으로만 봄**. 배포가 없어 크레딧이 들지 않음):
  1. **낮음** 참조 칸이 묶음 밖(Peppol·공공)에 있어도 묶음의 안내가 "reference or PO number"를 말함 → 그때의 안내는 "All optional: a copy to a colleague, a day for the quote, pieces that travel again." / "Allt är valfritt: kopia till en kollega, dag för offerten, möbler som ska flyttas igen."(`specialHintNoRef`).
  2. **낮음** 지난 견적 희망일은 "1 filled in"으로 세지만 보낼 때는 "특별한 날 없음"이고, 묶음을 닫으면 그 경고가 가려짐 → 지난 날짜가 적혀 있는 동안은 묶음이 닫히지 않음(390 영어에서 봄: 닫으려 해도 열린 채, `#quote-by-past` 보임. 날짜를 지우면 닫힘). 세는 수는 그대로.
  3. **낮음(드묾)** 프로젝트 이름의 60자 경계에 이모지가 걸리면 답 링크를 만들 때 `URIError` → `cleanProject`가 반쪽 문자를 버림(테스트 하나 추가).
- 검수가 목록 밖에서 정상으로 본 것: 새 묶음과 `#assembled-back`의 키보드 사용, 닫힌 묶음 속 틀린 값의 전송 막힘, 참조 값 유지(Peppol·공공 조직번호를 오갈 때), 개인 주문에 조직용 칸 없음, 인쇄에서 새 조작이 숨는 것, 이상한 `pk`·`pn`의 답 링크(`<script>`, 긴 이름, 맞지 않는 합, `pk` 없는 링크), 스웨덴어에 영어가 섞이지 않음.
- 검수가 보지 못한 것: 배포 주소(보류 중), 실제 Netlify Forms, 내부 화면의 견적 파일, 실제 휴대폰·Safari·낭독기, 원어민 수준의 스웨덴어.

막힌 것(오류 문구)
- 첫 푸시 시험: "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again."(작업 폴더가 63차 커밋에 머물러 있었음. 권한 문제 아님, fetch 뒤 통과).
- 리서치(sonnet, 가게·벤치마크): 웹 호출 30 / 30. 열람 실패 4: steningeglashytta.se의 연락 쪽 "Not fetched: … failed at its site (robots_disallowed), and nothing of the page was retrieved." / perstorp101.se `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}` / miasinspiration.com/butik `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. …"}` / kalmar.com의 기사 `{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}`. 새 가게 0곳. 벤치마크는 찾던 소매 진열 제작사가 아니라 자재몰의 표준 좌대 한 곳.
- 리서치(sonnet, 보험): 웹 호출 15 / 15, 열람 실패 0. 가구·제품 판매업 기준의 보험료 없음. 모든 값은 도구 요약(일부 저장본), 2차 출처.
- 이 세션의 한계: opus 비평 없음. 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장은 원어민 검토 아님. 내부 화면(?internal)은 화면으로 걷지 않음(답 링크는 테스트로만). 새 품목 검토 없음. 비평 65의 10위, 비평 63의 2·10위는 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (67차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 작업 폴더가 옛 커밋에 머물러 있을 수 있으니 fetch·ff부터. 검수 66이 남긴 것.
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(열째 바퀴). **opus 비평을 받을 것**(66차는 건너뜀). 비평 65의 10위(첫 화면 예시 값의 부가세 기준), 390 폭의 남은 길이(청구 방식 묶음을 한 줄로 접을 수 있는지), 비평 63의 2위(참조 코드)·10위(Podium / plinth).
- 서비스의 폭: 새 품목 후보 하나의 ROI를 다시 볼 것(64 ~ 66차에 검토 없음).
- 자동 연계: 내부 화면을 화면으로 걸어(57차 뒤로 걷지 않음) 견적서의 새 링크(`pk`, `pn`)가 실제 파일에 나오는지.
- 잠재 고객: 미술·디자인·건축 업종(스웨덴 중부). P-554의 연락 쪽 다시. 가게·진열의 새 도시는 쉼.
- 운영: 6번(납품)의 남은 것 또는 회계 프로그램 요금제별 Peppol 포함 여부.

## 2027-01-01 00:52 UTC (65차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 64차 항목의 "다음에 볼 것"과 검수 64가 남긴 것. **푸시 권한 통과**(작업 폴더가 ba69314에 머물러 있어 첫 `git push`는 "hint: … use 'git pull' before pushing again"으로 거부 → `git fetch`·`merge --ff-only`로 b8b5095에 맞춘 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-31 19:10 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건(`-lt 20270201`) 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 브랜치가 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(200 → 202개). 메일 0통.

평가(64차, 합계 19): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 4. 상세는 `docs/SESSIONS.md`. 64차의 판단은 모두 유지. 64차의 독립 검수 없는 고침(작업 지시서의 "no loading dock stated" 줄)은 이 세션이 `documents.ts` 317행과 테스트 "session 64"로 봄: 적은 대로.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(열째 바퀴. 도자·디자인 소품 가게의 쇼윈도와 탁자 진열에 진열 받침 300 × 300 × 150 무마감 여섯과 진열 큐브 400 투명 오일 둘, 회사, Helsingborg의 문 앞 배송. 첫 화면 → 받침 구성기 → 주문 → 조립 여부를 찾음 → 주문서를 받아 봄 → 보내기. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0, 겹치는 id 0). **opus 비평을 받음**(`docs/design/critique-65.md`, 열 가지). 스크립트 `docs/design/walk-65.cjs`, 화면 `docs/design/order65-1280-en.png`, `order65-390-sv.png`, `config65-390-sv.png`. 찾은 막힘과 고친 것:
1. **"조립돼서 오나?"의 답이 주문 화면에 없음**(비평 65의 2위. 접힌 "More choices"의 머리말에만 있고 영어는 "packing", 스웨덴어는 "montering") → 합계 아래 `#assembled-line`: **"The pieces come assembled, ready to use." / "Möblerna är monterade och färdiga att använda."** 옆의 "Flat-packed instead?" / "Platt paket i stället?"가 접힌 묶음을 열고 조립 단추로 초점을 옮김. 납작 포장을 고르면 "Flat-packed is chosen: the quote says if that is possible and what is assembled on site." 머리말은 "More choices: assembled or flat-packed, edges, …" / "Fler val: monterat eller platt paket, kanter, …".
2. **마감 일괄 바꾸기가 값과 납기 사이에 펼쳐져 있음**(비평 63의 8위, 비평 65) → 닫힌 한 줄 `#same-finish-fold` "Same finish on all pieces" / "Samma ytbehandling på alla möbler". 바꾼 뒤의 "All pieces are now: …"와 "Put the finishes back"은 펼쳐진 채.
3. **승인용 주문서와 견적서에 하역 방식이 없음**(검수 64의 낮음) → 주문서의 "요청" 묶음에 "Unloaded at the street door (standard)" / "Lossas vid porten (standard)"(하역장·반입도 제 말로, 수령이면 없음)와 "Assembled" / "Monterade". 고객 견적서의 조건에 `<li id="quote-unloading">`.
4. **보낸 뒤 화면에서 "이제 무엇을 하나"가 아래에 묻힘**(비평 65의 8위) → 번호 바로 아래 `#done-nothing-to-do`: **"The next step is ours: you get the quote by e-mail." / "Nästa steg är vårt: ni får offerten via e-post."**(개인은 "du får …").
5. **받침이 175 cm 사람 옆 바닥에 점처럼 보임**(비평 65의 9위) → 받침의 구성기는 "None" / "Ingen"이 눌린 채 열려 받침이 화면을 채움. 다른 품목은 그대로 "Man, 175 cm". 사람 단추 셋에 aria-pressed.
걷기에서 본 그 밖의 것(고치지 않음): 회사의 390 폭 주문 화면 5,858 px(비평의 추정으로 약 1,200 px을 줄일 수 있음: 큰 조직용 칸, 파일·승인 도구). 운임·운송 일수·받을 사람이 꼭 있어야 하는지는 YJ·운송사의 값.

바꾼 것
- 사이트(가): 위 1 ~ 5.
- 서비스의 폭(나): 고를 수 있는 것 **41 / 47 그대로**(새 선택지 없음, 있던 선택이 보이는 자리를 늘림). 품목 7종 그대로, 새 품목 검토 없음. PLAN 65차.
- 자동 연계(다): 하역 방식이 승인용 주문서와 견적서까지(되묻는 자리 둘을 닫음: 측정 없음). 조건 6 / 12, 관리자 개입 그대로. AUTOMATION 65차 절.
- 잠재 고객(라): **552 → 556곳**(가게·진열 120 → 124: Halmstad의 Steninge Glashytta·Perstorp 101·Mia's Inspiration och Inredning, Linköping의 Holms Magasin). 리서치의 5행 가운데 하나는 넣지 않음. **넷 모두 대표 경로 미확인, 자체 사이트 미열람.** Helsingborg·Kalmar 0곳. MARKETING 65차 절.
- 운영(마): 회계 프로그램 값의 2027 확인: Bokio·Fortnox·Spiris의 월 값 그대로, **Fortnox K2 제출 200 → 209 kr**, Bokio의 값은 "부가세 별도"로 확인. 요금제별 Peppol 포함 여부는 여전히 미확인. OPS 65차 절.
- 벤치마크: Luminati(영국): 고정 치수는 담기·맞춤은 문의, 맞춤 최소 £250, 휴무 중 주문의 처리 시작일을 날짜로. BENCHMARK 65차 절.
- 테스트 202개(+2: 견적서의 하역 줄, 조립 줄과 접는 줄의 말).

내린 판단(DIRECTION 표에 8줄): 조립 여부는 합계 옆 한 줄 / 마감 일괄은 닫힌 한 줄 / 하역 방식은 주문서·견적서까지 / 받침만 사람 없이 열림 / "받을 사람이 꼭 있어야 한다"는 적지 않음(운송사의 사실) / 합계 옆 날짜 칸과 가게 진입로는 그대로 / 비평 65의 1·7·4·10위는 66차로 / 가게 5행 가운데 4행.

### 검수 목록 (65차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2027-01-01에 잼. **자리는 문서 좌표이고, 쪽을 연 그대로의 상태**(줄의 "Details"나 접힌 묶음을 따로 열지 않음). 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-65.cjs`)
SHOP = `?order&items=riser.300.300.150.18.raw.domino*6~cube.400.400.400.18.birch.domino*2&buyer=organisation` (마감 id는 실제 값: `raw` 무마감, `birch` 투명 오일)
1. `SHOP`의 합계 아래 `#assembled-line`: "The pieces come assembled, ready to use. Flat-packed instead?" / "Möblerna är monterade och färdiga att använda. Platt paket i stället?". 자리: 1280에서 (64, 1785) 687 × 40, 390에서 (20, 1702) 350 × 59, 320에서 (20, 2037) 280 × 59.
2. `#assembled-goto`("Flat-packed instead?")를 누르면 `details.more-choices`가 열리고 초점이 `#packing-choices`의 첫 단추("Assembled" / "Monterade")에 감. 둘째 단추를 누르면 `#assembled-line`이 "Flat-packed is chosen: the quote says if that is possible and what is assembled on site." / "Platt paket är valt: offerten säger om det går och vad som monteras på plats."이고 `#assembled-goto`는 없음.
3. 접힌 묶음의 머리말(`details.more-choices .more-title`): "More choices: assembled or flat-packed, edges, cable opening, feet, load, matching, sample" / "Fler val: monterat eller platt paket, kanter, kabelöppning, fötter, belastning, matchning, ytprov".
4. `SHOP`(마감이 둘)에서 `#same-finish-fold`가 닫힌 채, 머리말 `#same-finish-summary`가 "Same finish on all pieces" / "Samma ytbehandling på alla möbler". 자리: 1280에서 (64, 1505) 687 × 32, 390에서 (20, 1366) 350 × 32, 320에서 (20, 1640) 280 × 32. 열어 `#same-finish-select`에서 Birch, clear oil을 고르고 `#same-finish-apply`를 누르면 접는 줄이 사라지고 "All pieces are now: Birch, clear oil. Put the finishes back" / "Alla möbler har nu: Björk, klar olja. Återställ ytbehandlingarna". `#same-finish-undo`를 누르면 접는 줄이 돌아옴.
5. `#order-sheet-send`로 받은 주문서(.html)에 "Unloaded at the street door (standard)" / "Lossas vid porten (standard)"와 "Assembled" / "Monterade". 반입의 둘째 단추(하역장)를 누르고 받으면 "Unloaded at your loading dock (standard)" / "Lossas vid er lastkaj (standard)". `#handover-collect`를 누르고 받으면 "Unloaded at" / "Lossas vid"가 없음.
6. 회사·이름·e-mail·주소를 채워 보내면 보낸 뒤 화면의 번호 문단 바로 아래 `#done-nothing-to-do`: "The next step is ours: you get the quote by e-mail." / "Nästa steg är vårt: ni får offerten via e-post." 자리: 1280에서 (64, 444) 632 × 20, 390에서 (20, 404) 350 × 20, 320에서 (20, 453) 280 × 40. `&buyer=private`의 스웨덴어는 "Nästa steg är vårt: du får offerten via e-post."
7. `?p=riser&w=300&d=300&h=150&t=18&f=raw`의 `.figure-pick`에서 "None" / "Ingen"이 눌린 상태(aria-pressed true)이고 사람이 보이지 않음. "Man, 175 cm"를 누르면 사람이 나옴. `?p=podium&w=400&d=400&h=1000&t=18&f=birch`에서는 "Man, 175 cm"가 눌린 상태.
8. `npm test` 202개 통과. 그 가운데 "session 65" 묶음(테스트 둘: 견적서의 `<li id="quote-unloading">`가 하역장·문 앞에 있고 수령에 없음 / 조립 줄과 접는 줄의 두 말). 견적서의 줄은 화면이 아니라 테스트로만 봄.
9. 화면 오류 0, 가로 넘침 0, 겹치는 id 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, 받침 구성기, `SHOP`(칸을 채운 뒤)과 보낸 뒤 화면.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 a6a2df8은 빌드로 검수(목록 9 / 9 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **a6a2df8**을 새 폴더에 복제·빌드해(테스트 202개, "session 65" 둘) 1280 영어·390 스웨덴어·320 영어로 봄: **목록 9 / 9 있음**, 자리 수치는 1·4·6번 모두 0 px 차이, 화면 오류 0, 가로 넘침 0, 겹치는 id 0. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. 8번(견적서의 하역 줄)은 테스트로만. 보고 전문 `docs/design/verify-65.md`.
- **위 목록의 글은 검수 뒤에 바뀐 것이 있음**(아래 고침 2·3: 검수가 본 a6a2df8에서는 1번이 "The pieces arrive assembled, ready to use." / "Möblerna kommer monterade, färdiga att använda.", 6번이 "You do not need to do anything until the quote arrives." / "Ni behöver inte göra något förrän offerten kommer."였고, 목록은 고친 뒤의 글로 적어 둠. 6번의 390 자리는 고친 뒤 350 × 20).
- 검수가 찾은 목록 밖 결함 다섯(높음 없음)과 한 것(**이 고침들은 독립 검수 없이 이 세션이 테스트 202개·빌드·`walk-65.cjs`로만 확인**. 배포가 없어 크레딧이 들지 않음):
  1. **중간** "Put the finishes back" 뒤에 초점이 BODY로 감(되돌리면 목록이 다시 닫힌 줄 안에 있음) → 초점이 `#same-finish-summary`로 감(세 폭에서 봄).
  2. **중간 ~ 낮음** 보낸 뒤 화면의 "You do not need to do anything …"가 같은 화면의 "keep a copy now", 빠듯한 날짜의 "Approve earlier, or change the request …"와 어긋날 수 있음 → 글을 **"The next step is ours: you get the quote by e-mail." / "Nästa steg är vårt: ni får offerten via e-post."**(개인은 "du får")로 바꿈.
  3. **낮음** 수령을 골라도 "The pieces arrive assembled" → **"The pieces come assembled, ready to use." / "Möblerna är monterade och färdiga att använda."**(배송·수령 어디에도 맞는 말).
  4. **낮음** 연 묶음이 머리말을 되풀이함("Same finish on all pieces" 아래 "Same finish on all pieces:") → 안의 글은 화면에서 숨기고 낭독기용 이름으로만 둠.
  5. **낮음** 납작 포장을 고른 뒤 합계 옆 줄에 되돌아가는 단추가 없음 → 그대로(접힌 묶음의 머리말이 "1 changed"를 보임. 66차에 볼 것).
- 검수가 목록 밖에서 정상으로 본 것: 닫힌 줄의 키보드 조작(초점, Enter, Tab), "Flat-packed instead?"의 초점, 네 하역 선택 모두의 주문서 줄과 수령의 없음, "Change in 3D"·품목 탭을 오갈 때의 사람 상태, 인쇄에서 새 조작이 숨는 것, 320 폭 스웨덴어의 넘침 0.
- 검수가 보지 못한 것: 배포 주소(보류 중), 실제 휴대폰·Safari·낭독기, 원어민 수준의 스웨덴어, 견적서의 줄을 화면으로, 실제 PDF 출력.

막힌 것(오류 문구)
- 첫 푸시 시험: "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again."(작업 폴더가 63차 커밋에 머물러 있었음. 권한 문제 아님, fetch 뒤 통과).
- 리서치(sonnet, 가게·벤치마크): 웹 호출 30 / 30. 열람 실패 6(perstorp101.se, miasinspiration.com/butik, atelje18.se, hbgcity.se의 세 쪽): `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}` 사이트가 거부한 것이 아니라 열람 권한 요청에 답이 없어 막힌 것(무인 실행). 새 4곳 모두 대표 경로 미확인. 벤치마크는 한 곳, 북유럽 업체 없음.
- 리서치(sonnet, 회계 프로그램): 웹 호출 15(한도 14를 1 넘김, 마지막 검색은 쓰지 않음). 열람 실패 없음. 모든 값은 도구 요약, 일부 저장본.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장은 원어민 검토 아님. 비평 65의 1·4·7·10위, 비평 63의 2위(참조 코드)·10위(Podium / plinth), 휴대폰 주문 화면의 길이, 답 쪽 요약의 가구 목록은 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (66차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 작업 폴더가 옛 커밋에 머물러 있을 수 있으니 fetch·ff부터. 검수 65가 남긴 것.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(열째 바퀴). 비평 65의 1위(큰 조직용 칸을 "For larger organisations and special cases (all optional)" / "För större organisationer och särskilda fall (allt valfritt)" 한 묶음으로: 참조·PO, 사본, 문 폭, 제작 시간, 견적 기한, 다시 운반. 묶음의 머리말에 바뀐 수를 보일 것)와 7위(파일·승인 도구 접기)로 390 폭 5,858 px을 줄임. 4위(첫 화면 03 단계), 10위(예시 값의 부가세 기준).
- 자동 연계: 답 쪽 요약의 가구 목록과 프로젝트 이름. 연말·공휴일에 들어온 요청을 언제부터 다루는지 날짜로(Luminati).
- 잠재 고객: P-553 ~ P-556의 대표 경로 확인(휴대전화뿐이면 뺌). 가게·진열의 Helsingborg·Kalmar는 다시(관광 안내의 shopping 목록으로).
- 벤치마크: 북유럽의 소매 진열 업체는 세 번 찾지 못함: 독일어권으로 넓힘.
- 운영: 다음 항목은 보험(제품 책임) 값의 공개 예.

## 2026-12-31 18:52 UTC (64차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 63차 항목의 "다음에 볼 것"과 검수 63이 남긴 것. **푸시 권한 통과**(`git push origin main` → "Everything up-to-date", 작업 폴더는 ba69314). 프로젝트 문서의 갱신 시각(12-31 13:10 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건(`-lt 20270201`) 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(198 → 200개). 메일 0통.

평가(63차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 63차의 판단은 모두 유지, 하나는 마무리("좌대 대여를 스웨덴어로 한 번 더 찾고 없으면 닫음" → 닫음). 독립 검수를 받지 않았던 63차의 마지막 고침(9d02273)을 이 세션이 지금 빌드에서 `walk-63b.cjs`로 다시 봄(1280 영어·390 스웨덴어): 일곱 모두 적은 대로(높이 칸이 줄을 지우거나 나누면 닫힘, 안내가 새 줄 안에 있고 스크롤 1522 → 1522, "invoice address" / "fakturaadress", 동의 상자·틀린 e-mail이 남은 칸에 셈해짐, Escape), 넘침 0, 오류 0.

걸어 본 가상 고객: **상업 갤러리 운영자**(열째 바퀴. 조각전을 위해 포디움 400 × 400 × 1100 투명 오일 셋과 벤치 1500 × 400 × 450 하나, 회사, 하역장이 있는 건물로 배송. 첫 화면 → 구성기 → 주문 → 반입 고르기 → 높이가 다른 좌대를 더해 보려다 그만둠 → 회사·주소 → 보내기. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0). opus 비평은 받지 않음(판단: 비평 63의 남은 것이 먼저). 스크립트 `docs/design/walk-64.cjs`, 화면 `docs/design/order64-1280-en.png`, `order64-390-sv.png`. 찾은 막힘과 고친 것:
1. **하역장이 있는데 고를 곳이 없음**(비평 63의 4위. "To the street door or loading dock (standard)" 한 단추라 운송을 예약할 때 되물어야 함) → 반입 선택지가 넷: **"To the street door (standard)" / "To our loading dock (standard)"** / "Carried indoors, ground floor" / "Carried indoors, stairs or lift"(스웨덴어 "Till porten (standard)" / "Till vår lastkaj (standard)" / …). 하역장은 문 앞과 같은 표준(값 포함, 견적의 물음이 아님, 반입 설명 칸 없음). 보낸 뒤 화면·사본에 "Unloaded at your loading dock (standard)" / "Lossas vid er lastkaj (standard)", 접수 필드 `deliveryAccess`가 "loading dock (standard)", 기록의 `access`가 `dock`, 링크가 `c=access.dock`, 작업 지시서에 "UNLOADING: the customer has a loading dock. Say so in the carrier booking."
2. **넷째 단추가 혼자 한 줄을 차지함**(1280 폭에서 셋 + 하나) → `#access-choices`를 두 줄 두 칸으로(1280에서 388 × 110), 휴대폰은 한 줄씩.
3. **높이를 605로 치면 말없이 610이 담김**(검수 63의 남은 낮음) → 안내가 "Adjusted to 610 mm, the nearest height we make: 4 400 kr each." / "Justerat till 610 mm, närmaste höjd vi tillverkar: 4 400 kr per styck." 범위 밖(5 → 300)도 같은 말. 맞춘 값이 그 줄의 높이면 "Adjusted to 1100 mm, the nearest height we make. That is the height this line already has."(단추는 꺼진 채).
4. **"설치를 시작하는 날"을 적을 곳이 접힌 머리말에서 보이지 않음**(비평 63의 5위) → 접힌 묶음의 머리말이 "Day the installation starts (latest delivery day), or delivery on an exact day" / "Dag då installationen börjar (sista leveransdag), eller leverans en exakt dag". 안의 칸 이름은 그대로.
걷기에서 본 그 밖의 것(고치지 않음): 회사의 390 폭 주문 화면이 6,407 px(320 폭 7,143 px). 운임·운송 일수는 여전히 견적에서(YJ의 값). 포디움 셋 + 벤치 하나 = 21 900 kr(부가세 별도, 운임 전).

바꾼 것
- 사이트(가): 위 1 ~ 4.
- 서비스의 폭(나): 고를 수 있는 것 **40 / 46 → 41 / 47**(하역장). 품목 7종 그대로. **좌대 대여는 닫음**(스웨덴어 검색 두 번에 북유럽의 대여 업체·값 없음). PLAN 9절 64차.
- 자동 연계(다): 하역 방식이 작업 지시서의 "UNLOADING" 줄과 접수 필드로 감(운송 예약 때 되묻는 한 번을 줄임: 측정 없음). 조건 6 / 12 그대로. AUTOMATION 64차 절.
- 잠재 고객(라): **550 → 552곳**(대학·학생 89 → 91: Södertälje의 Hagabergs folkhögskola 조소 과정, Tjörn의 Billströmska folkhögskolan). 리서치의 6행 가운데 넷은 넣지 않음(검색 제목만 봄, 적합도 1 ~ 2). 둘 다 대표 경로 미확인, 2027 봄 날짜 미확인. MARKETING 64차 절.
- 운영(마): **관람객이 앉는 벤치의 표준은 SS-EN 16139:2025**(2025-08-06 승인, 2013판 대체: sis.se 본문, 도구 요약). 조달 기준은 공인 시험 성적서·Möbelfakta 등을 증빙으로 받음(읽은 쪽은 유치원용 묶음). 법적 의무라는 출처는 보지 못함. 사이트에는 표준 번호·하중 수치를 적지 않음. OPS 64차 절.
- 벤치마크: 스웨덴어 대여 검색에서 연 둘(FINN.no의 광고, 프랑스의 LYRA EVENTS): 쓸 것 없음. BENCHMARK 64차 절.
- 테스트 200개(+2: 하역장, 맞춘 높이의 말).

내린 판단(DIRECTION 표에 7줄): 하역장은 넷째 선택지이고 값은 "포함", 옛 `kerb`는 "문 앞"으로 읽음 / 맞춘 높이는 막지 않고 말함 / 링크 주문을 새로 고치면 상자가 사라지는 것은 그대로 / 같은 높이의 줄이 둘인 것도 그대로 / 날짜 묶음은 머리말만 바꿈 / 좌대 대여는 닫음, 41 / 47 / 리서치의 6행 가운데 2행만, opus 비평은 건너뜀.

### 검수 목록 (64차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2026-12-31에 잼. **자리는 문서 좌표**. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-64.cjs`)
GAL = `?order&items=podium.400.400.1100.18.oil.domino*3~bench.1500.400.450.24.oil.domino*1&buyer=organisation`
1. `GAL`의 "How far should the carrier bring the pieces?" 아래 `#access-choices`에 단추 넷, 첫째가 눌린 상태: "To the street door (standard)" / "To our loading dock (standard)" / "Carried indoors, ground floor" / "Carried indoors, stairs or lift". 스웨덴어 "Till porten (standard)" / "Till vår lastkaj (standard)" / "Inbärning, markplan" / "Inbärning via trappa eller hiss". 자리: 1280에서 (854, 1549) 388 × 110(두 줄 두 칸), 390에서 (20, 4215) 350 × 162(한 줄씩), 320에서 (20, 4838) 280 × 162.
2. 둘째 단추를 누르면 aria-pressed true, 바로 아래 글이 "Standard for pallet freight, no extra charge: the driver unloads at your loading dock, and the carrier is told there is one. You move the pieces in from there." / "Standard för pallgods, utan tillägg: chauffören lossar vid er lastkaj, och transportören får veta att det finns en. Därifrån tar ni in möblerna själva." `#access-details`(반입 설명 칸)는 없음. 셋째 단추를 누르면 `#access-details`가 나옴.
3. 하역장을 고르고 회사·이름·e-mail·주소를 채워 보내면 보낸 뒤 화면의 목록에 "Unloaded at your loading dock (standard)" / "Lossas vid er lastkaj (standard)". 가로챈 POST의 `deliveryAccess`가 "loading dock (standard)"이고 기록(JSON)의 `"access"`가 `dock`.
4. `GAL` 뒤에 `&c=access.dock`을 붙여 열면 둘째 단추가 눌린 상태.
5. 첫 줄의 `#height-add-1`을 눌러 높이 칸에 605를 적으면 `#height-hint-1`이 "300 to 1200 mm, in 10 mm steps. Adjusted to 610 mm, the nearest height we make: 4 400 kr each." / "300 till 1200 mm, i steg om 10 mm. Justerat till 610 mm, närmaste höjd vi tillverkar: 4 400 kr per styck." 5를 적으면 "… Adjusted to 300 mm, the nearest height we make: 3 750 kr each." 1104를 적으면 "… Adjusted to 1100 mm, the nearest height we make. That is the height this line already has."이고 `#height-do-1`은 꺼져 있음. 600을 적으면 예전처럼 "… 600 mm high: 4 350 kr each."
6. "When do you need it?" 아래 접힌 묶음의 머리말이 "Day the installation starts (latest delivery day), or delivery on an exact day" / "Dag då installationen börjar (sista leveransdag), eller leverans en exakt dag".
7. `npm test` 200개 통과. 그 가운데 "session 64" 묶음(테스트 둘).
8. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, 구성기(`?p=podium&w=400&d=400&h=1100&t=18&f=oil`), `GAL`(칸을 채운 뒤)과 보낸 뒤 화면.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 667ad3e는 빌드로 검수(목록 8 / 8 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **667ad3e**를 새 폴더에 복제·빌드해(테스트 200개, "session 64" 둘) 1280 영어·390 스웨덴어·320 영어로 봄: **목록 8 / 8 있음**, 화면 오류 0, 가로 넘침 0, 겹치는 id 0. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. 보고 전문 `docs/design/verify-64.md`.
- 자리의 차이: 크기와 x는 같고 1280의 (854, 1549)도 같음. **390의 y 4215와 320의 y 4838은 줄의 "Details"를 모두 연 상태의 값**(처음 연 상태에서는 390이 (20, 3719), 320이 (20, 4256)): 목록에 그 조건을 적지 않은 것은 이 세션의 빠뜨림. 목록의 `GAL`에 적은 마감 `oil`은 실제 id가 아니라 `birch`(투명 오일)로 읽힘(값·화면은 같음). 6번의 묶음은 1280에서는 처음부터 펼쳐져 있음.
- 검수가 찾은 목록 밖 결함 둘(높음·중간 없음): **낮음** 옛 기록·손대지 않은 기본값의 `kerb`로 만든 작업 지시서가 "the customer did not choose a loading dock"라고 단정함 → "- UNLOADING: at the street door, the standard choice (no loading dock stated). Say so in the carrier booking."로 고쳐 다시 푸시(배포가 없어 크레딧이 들지 않음. **이 한 줄의 고침은 독립 검수 없이 이 세션이 테스트 200개와 빌드로만 확인**) / **낮음** 승인용 주문서(`#done-sheet-top`)와 견적서에 하역 방식이 글로 없음(요청 사본 .txt와 보낸 뒤 화면에는 있음) → 65차로.
- 검수가 목록 밖에서 정상으로 본 것: 반입 단추의 키보드 조작과 aria-pressed, 배송 → 수령 → 배송과 새로 고침에서 하역장 유지, 복사 링크·보낸 뒤 링크의 `access.dock`, `?internal` 작업 지시서의 UNLOADING 줄(수령에는 없음).
- 검수가 보지 못한 것: 배포 주소(보류 중이라 바뀐 것이 없음), 실제 휴대폰·Safari·Firefox·낭독기, 원어민 수준의 스웨덴어, 내부 화면에 기록을 붙여 넣는 조작(함수로만 확인).

막힌 것(오류 문구)
- 리서치(sonnet): 웹 호출 30 / 30(잠재 고객에 약 22, 대여 3, 표준 5). 열람 실패 1: vastsverige.com의 Billströmska 행사 쪽 "Not fetched: … failed at its site (client_error), and nothing of the page was retrieved." 새 6곳 가운데 본문을 읽은 것은 둘, 대표 경로 확인 0, 2027 봄 날짜 0. 스웨덴의 좌대 대여 값 없음. 표준은 sis.se의 소개 쪽과 조달 기관의 한 쪽만(표준 원문은 유료, 제품안전규정 본문 미열람, RISE의 값 미확인).
- 이 세션의 한계: opus 비평 없음. 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장은 원어민 검토 아님. 비평 63의 2위(참조 코드), 7위의 나머지(보내기 위의 요약), 8위(마감 일괄을 접기), 9위, 10위(Podium / plinth), 휴대폰 주문 화면의 길이, 비평 61의 10위는 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (65차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 검수 64가 남긴 것: 승인용 주문서와 견적서에 하역 방식 한 줄, 독립 검수 없는 작업 지시서의 한 줄. 검수 목록에는 줄을 펼쳤는지와 실제 마감 id를 적을 것.
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(열째 바퀴). opus 비평을 받음. 비평 63의 남은 것: 보내기 위의 요약(7위), 마감 일괄 바꾸기를 닫힌 묶음으로(8위), 참조 코드(2위), Podium / plinth(10위: 판단부터). 휴대폰 주문 화면 줄이기(회사 390 폭 6,407 px).
- 자동 연계: 답 쪽 요약의 가구 목록과 프로젝트 이름(링크의 꼴).
- 잠재 고객: 가게·진열의 Helsingborg·Halmstad·Kalmar·Linköping. 대학·학생은 검색으로 거의 나오지 않음(당분간 쉼).
- 벤치마크: 소매 진열 업체 한 곳의 주문 흐름. 대여는 닫음.
- 운영: 벤치의 표준은 원문·시험 기관 없이는 멈춤. 다음 항목: 회계 프로그램 값의 2027 갱신.

## 2026-12-31 12:52 UTC (63차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 62차 항목의 "다음에 볼 것"과 검수 62가 남긴 것. **푸시 권한 통과**(`git push origin main` → 작업 폴더가 fd6bf5f에 머물러 처음에는 "hint: … use 'git pull' before pushing again": 뒤처진 폴더. `git fetch` 뒤 72474fc로 빨리 감고 "Everything up-to-date"). 프로젝트 문서의 갱신 시각이 저장소 data.json(12-31 07:08 UTC)과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건(`-lt 20270201`) 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치는 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(196 → 198개). 메일 0통.

평가(62차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 62차의 판단은 모두 유지. 독립 검수를 받지 않았던 62차의 마지막 고침(d912907)을 이 세션이 화면에서 봄(390 스웨덴어, 개인·수령, 라벨 Åsa): 메시지가 "… 11 875 kr inkl. moms, ingen frakt (hämtas nära Malmö)."와 "vi hämtar nära Malmö, så ingen frakt tillkommer"이고 3D 모델의 그룹이 `g Asa_line1, g Bank_line2`(맞음).

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(열째 바퀴. 전시 디자이너인 동료가 보낸 링크로 9점짜리 주문을 엶: 포디움 400 × 400 × 1000 넷(P-01), 600 × 600 × 800 둘(P-05), 300 × 300 × 1200 하나(P-07), 벤치 1500 × 400 × 450 둘. 흰 스테인·투명 오일, 기관, 배송. 가구를 확인 → 높이가 다른 좌대 하나를 더함 → 기관 정보·전자청구서 → 주소 → 보내기. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0). **opus 비평을 받음**(`docs/design/critique-63.md`: 막힘 열 가지). 스크립트 `docs/design/walk-63.cjs`, 화면 `docs/design/order63-1280-en.png`, `order63-390-sv.png`. 찾은 막힘과 고친 것:
1. **높이가 다른 좌대 하나를 더하려면 처음부터 다시 구성해야 함**(비평 61의 8위, 비평 63의 6위. 줄의 "Change in 3D"는 그 줄을 바꿀 뿐이고, "Add another piece"는 기본 치수에서 시작) → 줄마다 **"+ Same piece in another height" / "+ Samma möbel i en annan höjd"**(`#height-add-N`): 높이 칸이 그 자리에서 열리고(범위와 "600 mm high: 4 500 kr each."), "Add as a new line"을 누르면 바로 아래에 한 점짜리 새 줄. 폭·깊이·두께·마감은 그대로, 라벨은 옮기지 않음. Enter로 더하고 Escape로 닫음.
2. **링크로 연 주문이 "무엇이 이미 정해졌고 무엇을 채워야 하는지"를 말하지 않음**(비평 61의 2위, 비평 63의 7위) → 맨 위 안내 아래에 `#link-status`: "Came with the link: 9 pieces on 4 lines, 3 of the lines labelled." / "Left for you to fill in: company or organisation, contact name, e-mail, delivery address."(낱말마다 그 칸으로 가는 단추. 칸을 채우면 줄어들고 다 채우면 "Nothing required is missing. Check the choices, then send."). 빈 칸은 양식의 필수 칸에서 읽음(양식과 어긋날 수 없음).
3. **공공 기관인데 청구 방식의 기본이 "PDF by email"**(비평 63의 1위. 안내 문장은 "choose E-invoice (Peppol)"이라 말만 함. 기관 번호가 2로 시작하면 바꿔 주는 것은 48차에 있었으나 번호를 적기 전에는 아무 일도 없음) → 안내 옆에 **"Switch to e-invoice (Peppol)" / "Byt till e-faktura (Peppol)"**(`#public-sector-peppol`): 한 번 누르면 Peppol이 골라지고 초점이 그 단추로 감.
4. **네 점짜리 줄의 라벨 "P-01"이 P-01 ~ P-04인지 넷 다 P-01인지 모름**(비평 63의 3위) → 라벨 칸 아래에 "All 4 pieces on this line carry the mark P-01." / "Alla 4 möbler på raden får märkningen P-01."(`#mark-all-N`. 한 점짜리 줄에는 없음). 번호를 따로 주는 "Give each piece its own number"는 그대로 바로 아래.
걷기에서 본 그 밖의 것(고치지 않음): 기관의 390 폭 주문 화면이 6,761 px(줄 넷의 묶음이 3,100 px). 하역장이 "street door or loading dock" 한 단추(비평 4위). 날짜 칸에 "설치일"이라는 말이 없음(비평 5위). 운임·운송 일수는 여전히 견적에서(YJ의 값).

바꾼 것
- 사이트(가): 위 1 ~ 4.
- 서비스의 폭(나): 고를 수 있는 것 **40 / 46 그대로**(높이 더하기는 조작이지 선택 사양이 아님: 판단). 품목 7종 그대로. **좌대 대여는 계속 두지 않음**: 벤치마크(Event Prop Hire)의 값이 점당 £20 ~ 85(부가세 별도, 1 ~ 3일)이고 운송·보증금·파손은 공개하지 않음 → 24차의 셈을 바꿀 새 값이 없음. PLAN 9절 63차.
- 자동 연계(다): 따로 다루지 않음. 링크 상자가 구매 담당이 빠뜨린 필수 칸을 보내기 전에 말하고, 공공 기관의 청구 방식이 한 번에 맞음(PDF로 보낸 청구서가 되돌아오는 한 번을 줄임: 측정 없음). 조건 6 / 12 그대로. AUTOMATION 63차 절.
- 잠재 고객(라): **545 → 550곳**(가게·진열 115 → 120: Visby의 Kvinnfolki, Svenljunga의 Slöjdhuset 49, Örebro의 ZilverZmen, Växjö의 Studio Frydh와 Växjö keramikcenter). 리서치가 낸 8행 가운데 셋(Artea, Yllet Inredning, Munkvalvet)은 넣지 않음(적합도 2이고 대표 경로·주소 미확인). 다섯 가운데 대표 메일이 확인된 곳은 하나(Slöjdhuset 49). KKV Bohuslän·KKV Nordvästra Skåne의 자체 사이트는 검색에 나오지 않음(미확인 그대로). MARKETING 63차 절.
- 운영(마): **새 제조물책임법 (2026:1969)에 옛 공제 3 500 kr이 없음**(lawline.se에 실린 전문에 "3 500", "självrisk", "avräknas"가 없음: 비공식 게재본, 도구 요약. 공식 SFS PDF와 위원회 보고서는 미대조). 50차의 "법안 기준, 추정"을 "공포본의 비공식 게재본에서 확인"으로 올림. OPS 63차 절.
- 벤치마크: **Event Prop Hire(영국, 좌대 대여, 24차에 본 곳의 대여 쪽 둘)**: 값은 공개, "Price for 1-3 days dry hire.", 수량을 넣고 "Add to Quote". 지정한 후보 셋은 검색에 나오지 않아 열지 않음. BENCHMARK 63차 절.
- 테스트 198개(+2: 높이가 다른 줄 더하기, 기술자의 말).

내린 판단(DIRECTION 표에 7줄): 높이 더하기는 바로 아래의 한 점짜리 새 줄이고 라벨은 옮기지 않음 / 링크 상자의 "온 것"은 링크가 실은 그대로(뒤에 더한 줄을 세지 않음), "남은 것"은 양식의 필수 칸에서 읽음 / 공공 부문은 셋째 구매자 유형이 아니라 단추 하나 / 여러 점짜리 줄의 라벨은 자동으로 번호를 매기지 않고 한 줄로 말함 / 좌대 대여는 계속 두지 않음 / 리서치의 8행 가운데 5행만 / 비평 63의 2·4·5·7·8·9·10위는 64차부터.

### 검수 목록 (63차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2026-12-31에 잼. **자리는 문서 좌표**(`getBoundingClientRect()`의 left·top에 scrollX·scrollY를 더함. 검수 62의 요청)이고, 줄의 "Details" / "Detaljer och ritning"(`#line-more-N`)을 모두 연 상태. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-63.cjs`)
HALL = `?order&items=podium.400.400.1000.18.white.domino*4*P-01~podium.600.600.800.18.white.domino*2*P-05~podium.300.300.1200.18.white.domino*1*P-07~bench.1500.400.450.24.oil.domino*2&buyer=organisation`
1. `HALL`을 열면 "This order was opened from a link. …" 아래에 `#link-status`(1280에서 (64, 266) 687 × 61, 390에서 (20, 263) 350 × 120, 320에서 (20, 288) 280 × 139): `#link-came` "Came with the link: 9 pieces on 4 lines, 3 of the lines labelled." / "Följde med länken: 9 möbler på 4 rader, 3 av raderna märkta." 그리고 `#link-left` "Left for you to fill in: company or organisation, contact name, e-mail, delivery address." / "Kvar för er att fylla i: företag eller organisation, kontaktperson, e-post, leveransadress."
2. 1번의 `#link-left` 안의 낱말은 단추: 누르면 그 칸에 초점. `organisation`·`name`을 채우면 줄이 "… e-mail, delivery address."로 줄고, `email`·`deliveryAddress`까지 채우면 "Nothing required is missing. Check the choices, then send." / "Inget obligatoriskt saknas. Kontrollera valen och skicka sedan."
3. `HALL`의 첫 줄(4점, 라벨 P-01)의 라벨 칸 아래에 `#mark-all-1` "All 4 pieces on this line carry the mark P-01." / "Alla 4 möbler på raden får märkningen P-01."(1280에서 (208, 579) 420 × 15, 390에서 (106, 638) 264 × 15). 셋째 줄(한 점, P-07)에는 `#mark-all-3`이 없음.
4. 줄마다 `#height-add-N` "+ Same piece in another height" / "+ Samma möbel i en annan höjd"(첫 줄: 1280에서 (208, 654) 206 × 40, 390에서 (106, 713) 212 × 40, 320에서 (106, 845) 194 × 46).
5. `#height-add-1`을 누르면 `#height-form-1`이 열리고 초점이 `#height-input-1`, 안내 `#height-hint-1` "300 to 1200 mm, in 10 mm steps." / "300 till 1200 mm, i steg om 10 mm.", `#height-do-1`("Add as a new line" / "Lägg till som ny rad")은 꺼져 있음. 1000을 적으면 "… That is the height this line already has." / "… Den höjden har raden redan."(단추는 꺼진 채), 600을 적으면 "… 600 mm high: 4 500 kr each." / "… 600 mm hög: 4 500 kr per styck."
6. 5번에서 `#height-do-1`을 누르면 둘째 줄이 "400 × 400 × 600 mm", 수량 1인 새 줄이 되고(줄 다섯: 1000 q4, 600 q1, 800 q2, 1200 q1, 벤치 q2), `#height-added` "Line added below: 1 × Podium 400 × 400 × 600." / "Raden lades till nedanför: 1 × Podium 400 × 400 × 600."에 초점, 라벨은 `mark-1`=P-01, `mark-3`=P-05, `mark-4`=P-07(새 줄에는 라벨 없음), `#link-came`은 여전히 "9 pieces on 4 lines".
7. 높이 칸에서 Escape를 누르면 칸이 닫히고 초점이 `#height-add-N`으로 돌아감. 20000을 적으면 안내가 "… 1200 mm high: 7 450 kr each."(600 × 600 줄에서: 범위의 끝으로 맞춤)이고 Enter로 "Line added below: 1 × Podium 600 × 600 × 1200."
8. `HALL`의 "How do you want the invoice?" 아래 `#public-hint`가 "PDF by email suits most small companies. Public sector (municipality, region, state): a PDF is normally not accepted." / "PDF via e-post passar de flesta mindre företag. Offentlig sektor (kommun, region, stat): PDF godtas normalt inte."이고 그 옆에 `#public-sector-peppol` "Switch to e-invoice (Peppol)" / "Byt till e-faktura (Peppol)"(줄을 더하지 않은 `HALL`에서 1280은 (854, 562) 160 × 40, 390은 (20, 4257) 142 × 40). 누르면 `#invoice-peppol`이 눌린 상태(aria-pressed true)이고 초점이 거기로, 단추는 사라지고, `#link-left`에 "organisation number" / "organisationsnummer"가 더해짐.
9. `npm test` 198개 통과. 그 가운데 "session 63" 묶음(테스트 둘).
10. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 `HALL`(줄을 더하고 칸을 채운 뒤)과 보낸 뒤 화면. 링크가 아닌 주문(구성기에서 "Add to order"로 담은 것)에는 `#link-status`가 없고 `#height-add-1`은 있음.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 e6af43f는 빌드로 검수(목록 10 / 10 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **e6af43f**를 새 폴더에 복제·빌드해(테스트 198개, "session 63" 둘) 1280 영어·390 스웨덴어, 10번은 320 영어로도 봄: **목록 10 / 10 있음**, 잰 자리가 목록의 수치와 같음, 화면 오류 0, 가로 넘침 0, 겹치는 id 0. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. 보고 전문 `docs/design/verify-63.md`.
- 검수가 찾은 목록 밖 결함 아홉 가운데 일곱을 고쳐 다시 푸시(**9d02273**. 배포가 없어 크레딧이 들지 않음): **높음** 높이 칸을 연 채 위의 줄을 지우거나 나누면 칸이 다른 가구로 옮겨 가 엉뚱한 가구가 더해짐 → 칸은 열렸을 때의 줄 목록에 묶여, 줄이 지워지거나 나뉘면 닫힘(되살리면 제 줄에 다시 열림) / **중간** 남은 칸에 내부 이름 "invoiceAddress" → "invoice address" / "fakturaadress"(청구 방식의 받는 곳도 이름을 줌) / **중간** 개인이 동의 상자를 체크해도 남은 칸이 그대로 → 체크·해제 즉시 바뀜 / **중간** 아래쪽 줄에서 더하면 화면이 맨 위로 튐 → "Line added below …"가 새 줄 안에 나오고 스크롤이 그대로(1280에서 1522 → 1522) / **낮음** 그 안내가 낡은 채 남고 인쇄에 나옴 → 새 줄이 사라지면 함께 사라지고 `no-print` / **낮음** e-mail에 "bad"를 적어도 "Nothing required is missing" → 브라우저가 틀렸다고 보는 칸은 남은 것으로 셈 / **낮음** Escape가 높이 칸에서만 됨 → 묶음의 어느 단추에서나 닫힘. **이 고침(9d02273)은 독립 검수를 받지 않고 이 세션이 1280 영어·390 스웨덴어에서 잼**(`docs/design/walk-63b.cjs`: 일곱 모두 재현되지 않음, 테스트 198개, 넘침 0, 오류 0. 목록의 걷기 `walk-63.cjs`도 세 폭에서 다시 통과). 64차가 한 번 봄. 목록의 6번은 이제 `#height-added`가 줄 목록 위가 아니라 **새 줄(둘째 줄) 안**에 있음(글자는 같음).
- **남은 것(낮음)**: 범위 밖의 높이(-500, 0, 5)가 말없이 범위의 끝으로, 605가 610으로 맞춰짐(안내는 맞춘 높이와 값을 말하지만 "맞췄다"고는 말하지 않음). 1001은 "이미 그 높이"라고 함. 같은 높이를 두 번 더하면 같은 줄이 둘. 휴대폰에서 라벨 없는 줄의 높이 단추는 "Details"를 열어야 보임. 링크 주문을 새로 고치면 `#link-status`가 사라짐(주소에서 items가 지워지는 28차의 동작: 판단은 64차).
- 검수가 보지 못한 것: 배포 주소의 화면(보류 중이라 바뀐 것이 없음), 실제 휴대폰·Safari·Firefox·낭독기, 종이 인쇄, 40줄 넘는 주문의 경고.

막힌 것(오류 문구)
- 리서치(sonnet): 웹 호출 30 / 30(잠재 고객에 25를 써 벤치마크 3, 법 2). 오류로 실패한 열람 0. **벤치마크의 지정 후보 셋은 검색 결과에 나오지 않아 열지 않음**, 스웨덴의 대여 업체는 검색하지 못함. 대여의 운송·보증금·파손·최소 주문·하중은 미확인. 새 5곳은 모두 열람 도구의 요약이고 둘은 제3자 안내 쪽만, 대표 메일 확인은 하나. Helsingborg·Halmstad·Kalmar·Linköping·Borås 시내·Ystad에서는 새 가게를 확인하지 못함. KKV 두 곳의 자체 사이트 미확인. 법은 비공식 게재본(lawline.se)만.
- 이 세션의 한계: opus 비평은 고치기 전의 캡처만 봄(숨은 묶음, 보낸 뒤 화면은 보지 않음). 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장은 원어민 검토 아님. 자동 연계(다)는 따로 다루지 않음. 비평 63의 2위(참조 코드와 PO 번호), 4위(하역장), 5위(설치일), 7위의 나머지(보내기 위의 요약), 8위(마감 일괄을 접기), 9위(물을 곳의 말의 자리), 10위(Podium / plinth), 휴대폰 주문 화면의 길이(6,761 px), 비평 61의 10위(전체 도면의 글자 크기)는 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (64차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 검수 63이 남긴 것(아래 검수 결과).
- 사이트: 가상 고객은 **상업 갤러리 운영자**(열째 바퀴). 비평 63의 남은 것을 순위대로: 하역장을 제 선택지로(4위: 링크의 `c=`와 작업 지시서에 걸림), "Installation starts"가 앞에 오는 날짜 묶음(5위), 보내기 위의 요약(7위), 마감 일괄 바꾸기를 닫힌 묶음으로(8위), 참조 코드(2위), Podium / plinth(10위: 판단부터). 휴대폰 주문 화면 줄이기(비평의 목록: 줄 접기, 더하기 링크 일곱을 하나로, 파일 줄을 보내기 아래로).
- 벤치마크: 스웨덴어 "hyra podium / piedestal" 검색 한 번(북유럽의 대여 값이 나오면 대여 ROI를 다시 셈. 나오지 않으면 대여는 닫음).
- 자동 연계: 답 쪽 요약의 가구 목록과 프로젝트 이름(링크의 꼴). 운송 일수가 오면 날짜 판정의 예 / 아니오.
- 잠재 고객: 다음 세그먼트는 스웨덴의 대학·학생(89곳). 가게·진열은 Helsingborg·Halmstad·Kalmar·Linköping을 한 번 더. 새 5곳 가운데 대표 경로가 없는 넷의 자체 사이트.
- 운영: 새 법의 공제는 닫음(공식 PDF 대조는 보험 견적 때 사람이). 다음 항목: 벤치에 적용되는 가구 표준(49차부터 넘어옴).

## 2026-12-31 06:52 UTC (62차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 61차 항목의 "다음에 볼 것"과 검수 61이 남긴 것. **푸시 권한 통과**(`git push origin main` → 작업 폴더가 분리된 HEAD(fd6bf5f 무렵)에 머물러 처음에는 "hint: … use 'git pull' before pushing again": 뒤처진 폴더. main을 c288d88로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-31 01:16 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치는 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(194 → 196개). 메일 0통. (예약 알림의 "7:52am"은 현지 시각이고 셸의 UTC 시계로는 06:52.)

평가(61차, 합계 21): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 5. 상세는 `docs/SESSIONS.md`. 61차의 판단은 모두 유지. 독립 검수를 받지 않았던 61차의 마지막 고침(9654a91)을 이 세션이 화면에서 봄: 개막일만 적은 배송의 판정 밑에 "Copy this answer" / "Kopiera svaret"가 있고(390 스웨덴어·1280 영어), 지운 줄의 되살리기와 링크의 번호가 그대로 됨(맞음).

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(아홉째 바퀴. 같은 반 셋이 함께 주문: 포디움 300 × 300 × 900 하나(Anna), 400 × 400 × 1000 둘(Bo + Cia), 모두 무마감, 개인으로, 개막 2027-05-20, 말뫼 근처 수령. 첫 화면 → "Students" → 가장 싼 포디움 → 주문 → 줄마다 이름 → 반 친구에게 넘김 → 보내기 → 보낸 뒤. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0). opus 비평은 받지 않음(비평 61·60의 남은 것이 일감으로 충분: 판단). 스크립트 `docs/design/walk-62.cjs`, 화면 `docs/design/sent62-1280-en.png`, `sent62-390-sv.png`. 찾은 막힘과 고친 것:
1. **반 친구에게 링크만 가고, 누가 얼마를 내는지는 따로 적어 보내야 함**(비평 61의 3위 = 학생의 막힘. 첫 화면은 "Share the order link so each person can check their line … one freight line to split"이라 했지만 링크에는 말도 값도 없음) → 넘기기 묶음에 **"Copy a message with the link" / "Kopiera ett meddelande med länken"**(`#order-link-message`): 가구 수와 합계, 줄마다 이름·치수·마감·값(12줄까지, 넘으면 "… and N more lines in the link."), 남은 일, 맨 끝에 링크. 개인이면 "Our Sockel order so far: 3 pieces, 16 937,50 kr incl. VAT, before freight. … Nothing is ordered yet. One of us sends the request for a quote and gets the invoice; freight is one line in the quote, to split.", 회사·기관이면 "Sockel order for <프로젝트>: 3 pieces, 13 550 kr excl. VAT, before freight. … Left to do: contact and invoice details, the delivery address, then \"Send request for a quote\". …". 첫 화면의 학생 묶음과 "Ordering together"의 글도 이 단추를 가리킴.
2. **학생 할인이 있는지 화면이 말하지 않음**(값이 걸림돌인 고객이 가장 먼저 메일로 물을 것) → 첫 화면 학생 묶음에 "There is no student discount: the price is the same for everyone. What lowers it is unfinished birch, a smaller plinth, and collecting it yourself." / "Det finns ingen studentrabatt: …"(판단: 할인 없음. S-01의 적자 5,460 kr이 할인 20 %였음).
3. **주문 전체의 3D 파일이 없음**(비평 61의 5위. 구성기에서는 가구 하나씩만 받음) → "More files" 안에 **"All pieces as one 3D model (OBJ)" / "Alla möbler som en 3D-modell (OBJ)"**(`#order-obj`, 파일 `sockel-order.obj`): 줄 순서대로 X 방향 한 줄, 300 mm 간격, 수량만큼 그리고, 가구마다 그룹(`g Anna_line1`, `g Bo_Cia_line2_1` …: 고객의 이름·번호가 그룹 이름). mm, 형상만.
4. 검수 61의 남은 낮음 둘: "Line removed: P-04: 1 × …"의 쌍점 둘 → "Line removed: P-04, 1 × Podium …" / 줄을 되살리면 열려 있던 빈 라벨 칸이 다른 줄로 옮겨 감 → 되살린 자리 아래의 칸이 한 줄씩 내려감(제 줄에 남음).
걷기에서 본 그 밖의 것(고치지 않음): 개인의 390 폭 주문 화면이 6,009 px(배송, 접힌 것 닫힘). 개막일만 적으면 판정이 "Inget svar än"이고 "En vecka före / Två veckor före" 단추가 답을 줌(그대로 둠). 운임은 여전히 견적에서(YJ의 값).

바꾼 것
- 사이트(가): 위 1 ~ 4.
- 서비스의 폭(나): 고를 수 있는 것 **40 / 46**(+1: 주문 전체의 3D 모델 내려받기. 메시지 복사는 선택 사양으로 세지 않음). 품목 7종 그대로. PLAN 9절 62차.
- 자동 연계(다): 따로 다루지 않음. 넘기는 메시지가 "무엇이 남았는지"를 말해 발주처가 설계자에게 되묻는 한 번을 줄임(측정 없음). 조건 6 / 12 그대로.
- 잠재 고객(라): **539 → 545곳**(미술·디자인·건축 업종 86 → 92: 작가 공동 작업장과 아틀리에 협회. Malmö의 KKV Textiltryck·KKV Grafik·KKV Monumental, Ängelholm의 KKV Nordvästra Skåne, Hamburgsund의 KKV Bohuslän, Göteborg의 Konstepidemin). 리서치가 낸 7행 가운데 KKAM Höganäs의 공방은 P-44(Höganäs Museum och Konsthall)와 같은 조직이라 새 행으로 넣지 않고 P-44의 비고에 합침. 모두 요약 열람, KKV Bohuslän은 제3자 목록만. MARKETING 62차 절.
- 운영(마): **referensränta 2027 상반기 = 2,00 %**(Riksbank의 표 "2027-01-01 | 2,00", "Gäller för perioden 1 januari – 30 juni 2027", 쪽의 "Uppdaterad 2026-12-30". 요약 열람). 세 세션째 미확인이던 것을 닫음. OPS 62차 절.
- 벤치마크: **새 곳 없음**(리서치가 호출 30을 A·B에 다 씀. 다음에 열 후보 셋의 주소만 받음: 미열람). BENCHMARK 62차 절.
- 테스트 196개(+2: 주문 전체의 OBJ, 학생의 말).

내린 판단(DIRECTION 표에 6줄): 학생 할인은 두지 않고 그렇게 적음 / 링크와 함께 복사하는 메시지는 줄마다 값을 싣고 12줄에서 끊음 / 주문 전체의 3D 모델은 한 줄로 세우고 그룹 이름은 고객의 라벨 / 3D 모델은 고를 수 있는 것으로 셈(40 / 46) / KKAM의 공방은 P-44에 합치고 6행만 / opus 비평은 건너뛰고 비평 61의 2·8·10위는 63차.

### 검수 목록 (62차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2026-12-31에 잼(주문 화면의 수치는 접힌 묶음 `details`를 모두 연 상태). 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-62.cjs`)
CLASS = `?order&items=podium.300.300.900.18.raw.domino*1~podium.400.400.1000.18.raw.domino*2`
1. 첫 화면(`?lang=en`)의 "Who is it for?"에서 "Students" / "Studenter"를 누르면 `#students`에 "There is no student discount: the price is the same for everyone. What lowers it is unfinished birch, a smaller plinth, and collecting it yourself." / "Det finns ingen studentrabatt: priset är detsamma för alla. Det som sänker det är obehandlad björk, ett mindre podium och att hämta själv." 그리고 반 주문의 줄에 "Copy a message with the link" / "Kopiera ett meddelande med länken"라는 말.
2. `CLASS&buyer=private`에서 `#handoff`("Ordering together with classmates or friends?" / "Beställer ni tillsammans, till exempel som klass?")를 열면 "Copy link to this order" 옆(좁은 폭에서는 아래)에 `#order-link-message` "Copy a message with the link" / "Kopiera ett meddelande med länken"(1280에서 (262, 1756) 232 × 39, 390에서 (35, 1739) 276 × 39, 320에서 (35, 2049) 232 × 39)와 `#order-link-message-hint` "The message lists every line with its label and price, says what is left to do, and ends with the link." / "Meddelandet listar varje rad med etikett och pris, säger vad som återstår och slutar med länken."
3. 2번에서 줄마다 "+ Add a label"로 `mark-1`에 Anna, `mark-2`에 Bo + Cia를 적고 `#order-link-message`를 누르면 단추가 잠깐 "Message copied" / "Meddelandet är kopierat"이고 클립보드에: "Our Sockel order so far: 3 pieces, 16 937,50 kr incl. VAT, before freight." / "- Anna: 1 × Podium 300 × 300 × 900 mm, Birch, unfinished (sanded), 5 312,50 kr" / "- Bo + Cia: 2 × Podium 400 × 400 × 1000 mm, Birch, unfinished (sanded), 11 625 kr" / "Open the link and check your own line (size, finish, name), then tell me what to change. Nothing is ordered yet. One of us sends the request for a quote and gets the invoice; freight is one line in the quote, to split." / 마지막 줄이 `…?order&items=podium.300.300.900.18.raw.domino*1*Anna~podium.400.400.1000.18.raw.domino*2*Bo%20%2B%20Cia&buyer=private`. 스웨덴어는 "Vår Sockel-beställning hittills: 3 möbler, 16 937,50 kr inkl. moms, före frakt." …
4. 3번의 마지막 줄(링크)을 새 창에서 열면 라벨 둘이 Anna, Bo + Cia이고 구매자 단추 "Private" / "Privatperson"이 눌려 있음.
5. `CLASS&buyer=organisation`에서 `#handoff`를 열어 `#project-name`에 Vårutställning을 적고 `#order-link-message`를 누르면 클립보드의 첫 줄이 "Sockel order for Vårutställning: 3 pieces, 13 550 kr excl. VAT, before freight." / "Sockel-beställning för Vårutställning: 3 möbler, 13 550 kr exkl. moms, före frakt."이고 "Left to do: contact and invoice details, the delivery address, then \"Send request for a quote\"."가 있음.
6. `CLASS`의 "More files: drawings as SVG, 3D model, piece list for a spreadsheet" / "Fler filer: ritningar som SVG, 3D-modell, möbellista för kalkylblad"를 열면 `#order-obj` "All pieces as one 3D model (OBJ)" / "Alla möbler som en 3D-modell (OBJ)"(1280에서 (77, 778) 259 × 39, 390에서 (33, 845) 280 × 39, 320에서 254 × 56)와 `#order-obj-hint`. 누르면 `sockel-order.obj`가 받아지고 첫 줄 "# Sockel · 3D model of 3 pieces" / "# Sockel · 3D-modell av 3 möbler", 라벨을 적었으면 그룹이 `g Anna_line1`, `g Bo_Cia_line2_1`, `g Bo_Cia_line2_2`(라벨이 없으면 `g Podium_line1` …), `v` 120줄, `f` 90줄.
7. `?order&items=podium.300.300.900.18.raw.domino*1~podium.400.400.1000.18.raw.domino*1~podium.500.500.900.18.raw.domino*1`에서 첫 줄에 라벨 P-01을 적고 첫 줄의 "Remove" / "Ta bort"를 누르면 `#line-removed` "Line removed: P-01, 1 × Podium 300 × 300 × 900. Put it back" / "Raden togs bort: P-01, 1 × Podium 300 × 300 × 900. Lägg tillbaka den"(쌍점은 하나).
8. 7번에서 지우기 전에 셋째 줄의 "+ Add a label"을 눌러 빈 칸(`mark-3`)을 열어 두고, 첫 줄을 지웠다가 `#line-removed-undo`로 되살리면 빈 라벨 칸이 다시 `mark-3`(셋째 줄)에 있고 `mark-1`의 값이 P-01(예전에는 빈 칸이 둘째 줄로 옮겨 감).
9. `npm test` 196개 통과. 그 가운데 "session 62" 묶음(테스트 둘).
10. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면(Students), `CLASS&buyer=private`, 개인이 수령으로 보낸 뒤 화면.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 d912907는 빌드로 검수(목록 10 / 10 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **d6a3012**를 새 폴더에 복제·빌드해(테스트 196개) 1280 영어·390 스웨덴어, 10번은 320 영어로도 봄: **목록 10 / 10 있음**, 화면 오류 0, 가로 넘침 0, 겹치는 id 0. 클립보드의 글과 받은 `sockel-order.obj`를 실제로 읽음. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. 보고 전문 `docs/design/verify-62.md`.
- 검수가 찾은 목록 밖 결함 넷 가운데 셋을 고쳐 다시 푸시(**d912907**. 배포가 없어 크레딧이 들지 않음): **중간** "Collection near Malmö"를 고른 주문의 메시지가 "before freight", "freight is one line in the quote, to split", 기관이면 "the delivery address"를 말함 → 수령이면 "… incl. VAT, no freight (collected near Malmö)", "we collect near Malmö, so there is no freight", 남은 일에서 배송 주소를 뺌(두 언어) / **중간** 3D 모델의 그룹 이름에서 å ä ö가 깨짐("Åsa Björk" → `A_sa_Bjo_rk_line2`, 스웨덴어의 "Bänk" → `Ba_nk`) → `Asa_Bjork_line1`, `Bank_line1`(라틴 글자가 아닌 라벨은 그대로 `piece`) / **낮음** 45줄 주문의 메시지가 "… 33 more lines in the link"라 하는데 링크는 40줄만 실음 → 링크가 싣는 줄 수로 셈. **이 고침(d912907)은 독립 검수를 받지 않고 이 세션이 1280 영어·390 스웨덴어에서 잼**(수령의 개인·기관, 배송의 개인 메시지 셋과 그룹 이름. 테스트 196개, 넘침 0, 오류 0). 63차가 한 번 봄. 목록의 3·5번은 그대로 맞음(배송 주문).
- **남은 것(낮음, 문서)**: 검수 목록의 y 수치는 화면 좌표라 스크롤 상태에 따라 다름(6번의 778 / 845 / 899는 단추로 스크롤된 뒤의 값. 문서 좌표로는 1280에서 2295). 63차부터 문서 좌표(`getBoundingClientRect().top + scrollY`)로 적을 것.
- 검수가 보지 못한 것: 배포 주소의 화면(보류 중이라 바뀐 것이 없음), 클립보드가 거부될 때의 prompt, 3D 프로그램에서 연 OBJ, 실제 휴대폰·Safari·낭독기.

막힌 것(오류 문구)
- 리서치(sonnet): 웹 호출 30 / 30. 오류로 실패한 열람 0. 온전히 받지 못한 것 둘: keramisktcenter.se("REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically.": 302 → kkam.nu. 검색 결과에 나온 kkam.nu 쪽을 엶), Riksbank 쪽의 첫 호출이 표 앞에서 잘림("the final 26954 were not read": 도구가 안내한 offset 호출로 나머지를 읽음). **벤치마크 0곳**(호출을 다 써 후보 주소만). 새 6곳은 모두 열람 도구의 요약이고 KKV Bohuslän은 제3자 목록만, KKV Nordvästra Skåne의 주 근거는 2021년 보고서. 대표 경로 미확인 둘(KKV Monumental, KKV Nordvästra Skåne). 2027년 open studio·konstrunda 날짜는 찾지 못함.
- 이 세션의 한계: opus 비평 없음. 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). OBJ는 글로만 읽고(꼭짓점·면의 수, 범위) 3D 프로그램에서 열지 않음. 새 스웨덴어 문장은 원어민 검토 아님. 복사한 메시지를 실제 채팅 앱에 붙여 보지 않음. 자동 연계(다)는 다루지 않음. 비평 61의 2위(구매 담당의 "이미 정해진 것 / 채울 것" 상자), 8위(다른 높이 더하기), 10위(도면의 글자 크기), 4위의 나머지(답 링크의 프로젝트 이름)와 비평 60의 남은 것(세트 블록의 자리, 늘 열린 물음 넷 접기)은 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (63차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 검수 62가 남긴 것(위 검수 결과).
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(열째 바퀴). 비평 61의 남은 것: 링크로 연 주문 맨 위의 "이미 정해진 것 / 채울 것" 상자(2위), 줄에서 "다른 높이 더하기"(8위), 전체 도면의 글자 크기(10위), 답 링크의 프로젝트 이름. 비평 60의 남은 것: 세트 블록을 마감 아래로, 늘 열린 물음 넷 접기, 휴대폰의 Shops 지름길. 개인의 390 폭 주문 화면 6,009 px를 줄일 곳. opus 비평을 다시 받을 것(62차는 건너뜀).
- 벤치마크: 62차가 열지 못한 후보 셋 가운데 하나(좌대 대여: cityfurniturehireltd.com, plinthsandpedestals.co.uk, dressityourself.co.uk. 주소는 `docs/research/kkv-studios-referensranta-62.md`)를 열어 대여의 값·기간을 봄(대여 ROI는 24차에 "두지 않음": 값이 다르면 다시 셈).
- 자동 연계: 답 쪽 요약의 가구 목록과 프로젝트 이름(링크의 꼴을 바꿔야 함). 날짜 판정의 "예 / 아니오"는 운송 일수(`transitWorkingDays`)가 와야 함.
- 잠재 고객: 새 KKV 여섯의 자체 사이트에서 전시·대표 경로 확인(KKV Bohuslän, KKV Nordvästra Skåne부터). 다음 세그먼트는 스웨덴의 대학·학생(89곳) 또는 가게·진열.
- 운영: referensränta는 닫음. 다음 항목은 OPS 7번(보험)의 새 제조물책임법 시행(2027-01-01) 뒤의 공개 자료 한 번.

## 2026-12-31 00:52 UTC (61차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 60차 항목의 "다음에 볼 것"과 검수 60이 남긴 것. **푸시 권한 통과**(`git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신(12-30 19:21 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(192 → 194개). 메일 0통. (예약 알림의 "1:52am"은 현지 시각이고 셸의 UTC 시계로는 00:52.)

평가(60차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 4. 상세는 `docs/SESSIONS.md`. 60차의 판단은 모두 유지. 독립 검수를 받지 않았던 60차의 마지막 고침(2eace26)을 이 세션이 화면에서 봄: 마감을 맞춘 뒤 줄을 지우면 마감 되돌리기가 사라지고, 그 줄을 되살리면 다시 나옴(맞음).

걸어 본 가상 고객: **건축·디자인 사무소 직원**(아홉째 바퀴. Göteborg의 작은 사무소가 시(구매자는 공공 기관)의 공모 전시를 준비: 모형 테이블 1800 × 900 × 750 하나, 포디움 300 × 300 × 900 / 1000 / 1100 / 1200 넷, 자기 번호 T-01, P-01 ~ P-04. 책상에서 영어 1280, 휴대폰에서 스웨덴어 390. 첫 화면 → 구성 → 주문 → 번호 → 도면·CAD → 링크로 구매 담당에게 넘김 → 구매 담당이 채워 보냄 → 보낸 뒤 → 답 쪽). **opus 비평**(`docs/design/critique-61.md`: 열 곳과 물음 넷. 결론은 "요청은 메일 없이 나감. 일 전체는 아직 아님: 건축가가 견적의 사본을 받으려면 구매 담당에게 써야 하고, 날짜의 답은 그대로 넘길 수 없고, 고른 것 둘이 링크에서 말없이 빠짐"). 스크립트 `docs/design/walk-61.cjs`, 화면 `docs/design/sent61-1280-en.png`, `sent61-390-sv.png`. 찾은 막힘과 고친 것:
1. **날짜 판정이 받는 날을 "작업장을 떠나는 날"로 말함**(비평 1위, 높음. `#strip-verdict`: "The pieces leave the workshop by 21 March 2027 if the drawings are approved by 14 February 2027 …": 3월 21일은 그가 받아야 하는 마지막 날인데, 2월 14일에 승인하면 그날에야 떠남) → 말을 바꿈: "You want the pieces by 21 March 2027. Approving the drawings on 14 February 2027 would be too late: the pieces would only leave the workshop by 21 March 2027, with no days left for the carrier. The quote gives the carrier's days and the last day to approve." 개막일만 적은 배송도 "Not an answer yet: with the drawings approved on …, the pieces would only leave the workshop by the opening day itself. …". 그리고 판정 밑에 **"Copy this answer" / "Kopiera svaret"**(`#strip-copy`: 납기 줄과 판정을 글로 복사해 발주처에 넘김). "가능해 보임 · 45일 남음" 같은 긍정 판정은 넣지 않음(운송 일수가 YJ의 값이라 없음: 판단).
2. **두 링크가 고른 것을 말없이 빠뜨림**(비평 6위. 결함): 보낸 뒤의 "Copy a link to these pieces"가 프로젝트 이름·가장 무거운 전시물·**케이블을 낼 가구**를 싣지 않아, "P-02에만 케이블"로 보낸 요청의 링크를 다시 열면 모든 가구가 됨. 넘기는 링크는 "견적을 원하는 날"과 "가구를 다시 옮김"을 싣지 않음 → 두 링크가 같은 것을 실음(`pn`·`kg`·`cp`에 더해 새 `qb`·`tr`). 링크 밑의 말도 사실에 맞춤("Not in the link: contact details, addresses, receiving hours, the way in, notes, which piece the heaviest object stands on and what the benches are for.").
3. **지운 줄을 되살릴 수 없고 알림에 자기 번호가 없음**(비평 9위) → `#line-removed` "Line removed: P-04: 1 × Podium 300 × 300 × 1200. Put it back"(`#line-removed-undo`: 그 자리에 수량·번호 그대로 돌아옴. 다른 줄이 그 뒤로 바뀌면 단추가 없음).
4. **링크로 연 주문에서 "Remove the name"을 누르면 프로젝트 이름이 사라지고 되돌릴 길이 없음**(비평 7위) → "Project name removed. Undo" / "Projektnamnet är borttaget. Ångra"(`#link-project-undo`, 초점이 그 단추로 감).
5. **링크로 연 주문에는 넘기기 묶음이 없음**(비평 7위: 휴대폰에서 번호 하나를 고친 뒤 고친 링크를 복사할 수 없음. 새로고침해야 나옴) → 링크 주문에도 `#handoff`를 보임, 제목은 "Send this order on to someone else" / "Skicka beställningen vidare till någon annan".
6. **전체 도면의 제목에서 자기 번호가 셋째**(비평 10위: "Line 2 · 1 × · P-01 Podium …") → "P-01 · Line 2 · 1 × Podium 300 × 300 × 900 mm"(SVG·DXF·주문서의 도면). 글자 크기를 파일 하나에 하나로 맞추는 것은 하지 않음(62차).
7. **답 쪽이 남이 그린 도면을 승인하라고 함**(비평 4위) → 선택 위에 `#answer-designer-check` "Did someone else draw the pieces? Let them check the sizes and position numbers in the drawings before you approve." 답 링크에 프로젝트 이름을 싣는 것은 하지 않음(62차).
8. 검수 60의 낮음 하나(N3): 마감을 맞춘 뒤 초점이 `<body>`로 감 → 적용 뒤에는 되돌리기 단추, 되돌린 뒤에는 선택으로.

바꾼 것
- 사이트(가): 위 1 ~ 8.
- 서비스의 폭(나): 고를 수 있는 것 **39 / 45** 그대로(새 선택 없음: 되돌리기 둘과 복사 하나는 선택 사양이 아님). 품목 7종 그대로.
- 자동 연계(다): **내부 문서의 부가세 포함 값을 öre까지**(60차가 넘긴 것. `documents.ts`의 `kr` 둘: 견적 초안과 고객용 견적서의 합계·부가세 줄이 6 312,50 kr을 6 313 kr로 적던 것). 고객 화면·답 쪽·견적서가 같은 값을 말함. 조건 6 / 12 그대로. AUTOMATION 61차 절.
- 잠재 고객(라): **533 → 539곳**(덴마크의 코펜하겐 밖 전시 제작·디자인 스튜디오 3: Horsens의 Stibo Complete, Aarhus의 1+1 Design, 도시 미확인의 Make Me Feel. 스웨덴 북부의 공공 전시장 3: Umeå konsthall, Kvinnohistoriskt museum, Östersund의 Ahlbergshallen). 리서치가 낸 8행 가운데 제목만 본 둘(Gävle Konstcentrum, Fotomuseet Sundsvall)은 넣지 않음. Norrköping의 셋(P-531 ~ 533)은 자체 사이트가 열리지 않아 그대로 미확인. MARKETING 61차 절.
- 벤치마크: 새 곳 1(plinthsanddisplaycases.ie, 요약 열람. Solits와 이어진 곳일 수 있음: 미확인). BENCHMARK 61차 절.
- 운영(마): Riksbank의 2027 상반기 referensränta는 **미확인**(쪽의 앞 100,000자만 읽혔고 표가 그 뒤에 있음. "미게시"가 아님). OPS 61차 절.
- 테스트 194개(+2: 링크의 `qb`·`tr`, 건축가의 말).

내린 판단(DIRECTION 표에 7줄): 두 링크는 같은 것을 싣고 `qb`·`tr`을 더함 / 날짜 판정은 여유 없는 승인일을 목표처럼 적지 않고, 긍정 판정은 운송 일수 없이는 넣지 않음 / 지운 줄은 다른 줄이 그대로일 때만 되살림 / 링크 주문에도 넘기기 묶음 / 도면 제목은 자기 번호가 앞 / 내부 문서도 öre / 리서치 8행 가운데 6행, 비평 61의 2·3·5·8위는 62차.

### 검수 목록 (61차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 2026-12-31에 잼. 날짜 문장의 날짜는 보는 날에 따라 달라짐. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-61.cjs`)
ARCH = `?order&items=table.1800.900.750.18.birch.domino*1~podium.300.300.900.18.birch.domino*1~podium.300.300.1000.18.birch.domino*1~podium.300.300.1100.18.birch.domino*1~podium.300.300.1200.18.birch.domino*1`
1. `ARCH&c=deadline.2027-03-31~receiveBy.2027-03-21`의 `#strip-verdict`: "You want the pieces by 21 March 2027. Approving the drawings on 14 February 2027 would be too late: the pieces would only leave the workshop by 21 March 2027, with no days left for the carrier. The quote gives the carrier's days and the last day to approve." / "Ni vill ha möblerna senast 21 mars 2027. Att godkänna ritningarna 14 februari 2027 är för sent: …"(`#strip-date` 1280에서 (64, 2293) 687 × 143, 390에서 350 × 177, 320에서 280 × 234). "The pieces leave the workshop by 21 March 2027 if" / "Möblerna lämnar verkstaden senast" 로 시작하지 않음.
2. `ARCH&c=deadline.2027-03-31`의 `#strip-verdict`: "Not an answer yet: with the drawings approved on 24 February 2027, the pieces would only leave the workshop by the opening day itself. Delivery and setting up need days before that." / "Inget svar än: godkänns ritningarna 24 februari 2027 lämnar möblerna verkstaden först till själva öppningsdagen. …" 뒤에 "Add the latest day you can receive them" 링크.
3. 1번 화면의 `#strip-copy` "Copy this answer" / "Kopiera svaret"(1280에서 (64, 2396) 114 × 40, 390에서 95 × 40). 누르면 클립보드에 "About 5 weeks from the day you approve the drawings, … You want the pieces by 21 March 2027. …"(납기 줄 + 판정)이 들어가고 단추가 잠깐 "Copied" / "Kopierat".
4. `ARCH&pn=Competition%20G%C3%B6teborg`: `.link-loaded`의 `#link-project-clear`("Not this project? Remove the name" / "Inte det här projektet? Ta bort namnet")를 누르면 `#link-project-removed` "Project name removed." / "Projektnamnet är borttaget."와 `#link-project-undo` "Undo" / "Ångra"(1280에서 (204, 244) 32 × 40. 초점이 이 단추에 있음). 누르면 `#link-project` "Order for Competition Göteborg."가 돌아옴.
5. 같은 화면(링크로 연 주문)에 `#handoff`가 있고 제목이 "Send this order on to someone else" / "Skicka beställningen vidare till någon annan"(예전에는 새로고침 전까지 없음). 링크 없이 연 주문(`?order`에 가구를 담아 감)에서는 "Is someone else placing the order?" 그대로.
6. `ARCH`에서 줄마다 "+ Add a label"(390에서는 "Details and drawing"을 연 뒤)로 `mark-1` ~ `mark-5`에 T-01, P-01 ~ P-04를 적고 다섯째 줄의 "Remove" / "Ta bort"를 누르면 `#line-removed` "Line removed: P-04: 1 × Podium 300 × 300 × 1200. Put it back" / "Raden togs bort: P-04: … Lägg tillbaka den"(`#line-removed-undo` 1280에서 (369, 244) 62 × 40, 390에서 (20, 219) 101 × 40). 누르면 "Put back: P-04: 1 × Podium 300 × 300 × 1200." / "Tillbakalagd: …", 줄이 다시 다섯이고 마지막 줄의 번호가 P-04.
7. 6번처럼 번호를 적은 뒤 "Download all drawings in one file (SVG)" / "Ladda ner alla ritningar i en fil (SVG)"로 받은 파일의 제목에 "P-01 · Line 2 · 1 × Podium 300 × 300 × 900 mm" / "P-01 · Rad 2 · …". `#order-dxf`로 받은 DXF에 "P-01 \U+00B7 Line 2 \U+00B7 1 x Podium 300 x 300 x 900". 번호가 없는 줄은 "Line 2 · 1 × Podium …" 그대로.
8. `ARCH`에서 `#quote-by`에 2027-01-20(보는 날보다 뒤의 날), `#travel-packaging`을 누르고, `#handoff`를 열어 `.order-link`("Copy link to this order")를 누르면 클립보드의 주소 끝에 `&qb=2027-01-20&tr=packaging`. 그 주소를 새 창에서 열면 `#quote-by`의 값이 2027-01-20, `#travel-packaging`이 눌려 있고, 번호 다섯이 그대로. `#handoff`의 마지막 작은 글: "Not in the link: contact details, addresses, receiving hours, the way in, notes, which piece the heaviest object stands on and what the benches are for." / "Följer inte med i länken: … vilken möbel det tyngsta föremålet står på och vad bänkarna ska användas till."
9. 8번에 이어 `organisation`·`name`·`email`·`deliveryAddress`를 채우고, "More choices"에서 케이블 "notch at the floor" / "urtag vid golvet"를 골라 `cablePieces`에 P-02, `heaviestObjectKg`에 40을 적어 보내기 → 보낸 뒤 화면의 `#done-link-btn`("Copy a link to these pieces")을 누르면 클립보드의 주소 끝이 `&c=cable.base&kg=40&cp=P-02&qb=2027-01-20&tr=packaging`(예전에는 `&c=cable.base`뿐). 프로젝트 이름을 적었으면 `pn=`도.
10. `?answer&lang=en`(견적 링크 없이 연 답 쪽)의 `#answer-designer-check`: "Did someone else draw the pieces? Let them check the sizes and position numbers in the drawings before you approve." / "Har någon annan ritat möblerna? Låt dem kontrollera mått och positionsnummer på ritningarna innan ni godkänner."(1280에서 (64, 524) 512 × 38, 390에서 350 × 38).
11. `?order&items=riser.400.250.150.18.raw.domino*3~cube.400.400.400.18.birch.domino*2`에서 `#same-finish-select`로 `birch`를 고르고 `#same-finish-apply`를 누르면 초점이 `#same-finish-undo`에, 그것을 누르면 초점이 `#same-finish-select`에 있음(`document.activeElement.id`).
12. 내부 문서의 öre(화면이 아니라 코드): `src/core/documents.ts`의 `quoteDraftHtml`과 고객용 견적서의 `kr`이 정수가 아닌 값을 두 자리로 적음(6 312,50 kr). `grep -n "Session 61: an amount incl. VAT" src/core/documents.ts`가 두 줄.
13. `npm test` 194개 통과. 그 가운데 "session 61" 묶음(테스트 둘).
14. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 `ARCH`, 보낸 뒤 화면, 답 쪽, 11번 화면.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 9654a91는 빌드로 검수(목록 14 / 14 있음).** 배포 0회.
- 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **bb10c39**를 새 폴더에 복제·빌드해(테스트 194개) 1280 영어·390 스웨덴어, 14번은 320 영어로도 봄: **목록 14 / 14 있음**(자리와 크기가 목록과 같음), 화면 오류 0, 가로 넘침 0, 겹치는 id 0, SVG·DXF가 실제로 받아지고 클립보드의 글을 실제로 읽음. `netlify.toml`의 날짜 조건(`-lt 20270201`)과 커밋 메시지의 `[skip netlify]`도 확인. 12번은 코드로만 봄(öre가 있는 견적서를 만들어 보지는 않음). 보고 전문 `docs/design/verify-61.md`.
- 검수가 찾은 목록 밖 결함 다섯 가운데 넷을 고쳐 다시 푸시(**9654a91**. 배포가 없어 크레딧이 들지 않음): **중간** "Copy this answer"가 양식을 채우는 사람에게 하는 말까지 복사함(빠듯한 날짜의 "choose \"Faster if possible\" in the form", 수령의 "Is that day an opening?") → 복사 단추는 판정이 답으로 읽히는 때에만 보임(빠듯함·한 주 안의 승인·수령의 개막일만·받는 날이 개막 뒤일 때는 없음) / **낮음** `&qb=2027-02-31`처럼 없는 날짜가 칸에는 비어 보이면서 3월 3일로 보내짐 → 없는 날짜는 링크에 싣지도 읽지도 않음(테스트에 더함) / **낮음** 이름을 지운 뒤 새 이름을 쳤다 지우면 옛 이름의 "Undo"가 돌아옴 → 새로 치면 사라짐 / **낮음** "Undo"를 Enter로 누르면 초점이 `<body>`로 → "Remove the name" 단추로. **이 고침(9654a91)은 독립 검수를 받지 않고 이 세션이 390·1280에서 잼**(복사 단추: 받는 날 있음 ○, 개막일만 ○, 빠듯함 ×, 수령의 개막일만 ×, 수령의 받는 날 있음 ○. 테스트 194개, 걷기 스크립트 오류 0, 넘침 0). 62차가 한 번 봄. 목록의 3번은 그대로 맞음(받는 날이 있는 배송).
- **남은 결함(낮음, 62차로)**: 줄을 되살린 뒤 열려 있던 빈 라벨 칸이 다른 줄로 옮겨 감(적은 글은 그대로). "Line removed: P-04: 1 × …"의 쌍점 둘.
- 검수가 보지 못한 것: 배포 주소의 화면(보류 중이라 바뀐 것이 없음), 실제 휴대폰·Safari·Firefox·낭독기, CAD에서 연 DXF, 실제 견적 링크로 연 답 쪽.

막힌 것(오류 문구)
- 리서치(sonnet): 웹 호출 30 / 30. 열람 실패 5: raybender.dk("failed at its site (client_error), and nothing of the page was retrieved."), operateexperience.dk("ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched."), konstforumnorrkoping.se("REDIRECT DETECTED … Status: 302 Found")와 그 목적지("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."), verkstadkonst.se("REDIRECT DETECTED …": http와 https 사이를 되돌아옴). 코펜하겐 밖의 덴마크 스튜디오는 3곳뿐(Odense·Aalborg·Kolding·Vejle·Esbjerg에서는 0). 새 6곳은 모두 열람 도구의 요약이고 스웨덴 3곳은 제3자 목록만 봄. 벤치마크는 1곳, 요약 열람, 구성기의 입력 칸은 보지 못함. referensränta는 쪽의 뒷부분을 읽지 못해 미확인.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). DXF·OBJ는 글로만 읽고 CAD에서 열지 않음. 답 쪽은 견적 링크 없이 연 화면만 봄. 새 스웨덴어 문장은 원어민 검토 아님. 품목과 고를 수 있는 것은 늘지 않음. 비평 61의 2위(구매 담당에게 "이미 정해진 것 / 채울 것" 상자), 3위(링크와 함께 복사하는 메시지), 5위(주문 전체의 OBJ와 구성기 파일의 번호), 8위(다른 높이 더하기)와 비평 60의 남은 것(세트 블록의 자리, 늘 열린 물음 넷 접기)은 하지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (62차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 검수 61이 남긴 것(위 검수 결과).
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(아홉째 바퀴). 비평 61의 남은 것: 링크로 연 주문 맨 위의 "이미 정해진 것 / 채울 것" 상자와 번호를 글로 보이기(2위), "Copy a message with the link"(3위), 주문 전체의 3D 파일(OBJ)과 구성기에서 받는 파일의 번호(5위), 줄에서 "다른 높이 더하기"(8위), 전체 도면의 글자 크기(10위), 답 링크의 프로젝트 이름(4위의 나머지), 파일 이름들의 말((c)). 비평 60의 남은 것: 세트 블록을 마감 아래로, 늘 열린 물음 넷 접기, 휴대폰의 Shops 지름길, "Order sheet for approval"의 이름.
- 자동 연계: 답 쪽 요약의 가구 목록과 프로젝트 이름(링크의 꼴을 바꿔야 함). 날짜 판정의 "예 / 아니오"는 운송 일수(`transitWorkingDays`)가 와야 함.
- 잠재 고객: 스웨덴 북부의 새 3곳과 Norrköping의 셋은 자체 사이트로 확인. 덴마크의 코펜하겐 밖 스튜디오는 두 번 찾아 6곳: 더 찾지 않고 다른 세그먼트로(스웨덴의 가게·진열 또는 대학).
- 운영: referensränta 2027 상반기는 riksbank.se 쪽의 뒷부분(100,000자 뒤)을 한 번 읽고 닫음.

## 2026-12-30 18:52 UTC (60차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 59차 항목의 "다음에 볼 것"과 검수 59가 남긴 것. **푸시 권한 통과**(`git push origin main` → 작업 폴더가 분리된 HEAD(492f11a)에 머물러 처음에는 "hint: … use 'git pull' before pushing again": 뒤처진 폴더. main을 df591a9로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-30 13:15 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치는 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(190 → 192개). 메일 0통. (예약 알림의 "7:52pm"은 현지 시각이고 셸의 UTC 시계로는 18:52.)

평가(59차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 4. 상세는 `docs/SESSIONS.md`. 59차의 판단은 하나를 고치고(개인의 합계도 반올림하지 않음) 나머지는 유지.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(아홉째 바퀴. 도자·디자인 소품 가게, enskild firma. 계단형 받침 셋 400 × 250 × 100 / 150 / 200, 큐브 400 둘, 진열창의 바닥 좌대 1200 × 800 × 150. 회사로, 수령과 배송 둘 다. 첫 화면 → "Shops" → 받침 구성기의 세트 → 주문 → 보내기 → 보낸 뒤. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0). **opus 비평을 다시 받음**(`docs/design/critique-60.md`: 열 곳과 물음 넷. 비평의 결론은 "메일·전화 없이 끝낼 수 있고 강제되는 선택은 없음. 문제는 모르고 한 선택·필요 없는 물음·말"). 스크립트 `docs/design/walk-60.cjs`, 화면 `docs/design/sent60-1280-en.png`, `sent60-390-sv.png`. 찾은 막힘과 고친 것:
1. **세트 단추가 치수 단추처럼 생겼는데 누르면 세 줄을 담고 주문으로 감**(비평 1위. 390에서 단추 (20, 954) 172 × 67, 마감 선택은 700 px 아래) → 단추에 지금 고른 마감과 "Adds 3 lines to the order" / "Lägger 3 rader i beställningen"(`#sets button .set-adds`). 블록을 마감 아래로 옮기는 것과 주문 화면의 "담았음 · 되돌리기"는 하지 않음(61차).
2. **"Shops"의 받침 링크는 무마감, 큐브·바닥 좌대 링크는 투명 오일**(비평 2위): 고르지 않은 섞인 마감 → 받침 링크 둘을 `f=birch`(투명 오일)로. 그리고 주문 화면에 마감이 섞여 있으면 `#same-finish` "The pieces have different finishes. Same finish on all pieces: [choose]" / "Möblerna har olika ytbehandling. Samma ytbehandling på alla möbler: [välj]"(다섯 마감 가운데 하나를 고르면 모든 줄이 바뀌고 "All pieces are now: Birch, clear oil."). 새 선택 하나(고를 수 있는 것 38 / 44 → 39 / 45).
3. **보낸 뒤의 "Your reference is SK-…"가 고객의 "Your reference or PO number"와 같은 말**(비평 3위)이고, 참조를 적지 않았을 때 아무 말이 없음(59차가 넘긴 것) → "Request number: SK-…" / "Förfrågans nummer: SK-…", 그리고 회사가 참조를 비웠으면 `#done-no-reference` "Your own reference on the invoice: none given. None is needed unless your bookkeeping asks for one. To add one, use \"Change the request\"." 내려받는 사본(.txt)에도 같은 줄. 개인과 참조를 적은 요청에는 없음.
4. **enskild firma가 회사인지 개인인지, 조직번호를 비워도 되는지 화면이 말하지 않음**(비평 6위) → 구매자 단추 밑 `#sole-trader-hint` "Sole trader (enskild firma)? Choose Company or organisation. The organisation number can be left empty."(회사일 때만). 참조 칸의 말을 "Leave empty if you do not use one. …"로, 청구 방식 위의 말을 "PDF by email suits most small companies. Public sector: choose E-invoice (Peppol); a PDF is normally not accepted there."로(예전에는 미리 골라진 PDF 바로 위에 "A PDF is normally not accepted").
5. **첫 화면의 유일한 단계 목록의 제목이 "How ordering works for institutions"**(비평 7위) → "How ordering works" / "Så går en beställning till". 작은 회사·개인의 묶음을 기관의 묶음 앞으로, 기관의 묶음은 "Buying for a museum, municipality or other large organisation".
6. **자기 번호 붙이기의 말이 건축가의 것**(비평 56의 5위 = 비평 60의 (a). 390의 자리 표시 글자 "t.ex. P-03, Rum 2.14 eller ett namn"가 "…ett nam"에서 잘림) → "+ Add a label" / "+ Lägg till en egen etikett", 자리 표시 "e.g. Window or P-03" / "t.ex. Fönstret eller P-03"(390에서 글자 177 px, 칸 244 px: 잘리지 않음). 휴대폰에서 "Detaljer och ritning"을 열어야 보이는 것은 그대로(61차).
7. **부가세 포함 값의 반올림**(검수 59가 남김: 개인의 합계 6 312,50이 6 313으로): 고객 화면의 값 함수(첫 화면·구성기·주문) 셋이 öre가 있으면 두 자리를 보임 → 첫 화면의 예 "5 312,50 kr incl. VAT"(예전 5 313), 개인의 보낸 뒤 "1 piece · 5 312,50 kr incl. VAT". 부가세 별도 값은 50 kr 단위라 그대로.
"첫 화면의 두 포디움 그림이 같음"을 화면에서 잼: 첫 화면의 그림 다섯은 서로 다른 장면(포디움 셋 / 모형 테이블과 캐비닛 / 받침과 큐브 / 벤치와 검은 포디움 / 도면)이고 같은 그림은 없음 → 닫음.

바꾼 것
- 사이트(가): 위 1 ~ 7.
- 서비스의 폭(나): 고를 수 있는 것 **39 / 45**(+1: 모든 가구의 마감을 한 번에). 품목 7종 그대로. PLAN 9절 60차.
- 자동 연계(다): 다루지 않음. 검수 59의 A1 ~ A6은 59차의 판단대로 알림의 실제 꼴을 알기 전에는 닫아 둠. 조건 6 / 12 그대로.
- 잠재 고객(라): **527 → 533곳**(스웨덴의 상업 갤러리 6, Göteborg·Malmö·Stockholm·Lund 밖: Karlskrona의 Galleri Chapman, Helsingborg의 Bellamonti Art, Växjö의 Galleri Sigma, Norrköping의 셋). 리서치가 낸 9행 가운데 셋은 넣지 않음. 조각·유리를 자체 사이트에서 확인한 곳은 Chapman 하나(적합도 4), 나머지는 3 둘·2 셋. MARKETING 60차 절.
- 벤치마크: 새 곳 1(shopeinrichtung.com의 모듈형 판매대, 요약 열람. 같은 사이트의 다른 상품은 30차 리서치 파일에 있음). BENCHMARK 60차 절.
- 운영(마): 다루지 않음(Riksbank의 2027 상반기 referensränta는 12-31 뒤에 한 번).
- 테스트 192개(+2: 가게 주인의 말, 부가세 포함 값의 öre).

내린 판단(DIRECTION 표에 7줄): "Shops"의 받침은 투명 오일에서 시작 / 섞인 마감은 묻고 한 번에 맞추게 함 / 부가세 포함 값은 öre까지 / 참조가 없다는 말은 회사에만 / 단계 목록의 제목에서 "기관"을 뺌 / 라벨의 말 / 갤러리 9행 가운데 6행만, 비평의 4·5·9·10위와 스웨덴어 지적은 61차와 원어민 검토로.

### 검수 목록 (60차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-60.cjs`)
SHOP60 = `?order&items=riser.400.250.150.18.raw.domino*3~platform.1200.800.150.18.birch.domino*1~cube.400.400.400.18.birch.domino*2`
1. 첫 화면(`?lang=en`)의 "Who is it for?"에서 "Shops" / "Butiker"를 누르면 `#shops`의 링크: "Design a riser"와 `#shop-steps`의 주소가 `?p=riser&w=400&d=250&h=150&t=18&f=birch`(뒤의 것은 `#sets`가 붙음). `f=raw`가 아님.
2. `?p=riser&w=400&d=250&h=150&t=18&f=birch`의 `#sets button`: "Three levels: 400 × 250 × 100 / 150 / 200 Birch, clear oil · 5 800 kr Adds 3 lines to the order" / "Tre nivåer: 400 × 250 × 100 / 150 / 200 Björk, klar olja · 5 800 kr Lägger 3 rader i beställningen". 1280에서 (28, 574) 169 × 88, 390에서 (20, 954) 172 × 103, 320에서 137 × 134. 누르면 주문 화면으로 가고 세 줄이 있음.
3. `SHOP60`의 `#same-finish`: "The pieces have different finishes. Same finish on all pieces: choose …" / "Möblerna har olika ytbehandling. Samma ytbehandling på alla möbler: välj …"(1280에서 (64, 1791) 687 × 40, 390에서 350 × 74, 320에서 280 × 74. `#same-finish-select` 높이 40). 선택에서 `birch`를 고르고 `#same-finish-apply`("Change" / "Ändra")를 누르면 "All pieces are now: Birch, clear oil. Put the finishes back" / "Alla möbler har nu: Björk, klar olja. Återställ ytbehandlingarna"(`#same-finish-undo`를 누르면 섞인 마감이 돌아옴. 선택만 바꾸고 단추를 누르지 않으면 아무것도 바뀌지 않음: 검수 60 뒤에 고침)이고 줄의 표에 "unfinished (sanded)" / "obehandlad (slipad)"가 없음. 마감이 하나뿐인 주문(`?order&items=podium.300.300.1100.18.birch.domino*2`)에는 `#same-finish`가 없음.
4. `SHOP60`의 `#sole-trader-hint`: "Sole trader (enskild firma)? Choose Company or organisation. The organisation number can be left empty." / "Enskild firma? Välj Företag eller organisation. Organisationsnumret kan lämnas tomt."(1280에서 (854, 197) 388 × 30, 390에서 350 × 30, 320에서 280 × 45). 구매자를 Private / Privatperson으로 바꾸면 없음.
5. 같은 화면의 `#reference-hint` "Leave empty if you do not use one. Larger organisations often need a code here; it is copied to the quote and the invoice." / "Lämna tomt om ni inte använder någon. …", `#public-hint` "PDF by email suits most small companies. Public sector: choose E-invoice (Peppol); a PDF is normally not accepted there." / "PDF via e-post passar de flesta mindre företag. Offentlig sektor: välj E-faktura (Peppol); PDF godtas normalt inte där."
6. 같은 화면의 줄에서(390에서는 "Details and drawing" / "Detaljer och ritning"을 연 뒤) "+ Add a label" / "+ Lägg till en egen etikett". 누르면 나오는 칸의 자리 표시 글자 "e.g. Window or P-03" / "t.ex. Fönstret eller P-03"(390에서 잘리지 않음).
7. `SHOP60`에서 3번처럼 `birch`를 고른 뒤 `organisation`·`name`·`email`을 채우고 수령(단추의 글자에 "collect" / "hämt")으로 바꿔 `invoiceAddress`를 채워 보내기 → 보낸 뒤 화면의 `p.lede`가 "Request number: SK-…" / "Förfrågans nummer: SK-…"로 시작. `#done-no-reference` "Your own reference on the invoice: none given. None is needed unless your bookkeeping asks for one. To add one, use \"Change the request\"." / "Egen referens på fakturan: ingen angiven. Det behövs bara om er bokföring kräver det. Vill ni lägga till en, använd ”Ändra förfrågan”."(1280에서 (84, 1158) 612 × 48, 390에서 330 × 96, 320에서 260 × 120). `#done-total` "6 pieces · 19 600 kr excl. VAT (24 500 kr incl. VAT)". `#done-copy-top`으로 받는 `.txt`에 "none given" / "ingen angiven" 줄.
8. 같은 요청에 `reference`를 "ABC-1"로 적어 배송으로 보내면 `#done-no-reference`가 없고 `#done-admin`에 "ABC-1".
9. 첫 화면의 예: "Example: a plinth 300 × 300 × 900 mm is 5 312,50 kr incl. VAT." / "Exempel: ett podium 300 × 300 × 900 mm kostar 5 312,50 kr inkl. moms."(5 313이 아님). 개인(`?order&items=podium.300.300.900.18.raw.domino*1&buyer=private`)이 동의 칸을 채워 보내면 `#done-total` "1 piece · 5 312,50 kr incl. VAT" / "1 möbel · 5 312,50 kr inkl. moms", `#done-no-reference`는 없음.
10. 첫 화면의 단계 목록 제목 "How ordering works" / "Så går en beställning till"("for institutions" / "institutioner" 없음). 그 아래 묶음의 순서: "Buying as a small business, studio or private person"이 "Buying for a museum, municipality or other large organisation" 앞.
11. `npm test` 192개 통과. 그 가운데 "session 60" 묶음(테스트 둘).
12. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, 받침 구성기, `SHOP60`, 보낸 뒤 화면.

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 2eace26는 빌드로 검수(목록 12 / 12 있음).** 배포 0회.
- 1차: 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **d819542**를 새 폴더에 복제·빌드해(테스트 192개) 1280 영어·390 스웨덴어·320 영어로 봄: **목록 12 / 12 있음**(자리와 크기가 목록과 같음), 화면 오류 0, 가로 넘침 0, 사본 파일 실제로 받아짐. `netlify.toml`의 날짜 조건과 커밋 메시지의 `[skip netlify]`도 확인. 보고 전문 `docs/design/verify-60.md`.
- 1차가 찾은 목록 밖 결함 셋(모두 이 세션이 새로 넣은 `#same-finish`)을 고쳐 다시 푸시(**4899f0d**. 배포가 없어 크레딧이 들지 않음): **D1 중간** 마감을 맞춘 뒤 "모두 무마감"을 누르면 "All pieces are now: Birch, clear oil."이 남음 → 지움 / **D2 중간** 닫힌 선택에서 화살표 키 하나에 모든 줄이 바뀜 → 선택은 고르기만 하고 "Change" / "Ändra" 단추(`#same-finish-apply`)가 적용 / **D3 낮음 ~ 중간** 되돌릴 길이 없음 → `#same-finish-undo` "Put the finishes back".
- 2차: 새 검수 에이전트(sonnet)가 **4899f0d**를 복제·빌드해(테스트 192개) D1 ~ D3이 **고쳐짐**을 확인, 섞인 채로 보내도 나감, 오류 0, 넘침 0, 날짜 조건·`[skip netlify]` 있음. 보고 전문 `docs/design/verify-60b.md`. 2차가 찾은 새 결함: **N1 중간**(마감을 맞춘 뒤 줄을 나누고 지우면 되돌리기가 다른 줄에 다른 마감을 줌: 자리로만 되돌림) → 이 세션이 고쳐 다시 푸시(**2eace26**): 되돌리기는 줄이 그때의 줄과 같을 때만 보임(품목·치수·수량·라벨이 같음. "모두 무마감"의 되돌리기에도 같은 조건). **N2 낮음**(꺼진 "Change" 단추가 켜진 것과 같아 보임) → 흐리게. **이 마지막 고침(2eace26)은 독립 검수를 받지 않고 이 세션이 1280·390에서 잼**(줄을 지운 뒤 되돌리기가 사라짐, 지우지 않으면 raw·birch·birch로 돌아옴, 테스트 192개, 오류 0). 61차가 한 번 봄.
- **남은 결함(모두 낮음, 61차로)**: N3 적용·되돌리기 뒤에 초점이 `<body>`로 감 / 화면에 "Change"라는 이름의 단추가 둘(마감 맞추기, 모두 무마감) / 고르고 적용하지 않은 값이 "모두 무마감"과 그 되돌리기를 거쳐도 남음 / 되돌리기는 새로고침하면 사라짐 / "모두 무마감"의 되돌리기는 바로 앞 상태(맞춘 마감)로 가고 처음의 섞인 마감으로는 가지 않음 / 스웨덴어 1280에서 `#same-finish`가 두 줄(687 × 80).
- 검수가 보지 못한 것: 배포 주소의 화면(보류 중이라 바뀐 것이 없음), Netlify가 실제로 빌드를 건너뛰었는지(검수는 Netlify 도구를 쓰지 않음. 이 세션이 시작할 때 읽은 것은 9779ef5), 실제 휴대폰·Safari·Firefox·낭독기·Mac의 키보드, 스웨덴어 문장의 질, 인쇄.

막힌 것(오류 문구)
- 리서치(sonnet): 웹 호출 29 / 30. 열람 실패 1: `https://helsingborgskonstforening.se/galleri-konsten/`("ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched."). 새 6곳 가운데 자체 사이트의 본문을 읽은 곳 셋(Chapman, Bellamonti, Sigma: 모두 도구의 요약), 목록 사이트(konstkalendern)만 본 곳 셋. Bellamonti의 근거 글은 2023-12 게시라 지금 영업하는지 미확인. 벤치마크는 요약 열람이고 구성기·장바구니 화면은 보지 않음.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장은 원어민 검토 아님(비평 60의 (d)가 낸 지적 열, 예: "sarg"와 "slå", "inplastade", du / ni의 섞임은 고치지 않고 `docs/design/critique-60.md`에 둠). 품목은 늘지 않음. 자동 연계(다)와 운영(마)은 다루지 않음. 내부 문서(견적서·작업 지시서: `documents.ts`의 `kr`)의 부가세 포함 값은 여전히 krona로 반올림(61차에 봄).
- 셸: 첫 명령 둘이 "This is not a judgement against Bash. Repeat the identical Bash call once now; it will be reviewed with the repository it runs in."로 한 번씩 되돌아옴(같은 명령을 다시 해서 됨).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (61차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 검수 60이 남긴 것(위 검수 결과): 독립 검수를 받지 않은 마지막 고침(2eace26)의 되돌리기 조건을 한 번 보고, 낮음 여섯.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(아홉째 바퀴). 비평 60의 남은 것: 세트 블록을 마감 아래로 옮기고 주문 화면에 "담았음 · 되돌리기"(1위의 나머지), 주문 양식의 늘 열린 물음 넷을 접기와 맨 위의 "네 가지만 필요"(5위), 휴대폰 첫 화면에서 "Shops"로 가는 링크(9위), "Order sheet for approval"의 이름과 되풀이(10위), 휴대폰의 줄 카드에서 라벨 링크가 접힌 안에 있음((a)), "하나씩 번호 주기"의 되돌리기. 스웨덴어 지적 열은 원어민이 볼 때까지 그대로.
- 자동 연계: 내부 문서의 부가세 포함 값의 반올림(`documents.ts`의 `kr` 둘). 답 쪽 요약의 가구 목록(비평 56의 8위: 링크가 줄을 싣지 않아 링크의 꼴을 바꿔야 함).
- 잠재 고객: 덴마크의 전시 디자인 스튜디오(57차에 0) 또는 스웨덴 북부의 공공 전시장. 60차의 Norrköping 셋은 자체 사이트를 열어 매체를 확인.
- 운영: Riksbank의 2027 상반기 referensränta(12-31 뒤 한 번, 그 뒤 닫음).

## 2026-12-30 12:52 UTC (59차)

**배포 보류 중(2027-01-31까지 또는 YJ가 풀 때까지).** 이 세션은 배포를 일으키지 않음(배포 0회). 모든 커밋에 `[skip netlify]`.

출발점: 58차 항목의 "다음에 볼 것"과 검수 58이 남긴 Z4 ~ Z7. **푸시 권한 통과**(`git push origin main` → 작업 폴더가 492f11a에 머물러 처음에는 "hint: … use 'git pull' before pushing again": 뒤처진 폴더. 6565adf로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-30 11:45 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **떠 있는 커밋은 9779ef5**(state ready, 배포 2026-12-30 07:22:16 UTC. 이 세션이 Netlify에서 한 번 읽음): 보류 중이라 저장소 main보다 뒤처지는 것이 정상. `netlify.toml`의 날짜 조건 그대로. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey`라는 새 브랜치가 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(188 → 190개). 메일 0통. (예약 알림의 "1:52pm"은 현지 시각이고 셸의 UTC 시계로는 12:52.)

평가(58차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 58차의 판단은 모두 유지(벤치의 쓰임은 한 줄 더함).

걸어 본 가상 고객: **상업 갤러리 운영자**(아홉째 바퀴. 포디움 300 × 300 × 1100 다섯, 500 × 500 × 900 둘, 벤치 1200 × 400 × 450 하나, 진열 받침 300 × 300 × 100 셋, 모두 투명 오일. 회사(AB), 배송, Göteborg. 첫 화면 → 주문 → 보내기 → 보낸 뒤. 1280 영어·390 스웨덴어·320 영어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0). 이번에는 opus 비평 없이 총괄이 화면과 글을 직접 읽음(비평 58의 남은 것을 닫는 세션). 스크립트 `docs/design/walk-59.cjs`, 화면 `docs/design/sent59-1280-en.png`, `sent59-390-sv.png`. 찾은 막힘과 고친 것:
1. **보낸 뒤의 합계가 흐린 글씨로 부가세 별도 값만**(비평 58의 8위. "11 pieces · 45 950 kr excl. VAT"): 작은 회사는 낼 돈(부가세 포함)을 스스로 곱해야 했음 → `#done-total` "11 pieces · 45 950 kr excl. VAT (57 437,50 kr incl. VAT), before freight", 굵게(600). "before freight" / "före frakt"는 배송일 때만. 내려받는 사본(.txt)의 줄도 같음. 개인(부가세 포함만)과 부가세 없는 경우는 예전 그대로.
2. **벤치가 있는데 쓰임을 고르지 않으면 보낸 뒤에 벤치에 관한 말이 없음**(비평 58의 3위의 나머지) → `#done-bench-open` "The bench: what it is for was left open, so the quote does not answer for seating. To say whether visitors sit on it, use \"Change the request\"." 쓰임을 고른 요청과 벤치가 없는 요청에는 없음.
3. **보낸 뒤 1280의 머리줄이 x 760에서 끊김**(비평 58이 봄. 이 세션이 화면에서 잼: 선이 본문 단의 760 px 폭까지만) → 선을 머리(`.site-head`)의 아랫선으로 옮겨 화면 폭 전체(1280 / 390 / 320에서 폭 = 창 폭).
4. **날짜 칸이 두 곳**(비평 56의 4위 = 비평 58의 7위): 화면에서 잼: 합계 옆의 `#strip-deadline`에 2027-05-20을 적으면 양식의 `deadline`이 같은 값(세 폭 모두). 같은 값의 두 입구라 두 번 묻는 것이 아님 → 그대로 두고 닫음(판단).
5. 검수 58의 Z4 ~ Z7(내부 화면의 `readRequestPaste`): **Z4** 빈 줄이나 양식의 칸이 아닌 "표지: …" 꼴의 줄에서 값의 이어 붙이기를 끝냄(메일 꼬리말, "Submitted: …") / **Z6** JSON의 키를 대소문자·띄어쓰기·밑줄과 상관없이 찾음("Name", "Delivery Address", "delivery_address", "Order Record") / **Z5·Z7은 닫음**: "칸: 값" 줄의 꼴에서는 주소·메모 안의 "Reference: …", "Name: …"을 표지와 가를 수 없음. JSON으로 붙이면 생기지 않고 고객 칸은 화면에서 고칠 수 있음(판단).
"첫 화면의 두 포디움 그림이 같음"은 이번에도 재지 않음(60차).

바꾼 것
- 사이트(가): 위 1 ~ 3(고객 화면 셋, 모두 보낸 뒤 화면).
- 서비스의 폭(나): 고를 수 있는 것 38 / 44 그대로. 품목 7종 그대로. PLAN 9절 59차.
- 자동 연계(다): 위 5. AUTOMATION 44절. Netlify Forms 알림의 꼴을 공개 문서에서 찾음: **알림 메일의 꼴은 미확인**(알림 문서 열람 실패), 제출 JSON의 최상위에 `data`·`human_fields`·`ordered_human_fields`가 있다는 것은 포럼의 사용자 글(공식 문서 아님, 안쪽 구조 미확인). 그래서 키의 꼴에 기대지 않게 고침. 근거 `docs/research/netlify-forms-59.md`. 조건 6 / 12 그대로. 채운 칸 5 그대로.
- 잠재 고객(라): **522 → 527곳**(스웨덴의 대학·학생 5: Chalmers의 석사 전시 둘, Berghs, Konstkåren, LTU Exjobbsmässan). 리서치가 낸 9행 가운데 전시 근거가 없는 학생회 셋(Luleå·Karlstad·Gävle)은 넣지 않고, HDK-Valand 디자인 졸업전은 P-78의 비고로. 2027 날짜는 하나도 찾지 못함(2026 날짜를 "과거"로 적음). 적합도 높음 0. MARKETING 59차 절.
- 벤치마크: **새 곳 없음**. 리서치가 연 The Plinth Store는 48차에 본 곳(요약 열람, 구성기·값 없음). BENCHMARK 59차 절.
- 운영(마): 다루지 않음(Riksbank의 2027 상반기 referensränta는 12-31 뒤에 한 번).
- 테스트 190개(+2: 키의 꼴과 이어 붙이기의 끝, 보낸 뒤의 두 문장).

내린 판단(DIRECTION 표에 6줄): 회사에는 보낸 뒤에 두 값(별도·포함)을 한 줄로, "운임 전"은 배송일 때만 / 벤치의 쓰임을 비워 둔 요청은 보낸 뒤에 그렇다고 말함(기본값은 여전히 "정하지 않음") / 머리줄은 머리의 아랫선 / 날짜의 두 입구는 그대로 / Z5·Z7은 닫음 / 전시 근거 없는 학생회는 넣지 않고 이미 본 벤치마크는 세지 않음.

### 검수 목록 (59차가 사이트에서 바꾼 것. **배포 보류 중이라 아래 주소는 보류가 풀려 배포되면 볼 주소**: https://sockel-lab.netlify.app 뒤에 붙임. 지금은 푸시한 커밋을 빌드해 `http://localhost:4173/` 뒤에 붙여 봄. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-59.cjs`)
GAL59 = `?order&items=podium.300.300.1100.18.oil.domino*5~podium.500.500.900.18.oil.domino*2~bench.1200.400.450.18.oil.domino*1~riser.300.300.100.18.oil.domino*3`
1. `GAL59`에서 `organisation`·`name`·`email`·`deliveryAddress`를 채워 보내기 → 보낸 뒤 화면의 `#done-total` "11 pieces · 45 950 kr excl. VAT (57 437,50 kr incl. VAT), before freight" / "11 möbler · 45 950 kr exkl. moms (57 437,50 kr inkl. moms), före frakt". 글씨 굵기 600. 1280 영어에서 (64, 770) 632 × 20, 390 스웨덴어에서 350 × 40, 320 영어에서 280 × 60.
2. 같은 화면의 `#done-copy-top`을 누르면 받아지는 `.txt`에 1번과 같은 줄.
3. `GAL59`에서 인도 방식을 수령(단추의 글자에 "collect" / "hämt")으로 바꾸고 `invoiceAddress`를 채워 보내기 → `#done-total`이 "…(57 437,50 kr incl. VAT)" / "…(57 437,50 kr inkl. moms)"로 끝남("before freight" / "före frakt" 없음).
4. 1번의 화면(벤치의 쓰임을 고르지 않음)의 `#done-bench-open` "The bench: what it is for was left open, so the quote does not answer for seating. To say whether visitors sit on it, use \"Change the request\"." / "Bänken: vad den ska användas till lämnades öppet, så offerten svarar inte för sittande. Ska besökare sitta på den, använd ”Ändra förfrågan”."(1280에서 612 × 48, 390에서 330 × 96, 320에서 260 × 120). `#bench-use-objects`를 눌러 보낸 요청에는 그 줄이 없고 `#done-bench-use` "Benches: objects only, nobody sits on them" / "Bänkar: bara föremål, ingen sitter på dem"가 있음. 벤치가 없는 요청(`?order&items=podium.300.300.1100.18.oil.domino*1`)에도 없음.
5. 보낸 뒤 화면의 머리줄: `.site-head`의 `border-bottom-width` 1px, 폭 = 창 폭(1280 / 390 / 320). `main.order-done`의 `border-top-width` 0px. 주문 양식 화면(보내기 전)의 머리는 예전과 같음(아랫선 없음).
6. 개인 구매자(고객 유형을 Private / Privatperson으로, 동의 칸을 채워 보내기)의 `#done-total`은 "… incl. VAT" / "… inkl. moms" 한 값뿐(괄호 없음).
7. 내부 화면(영어만): 1번에서 가로챈 POST의 값으로 `{"data":{"Organisation":…,"Name":…,"Delivery Address":…,"Order Record":…}}`를 만들어 `?order&internal`의 `#record-paste`에 붙임 → `#q-customer` "Galleri Exempel AB\nGalleri Exempel\nExempelgatan 2\n411 00 Göteborg". "칸: 값" 줄(주소 다음 줄에 `Att: Anna Exempel`, 끝에 빈 줄·"-- "·"Sent by the form")을 붙이면 "Galleri Exempel AB\nGalleri Exempel\nExempelgatan 2\n411 00 Göteborg\nAtt: Anna Exempel"(Att 줄은 남고 꼬리말은 붙지 않음. 검수 59 뒤에 고침).
8. `npm test` 190개 통과. 그 가운데 "session 59" 묶음(테스트 둘).
9. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 `GAL59`와 보낸 뒤 화면, `?order&internal`(1280).

### 검수 결과
- **판정: 배포 보류 중: 떠 있는 것은 9779ef5(2026-12-30 07:22 UTC 배포), 푸시한 커밋 ffafedc는 빌드로 검수(목록 9 / 9 있음).** 배포 0회.
- 1차: 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 첫 푸시 **493613f**를 새 폴더에 복제·빌드해(테스트 190개) 1280 영어·390 스웨덴어·320 영어로 봄: **목록 9 / 9 있음**, 화면 오류 0, 가로 넘침 0, 사본 파일 실제로 받아짐, 45 950 × 1.25 = 57 437,50. `netlify.toml`의 날짜 조건과 커밋 메시지의 `[skip netlify]`도 확인. 보고 전문 `docs/design/verify-59.md`.
- 1차가 찾은 목록 밖 결함을 이 세션이 고쳐 다시 푸시(**ffafedc**. 배포가 없어 크레딧이 들지 않음): **중간**(이 세션의 Z4 고침이 낸 것: "칸: 값" 줄에서 주소 안의 `Att: Anna` 같은 줄 뒤가 말없이 잘림) → "표지 꼴의 줄에서 끝냄"을 거두고 빈 줄이나 "--"에서만 끝냄. 주소가 잘리는 것보다 고칠 수 있는 칸에 한 줄이 더 붙는 쪽이 낫다는 판단 / 낮음 셋: 띄어 쓴 칸 이름(`Delivery Address:`)을 읽음, 양식의 철자 그대로인 키가 먼저, 회사가 부가세 포함 보기로 보내도 두 값.
- 2차: 새 검수 에이전트(sonnet)가 **ffafedc**를 복제·빌드해(테스트 190개) 고침 넷이 **모두 고쳐짐**, 1280 영어·390 스웨덴어의 합계·벤치 줄 그대로, 오류 0, 넘침 0, 날짜 조건·`[skip netlify]` 있음. 보고 전문 `docs/design/verify-59b.md`.
- **남은 결함(모두 낮음 ~ 낮음과 중간 사이, 모두 `readRequestPaste`의 "칸: 값" 줄 꼴, 만든 입력으로만 시험. 고치지 않고 60차로. 실제 알림의 꼴을 모르는 채로 더 다듬지 않는다는 판단)**: A1 주소 안의 빈 줄 뒤가 빠짐(`deliveryAddress:` 바로 다음이 빈 줄이면 주소 전체) / A2 주소 안의 `Phone: …`·`Name: …` 줄에서 주소가 끊김(Z5와 같은 뿌리, 닫음) / A3 세 낱말의 띄어 쓴 칸 이름(`Exact Delivery Day:`)은 읽지 못함 / A4 빈 줄도 "--"도 없는 꼬리말은 붙음(절충) / A5 표지의 NBSP·두 칸 공백·`*Name:*` / A6 JSON `{"name":"","Name":"second"}`은 빈 값. 그리고 개인 구매자의 합계는 6 312,50이 6 313으로 반올림되어 보임(예전부터. 60차에 봄).
- 검수가 보지 못한 것: 배포 주소의 화면(보류 중이라 바뀐 것이 없음), Netlify가 실제로 빌드를 건너뛰었는지(검수는 Netlify 도구를 쓰지 않음. 이 세션이 시작할 때 읽은 것은 9779ef5), Netlify Forms의 실제 접수와 알림의 꼴, 실제 휴대폰·Safari·낭독기, 실제 인쇄, 부가세 없는 경우의 보낸 뒤 화면.

막힌 것(오류 문구)
- 리서치(sonnet): 웹 호출 30 / 30. 열람 실패 2: `https://www.konstkaren.se/medlem-member`("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."), `https://docs.netlify.com/manage/forms/notifications`("PROVENANCE_REQUIRED … The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry."). 그래서 알림 메일의 꼴·CSV의 열은 **미확인**. 새 5곳 가운데 2027 날짜를 찾은 곳 0, 본문을 읽지 못하고 검색 제목만 본 곳 하나(P-527), 대표 경로 미확인 둘(P-526·P-527). 벤치마크는 이미 본 곳을 다시 엶(새 곳 0).
- 이 세션의 한계: opus 비평 없음. 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장 둘은 원어민 검토 아님. 품목·선택 사양은 늘지 않음. 운영(마)은 다루지 않음. 받은 요청의 실제 꼴은 여전히 미확인(시험 제출을 해야 알 수 있음: 세션은 하지 않음).
- 셸: 한 번은 명령 줄 안의 역따옴표 때문에 "unexpected EOF while looking for matching"(다시 해서 됨).
- Unsplash·Autodesk 도움말 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (60차)
- **먼저**: 떠 있는 커밋이 9779ef5인지(한 번만). `netlify.toml`의 날짜 조건이 그대로인지. 검수 59가 남긴 것(아래 검수 결과).
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(아홉째 바퀴), opus 비평을 다시 받음. "첫 화면의 두 포디움 그림이 같음"을 화면에서 재기. 비평 56의 5위(휴대폰 줄 카드의 "+ Egen märkning"). 보낸 뒤 화면의 "참조 번호를 적지 않았을 때"의 말(비평 58의 8위의 나머지: 이 세션은 합계만 함).
- 자동 연계: 답 쪽 요약의 가구 목록(비평 56의 8위). 받은 요청의 실제 꼴은 YJ가 시험 제출을 한 번 해 주어야 알 수 있음(decisions에 올리지 않음: 급하지 않고 두 꼴 모두 읽음).
- 잠재 고객: 덴마크의 전시 디자인 스튜디오(57차에 0) 또는 스웨덴의 상업 갤러리(Göteborg·Malmö 밖). 대학·학생은 2027 졸업전 날짜가 나오는 3 ~ 4월에 다시.
- 운영: Riksbank의 2027 상반기 referensränta(12-31 뒤 한 번, 그 뒤 닫음).

## 2026-12-30 06:52 UTC (58차)

출발점: 57차 항목의 "다음에 볼 것"과 검수 57이 남긴 Y1 ~ Y4. **푸시 권한 통과**(`git push origin main` → 처음에는 작업 폴더가 492f11a에 머물러 "hint: … use 'git pull' before pushing again": 권한 오류가 아니라 뒤처진 폴더. dcfb8f5로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-30 01:20 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 648a29a**(state ready, 배포 2026-12-30 01:04:37 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main의 사이트 코드(그 뒤 커밋 dcfb8f5는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(186 → 188개). 메일 0통. (시각은 예약 시각이자 실제로 시작한 때: 예약 알림의 "7:52am"은 현지 시각이고 셸의 UTC 시계로는 06:52 무렵.)

평가(57차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 57차의 판단은 모두 유지하되 "먼 연도의 말"만 수정(2년 안의 날이라고 말함).

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(아홉째 바퀴. 포디움 400 × 400 × 1000 넷, 600 × 600 × 800 둘, 벤치 1500 × 400 × 450 둘, 바닥 좌대 1800 × 900 × 200 하나, 모두 투명 오일. 단체, 배송, 하역장. 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤. 1280 영어·390 스웨덴어, POST 가로챔: 막힘 없이 나감, 화면 오류 0, 넘침 0). 화면 여덟 장을 **opus 비평**에 줌(`docs/design/critique-58.md`). 이어서 내부 화면에서 받은 요청 전체를 붙여 견적서까지. 스크립트 `docs/design/walk-58.cjs`, 화면 `docs/design/order-before-1280-en-58.png`(고치기 전), `sent-390-sv-58.png`, `quote-file-1280-en-58.png`. 찾은 막힘과 고친 것:
1. **승인용 주문서가 양식보다 앞에만 있음**(비평 58의 4위: 휴대폰에서 단추는 y 2230, 양식은 y 2664부터) → 보내기 단추 바로 위에 `#sheet-before-send` "Does someone have to say yes first? Get the sheet with what is filled in so far:" + 같은 주문서 링크(`#order-sheet-send`). 받은 파일에 그때까지 적은 단체 이름이 들어 있음을 봄.
2. **하역장이 선택지의 말에 없음**(6위: 주소에 "Lastkajen"을 적었는데 보낸 뒤에는 "Unloaded at the street door") → 표준 선택지와 보낸 뒤의 줄을 "street door or loading dock" / "porten eller lastkajen"으로.
3. **날짜를 하나도 적지 않으면 보낸 뒤 화면에 날짜에 관한 말이 없음**(1위) → `#done-no-dates` 한 줄("No opening date or latest day was given: the quote states when the pieces can be ready. To add a day, use \"Change the request\".").
4. 검수 57의 Y1 ~ Y4: 2년 한계의 연도를 `isoDate(today)`에서 읽음(Y1) / 보낸 뒤 위쪽의 "·"를 둘째 링크와 한 덩어리로 묶고 인쇄에서 뺌(Y2. 비평 58도 390의 y 490에서 혼자 선 점을 봄) / 먼 날짜에는 "more than two years away … within two years"라고 말함(Y3) / 내부 화면: 유효일과 준비되는 날 사이에 제작 휴지(여름, 미확정)가 끼면 `#quote-pause-warn`(Y4).
5. **내부 화면의 고객 칸을 손으로 다시 적음**(57차가 걷다가 봄) → 붙여 넣는 칸이 기록만이 아니라 **받은 요청 전체**(칸 이름과 값의 JSON, 또는 "칸 이름: 값" 줄)를 받아 기록을 찾아내고 고객 칸(단체·이름·청구 주소 또는 배송 주소)을 채움. 57차의 "기록에 있는 값"은 사실과 다름: 기록에는 이름·주소가 없음(32차의 설계). 채운 칸 6 → 5.
6. **견적서의 답 링크가 긴 주소 그대로 두 줄**(57차가 봄) → 화면에서는 "the answer page for SK-…-Q1" / "svarssidan för SK-…-Q1", 인쇄에서만 주소 전체를 작은 글씨로.
비평 58에서 하지 않은 것과 까닭: 2위(공공 기관인데 PDF가 눌린 채)는 조직 번호를 적으면 e-faktura로 바뀌는 길이 이미 있고(걷기에서 번호를 적지 않았음) 번호 없이 기관을 가리는 방법은 없음: 닫음 / 3위(벤치 쓰임의 기본값)는 56차의 판단 유지, 다만 "보낸 뒤에 그 선택이 보이지 않음"은 59차 / 5위(견적이 오는 날, 연락처)는 YJ의 값 / 7위(날짜를 두 번 묻음)는 비평 56의 4위와 같음: 59차 / 8위(보낸 뒤의 부가세 포함 합계, 참조 번호 없음의 말)는 59차. 3번에 딸린 "첫 화면의 두 포디움 그림이 같음", "보낸 뒤 1280의 머리줄이 x 760에서 끊김"도 59차(화면에서 다시 재지 않음).

바꾼 것
- 사이트(가): 위 1 ~ 4(고객 화면 6건: 주문 화면 셋, 보낸 뒤 셋).
- 서비스의 폭(나): 고를 수 있는 것 38 / 44 그대로. 품목 7종 그대로. PLAN 9절 58차.
- 자동 연계(다): 위 5 ~ 6과 Y4. AUTOMATION 43절: `readRequestPaste`, 휴지 경고, 답 링크의 글자. 채운 칸 6 → 5(받은 요청 전체를 붙일 때). 조건 6 / 12 그대로.
- 잠재 고객(라): **511 → 522곳**(스웨덴 다섯 도시의 가게·진열 11: Västerås 3, Norrköping 2, Sundsvall 2, Gävle 3, Karlstad 1). 일반 메일을 확인한 곳은 없음. MARKETING 58차 절.
- 벤치마크: Plinths and Stuff(요약 열람): 보내기 전에 여러 품목의 사양서를 내려받음. BENCHMARK 58차 절.
- 운영(마): 다루지 않음(Riksbank의 2027 상반기 referensränta는 12-31 뒤에 한 번 봄).
- 테스트 188개(+2: 받은 요청에서 기록과 고객 칸 읽기, 휴지 경고). 검수 뒤 첫 테스트에 Z2·Z3의 줄을 더함.

내린 판단(DIRECTION 표에 6줄): 승인용 주문서를 보내기 단추 위에 한 번 더 / 표준 하역의 말에 하역장을 넣음 / 날짜를 적지 않은 요청은 보낸 뒤에 그렇다고 말함 / 내부 화면은 받은 요청 전체를 받아 고객 칸을 채우되 기록에는 여전히 이름·주소를 넣지 않음 / 견적서의 답 링크는 글자로, 주소는 인쇄에서만 / Värmlands Museum의 가게는 새 행이 아니라 P-161의 비고로, 비평 58의 2위는 닫음.

### 검수 목록 (58차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 주문의 보내기 단추는 `form button.primary`. 따라 할 스크립트: `docs/design/walk-58.cjs`)
TECH58 = `?order&items=podium.400.400.1000.18.oil.domino*4~podium.600.600.800.18.oil.domino*2~bench.1500.400.450.18.oil.domino*2~platform.1800.900.200.18.oil.domino*1`
1. `TECH58`의 하역 선택지(단추) 가운데 "To the street door or loading dock (standard)" / "Till porten eller lastkajen (standard)".
2. `TECH58`에서 `input[name=organisation]`에 이름을 적으면, 보내기 단추 바로 위 `#sheet-before-send` "Does someone have to say yes first? Get the sheet with what is filled in so far:" / "Ska någon säga ja först? Hämta bladet med det som är ifyllt hittills:" 와 그 안의 `#order-sheet-send`(1280에서 240 × 40, 보내기 단추의 62 px 위. 390 스웨덴어에서 292 × 40). 누르면 `sockel-order-sheet.html`이 받아지고 파일에 적은 단체 이름이 있음.
3. Y1·Y3: `TECH58`에서 `organisation`·`name`·`email`·`deliveryAddress`를 채우고 `#quote-by`(접힌 묶음 안)에 `2999-01-01` → 보내기: POST 0건, `#quote-by-year` "That day is more than two years away. Pick a day within two years from today, or empty the field." / "Den dagen ligger mer än två år bort. Välj en dag inom två år från i dag, eller töm fältet."(1280에서 388 × 40, 390에서 350 × 40, 320에서 280 × 60). `0202-01-15`로 바꿔 보내기 → POST 0건, 예전 말 "Check the year of that day. …" / "Kontrollera årtalet. …".
4. Y2: 3번의 칸을 비우고 보내기 → 보낸 뒤 화면의 `#done-email` 안: `#done-copy-top` 다음에 `span.done-top-second.no-print`(점 "· "과 `#done-sheet-top`이 한 덩어리. 390 스웨덴어에서 `#done-sheet-top` 350 × 52). 인쇄 매체로 바꾸면 `#done-email`의 글이 "…keep a copy now." / "…så spara en kopia nu."로 끝남(점 없음).
5. 같은 화면(날짜를 적지 않았을 때)의 `#done-no-dates` "No opening date or latest day was given: the quote states when the pieces can be ready. To add a day, use \"Change the request\"." / "Ingen öppningsdag eller senaste dag angavs: offerten anger när möblerna kan vara klara. Vill ni lägga till en dag, använd ”Ändra förfrågan”."(1280에서 612 × 48, 390에서 330 × 96). `input[name=deadline]`에 날을 적어 보낸 요청에는 그 줄이 없음.
6. 같은 화면의 하역 줄 "Unloaded at the street door or loading dock (standard)" / "Lossas vid porten eller lastkajen (standard)".
7. 내부 화면(영어만): 가로챈 POST의 칸 전체를 JSON(`JSON.stringify(Object.fromEntries(new URLSearchParams(post)))`)으로, 또 "칸 이름: 값" 줄로 `?order&internal`의 `#record-paste`에 붙임 → 둘 다 `#q-customer`가 "단체\n이름\n배송 주소"로 채워져 나옴. `orderRecord` 값만 붙이면 `#q-customer`는 빈칸(예전과 같음).
8. Y4: 7번에서 `[id^=q-amount-]` 900, `#q-paydays` 30, `#q-tolerance` 1, `#q-valid` 2027-06-20, `#q-ready` 2027-08-20 → `#quote-pause-warn` "A pause in production (2027-07-12 to 2027-08-08, not confirmed) lies between the last valid day 2027-06-20 and the ready date 2027-08-20. …", `#quote-days-warn` 없음, 단추 켜짐. `#q-valid` 오늘 + 20일, `#q-ready` 오늘 + 60일 → `#quote-pause-warn` 없음.
9. 8번의 끝에서 `#quote-final` → `sockel-quote-SK-…-Q1.html`. 파일의 `a#answer-link` 글자 "the answer page for SK-…-Q1"(스웨덴어 견적이면 "svarssidan för SK-…-Q1"), `.print-url`은 화면에서 안 보이고 인쇄 매체에서 보임. 그 링크의 `?` 뒤를 사이트 주소에 붙여 열면 `#answer-total` "Quote total: 51 900 kr excl. VAT (64 875 kr incl. VAT). Valid until …"와 `#answer-summary`.
10. `npm test` 188개 통과. 그 가운데 "session 58" 묶음(테스트 둘).
11. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 `TECH58`과 보낸 뒤 화면, `?order&internal`의 견적 칸(1280·390), 견적서 파일, 견적서의 링크로 연 답 쪽.

### 검수 결과
- **판정: 반영됨**(두 번 검수). 1차: 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 Netlify에서 읽음: 떠 있는 커밋 **f70ad95**(= 첫 푸시), state ready, 배포 **2026-12-30 07:10:22 UTC**(첫 조회 때는 648a29a, 약 2분 뒤 바뀜). 그 커밋을 새 폴더에 복제·빌드해(테스트 188개) 1280 영어·390 스웨덴어로 본 **목록 11 / 11 있음**, 화면 오류 0, 가로 넘침 0, 내려받기 실제로 받아짐. 다만 **4번의 Y2 고침이 390·320에서 듣지 않음**(점이 여전히 혼자 한 줄: Z1). 보고 전문 `docs/design/verify-58.md`.
- 1차가 찾은 목록 밖 결함 가운데 중간 셋을 이 세션이 고쳐 다시 푸시(**9779ef5**): Z1(점과 둘째 링크를 한 줄로: `.done-top-second`를 inline-flex로) / Z2(붙인 요청에서 notes 안의 "Name: …" 줄이 진짜 이름을 덮어씀 → 먼저 나온 값이 섬) / Z3(철회 요청 전체를 붙이면 "Write no quote" 안내가 사라짐 → 전체를 붙여도 철회로 읽음).
- 2차: 새 검수 에이전트(sonnet)가 읽음: 떠 있는 커밋 **9779ef5**(= 둘째 푸시 = 저장소 main의 사이트 코드), state ready, 배포 **2026-12-30 07:22:16 UTC**. 그 커밋을 빌드해(테스트 188개) **Z1·Z2·Z3 고쳐짐**: 점 (20, 490)·단추 (29, 484, 341 × 52) 390 스웨덴어, 점 (20, 579)·단추 (29, 573, 271 × 52) 320 영어, 점 (64, 514)·단추 (73, 504, 307 × 40) 1280 영어: 모두 단추의 첫 글줄과 같은 줄. 280 ~ 1280의 다른 폭·언어 다섯도 같음. 인쇄에서 점 없음. 넘침 0, 오류 0. 7번도 그대로. 보고 전문 `docs/design/verify-58b.md`, 화면 `docs/design/sent-top-390-sv-58b.png`. 이번 세션의 사이트 배포 횟수: 2.
- 배포 주소를 한 번 열어 봄(1차): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."). 2차는 열지 않음.
- **남은 결함(모두 낮음. 고치지 않고 59차의 푸시에 묶음. 모두 `readRequestPaste`, 만든 입력으로만 시험: 알림의 실제 꼴은 미확인)**:
  - Z4(낮음) `documents.ts`의 이어 붙이기: 모르는 표지("Delivery address:", "Submitted:")나 메일 꼬리말이 고객 칸에 붙음. 59차: 빈 줄이나 "표지:" 꼴의 줄에서 이어 붙이기를 끝냄.
  - Z5(낮음) 주소의 둘째 줄이 "Reference: dock 3"처럼 칸 이름으로 시작하면 주소가 거기서 끊김. 59차: 칸 이름은 양식의 대소문자 그대로만 인정.
  - Z6(낮음) JSON의 키가 대문자("Name")이면 고객 칸이 말없이 빔. 59차: 키를 소문자로 맞춰 찾음.
  - Z7(낮음, 2차가 봄) 붙인 글에서 notes가 name보다 앞이면 notes 안의 "Name: …"이 이름이 됨(지금 양식의 순서로는 일어나지 않음).
- 검수가 보지 못한 것: 배포 주소의 화면, Netlify Forms의 실제 접수와 알림의 꼴, 실제 휴대폰·Safari·낭독기, 실제 인쇄.

### 배포 보류 (YJ 지시, 12-30 11:40 UTC 무렵, 이 세션에 답으로 옴)
- YJ: Netlify 크레딧을 너무 많이 씀. 다음 달 말까지 또는 요청할 때까지 배포하지 말 것. 전문과 장치는 `docs/DIRECTION.md`의 "배포 보류".
- 한 일: `netlify.toml`의 `ignore`에 날짜 조건(2027-02-01 전에는 모든 빌드를 건너뜀), 이 커밋부터 메시지에 `[skip netlify]`, 예약 작업의 프롬프트에 같은 지시. 떠 있는 것은 **9779ef5**(12-30 07:22 UTC)에서 멈춤.
- 59차부터: 8번 검수는 푸시한 커밋을 빌드해 확인하고, 판정은 "배포 보류 중"으로 적음.

막힌 것(오류 문구)
- 리서치: 웹 호출 30 / 30. 열람 실패 6: karlsgatan2.se/home8·madeinmedelpad.se·konsthantverkarnakarlstad.se("PROVENANCE_REQUIRED … The user did not answer an earlier permission request in time … Do not retry."), affair.se("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."), st.nu의 2026-03-03 기사("failed at its site (client_error), and nothing of the page was retrieved."), vanskapa.se/kontakt-2("SERVER_ERROR … There was an error while fetching."). 새 11곳 가운데 일반 메일을 확인한 곳 0, 검색 제목만 본 곳 둘(P-521·P-522), 목록만 읽은 곳 둘(P-514·P-518). 찾지 못함: 안경 부티크, Sundsvall의 2026년 새 가게 이름. 벤치마크는 요약 열람이라 인용이 원문과 글자가 다를 수 있음.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 새 스웨덴어 문장 넷은 원어민 검토 아님. 받은 요청이 실제로 어떤 꼴로 오는지(Netlify Forms의 알림 메일·내보내기)는 **미확인**: 두 꼴(JSON, "칸: 값" 줄)을 가정하고 읽으며, 다른 꼴이면 고객 칸이 빈 채로 예전처럼 됨. 비평 58이 본 "머리줄이 x 760에서 끊김"과 "두 포디움의 같은 그림"은 다시 재지 않음. 품목·선택 사양은 늘지 않음. 운영(마)은 다루지 않음.
- 첫 Bash 호출 둘이 "This is not a judgement against Bash. Repeat the identical Bash call once now; it will be reviewed with the repository it runs in."로 한 번씩 되돌아옴(같은 호출을 되풀이해 통과). 셸 한 번이 2분 제한에 걸림("Command timed out after 2m 0s": 파일을 읽기만 하던 줄, 나눠서 다시 해서 됨).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (59차)
- **먼저**: 떠 있는 커밋이 9779ef5인지. 검수 58이 남긴 Z4 ~ Z7(모두 낮음, `readRequestPaste`). 알림의 실제 꼴을 먼저 확인하면 넷을 한 번에 정할 수 있음.
- 사이트: 가상 고객은 **상업 갤러리 운영자**(아홉째 바퀴). 비평 58의 8위(보낸 뒤의 부가세 포함 합계, "참조 번호: 없음"), 3위의 나머지(벤치 쓰임을 보낸 뒤에 보임), 7위 = 비평 56의 4위(날짜 칸이 두 곳), 비평 56의 5위(휴대폰 줄 카드의 "+ Egen märkning"). "머리줄이 x 760에서 끊김"과 "두 포디움의 같은 그림"을 화면에서 재기.
- 자동 연계: Netlify Forms가 실제로 보내는 알림의 꼴을 공개 문서에서 확인해 `readRequestPaste`와 맞춤. 답 쪽 요약의 가구 목록(비평 56의 8위).
- 잠재 고객: 덴마크의 전시 디자인 스튜디오(57차에 0) 또는 스웨덴 전역의 대학·학생(Umeå·Luleå·Örebro·Växjö).
- 운영: Riksbank의 2027 상반기 referensränta(12-31 뒤 한 번, 그 뒤 닫음).

## 2026-12-30 00:52 UTC (57차)

출발점: 56차 항목의 "다음에 볼 것"과 검수 56이 남긴 X1 ~ X4. **푸시 권한 통과**(`git push origin main` → 처음에는 작업 폴더가 492f11a에 머물러 "hint: … use 'git pull' before pushing again": 권한 오류가 아니라 뒤처진 폴더. 9215e6c로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-29 19:25 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 fb2b794**(state ready, 배포 2026-12-29 19:08:49 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main의 사이트 코드(그 뒤 커밋 9215e6c는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(184 → 186개). 메일 0통. (시각은 예약 시각. 실제 실행은 12-30 00:52 UTC 무렵에 시작.)

평가(56차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 56차의 판단은 모두 유지하되 "유효일을 승인 기한으로 적음"만 수정(유효일이 준비되는 날보다 앞일 때만).

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(여덟째 바퀴. 포디움 400 × 400 × 900 무마감 둘, 진열 받침 300 × 300 × 100 무마감 셋. 개인 구매자, 배송, 넉 달 뒤 졸업전. 첫 화면 → 구성기 → 주문(`&buyer=private`) → 보내기 → 보낸 뒤. 390 스웨덴어·1280 영어, POST 가로챔). 이어서 **내부 화면을 처음으로 화면으로 걸음**(네 번째 만에: 학생회 이름의 단체 주문을 보내고 → 받은 `orderRecord`를 `?order&internal`에 붙이고 → 빈칸을 채워 → 고객용 견적서 파일을 받고 → 그 파일 안의 링크로 답 쪽을 열어 수령으로 승인). 스크립트 `docs/design/walk-57.cjs`·`walk-57b.cjs`, 화면 `docs/design/internal-quote-1280-en-57.png`, `quote-file-1280-en-57.png`, `answer-from-quote-390-sv-57.png`, `sent-top-390-sv-57.png`. opus 비평은 받지 않음(비평 56의 남은 순위를 씀). 찾은 막힘과 고친 것:
1. **유효일이 준비되는 날보다 늦어도 견적서가 "그 날까지 승인하면 이 날이 유지된다"고 적음**(검수 56의 X1) → 내부 화면: 유효일 ≥ 준비되는 날이면 빈칸으로 세어 견적서를 만들지 않음("Valid until must be before the ready date …"). 간격이 임시 납기(5주)보다 짧으면 막지는 않고 `#quote-days-warn`으로 알림. 답 쪽: 준비되는 날이 유효일보다 뒤가 아니면 "by <날짜>" 대신 "in time".
2. **먼 연도(2999-01-01)는 말없이 나감**(X2) → 오늘 + 2년을 넘는 날도 0202와 같은 말로 보내기를 멈춤.
3. **한 번 멈춘 뒤에는 다시 치는 동안에도 "Check the year…"가 뜸**(X3) → 칸이 바뀌면 그 말을 끔(다시 보내려 할 때만 뜸).
4. **유효일이 없거나 틀린 링크(`until=2027-02-30`)가 요약을 보임**(X4) → 요약 전체를 숨김(합계는 그대로).
5. **보낸 뒤의 첫 사본이 .txt이고, 교수·학과가 서명할 주문서는 맨 아래 셋째 단추**(비평 56의 6위의 절반) → 위쪽 "사본" 링크 옆에 "Order sheet for approval (with drawings)" 링크, 아래 단추는 주문서 → 인쇄 → .txt 순서.
내부 화면을 걸어 센 것(표준에 가까운 주문: 열린 질문은 운임 하나): 붙여 넣기 1, 채운 칸 6(고객 이름·주소, 운임, 준비되는 날, 유효일, 지급 일수, 공차), 내려받기 1. 견적의 언어는 요청의 언어로 맞춰져 있었음(스웨덴어 요청 → "Quote in Swedish"가 눌린 채). 견적서의 링크는 두 합계·가구 수·운임·준비되는 날·지급 일수를 실었고 답 쪽의 요약과 일치. 화면 오류 0, 넘침 0. 걸으며 본 것 가운데 고치지 않은 것: 견적서의 링크가 긴 주소 그대로 두 줄로 보임(파일이라 눌리기는 함), 고객 이름·주소 칸은 기록에 있는 값인데 다시 적어야 함(58차: 기록의 값으로 미리 채움).
학생의 길에서 사이트로 풀 수 없는 막힘(그대로): 개인 구매자의 견적은 판매자 정보가 없어 만들 수 없음(YJ의 값), 견적이 실제로 오는 날 수, 운임, 하중 수치.
비평 56에서 58차로 넘긴 것: 5위(휴대폰 줄 카드의 자기 번호), 4위(날짜 결정이 네 군데), 6위의 나머지(주문 화면의 승인용 파일·CAD 묶음), 7위(첫 화면 예시의 부가세), 8위(답 쪽의 가구 목록). 머리줄이 끊겨 보이는지 다시 재는 일도 하지 않음.

바꾼 것
- 사이트(가): 위 1 ~ 5(고객 화면 5건: 주문 화면 둘, 답 쪽 둘, 보낸 뒤 하나. 내부 화면 2건).
- 서비스의 폭(나): 고를 수 있는 것 38 / 44 그대로. 품목 7종 그대로. PLAN 9절 57차.
- 자동 연계(다): AUTOMATION 42절: `quoteMissing`의 새 빈칸, `quoteDayWarnings`, 내부 화면을 화면으로 걸어 센 개입 수. 조건 6 / 12 그대로.
- 잠재 고객(라): **498 → 511곳**(덴마크 13: 미술·디자인·건축 4, 가게·진열 6, 상업 갤러리 3. 모두 보류). Aarhus·Odense·Kolding·Esbjerg·Aalborg 권역. 대표 경로는 6곳만 확인. MARKETING 57차 절.
- 벤치마크: 주문 뒤 "무엇이 언제"를 적는 곳 한 곳(Prop Options: 도움말 쪽, 요약 열람)과 보조 한 곳(CutMy). BENCHMARK 57차 절.
- 운영(마): Riksbank의 2027 상반기 referensränta는 **아직 미게시**(쪽의 최신 행은 2026-07-01의 2.00 %. 쪽의 안내로는 1월 1일 직전 마지막 평일에 공개: 12-31로 봄, 추정). OPS 57차 절.
- 테스트 186개(+2. 30차의 테스트 한 줄은 새 빈칸에 맞춰 날짜 순서를 바꿈).

내린 판단(DIRECTION 표에 6줄): 유효일 ≥ 준비되는 날이면 견적서를 만들지 않음, 간격이 임시 납기보다 짧으면 경고만 / 답 쪽은 준비되는 날이 유효일보다 뒤일 때만 기한을 말하고, 유효일을 읽지 못하면 요약을 숨김 / 견적을 받고 싶은 날은 오늘 + 2년까지만 받음 / 보낸 뒤의 주문서를 첫 단추와 위쪽 링크로 / 벤치마크의 "주문 뒤 무엇이 언제" 표는 새 쪽으로 만들지 않고 값이 오면 보낸 뒤 화면의 여섯 단계 옆에 적음 / 덴마크의 13곳은 보류로 넣되 검색 제목만 본 두 곳(P-501·P-502)은 적합도 1 ~ 2로 둠.

### 검수 목록 (57차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 주문의 보내기 단추는 `form button.primary`. 날짜는 오늘에서 센 것을 쓸 것)
STUD57 = `?order&items=podium.400.400.900.18.raw.domino*2~riser.300.300.100.18.raw.domino*3`
ONE57 = `?answer=SK-20261230-CD34-Q1&total=28450&until=<오늘+20일>&n=8&ho=d&fr=1200&rd=<오늘+45일>&pd=30`
1. `STUD57&buyer=private`에서 `input[name=name]`·`input[name=email]`·`textarea[name=deliveryAddress]`를 채우고 `#consumer-ack`를 누른 뒤 보내기 → 보낸 뒤 화면의 `#done-email` 안에 `#done-copy-top` 다음으로 `#done-sheet-top` "Order sheet for approval (with drawings)" / "Beställningsblad för godkännande (med ritningar)"(390 스웨덴어에서 `#done-email`의 둘째 줄, 1280 영어 307 × 40). 누르면 `sockel-order-SK-…-sheet.html`이 받아짐.
2. 같은 화면 아래의 단추 순서: `#done-sheet`(주문서) → 인쇄 → `#done-copy-bottom`(.txt). 390에서 `#done-sheet` 350 × 60이 `#done-copy-bottom` 350 × 43보다 위. `#done-sheet`도 같은 파일을 받음.
3. X2: `STUD57&buyer=private`에서 칸을 채우고 `#quote-by`에 `2999-01-01` → 누르기 전에는 `#quote-by-year` 없음. 보내기 → POST 0건, 초점이 `#quote-by`, `#quote-by-year` "Check the year of that day. Pick a day from today on, or empty the field." / "Kontrollera årtalet. Välj en dag från och med i dag, eller töm fältet."(1280에서 388 × 40, 390에서 350 × 40).
4. X3: 3번에서 멈춘 뒤 `#quote-by`를 비우면 `#quote-by-year` 없음. `0202-01-15`를 넣어도 없음. 다시 보내기 → POST 0건, 그 줄이 다시 뜸. 오늘 + 10일로 고치면 사라지고 보내면 POST 1건, `quoteWantedBy`가 그 날로 시작.
5. X4: `ONE57`에서 번호를 바꾸고 `&until=…`를 빼거나 `until=2027-02-30`으로 → 둘 다 `#answer-summary` 없음, `#answer-total`은 있음("Quote total: 28 450 kr excl. VAT …").
6. X1(답 쪽): `ONE57` 그대로는 `#answer-summary-ready` "Ready for delivery on <rd> if approved by <until>." / "Klart för leverans <rd> om offerten godkänns senast <until>.". 번호를 바꾸고 `rd`를 오늘 + 10일(유효일보다 앞)로 → "Ready for delivery on <rd> if approved in time." / "… om offerten godkänns i tid."
7. X1(내부 화면, 영어만): `STUD57`에서 단체 칸(`input[name=organisation]`·`name`·`email`·`deliveryAddress`)을 채워 보내고, 가로챈 POST의 `orderRecord` 값을 **새 탭**의 `?order&internal`의 `#record-paste`에 붙임 → `#q-customer`가 나옴. `#q-customer`, `[id^=q-amount-]`(운임 900), `#q-paydays` 30, `#q-tolerance` 1을 채우고 `#q-ready` 오늘 + 20일, `#q-valid` 오늘 + 28일 → `#quote-missing` "Still blank (1): Valid until must be before the ready date (the quote says the ready day holds if approved by then)", `#quote-final` 비활성. `#q-ready` 오늘 + 40일, `#q-valid` 오늘 + 20일 → `#quote-missing` "Nothing blank. …", `#quote-days-warn` "Approved on the last valid day (…), the usual production time would end on …, after the ready date …"(1280에서 632 × 77, 390에서 350 × 114), 단추는 켜짐. `#q-ready` 오늘 + 60일 → `#quote-days-warn` 없음.
8. 7번의 끝에서 `#quote-final` → `sockel-quote-SK-…-Q1.html`이 받아짐. 파일에 `<li id="quote-approve-by">`와 `?answer=SK-…-Q1&total=15550&until=…&n=5&ho=d&fr=900&rd=…&pd=30` 꼴의 링크(주문에서 "두 합계"를 골랐으면 `&collect=14650`도). 그 링크의 `?` 뒤를 사이트 주소에 붙여 열면 `#answer-total` "Quote total: 15 550 kr excl. VAT (19 437,50 kr incl. VAT). Valid until …", `#answer-summary`에 "5 pieces, as listed in the quote."·"Freight is 900 kr excl. VAT and is part of the total."·"Ready for delivery on … if approved by …"·"Paid by invoice after delivery, 30 days."
9. `npm test` 186개 통과. 그 가운데 "session 57" 묶음(테스트 둘)과 30차 테스트 안의 세 줄(유효일이 준비되는 날 뒤·같은 날·앞).
10. 화면 오류 0, 가로 넘침 0: 390 스웨덴어·1280 영어의 첫 화면, 구성기(`?p=podium&w=400&d=400&h=900&t=18&f=raw`), `STUD57&buyer=private`, 보낸 뒤 화면(320 영어 포함), `?order&internal`의 견적 칸, 견적서의 링크로 연 답 쪽.

### 검수 결과
- **판정: 반영됨.** 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 Netlify에서 읽음: 떠 있는 커밋 **648a29a**(= 푸시한 커밋), state ready, 배포 **2026-12-30 01:04:37 UTC**(첫 조회 때는 fb2b794, 약 2분 뒤 바뀜). 그 커밋을 새 폴더에 복제·빌드해(테스트 186개) 1280 영어·390 스웨덴어(보낸 뒤는 320 영어 포함)로 본 **목록 10 / 10 있음**, 화면 오류 0, 가로 넘침 0, 내려받기 실제로 받아짐. 1번의 위치만 다름: 390 스웨덴어에서 `#done-sheet-top`은 `#done-email`의 "둘째 줄"이 아니라 더 아래 줄(글이 여러 줄로 접힘). 보고 전문은 `docs/design/verify-57.md`. 이번 세션의 사이트 배포 횟수: 1.
- 배포 주소를 한 번 열어 봄(검수): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함(로그인 화면이 아니라 열람 권한 요청에서 막힘: "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry.").
- **목록 밖 결함(모두 낮음. 고치지 않고 58차의 푸시에 묶음)**:
  - Y1(낮음) `Order.tsx` 1166행 `quoteByFar`: 2년 한계의 연도는 브라우저의 현지 연도, 월·일은 UTC. 스톡홀름의 새해 00:30에는 한계가 한 해 늦고, 뉴욕의 12-31 밤에는 한 해 이름. 58차: `isoDate(today)`의 연도를 씀.
  - Y2(낮음) `Order.tsx` 1558행: 390에서 두 링크 사이의 "·"가 혼자 한 줄에 서고, 인쇄하면 문장 끝에 "·"만 남음. 58차: 점을 `no-print` 안으로 넣거나 없앰.
  - Y3(낮음) `quoteByYear`의 말: 먼 날짜에도 "오늘부터의 날을 고르라"고만 함. 58차: "2년 안의 날"을 말함.
  - Y4(낮음, 코드로만 봄) `quoteDayWarnings`: 간격 경고가 제작이 멈추는 기간(여름 휴업, 미확정)을 세지 않음. 58차: `pauseWithin`으로 한 줄 더함.
- 검수가 보지 못한 것: 배포 주소의 화면, Netlify Forms의 실제 접수, 실제 휴대폰·Safari·Firefox, 실제 인쇄.

막힌 것(오류 문구)
- 리서치: 열람 실패 0, 웹 호출 29 / 30. 덴마크 13곳 가운데 대표 경로 확인은 6곳, 검색 결과 제목만 본 곳 둘(P-501·P-502. P-501의 소재지 Aarhus는 추정). 찾지 못함: 코펜하겐 밖의 전시 디자인 스튜디오, 건축 사무소는 넷뿐. 벤치마크는 요약 열람이라 인용이 원문과 글자가 다를 수 있음. Riksbank의 2027 상반기 값은 미게시.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). opus 비평 없음. 새 스웨덴어 문장은 없음(있던 문안을 다시 씀). 내부 화면의 새 말 둘은 영어만(내부 화면은 영어). 개인 구매자의 견적은 판매자 정보가 없어 내부 화면에서 만들어 보지 못함. 품목·선택 사양은 늘지 않음.
- 첫 Bash 호출 둘이 "This is not a judgement against Bash. Repeat the identical Bash call once now; it will be reviewed with the repository it runs in."로 한 번씩 되돌아옴(같은 호출을 되풀이해 통과). 셸 한 번이 2분 제한에 걸림("Command timed out after 2m 0s": 파일 복사 줄, 다시 해서 됨).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (58차)
- **먼저**: 떠 있는 커밋이 648a29a인지. 검수 57이 남긴 Y1 ~ Y4(모두 낮음).
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(아홉째 바퀴). 비평 56의 5위(휴대폰 줄 카드의 "+ Egen märkning")·4위(날짜: 개막일 → 단추 → 결과 한 줄)·6위의 나머지(주문 화면의 "Files for approval and CAD" 묶음). 머리줄이 끊겨 보이는지 테두리 속성으로 다시 재기. 새 바퀴이므로 opus 비평을 받을 것.
- 자동 연계: 내부 화면의 고객 이름·주소 칸을 기록의 값으로 미리 채움(걷다가 봄: 채운 칸 6 → 5), 견적서의 긴 링크를 짧은 글자로 보이게. 답 쪽 요약의 가구 목록(비평 56의 8위).
- 잠재 고객: 스웨덴 전역의 가게·진열(Västerås·Norrköping·Sundsvall·Gävle·Karlstad) 또는 덴마크의 전시 디자인 스튜디오(이번에 0). 검색 결과에 나온 주소만 엶.
- 운영: Riksbank의 2027 상반기 referensränta(12-31 뒤 한 번, 그 뒤 닫음).

## 2026-12-29 18:52 UTC (56차)

출발점: 55차 항목의 "다음에 볼 것"과 검수 55가 남긴 V1 ~ V5. **푸시 권한 통과**(`git push origin main` → 처음에는 작업 폴더가 492f11a에 머물러 "hint: … use 'git pull' before pushing again": 권한 오류가 아니라 뒤처진 폴더. 8928e05로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-29 13:25 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 a9a1403**(state ready, 배포 2026-12-29 13:10:42 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main의 사이트 코드(그 뒤 커밋 8928e05는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(181 → 184개). 메일 0통.

평가(55차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 55차의 판단은 모두 유지하되 "요약은 링크의 값을 그대로 보임"만 수정(상한·지난 날·만료·두 합계에서 숨기거나 바꿈).

걸어 본 가상 고객: **건축·디자인 사무소 직원**(여덟째 바퀴. 전시 테이블 1800 × 900 × 750 하나, 포디움 400 × 400 × 1100 셋, 진열 받침 300 × 300 × 100 무마감 넷. 유한회사, 배송, 석 달 뒤 사무소 전시. 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤 → 두 합계 견적에 답하는 쪽에서 수령으로 승인. 1280 영어·390 스웨덴어·320 영어, POST 가로챔. 스크립트 `docs/design/walk-56.cjs`, 화면 `docs/design/answer-two-1280-en-56.png`, `answer-two-390-sv-56.png`). **opus 비평을 받음**(`docs/design/critique-56.md`, 화면 열 장). 찾은 막힘과 고친 것:
1. **두 합계 견적에서 수령을 골라도 요약은 배송의 말**(검수 55의 V1, 비평 56의 2위) → 고르기 전에는 배송 줄 밑에 "Or you collect near Malmö instead: …" 한 줄, 수령을 고르면 "You collect near Malmö, as chosen below. …"·"Ready to collect …"·"Paid by invoice after collection …"로 바뀜. 보내기 단추 위에 **"You approve: 27 250 kr excl. VAT (…), collected near Malmö."**(굵은 한 줄).
2. **"if approved in time"이 언제까지인지 말하지 않음**(비평 56의 3위) → 링크의 유효일로 "if approved by 2027-01-20". 견적서(고객용 파일)의 조건에도 "This ready day holds if the quote is approved by …" 한 줄(55차에서 넘어온 "승인 기한 줄").
3. **`0202-01-15` 같은 연도를 둔 채 보내면 말없이 "no special day"로 나감**(V3) → 보내기를 멈추고 칸에 초점, "Check the year of that day. …". 치는 동안은 여전히 조용함.
4. **보내기 전의 40줄 안내가 그 화면에 없는 "사본 내려받기"를 가리킴**(V2) → "…which you can download on the page after sending."
5. **손으로 고친 링크의 `n=9999`·`pd=999`·지난 준비일·개인 견적의 지급 일수가 그대로 보임**(V4), **만료된 견적에도 요약이 보임**(V5) → 넷 모두와 만료 견적에서 요약 전체를 숨김(합계와 만료의 말은 그대로).
비평 56에서 하지 않고 57차로 넘긴 것: 4위(날짜 결정이 네 군데로 느껴짐: 비평 54의 5위와 같은 일), 5위(휴대폰 줄 카드에 자기 번호 넣는 곳이 안 보임), 6위(승인용 주문서·CAD 파일이 회색 글 밑에 묻힘, 보낸 뒤의 첫 사본이 .txt), 7위(첫 화면 예시는 부가세 포함, 구성기는 별도), 8위(답 쪽이 가구 목록을 보이지 않음). 1위("보내기 전에 링크를 나눌 길이 안 보임")는 사실과 다름: 접힌 묶음 `#handoff`에 "Copy a link"가 있음(캡처에서 접혀 있었음). 다만 접힌 제목이 눈에 띄지 않는다는 신호로 57차에 6위와 함께 봄. 비평이 본 깨진 곳: 보낸 뒤·답 쪽의 머리줄이 760·640 px에서 끊겨 보임(55차는 "캡처의 탓"이라 적음. 두 번째 지적이므로 57차에 `getBoundingClientRect`가 아니라 테두리 속성으로 다시 잼), 답 쪽의 "optional"이 따로 한 줄, 390 구성기의 "CAD (DXF)" 줄바꿈. 사이트로 풀 수 없는 막힘(그대로): 견적이 실제로 오는 날 수, 운임과 운송 일수, 하중 수치, 판매자 정보.

바꾼 것
- 사이트(가): 위 1 ~ 5(고객 화면 6건: 답 쪽 넷, 주문 화면 둘).
- 서비스의 폭(나): 고를 수 있는 것 38 / 44 그대로. 품목 7종 그대로. PLAN 9절 56차.
- 자동 연계(다): AUTOMATION 41절: 견적서의 `#quote-approve-by` 줄, `answerSummaryFromLink(search, todayIso)`의 상한(`ANSWER_SUMMARY_MAX_PIECES` 400, `ANSWER_SUMMARY_MAX_PAY_DAYS` 120)과 지난 준비일·개인 + 지급 일수 거름. 조건 6 / 12 그대로, 개입 수 그대로.
- 잠재 고객(라): **498곳 그대로**(새 곳 없음). 54·55차 20곳을 다시 봄: 다섯 줄만 고침(P-481 영업 확인, P-487 유선 번호와 주소, P-490 가게 있음, P-495 메일 도메인 어긋남, P-479 담당 변화의 단서). 자체 사이트 11곳은 모두 열람 실패. MARKETING 56차 절.
- 벤치마크: 로그인 없이 주문 상태를 보이는 곳: 조건을 다 갖춘 곳은 찾지 못함. 가장 가까운 것은 POLYWOOD(주문 번호 + 메일, Pending → Processing → Complete: 도움말 본문). BENCHMARK 56차 절.
- 운영(마): 다루지 않음(Riksbank의 2027 상반기 referensränta는 12-30 뒤: 57차에 한 번).
- 테스트 184개(+3. 55차의 문안 테스트 두 줄은 새 인자에 맞춤).

내린 판단(DIRECTION 표에 7줄): 두 합계 견적의 요약은 고른 쪽을 따르고 승인하는 합계를 단추 위에 적음 / 유효일을 승인 기한으로 견적서와 답 쪽에 적음 / 이상한 연도는 보내기를 멈춤(지난 날은 그대로 빼고 보냄) / 요약의 상한 400점·120일, 지난 준비일·만료·개인 + 지급 일수는 전체 숨김 / 벤치 쓰임의 기본값(비평 54의 6위)은 두지 않고 닫음 / 자체 사이트로 영업 여부를 메우는 일은 예약 실행에서 닫음 / 주문 번호 + 메일로 상태를 보는 쪽은 서버 없이는 두지 않음.

### 검수 목록 (56차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 주문의 보내기 단추는 `form button.primary`. 단체 구매자는 `input[name=organisation]`·`input[name=name]`·`input[name=email]`·`textarea[name=deliveryAddress]`를 채우면 보낼 수 있음. 견적 번호는 항목마다 다른 것을 쓸 것: 같은 탭에서 답한 번호는 양식이 아니라 그 답을 보임)
TWO56 = `?answer=SK-20261229-AB12-Q1&total=28450&collect=27250&until=2027-01-20&n=8&ho=d&fr=1200&rd=2027-02-12&pd=30`
ONE56 = `?answer=SK-20261229-CD34-Q1&total=28450&until=2027-01-20&n=8&ho=d&fr=1200&rd=2027-02-12&pd=30`
ARCH56 = `?order&items=table.1800.900.750.18.birch.domino*1~podium.400.400.1100.18.birch.domino*3~riser.300.300.100.18.raw.domino*4`
1. `TWO56`, 고르기 전: `#answer-summary` 안 배송 줄 밑에 `#answer-summary-either` "Or you collect near Malmö instead: no freight, the lower total above. You choose below when you approve." / "Eller så hämtar ni nära Malmö i stället: ingen frakt, den lägre summan ovan. Ni väljer nedan när ni godkänner."(1280 영어 464 × 40, 390 스웨덴어 302 × 60). `#answer-summary-ready` "Ready for delivery on 2027-02-12 if approved by 2027-01-20." / "Klart för leverans 2027-02-12 om offerten godkänns senast 2027-01-20."
2. `TWO56`에서 `input[name=answer][value=approve]`, `input[name=handoverPick][value=collect]`: `#answer-summary-handover` "You collect near Malmö, as chosen below. No freight; the lower total applies." / "Ni hämtar nära Malmö, enligt valet nedan. Ingen frakt; den lägre summan gäller.", `#answer-summary-ready` "Ready to collect on 2027-02-12 if approved by 2027-01-20." / "Klart att hämta 2027-02-12 om offerten godkänns senast 2027-01-20.", `#answer-summary-pay` "Paid by invoice after collection, 30 days." / "Betalas mot faktura efter hämtning, 30 dagar.", `#answer-summary-either` 없음. 보내기 단추 `#answer-send` 위에 `#answer-approving` "You approve: 27 250 kr excl. VAT (34 062,50 kr incl. VAT), collected near Malmö." / "Ni godkänner: 27 250 kr exkl. moms (34 062,50 kr inkl. moms), hämtas nära Malmö."(1280에서 512 × 40, 390에서 350 × 60). `value=deliver`로 바꾸면 "You approve: 28 450 kr excl. VAT (35 562,50 kr incl. VAT), delivered to your address.", 요약은 배송의 말과 `#answer-summary-either`로 돌아옴.
3. 2번에서 수령을 고른 채 이름·메일·`input[name=mayOrder]`를 채우고 `#answer-send` → POST 1건(`handover=collect near Malmö (total ex VAT 27250 kr)`), `#answer-done-handover` "Approved for collection near Malmö. …", `#answer-done-total`에 27 250 kr.
4. `ONE56`(합계 하나): `#answer-summary-either` 없음, 승인을 골라도 `#answer-approving` 없음, `#answer-summary-ready`는 "… if approved by 2027-01-20.", `#answer-summary-pay` "Paid by invoice after delivery, 30 days."
5. V4: `ONE56`에서 번호를 바꾸고 `n=8`을 `n=9999`로 / `pd=30`을 `pd=999`로 / `rd=2027-02-12`를 `rd=2026-12-01`로 / `&inc=1`을 더함(지급 일수와 함께) → 넷 모두 `#answer-summary` 없음, `#answer-total`은 있음. `n=400&pd=120`은 요약이 보임.
6. V5: `ONE56`에서 번호를 바꾸고 `until=2026-12-20` → `#answer-summary` 없음, `#answer-total`에 "The quote was valid until 2026-12-20." / "Offerten gällde till 2026-12-20.", 승인 칸은 비활성.
7. V3: `ARCH56`에서 단체 칸을 채우고 `#quote-by`에 `0202-01-15` → 누르기 전에는 `#quote-by-year`·`#quote-by-past` 둘 다 없음. `form button.primary` → POST 0건, 초점이 `#quote-by`, `#quote-by-year` "Check the year of that day. Pick a day from today on, or empty the field." / "Kontrollera årtalet. Välj en dag från och med i dag, eller töm fältet."(1280에서 x 854, 388 × 40. 390에서 350 × 40). 오늘 + 10일로 고치면 그 줄이 사라지고 보내면 POST 1건, `quoteWantedBy`가 그 날로 시작.
8. V2: 45줄 주문(55차 목록 5번과 같은 방법: 40줄 주소를 연 뒤 `localStorage`의 `showroom-order-v1`에 다섯 줄을 더해 `?order`를 엶)에서 접힌 묶음 `#handoff`를 펴면 `.order-link-cut` "This request has 45 lines and a link carries the first 40. The whole list is in the copy of the request, which you can download on the page after sending." / "Förfrågan har 45 rader och en länk rymmer de första 40. Hela listan finns i kopian av förfrågan, som ni kan ladda ner på sidan efter att ni har skickat.". 보낸 뒤의 `#done-link-cut`은 55차의 글 그대로("…download the copy of the request instead.").
9. `npm test` 184개 통과. 그 가운데 "session 56" 묶음(테스트 셋): 손으로 고친 요약 열 가지, 견적서의 `<li id="quote-approve-by">`(영어 "This ready day holds if the quote is approved by 2027-01-20. …", 스웨덴어 "Dagen gäller om offerten godkänns senast 2027-01-20. …"), 새 문안이 두 언어에. 견적서의 그 줄은 화면에서 걷지 않음(내부 화면의 견적 만들기는 이 세션이 화면으로 보지 않음: 테스트로만).
10. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, 구성기(`?p=table&w=1800&d=900&h=750&t=18&f=birch`), `ARCH56`, 보낸 뒤 화면, `TWO56`(답하기 전·뒤).

### 검수 결과
- **판정: 반영됨.** 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 Netlify에서 읽음: 떠 있는 커밋 **fb2b794**(= 푸시한 커밋), state ready, 배포 **2026-12-29 19:08:49 UTC**. 그 커밋을 새 폴더에 복제·빌드해(테스트 184개) 1280·390·320, 영어·스웨덴어로 본 **목록 10 / 10 있음**, 잰 크기 일치, 화면 오류 0, 가로 넘침 0. 9번의 견적서 줄은 함수 호출로 확인(내부 화면은 걷지 않음). 보고 전문은 `docs/design/verify-56.md`. 이번 세션의 사이트 배포 횟수: 1.
- 배포 주소를 한 번 열어 봄(검수): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함(로그인 화면이 뜬 것이 아니라 열람 권한 요청에서 막힘: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`).
- **목록 밖 결함(고치지 않고 57차의 푸시에 묶음. 높음 없음)**:
  - X1(중간) **승인 기한이 준비되는 날과 맞는지 보지 않음.** 견적 칸에 준비일 2027-01-05, 유효일 2027-01-28을 넣어도 `quoteMissing`이 통과시키고 견적서가 "This ready day holds if the quote is approved by 2027-01-28."을 적음(준비일 뒤에 승인해도 그 날이 유지된다는 말). 답 쪽도 `…&until=2027-01-20&…&rd=2027-01-05…`에서 "Ready to collect on 2027-01-05 if approved by 2027-01-20." 준비일이 유효일보다 뒤여도 간격이 제작 기간보다 짧으면 같음. 이 세션의 판단("유효일 = 승인 기한")이 낸 틈. 57차: 내부 화면에서 `validUntil + 제작 기간 > readyDate`면 견적을 만들지 않거나 경고하고(`documents.ts`의 `quoteMissing` 855행 근처), 답 쪽은 `rd <= until`이면 "by <날짜>"를 쓰지 않음(`Answer.tsx`의 `#answer-summary-ready`).
  - X2(낮음) `#quote-by`에 2999-01-01·20270-01-15 같은 먼 연도를 넣고 보내면 말없이 나감(`Order.tsx` 1162행의 `quoteByTyping`은 2000년 전만 봄). 57차: 오늘 + 2년을 넘는 날도 같은 말로 멈춤.
  - X3(낮음) 한 번 멈춘 뒤에는 칸을 비우고 다시 치는 동안에도 "Check the year…"가 뜸(`quoteByStop`을 끄지 않음). 57차: 칸이 바뀌면 끔.
  - X4(낮음) `until`이 없거나 틀린 링크(`until=2027-02-30`)는 만료를 모른 채 요약을 "if approved in time"으로 보임. 57차: 유효일을 읽지 못하면 요약을 숨김(V4와 같은 원칙).
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 휴대폰·Safari·Firefox·낭독기, 내부 화면에서 견적서를 만들어 답 쪽까지 가는 흐름, 개인 구매자 주문 화면의 40줄 안내.

막힌 것(오류 문구)
- 리서치: **자체 사이트 11곳이 모두 열람 실패**(P-479·483·485·487·488·491·492·494·495·496·497): `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`. 검색 결과에 없던 주소(행에 적힌 자체 사이트)는 사람의 허락을 묻는데 예약 실행에는 답할 사람이 없음: 폐업의 신호가 아님. 웹 호출 30 / 30. 미조사 셋(P-484·486·498: 상한), 검색 제목만 본 넷(P-480·482·489·493). 찾지 못함: 2027-01-10 뒤의 전시 일정, 가게의 진열 방식, 조건을 다 갖춘 주문 상태 쪽.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 스웨덴어 새 문장 아홉은 원어민 검토가 아님. 견적서의 새 줄과 견적서가 만든 링크는 테스트로만 봄(내부 화면을 화면으로 걷는 일은 또 넘김: 세 세션째). 잠재 고객은 늘지 않음. 운영(마)은 다루지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (57차)
- **먼저**: 떠 있는 커밋이 fb2b794인지. 검수 56이 남긴 X1(중간: 승인 기한과 준비되는 날)·X2 ~ X4(낮음).
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(여덟째 바퀴). 비평 56의 4 ~ 8위에서 고름: 먼저 6위(승인용 주문서·CAD를 합계 바로 밑 "Files for approval and CAD" 묶음으로, 보낸 뒤의 첫 사본을 주문서로)와 5위(휴대폰 줄 카드의 "+ Egen märkning"), 그다음 4위(날짜: 개막일 → 단추 → 결과 한 줄). 머리줄이 끊겨 보이는지 다시 재기. **내부 화면에서 견적서를 만들어 그 링크로 답 쪽까지 화면으로 걷기**(세 번 넘김: 이번에는 맨 먼저).
- 자동 연계: 답 쪽의 요약에 가구 목록을 실을지(비평 56의 8위: 링크 길이와 40줄 한도), 요약의 날짜를 긴 날짜로.
- 잠재 고객: 새 곳을 늘릴 것(이번에 0). 덴마크의 미술·디자인·건축 또는 스웨덴 전역의 가게 차례. 리서치에는 **검색 결과에 나온 주소만 열라고 할 것**(행에 적힌 자체 사이트는 예약 실행에서 열리지 않음). 벤치마크는 맞춤 가구의 "주문 뒤 무엇이 언제"를 주문 확인 쪽에 적는 곳 한 곳.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음).

## 2026-12-29 12:52 UTC (55차)

출발점: 54차 항목의 "다음에 볼 것"과 검수 54가 남긴 D2·D4·D5·N1. **푸시 권한 통과**(`git push origin main` → 처음에는 작업 폴더가 492f11a에 머물러 "hint: … use 'git pull' before pushing again"이 나옴: 권한 오류가 아니라 뒤처진 폴더. 701e9fc로 빨리 감은 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신(12-29 09:05 UTC)이 저장소 data.json과 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 62ccc54**(state ready, 배포 2026-12-29 07:21:46 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main의 사이트 코드(그 뒤 커밋 701e9fc는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 가지가 새로 보이나 main이 아니라 보지 않음). `npm ci`·테스트·빌드 통과(178 → 181개). 메일 0통.

평가(54차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 54차의 판단은 "비평 54의 1 ~ 3위는 55차" 하나만 수정(1위는 구현, 2·3위는 닫음), 나머지 유지.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(여덟째 바퀴. 진열 받침 300 × 300 × 100 여섯, 진열 큐브 400 × 350 × 400 둘, 전시 테이블 1200 × 700 × 900 하나 = 25 100 kr 부가세 별도. 유한회사 556000-0000, 배송, 개막 2027-04-10. 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤 → 견적에 답하는 쪽에서 승인. 1280 영어·390 스웨덴어·320 영어, POST 가로챔. 스크립트 `docs/design/walk-55.cjs`, 화면 `docs/design/answer-summary-1280-en-55.png`, `answer-summary-390-sv-55.png`). opus 비평은 받지 않음(비평 54의 남은 순위가 이번 일). 찾은 막힘과 고친 것:
1. **답 쪽이 합계만 보여 무엇을 승인하는지 모름**(비평 54의 1위: 견적서를 닫고 링크만 연 사람) → 합계 밑에 "What the quote says": 가구 수, 배송/수령과 운임, 준비되는 날, 지급 일수. 견적서의 링크가 싣고 옴(사람이 더 적는 칸 없음). 꼴이 어긋난 링크·옛 링크·손으로 고친 번호에서는 보이지 않음.
2. **40줄을 넘는 요청의 링크가 말없이 잘림**(검수 54의 D2) → 보낸 뒤 화면과 넘기는 링크 묶음에 "This request has 45 lines and a link carries the first 40. …".
3. **촉박한 주문에서 견적을 받고 싶은 날이 개막 뒤여도 말이 없음**(D4) → "That is after 19 January 2027, the day you need the pieces. A quote that late cannot keep your date."
4. **연도를 치는 동안 "That day has already passed"가 깜빡임**(D5) → 2000년 전의 값에는 말하지 않음.
5. **Peppol의 빈 조직번호에 형식 안내가 뜸**(N1) → 브라우저의 필수 안내("Please fill out this field.")로. 틀린 번호·공백은 여전히 POST 0건(D1의 교훈대로 단추로 눌러 봄).
이 세션이 화면에서 보고 고치지 않은 것: 없음(보낸 뒤 화면의 머리줄이 전체 화면 캡처에서 반만 그어져 보였으나 재 보니 1280 폭 전체: 캡처의 탓). 사이트로 풀 수 없는 막힘(그대로): 견적이 실제로 오는 날 수, 운임과 운송 일수, 하중 수치, 판매자 정보. 하지 않은 것: 비평 54의 5위(날짜 문장을 세 곳에서 하나로), 6위(벤치 쓰임의 기본값), 7위(주문 번호로 여는 쪽), 견적서의 "승인 기한" 줄.

바꾼 것
- 사이트(가): 위 1 ~ 5(고객 화면 5건).
- 서비스의 폭(나): 고를 수 있는 것 38 / 44 그대로. 품목 7종 그대로. PLAN 9절 55차.
- 자동 연계(다): AUTOMATION 40절: `answerLinkQuery`의 요약(`n`·`ho`·`fr`·`rd`·`pd`), `answerSummaryFromLink`, 견적서가 링크를 채움. 조건 6 / 12 그대로, 개입 수 그대로.
- 잠재 고객(라): **498곳**(+10: 스웨덴 남부의 가게·진열 아홉과 전시관 하나, P-489 ~ P-498. 적합도 2 ~ 4, 모두 추정, 요약 열람, **열 곳 모두 현재 영업 미확인**, 대표 경로 미확인 넷). MARKETING 55차 절.
- 운영(마): 다루지 않음(Riksbank의 2027 상반기 referensränta는 12-30 뒤: 56차에 한 번).
- 벤치마크: 실제 판매자의 온라인 승인 화면은 찾지 못함. Quotient의 예시 견적 한 장과 cutmy·Pickawood의 상품 쪽(요약 열람). BENCHMARK 55차 절.
- 테스트 181개(+3. 옛 테스트 한 줄은 링크의 새 부분에 맞춤).

내린 판단(DIRECTION 표에 6줄): 답 링크에 요약을 싣고 어긋나면 전체를 숨김 / 다른 기기의 읽기 전용 답은 상태 쪽과 묶어 닫음 / 줄별로 빼고 승인은 두지 않음 / 링크 한도 40줄은 두고 잘린다고 말함 / 낮음 셋(D4·D5·N1)의 고침 / 가게 10곳은 "현재 영업 미확인"으로 넣고 The Glass Factory는 공공 전시장, 남부의 가게·진열은 닫음.

### 검수 목록 (55차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 주문의 보내기 단추는 `form button.primary`. 단체 구매자는 `input[name=organisation]`·`input[name=name]`·`input[name=email]`·`textarea[name=deliveryAddress]`를 채우면 보낼 수 있음)
ANS55 = `?answer=SK-20261229-AB12-Q1&total=28450&until=2027-01-20&n=9&ho=d&fr=1200&rd=2027-02-12&pd=30`
SHOP55 = `?order&items=riser.300.300.100.18.birch.domino*6~cube.400.350.400.18.birch.domino*2~table.1200.700.900.18.oil.domino*1`
1. `ANS55`: 합계 상자 `#answer-total` 밑, 네 답 위에 `#answer-summary`. 제목 "What the quote says" / "Det här står i offerten", 줄 넷: `#answer-summary-pieces` "9 pieces, as listed in the quote." / "9 möbler, enligt offertens rader.", `#answer-summary-handover` "Delivered to your address. Freight is 1 200 kr excl. VAT and is part of the total." / "Levereras till er adress. Frakten är 1 200 kr exkl. moms och ingår i summan.", `#answer-summary-ready` "Ready for delivery on 2027-02-12 if approved in time." / "Klart för leverans 2027-02-12 om offerten godkänns i tid.", `#answer-summary-pay` "Paid by invoice after delivery, 30 days." / "Betalas mot faktura efter leverans, 30 dagar.", 밑에 "A reminder from the link. The quote file has every line and decides if the two differ." / "En påminnelse från länken. Offertfilen har alla rader och gäller om de två skiljer sig."(1280 영어에서 x 64, 512 × 204. 390 스웨덴어에서 350 × 264. 320 영어에서 280 × 322).
2. 개인·수령 `?answer=SK-20261229-CD34-Q1&total=5250&until=2027-01-20&inc=1&n=1&ho=c&rd=2027-02-12`: "1 piece, as listed in the quote." / "1 möbel, enligt offertens rader.", "You collect near Malmö. No freight." / "Ni hämtar nära Malmö. Ingen frakt.", "Ready to collect on 2027-02-12 if approved in time." / "Klart att hämta 2027-02-12 om offerten godkänns i tid.", 지급 줄 `#answer-summary-pay` 없음.
3. 요약이 **없어야** 하는 셋: 옛 링크 `?answer=SK-20261229-EF56-Q1&total=28450&until=2027-01-20`(합계 `#answer-total`은 있음), 운임이 합계보다 큰 링크(`ANS55`의 `fr=1200`을 `fr=99999`로), `ANS55`를 연 뒤 `#answer-quote`에 다른 번호 `SK-20261229-ZZ99-Q1`을 적음(합계도 사라짐).
4. `ANS55`에서 승인(`input[name=answer][value=approve]`), 이름·메일, `input[name=mayOrder]`를 채우고 `#answer-send` → POST 1건(`answer=approve`, `totalExVat=28450`), `#answer-done` "Quote approved" / "Offerten är godkänd". 같은 탭에서 `ANS55`를 다시 열면 양식이 아니라 그 답이 보임(40차부터의 동작: 그대로여야 함).
5. D2: 45줄 주문(주소로는 40줄까지만 열리므로 `localStorage`의 `showroom-order-v1` 배열에 다섯 줄을 더해 `?order`를 엶)을 보내면 보낸 뒤 화면의 `#done-link` 밑에 `#done-link-cut` "This request has 45 lines and a link carries the first 40. For the whole list, download the copy of the request instead." / "Förfrågan har 45 rader och en länk rymmer de första 40. Ladda ner kopian av förfrågan för hela listan."(1280에서 x 64, 632 × 58. 390에서 350 × 77). `SHOP55`(세 줄)를 보내면 그 줄 없음. 보내기 전 화면의 접힌 묶음 `#handoff` 안에도 `.order-link-cut`(같은 글. 묶음을 펴야 보임).
6. D4: `SHOP55`에서 `input[name=deadline]`에 오늘 + 21일, `#quote-by`에 오늘 + 80일 → `#quote-by-after` "That is after <개막일>, the day you need the pieces. A quote that late cannot keep your date." / "Det är efter den <개막일>, den dag ni behöver möblerna. En så sen offert kan inte hålla ert datum."(1280에서 x 854, 388 × 58), `#quote-by-late` 없음. `#quote-by`를 오늘 + 7일로 → 두 줄 모두 없음.
7. D5: `#quote-by`에 `0002-01-15`, `0020-01-15`, `0202-01-15` → `#quote-by-past` 없음. `2026-12-01` → `#quote-by-past` "That day has already passed, …".
8. N1: `SHOP55`에서 단체 칸을 채우고 `#invoice-peppol`, `#org-number`를 비운 채 `form button.primary` → POST 0건, `validity.valueMissing` true, `validity.customError` false(브라우저의 필수 안내). `2120` → POST 0건, 글 "Ten digits, for example 212000-0000. …". 공백 셋 → POST 0건, "Write something other than spaces here." / "Skriv något annat än mellanslag här.".
9. `npm test` 181개 통과. 그 가운데 "session 55" 묶음(테스트 셋): 링크의 요약 쓰기·읽기와 어긋난 링크 열 가지, 운임 줄이 있는 배송 견적서의 링크(`&n=8&ho=d&fr=950&rd=2027-02-12&pd=30`), 새 문안이 두 언어에.
10. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, 구성기(`?p=riser&w=300&d=300&h=100&t=18&f=oil`), `SHOP55`, 보낸 뒤 화면, `ANS55`(답하기 전·뒤).

### 검수 결과
- **판정: 반영됨.** 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 Netlify에서 읽음: 떠 있는 커밋 **a9a1403**(= 푸시한 커밋), state ready, 배포 **2026-12-29 13:10:42 UTC**(한 번 읽음). 그 커밋을 새 폴더에 복제·빌드해(테스트 181개) 1280·390·320, 영어·스웨덴어로 본 **목록 10 / 10 있음**, 잰 크기 일치, 화면 오류 0, 가로 넘침 0. 보고 전문은 `docs/design/verify-55.md`. 이번 세션의 사이트 배포 횟수: 1.
- 배포 주소를 한 번 열어 봄(검수): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함(검수가 본 것: `PROVENANCE_REQUIRED … "The permission request for this URL was not answered in time. Do not retry."`).
- 목록의 주소 하나가 틀림: 10번의 구성기 주소 `f=oil`은 없는 마감 이름이라 `f=birch`로 읽힘(화면은 같음. 53차 채점에서 지적된 것과 같은 실수를 이 세션이 되풀이함).
- **목록 밖 결함(고치지 않고 56차의 푸시에 묶음. 높음 없음)**:
  - V1(중간) 두 합계 견적(`&collect=`)에서 "수령"을 골라도 요약은 "Delivered … Freight … part of the total / Ready for delivery" 그대로임. 견적서가 실제로 만드는 링크에서 남(`Answer.tsx`의 `#answer-summary`, `documents.ts`의 `quoteHtml`). 56차: 수령을 고르면 요약의 배송 줄을 수령의 말로 바꾸거나, 두 합계일 때는 배송 줄에 "배송을 고르면"을 붙임.
  - V2(낮음) 보내기 전 화면의 40줄 안내가 "download the copy of the request"라 하나 그 화면에는 사본 내려받기가 없음(`Order.tsx`의 `.order-link-cut`). 56차: 그 자리의 글을 "보낸 뒤 화면에서 사본을"로.
  - V3(낮음) `#quote-by`에 `0202-01-15` 같은 연도를 둔 채 보내면 말없이 `quoteWantedBy=no special day`로 나감(D5의 고침이 낸 틈). 56차: 보낼 때는 그 값을 지난 날처럼 말함.
  - V4(낮음) 손으로 고친 링크의 `n=9999`, `pd=999`, 지난 `rd`, `inc=1`과 `pd=30`이 요약에 그대로 보임(`answerSummaryFromLink`). 56차: 상한(가구 수·지급 일수)과 "오늘보다 앞선 날은 숨김".
  - V5(낮음) 만료된 견적에도 요약이 "if approved in time"으로 보임. 56차: 만료면 요약을 숨기거나 글을 바꿈.
- 검수가 보지 못한 것: 배포 주소의 화면(배포 파일이 로컬 빌드와 같은지), 실제 Netlify Forms 수신, Chromium 밖의 브라우저·실제 기기·낭독기, 내부 화면에서 견적서를 만드는 흐름.

막힌 것(오류 문구)
- 리서치: 열람 실패 0. 웹 호출 30 / 30, 모든 열람이 요약 열람이고 대부분 제3자 안내 쪽. 찾지 못함: 실제 판매자의 온라인 승인 화면, Halland의 새 가게, 열 곳의 현재 영업 여부.
- 이 세션의 걷기에서 한 번 멈춤: 걷기 스크립트가 같은 탭에서 답한 견적 번호를 다시 열어 양식을 기다림(`page.waitForSelector: Timeout 30000ms exceeded. … waiting for locator('#answer-quote') to be visible`): 사이트의 결함이 아니라 스크립트의 것(답한 번호는 답을 보임). 번호를 바꿔 다시 걸음.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 스웨덴어 새 문장 열둘은 원어민 검토가 아님. 견적서가 만든 링크는 테스트로만 봄(화면에서는 링크를 손으로 짜서 엶). opus 비평 없음. 운영(마)은 다루지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (56차)
- **먼저**: 떠 있는 커밋이 a9a1403인지. 검수 55가 남긴 V1(중간)·V2 ~ V5(낮음). 검수 목록의 주소에 마감 이름은 `birch`·`raw`처럼 실제 id만 쓸 것.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(여덟째 바퀴). opus 비평을 받을 것(두 세션에 한 번). 비평 54의 5위(날짜 문장을 왼쪽·오른쪽·보낸 뒤에서 하나로), 6위(벤치 쓰임의 기본값: 하거나 닫음). 내부 화면에서 견적서를 만들어 그 링크로 답 쪽까지 화면으로 걷기.
- 자동 연계: 견적서에 "승인 기한" 줄, 요약의 날짜를 긴 날짜로 쓸지.
- 잠재 고객: 54·55차 20곳의 자체 사이트에서 영업 여부·대표 경로 메우기. 벤치마크는 주문 상태를 로그인 없이 보여 주는 곳 한 곳(8회 먼저). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음).

## 2026-12-29 06:52 UTC (54차)

출발점: 53차 항목의 "다음에 볼 것"과 검수 53이 남긴 W1 ~ W6. **푸시 권한 통과**(`git push origin main` → "Everything up-to-date". 작업 폴더가 492f11a에 머물러 있어 먼저 f6fcffb로 빨리 감기). 프로젝트 문서의 갱신(12-29 01:25 UTC)이 저장소와 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 09c22d6**(state ready, 배포 2026-12-29 01:12:56 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main의 사이트 코드(그 뒤 커밋 f6fcffb는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(170 → 178개). 메일 0통. 푸시한 사이트 커밋: **774923b**, 검수 뒤 고침 **62ccc54**.

평가(53차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`. 53차의 판단은 `picked: true`(다시 연 요청의 청구 방식을 "손으로 고름"으로 되살림) 하나만 폐기, 나머지 유지.

걸어 본 가상 고객: **상업 갤러리 운영자**(여덟째 바퀴. 포디움 350 × 350 × 1100 다섯, 진열 받침 300 × 300 × 100 셋, 무마감 벤치 하나 = 35 450 kr. 유한회사 556000-0000, 배송, 개막 2027-03-13, 나중에 아트페어로 옮길 수 있음. 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤 → 링크 복사 → 깨끗한 브라우저에서 링크 열기 → 고치기 → 견적에 답하는 쪽. 1280 영어·390 스웨덴어·320 영어, POST 가로챔. 스크립트 `docs/design/walk-54.cjs`, `walk-54b.cjs`, 화면 `docs/design/quoteby-1280-en-54.png`, `travel-390-sv-54.png`). **opus 비평을 받음**(`docs/design/critique-54.md`: 순위 여덟, 답 쪽 `?answer`를 처음 봄). 찾은 막힘과 고친 것:
1. **견적이 언제 오는지 어디에도 없음**(비평 53의 4위. 값은 YJ만 앎) → 날짜 묶음 끝에 "When do you need the quote?": 날짜 칸 하나(바람이며 약속 아님). 지난 날은 경고하고 보내지 않음. 승인 기한보다 늦은 날이면 "That is after 29 January 2027, the day the quote has to be approved by to keep your date."
2. **보낸 요청이 그 탭에만 있음**(비평 53의 4위) → 보낸 뒤 화면에 "Copy a link to these pieces": 가구와 선택만 든 링크(이름·메일·주소·상태 없음). 깨끗한 브라우저에서 열어 아홉 점과 개막일이 그대로임을 봄.
3. **아트페어로 다시 옮길 가구를 묻는 곳이 없음**(비평 54의 8위) → 접힌 묶음 위에 "Will the pieces travel again, for example to a fair?": No / Yes: quote packaging to use again / Yes: quote flat-packed too. 값과 가능 여부는 견적이 글로 답함.
4. **답 쪽의 배송·수령 선택이 연락 칸 뒤에 나타나고 승인이 주문이라는 말이 없음**(비평 54의 4위) → 선택을 승인 바로 밑으로, 승인의 설명을 "This is your order, everything as quoted."
5. **민간 회사에게 "Public sector: choose E-invoice (Peppol)…" 줄이 보임**(이 세션이 화면에서 봄) → 2로 시작하지 않는 열 자리 번호를 적으면 그 줄이 사라짐.
6. 검수 53의 결함 여섯: **W1** 띄어 쓴 번호·긴 줄표·`SE…01`·`16…`이 Peppol 전환 뒤에도 형식 검사를 지남(잘못된 번호는 "Ten digits, for example 212000-0000. Spaces, 16… in front and SE…01 are read too."로 막음). **W2** 다시 연 요청에서 번호를 민간으로 고치면 PDF로 돌아옴. **W3** 받는 날 단추는 제작 5주 뒤의 날만 권함. **W6** 개막이 제작 기간보다 가까우면 보낸 뒤 화면에 한 줄. **W4·W5** 아래 자동 연계.
사이트로 풀 수 없는 막힘(그대로): 견적이 실제로 오는 날 수, 운임과 운송 일수, 하중 수치, 판매자 정보, 재사용 포장의 값. 이 고객이 메일 없이 끝내지 못하는 곳(비평 54의 4절): 답 쪽에서 무엇을 승인하는지(합계만 보임), 승인이 접수됐는지의 확인, 운송 일수가 0일로 읽히는 날짜 문장, 파손 신고의 길. 하지 않은 것: 비평 54의 1 ~ 3위(답 쪽의 요약·접수 확인·줄별 빼기: 합쳐 열 시간 남짓), 5위(날짜 문장 하나로), 6위(벤치 쓰임의 기본값 없애기), 7위(주문 번호로 여는 쪽), 비평 53의 7위 나머지(가구별 통과 치수)·벽 사이 여유 한 줄.

바꾼 것
- 사이트(가): 위 1 ~ 6(고객 화면 10건 + 내부 3건).
- 서비스의 폭(나): 고를 수 있는 것 **36 / 42 → 38 / 44**(견적을 받고 싶은 날, 다시 옮길 가구). 품목 7종 그대로(운반용 포장을 품목으로 두는 안은 ROI를 내지 않음: 입력이 전부 가정). PLAN 9절 54차.
- 자동 연계(다): AUTOMATION 39절: 접수 필드 `quoteWantedBy`·`travelAgain`, 견적 사유 `reuse`, 작업 지시서의 "TRAVEL AGAIN" 줄, 기록 책상의 `#record-quote-by`, 고객용 견적서의 `#quote-bench-use`, 조직번호를 읽는 곳 하나(`orgNumberDigits`), 기록 표의 W4·W5. 견적 뒤의 철회는 닫음(판단). 조건 6 / 12 그대로.
- 잠재 고객(라): **488곳**(+10: Småland·Halland·Kalmar län의 공공 전시장, P-479 ~ P-488. 적합도 2 ~ 4, 모두 추정, 요약 열람). **열 곳 모두 2027 일정 미확인**, 대표 경로는 여섯 곳 미확인. Blekinge 0곳. MARKETING 54차 절.
- 운영(마): 다루지 않음(Riksbank의 2027 상반기 referensränta는 12-30 뒤라 55차에).
- 벤치마크: 2곳(**Tailor-made, Really Well Made**: 요약 열람, 둘 다 약함. 구현할 것 없음). BENCHMARK 54차 절.
- 테스트 178개(+8. 옛 테스트 두 줄은 새 칸과 `SE…01` 읽기에 맞춤).

내린 판단(DIRECTION 표에 9줄): 견적을 받고 싶은 날은 고객이 고르고 약속하지 않음 / 링크에는 가구와 선택만 / 다시 옮길 가구는 견적의 질문으로, 대여·회수는 두지 않음 / 조직번호는 한 가지로 읽음(38차의 "SE…01은 읽지 않음" 폐기) / 다시 연 요청의 청구 방식은 보낸 그대로(53차 폐기) / 견적 뒤의 철회는 만들지 않고 닫음(답 쪽의 "거절"이 그 길) / 답 쪽의 승인은 "주문", 배송·수령은 바로 밑. 비평 54의 1 ~ 3위는 55차 / 민간 번호에는 공공 안내를 숨김 / 전시장 10곳은 요약 열람으로 넣고 벤치마크에서 구현할 것 없음.

### 검수 목록 (54차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 단체 구매자는 `input[name=organisation]`·`input[name=name]`·`input[name=email]`·`textarea[name=deliveryAddress]`를 채우면 보낼 수 있음)
GAL54 = `?order&items=podium.350.350.1100.18.birch.domino*5~riser.300.300.100.18.birch.domino*3~bench.1200.400.450.18.raw.domino*1`
1. `GAL54`: 날짜 묶음("When do you need them?") 끝에 `#quote-by-title` "When do you need the quote?" / "När behövs offerten?", 날짜 칸 `#quote-by`(라벨 "Quote wanted by" / "Offerten önskas senast"), 안내 `#quote-by-hint` "For example before a meeting that decides the purchase. This is your wish, not a promised day. Leave it empty if no day matters." / "Till exempel före ett möte där köpet beslutas. …"(칸은 1280에서 x 854, 388 × 43, 390에서 350 × 44, 320에서 280 × 44).
2. 1번에서 `#quote-by`에 `2026-12-01` → `#quote-by-past` "That day has already passed, so it is not sent. Pick a later day or empty the field." / "Den dagen har redan passerat, så den skickas inte med. …". `input[name=deadline]`에 `2027-03-13`, `#receive-quick-7`("A week before (Fri 5 March)")을 누른 뒤 `#quote-by`에 `2027-03-01` → `#quote-by-late` "That is after 29 January 2027, the day the quote has to be approved by to keep your date." / "Det är efter den 29 januari 2027, …". `2027-01-15`면 두 줄 모두 없음. 새로고침해도 날짜가 남음.
3. 2번(`2027-01-15`)으로 보냄 → POST `quoteWantedBy=2027-01-15 (the customer's wish, nothing was promised)`, `orderRecord`의 choices에 `quoteBy`, 보낸 뒤 `#done-quote-by` "Quote wanted by 15 January 2027 (your wish, not a promised day)" / "Offerten önskas senast 15 januari 2027 (ett önskemål, inget utlovat datum)". 비우고 보내면 `quoteWantedBy=no special day`, 그 줄 없음. `#done-change-btn`으로 다시 열면 날짜가 돌아옴.
4. 보낸 뒤 화면: `#done-link`에 단추 `#done-link-btn` "Copy a link to these pieces" / "Kopiera en länk till möblerna"와 글 "Opens the same pieces on another device. It carries the pieces, your own marks and your choices, not your contact details, and does not show the status of the request." / "Öppnar samma möbler på en annan enhet. Den innehåller möblerna, era egna märkningar och era val, inte era kontaktuppgifter, …"(둘째 푸시에서 글을 바꿈: 검수 D3. 첫 푸시의 수치는 1280에서 x 64, 632 × 62, 단추 204 × 40, 390에서 350 × 84였고 글이 길어져 높이는 달라짐). 누르면 단추가 "Link copied" / "Länken är kopierad", 클립보드의 링크는 `?order&items=…&c=…`이고 이름·메일·주소가 없음. 그 링크를 새 브라우저에서 열면 같은 아홉 점과 개막일 2027-03-13, 이름 칸은 빔.
5. `GAL54`: "More choices" 묶음 **위**에 `#travel-title` "Will the pieces travel again, for example to a fair?" / "Ska möblerna flyttas igen, till exempel till en mässa?", 단추 `#travel-no` "No" / "Nej"(처음에 눌림), `#travel-packaging` "Yes: quote packaging to use again" / "Ja: offerera emballage att använda igen", `#travel-flat` "Yes: quote flat-packed too" / "Ja: offerera även platt paket"(`#travel-choices` 1280·390에서 한 줄 388 × 68·350 × 68, 320에서 280 × 84). `#travel-note`가 선택을 따라 바뀜. 벤치가 없는 주문(`?order&items=cube.400.350.400.18.birch.domino*1`)에도 있음(벤치 물음은 없음). 새로고침해도 선택이 남음.
6. 5번에서 `#travel-flat`으로 보냄 → POST `travelAgain=yes: quote reusable packaging and the pieces flat-packed too`, `manualReasons`에 `reuse`, `jobSheet`에 "TRAVEL AGAIN", 보낸 뒤 `#done-travel` "The pieces will travel again: reusable packaging and a flat-packed build are quoted" / "Möblerna ska flyttas igen: återanvändbart emballage och platt paket offereras", "The quote will answer"에 "Whether the pieces can be packed to travel again, and what that costs." / "Om möblerna kan packas för att flyttas igen, och vad det kostar.". 고르지 않으면 `travelAgain=no`. `#done-change-btn`으로 다시 열면 선택이 돌아옴.
7. 답 쪽 `?answer=SK-20261229-AB12-Q1&total=28450&collect=27250&until=2027-01-20`(스웨덴어는 `&lang=sv`): 승인 선택의 설명이 "This is your order, everything as quoted." / "Det här är er beställning, allt enligt offerten.". 승인(`input[name=answer][value=approve]`)을 고르면 `#answer-handover`(배송·수령 두 합계)가 네 답 **바로 밑, 이름 칸 위**에 나타남(1280에서 x 64, 512 × 151. 390에서 350 × 205).
8. W1: `GAL54`의 `#org-number`에 `212 000-1124`, `212000–1124`(긴 줄표), `SE212000112401`, `162120001124`를 차례로(청구 방식을 손으로 고르지 않은 새 탭에서) → 매번 `#invoice-peppol`이 눌리고 `document.getElementById('org-number').checkValidity()`가 true, 보내기가 됨(POST `invoiceMethod=peppol`). Peppol을 고른 채 `2120`이면 유효하지 않고 글은 "Ten digits, for example 212000-0000. Spaces, 16… in front and SE…01 are read too." / "Tio siffror, till exempel 212000-0000. Mellanslag, 16… framför och SE…01 läses också."
9. W2: 공공 번호로 Peppol이 된 채 보낸 뒤 `#done-change-btn` → `#invoice-peppol`이 눌려 있고 `#public-body-auto`가 보임 → 번호를 `556000-0000`으로 고치면 `#invoice-email`이 눌리고 `#public-body-auto` 없음.
10. W3·W6: `GAL54`에서 `input[name=deadline]`에 오늘 + 21일 → `#receive-quick` 없음. 그대로(받는 날 비움, 배송) 보내면 보낸 뒤 화면에 `#done-opening-tight` "Your opening date is closer than the usual 5 weeks of making and no latest receiving day was given. The quote says whether the date can be kept. Nothing is promised before that." / "Öppningsdatumet ligger närmare än de vanliga 5 veckornas tillverkning …"(1280에서 x 64, 632 × 58), `#done-approve-by` 없음.
11. `GAL54`: 조직번호가 비면 `#public-hint`("Public sector: choose E-invoice (Peppol). …")가 보임, `556000-0000`을 적으면 **사라짐**, `212000-1124`면 보임.
12. 내부 화면 `?order&internal`: 3번의 `orderRecord`를 `#record-paste`에 붙이면 `#record-quote-by` "The customer asks for the quote by 2027-01-15 (a wish, nothing was promised)."
13. `npm test` 178개 통과. 그 가운데 "session 54" 묶음 둘(테스트 여덟): 조직번호 읽기, 견적 날의 보관과 기록, 견적서의 `quote-bench-use`(벤치를 "물건만"이라 한 기록에서 영어·스웨덴어), 서로 대체하는 기록 둘(W4: `toDrop` 빔)과 철회된 경쟁(W5: 경고 없음), 받는 날의 하한, `reuse` 사유와 작업 지시서, 새 문안이 두 언어에.
15. (둘째 푸시, 검수 54의 D1) `GAL54`에서 단체 칸을 채우고 `#invoice-peppol`을 누른 뒤 `#org-number`에 `2120`, `212.000-1124`, `556`, 공백 셋을 차례로 적고 `form button.primary`를 누르거나 그 칸에서 Enter → **POST 0건**, 칸의 `validationMessage`가 "Ten digits, for example 212000-0000. …" / "Tio siffror, …"(공백만이면 "Write something other than spaces here." / "Skriv något annat än mellanslag här."). 빈칸이면 `validity.valueMissing`. `212 000-1124`로 고치면 보내짐(POST `invoiceMethod=peppol`).
14. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어·320 영어의 첫 화면, 구성기(`?p=podium&w=350&d=350&h=1100&t=18&f=oil`), `GAL54`(빈 것·채운 것), 보낸 뒤 화면, 답 쪽(이 세션이 잼).

### 검수 결과
- **판정: 반영됨.** 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음) 둘이 Netlify에서 읽음. 첫 푸시 774923b: 배포 2026-12-29 07:11:20 UTC, 그 커밋을 새 폴더에 복제·빌드해(테스트 178개) 1280·390·320, 영어·스웨덴어로 본 **목록 14 / 14 있음**, 화면 오류 0, 가로 넘침 0. 그러나 목록 밖에서 **높음 하나(D1)**: Peppol을 고르고 틀린 조직번호(`2120`, `212.000-1124`, `556`)로 보내기를 누르면 POST가 나감(보내기 단추의 공백 검사 `guardBlank`가 이 세션이 넣은 형식 오류를 지움. 직전 판은 막았음: **이 세션이 낸 회귀**이고, 위 6번의 "잘못된 번호는 막음"은 첫 푸시에서 사실이 아니었음). 같은 세션에 고쳐 다시 푸시: **62ccc54**, 배포 **2026-12-29 07:21:46 UTC**, state ready. 둘째 검수가 그 커밋을 빌드해 15번(틀린 번호·공백은 단추·Enter 모두 POST 0건, 빈칸은 필수, `212 000-1124`는 보내짐)과 4번의 바뀐 글, 1·5·7·8번을 다시 봄: 모두 있음. 보고 전문은 `docs/design/verify-54.md`, `verify-54b.md`. **이번 세션의 사이트 배포 횟수: 2**(한 세션에 한 번이라는 원칙을 높음 결함 때문에 넘김).
- 배포 주소를 한 번씩 열어 봄(검수): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함(검수가 본 것은 이 환경 프록시의 "connect_rejected, HTTP 403 (this session's network settings don't allow this host)").
- 목록의 수치 하나가 다른 언어의 값: 5번의 320 폭 280 × 84는 영어, 스웨덴어는 280 × 116(검수가 잼).
- **목록 밖 결함(고치지 않고 55차의 푸시에 묶음)**:
  - D2(중간) 45줄짜리 주문의 복사 링크는 40줄만 싣고, 잘렸다는 말이 없음(`cart.ts` 100·137행의 `LINK_MAX_LINES`: 전부터 있던 한도가 새 단추에서 드러남). 55차: 40줄을 넘으면 단추 옆에 말하거나 한도를 올림.
  - D3(낮음) 줄 표시에 적은 이름이 링크에 실림 → 둘째 푸시에서 글을 "가구·표시·선택이 실리고 연락처는 실리지 않음"으로 고침(닫음).
  - D4(낮음) 승인 기한이 없는 촉박한 주문에서는 견적 날이 개막일 뒤여도 경고가 없음(`Order.tsx`의 `quote-by-late` 조건).
  - D5(낮음) 날짜 칸에 키보드로 연도를 치는 동안 "That day has already passed"가 잠깐 보임.
  - N1(낮음, 둘째 푸시에서 생김) Peppol에서 조직번호를 비우고 보내면 "필수" 안내 대신 형식 안내 "Ten digits, …"가 뜸(막히기는 함).
- 검수가 보지 못한 것: 배포 주소의 화면(배포 파일이 로컬 빌드와 같은지), 실제 Netlify Forms 수신, Chromium 밖의 브라우저·실제 기기, 고객용 견적서의 새 줄과 기록 표 W4·W5의 화면(테스트로만).

막힌 것(오류 문구)
- 리서치: 열람 실패 1(https://www.vidamuseum.com/ : `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`), 본문을 읽지 못한 쪽 1(en.oland.se의 Lilla Hallen 쪽: `REDIRECT DETECTED ... Status: 302 Found`). 웹 호출 30 / 30. 모든 열람이 요약 열람. 찾지 못함: 열 곳의 2027 일정, Blekinge의 새 전시장, 값이 바로 나오는 새 맞춤 구성기, 답이 오는 때를 적는 곳.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 스웨덴어 새 문장 열여섯은 원어민 검토가 아님. 비평은 답 쪽을 아무것도 고르지 않은 화면으로만 봄(고른 뒤·보낸 뒤는 소스로). 고객용 견적서의 새 줄과 기록 표의 W4·W5는 테스트로만 봄(화면으로 걷지 않음). 운영(마)은 다루지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (55차)
- **먼저**: 떠 있는 커밋이 62ccc54인지. 검수 54가 남긴 D2(중간)·D4·D5·N1. 새 형식 검사를 넣을 때는 보내기 단추의 `guardBlank`를 지나는지 Playwright로 "틀린 값 → POST 0건"을 볼 것(D1의 교훈).
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(여덟째 바퀴). 비평 54의 1 ~ 3위(답 쪽: 승인 링크에 가구 수·운임·준비되는 날·지급 일수를 실어 요약 보이기, 답한 뒤 같은 링크를 다시 열면 읽기 전용, "빼고 승인"의 이름과 줄별 선택), 5위(날짜 문장을 왼쪽·오른쪽·보낸 뒤에서 하나로), 6위(벤치 쓰임의 기본값: 하거나 닫음).
- 자동 연계: `answerLinkQuery`·`answerFromLink`에 요약 값 싣기, 견적서에 "승인 기한" 줄을 둘지.
- 잠재 고객: 가게·진열(스웨덴 남부의 남은 업종) 또는 54차 10곳의 자체 사이트를 열어 대표 경로·일정 메우기. 리서치에 벤치마크용 8회를 먼저(답 쪽이 무엇을 보여 주는지 한 곳). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음).

## 2026-12-29 00:52 UTC (53차)

출발점: 52차 항목의 "다음에 볼 것"과 검수 52가 남긴 V4·V5, 검수 51의 D6·D7·D9. **푸시 권한 통과**(`git push origin main` → "Everything up-to-date". 작업 폴더가 492f11a에 머물러 있어 먼저 ba2f0e5로 빨리 감기). 프로젝트 문서의 갱신(12-28 19:12 UTC)이 저장소와 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 103a666**(state ready, 배포 2026-12-28 19:08:02 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main의 사이트 코드(그 뒤 커밋은 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(164 → 170개). 메일 0통. 푸시한 사이트 커밋: **09c22d6**.

평가(52차, 합계 21): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 5. 상세는 `docs/SESSIONS.md`. 52차가 "53차가 다시 볼 것"으로 넘긴 V1 ~ V3 고침은 이 세션이 52차의 스크립트(`docs/design/walk-52b.cjs`)를 지금 빌드에 돌려 1280 영어·390 스웨덴어에서 그대로임을 봄(새로고침 뒤에도 물음이 남고, 답하지 않고 보내면 `replaces=none`·`belongsWith=none`, 끈 견본 마감이 꺼진 채).

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(여덟째 바퀴. 포디움 400 × 400 × 1000 여섯, 벤치 둘, 바닥 좌대 하나 = 44 650 kr. 배송, 조직번호 212000-1124, PO 번호, 개막 2027-04-17, 문 900 mm. 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤 → 고치기 → 비우기 → 철회. 1280 영어·390 스웨덴어·320 영어, POST 가로챔. 스크립트 `docs/design/walk-53.cjs`, 화면 `docs/design/bench-1280-en-53.png`, `quick-390-sv-53.png`). **opus 비평을 받음**(세 세션 만에. `docs/design/critique-53.md`: 순위 여덟). 찾은 막힘과 고친 것:
1. **공공 조직번호를 알아보고도 "PDF by email"로 접수됨**(비평 2위. 이 세션의 첫 걷기에서 `invoiceMethod=email`로 감) → 번호가 공공 기관의 것이고 청구 방식을 손으로 고른 적이 없으면 양식이 E-invoice(Peppol)로 바꾸고 "Public body: the invoice is set to e-invoice (Peppol). Use PDF by email instead"를 보임. 되돌리면 다시 바꾸지 않음.
2. **그 안내 글이 입력 칸의 아래 테두리와 겹쳐 줄 그은 글로 보임**(비평 2위, 48차부터) → 칸과 글 사이 4 px.
3. **보낸 뒤 화면의 "3월 13일 전에 승인"은 가구가 개막일에 작업장을 떠나는 날짜**(비평 1위) → 개막일만 적으면 "When must the pieces be with you?" 밑에 "A week before (Fri 9 April)" / "Two weeks before (Fri 2 April)" 단추(주말·휴일이면 앞의 영업일). 누르면 받는 날이 채워지고 승인 기한이 3월 5일로 다시 계산됨. 비운 채 보내면 보낸 뒤 화면에 경고 한 줄.
4. **벤치에 관람객이 앉아도 되는지 묻는 곳이 없음**(비평 3위) → 벤치가 든 주문에 "What are the benches for?": Visitors sit on them / Objects only / Not decided. "앉음"이면 견적이 답할 것에 "Whether visitors may sit on the benches. The answer can be no."
5. **반입 선택 옆에 무게가 없음**(비평 7위의 일부) → 그 밑에 "9 pieces, about 165 kg in all without packaging. The heaviest weighs about 20 kg."
6. **요청인데 "ORDER RECEIVED"**(비평 6위) → "REQUEST RECEIVED" / "FÖRFRÅGAN MOTTAGEN".
7. 남긴 결함 닫기: V4(문 폭 24자: "1 200 millimetrar"가 읽힘), V5(빈 화면의 철회 줄이 새로고침 뒤에도 남고 가구를 담으면 사라짐), D7(견주지 못한 문 폭 "80 cm"가 고치기에서 돌아옴), D9·D6(아래 자동 연계).
사이트로 풀 수 없는 막힘(그대로): 하중 수치, 판매자 정보, 견적이 오는 날 수, 운임과 운송 일수, 늦어질 때의 조건. 이 고객이 메일 없이 끝내지 못하는 곳: 견적이 언제 오는지(값 없음), 벤치에 앉아도 되는지의 답(견적에서), 팔레트째 문을 지나는지(포장 값 없음). 하지 않은 것: 비평 4위(견적을 받고 싶은 날, 보낸 뒤의 링크 복사), 5위(늦어질 때의 선택), 8위(판매자 정보 문장을 위로), 7위의 가구별 통과 치수, 벽 사이 가구의 "여유를 빼라" 한 줄.

바꾼 것
- 사이트(가): 위 1 ~ 7(고객 화면 9건 + 내부 3건).
- 서비스의 폭(나): 고를 수 있는 것 **35 / 41 → 36 / 42**(벤치의 쓰임). 품목 7종 그대로. PLAN 9절 53차.
- 자동 연계(다): AUTOMATION 38절: 공공 구매자의 접수가 `invoiceMethod=peppol`로, 접수 필드 `benchUse`와 견적 사유 `seating`, 작업 지시서의 "BENCH USE" 줄, 철회 접수의 `orderRecord` 쪽지와 기록 표의 "withdrawn by the customer", 이중 대체·순환 경고, 기록 책상의 `replaces` 줄. 조건 6 / 12 그대로.
- 잠재 고객(라): **478곳**(+7: 스웨덴 남부의 경매사, "기타" 세그먼트. 적합도 2 ~ 4, 모두 추정, 진열 가구 수요는 가설). P-08 Lunds konsthall: 개보수는 2027년 가을 착수 예정(본문). P-50: 자체 연락 쪽에 납품 창구 없음. **세 곳의 2027년 4 ~ 9월 개막일은 미확인.** MARKETING 53차 절.
- 운영(마): 다루지 않음(Riksbank의 referensränta는 12-30 뒤).
- 벤치마크: 리서치는 0곳(일정에 16회를 써서 한 곳만 열었고 빈 쪽). 총괄이 직접 두 곳을 엶: **Just Plinths, Bespoke MDF**(요약 열람). 구현할 것 없음. BENCHMARK 53차 절.
- 테스트 170개(+6. 옛 테스트 두 줄은 24자·새 칸에 맞춤).

내린 판단(DIRECTION 표에 8줄): 공공 번호면 Peppol로 스스로 바꾸고 되돌리게 함(48차 수정) / 벤치의 쓰임을 접힌 묶음 밖에서 물음, 수치 없음 / 받는 날 단추는 두되 강제하지 않음 / "Request received" / 철회는 쪽지로 기록 표에, 이중 대체는 경고만(52차의 "남김" 폐기) / 비평 5·8위는 값이 올 때까지 싣지 않음, 4위는 54차 / 경매사는 본문을 연 7곳만, 갈래는 닫아 둠 / 벤치마크 둘에서 구현할 것 없음.

### 검수 목록 (53차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 푸시 전 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 단체 구매자는 `input[name=organisation]`·이름·메일·`textarea[name=deliveryAddress]`로 보낼 수 있음)
TECH53 = `?order&items=podium.400.400.1000.18.birch.oil*6~bench.1200.400.450.18.birch.oil*2~platform.1200.800.150.18.birch.oil*1`
1. `TECH53`: `#org-number`에 `212000-1124` → `#invoice-peppol`이 눌린 상태(`aria-pressed=true`), 그 칸 밑에 `#public-body-auto` "Public body: the invoice is set to e-invoice (Peppol)." / "Offentlig organisation: fakturan är satt till e-faktura (Peppol)."와 단추 `#public-body-undo` "Use PDF by email instead" / "Använd PDF via e-post i stället"(1280에서 x 854, 388 × 55, 390에서 x 20, 350 × 55. 입력 칸 아래 테두리와 글 사이 4 px: 겹치지 않음).
2. 1번에서 `#public-body-undo` → `#invoice-email`이 눌림(초점도 거기), 48차의 안내 `#public-body-hint`가 다시 보임. 그 뒤 번호를 `212000-1132`로 바꿔도 Peppol로 **바뀌지 않음**. 새로고침해도 PDF 그대로. 새 탭에서 `556000-0000`은 PDF 그대로, `212000-1124`로 고치면 Peppol, 다시 `556000-0000`이면 PDF로 돌아오고 `#public-body-auto` 없음.
3. `TECH53`: 배송일 때 반입 선택 밑에 `#access-weight` "9 pieces, about 165 kg in all without packaging. The heaviest weighs about 20 kg." / "9 möbler, cirka 165 kg totalt utan emballage. Den tyngsta väger cirka 20 kg."
4. `TECH53`: `input[name=deadline]`에 `2027-04-17`(받는 날은 비움) → 주황 글 밑에 `#receive-quick`: "When must the pieces be with you?" / "När måste möblerna vara hos er?", 단추 `#receive-quick-7` "A week before (Fri 9 April)" / "En vecka före (fre 9 april)", `#receive-quick-14` "Two weeks before (Fri 2 April)" / "Två veckor före (fre 2 april)"(1280에서 388 × 108, 단추 187 × 40, 390에서 350 × 108). `#receive-quick-7`을 누르면 `#receive-by` = `2027-04-09`(초점도 거기), `#receive-quick` 사라짐, `#approve-by`가 "… before 5 March 2027 …" / "… före den 5 mars 2027 …".
5. 4번에서 단추를 누르지 않고 보냄 → 보낸 뒤 화면에 `#done-opening-only` "That day is counted to your opening date: approved then, the pieces leave the workshop on the opening day itself. …" / "Den dagen är räknad till ert öppningsdatum: …"(1280에서 x 64, 632 × 77). 받는 날을 넣고 보내면 그 줄 없음.
6. `TECH53`: "More choices" 묶음 **위**에 `#bench-use-title` "What are the benches for?" / "Vad ska bänkarna användas till?", 단추 `#bench-use-seat` "Visitors sit on them" / "Besökare sitter på dem", `#bench-use-objects` "Objects only" / "Bara föremål", `#bench-use-open` "Not decided" / "Inte bestämt"(처음에는 이것이 눌림. 1280에서 388 × 52 한 줄, 390에서 350 × 120 세 줄). `#bench-use-note`가 선택을 따라 바뀜("Not load tested yet. The quote says yes or no to public seating …"). 벤치가 없는 주문(`?order&items=cube.400.350.400.18.birch.oil*1`)에는 없음. 새로고침해도 선택이 남음.
7. 6번에서 "Visitors sit on them"으로 보냄 → POST `benchUse=visitors sit on them: answer yes or no in the quote`, `manualReasons`에 `seating`, `jobSheet`에 "BENCH USE", 보낸 뒤 `#done-bench-use` "Benches: visitors sit on them" / "Bänkar: besökare sitter på dem", "The quote will answer"에 "Whether visitors may sit on the benches. The answer can be no." / "Om besökare får sitta på bänkarna. Svaret kan bli nej.". 고르지 않고 보내면 `benchUse=not stated`, `seating` 없음. `#done-change-btn`으로 다시 열면 선택이 돌아옴.
8. 보낸 뒤 화면의 작은 제목 `.eyebrow`: "REQUEST RECEIVED" / "FÖRFRÅGAN MOTTAGEN"(전에는 ORDER RECEIVED / BESTÄLLNING MOTTAGEN).
9. `#narrowest-mm`에 `1 200 millimetrar` → 칸에 그대로, `#narrowest-verdict` "Every piece has at least one side under 1200 mm. …". `80 cm`를 적고(단추를 누르지 않음) 보낸 뒤 `#done-change-btn` → 칸에 `80 cm`가 돌아옴(전에는 빈칸).
10. 보낸 뒤 → `#done-change-btn` → 줄마다 Remove / "Ta bort" → `#empty-withdraw` → POST에 `orderRecord={"sockelWithdrawal":"SK-…","created":"…"}` → 새로고침해도 `#empty-withdrawn` "SK-… is withdrawn. No quote will be written for it and nothing is owed." / "SK-… är tillbakadragen. …"가 남음. `?p=cube`에서 담고 `?order`로 오면 그 줄 없음.
11. 내부 화면 `?order&internal`: `#record-paste`에 `{"sockelWithdrawal":"SK-20261229-AAAA","created":"x"}` → "This is the customer's withdrawal of SK-20261229-AAAA, not an order record. …". `#overview-files`에 기록 파일과 그 쪽지 파일을 함께 올리면 그 줄의 "Waits for"가 "nothing: withdrawn by the customer", 위에 `#withdrawn-SK-…` "… was withdrawn by the customer: do not quote it.", 세는 줄에 "withdrawn by the customer 1"(이 세션은 테스트로만 봄: 파일 올리기는 화면으로 걷지 않음). 같은 요청을 대체한 기록 둘을 올리면 `.overview-conflict` "… both replace …". 기록 책상에서 `replaces`가 있는 기록을 열면 `#record-replaces`.
12. `npm test` 170개 통과. 그 가운데 "session 53" 묶음 하나(테스트 여섯).
13. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어의 `TECH53`·보낸 뒤 화면·큐브 주문, 320 영어의 `TECH53`(이 세션이 잼).
14. 52차의 V1 ~ V3(다시 볼 것): 보낸 뒤 `#done-change-btn` → 같은 탭에서 `?order&items=podium.500.500.900.18.birch.oil*2&buyer=private` → `#replaces-ask`가 새로고침 뒤에도 있고 `#replaces-top` 없음, 답하지 않고 보내면 `replaces=none`·`belongsWith=none`. 견본을 고르고 `#sample-finish-raw`를 끈 뒤 새로고침해도 꺼진 채.

### 검수 결과
- **판정: 반영됨.** 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 Netlify에서 읽은 commit_ref **09c22d6**, state ready, 배포 **2026-12-29 01:12:56 UTC** = 푸시한 사이트 커밋. 그 커밋을 새 폴더에 복제·빌드해(테스트 170개) 1280·390·320, 영어·스웨덴어로 본 **목록 14 / 14 있음**(없음 0, 바뀜 0), 목록의 길에서 화면 오류 0, 가로 넘침 0, 실제 제출 0건. 11번의 파일 올리기도 검수가 화면으로 걸음. 보고 전문은 `docs/design/verify-53.md`. **이번 세션의 사이트 배포 횟수: 1.**
- 배포 주소를 한 번 열어 봄(검수): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함(검수가 본 것은 이 환경 프록시의 403. 팀 로그인은 Netlify 설정값으로 확인).
- **목록 밖 결함 여섯(고치지 않고 54차의 푸시에 묶음: 높음이 없고, 배포는 한 세션에 한 번)**:
  - W1(중간) 공공 번호를 띄어쓰기·긴 줄표·`SE…01`·`16…` 꼴로 적으면 Peppol로 바뀐 뒤 조직번호 형식 검사(`[0-9]{6}-?[0-9]{4}`)에 걸려 보내기가 막힘(`Order.tsx` 2221, `documents.ts` 161 ~ 169). 54차가 먼저 고칠 것: 형식 검사를 `isPublicBodyNumber`와 같은 읽기로.
  - W2(중간) 보낸 요청을 다시 열면 자동 전환이 "손으로 고름"으로 바뀌어, 번호를 민간 회사로 고쳐도 Peppol로 남고 되돌리기 단추가 없음(`Order.tsx` 1403: 이 세션이 `picked: true`로 되살린 탓).
  - W3(낮음) 받는 날 단추가 제작 5주 안의 날(예: 내일)도 권함 / W6(낮음) 개막일이 제작 기간보다 가까우면 보낸 뒤의 경고 줄이 없음.
  - W4(낮음) 서로 대체하는 기록 둘: "Neither is dropped" 바로 밑에서 둘 다 버리라고 함 / W5(낮음) 대체한 둘 가운데 하나가 철회돼도 "both replace" 경고가 남음.
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 Netlify Forms 수신, Chromium 밖의 브라우저·실제 기기, 인쇄·내려받는 파일.

막힌 것(오류 문구)
- 리서치: 열람 실패 2(hoganas.se의 2027 프로그램 글: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`, hoganas.se의 전시 쪽: `Not fetched: … failed at its site (client_error), and nothing of the page was retrieved.`), 빈 쪽 1(exhibitionplinths.co.uk/bespoke-plinths/). 웹 호출 30 / 30. 찾지 못함: 세 전시장의 2027년 4 ~ 9월 개막일, 경매사가 진열 가구를 사는지, 리서치의 벤치마크 전부.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 스웨덴어 새 문장 열둘은 원어민 검토가 아님. 기록 표에 파일을 올리는 길은 테스트로만 봄. 벤치마크 두 곳은 요약 열람(도구가 쪽을 요약해 돌려줌). 운영(마)은 다루지 않음. 비평은 견적에 답하는 쪽을 보지 않음(캡처를 주지 않음).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (54차)
- **먼저**: 떠 있는 커밋이 이번 사이트 커밋인지. 검수 53이 남긴 결함.
- 사이트: 가상 고객은 **상업 갤러리 운영자**(여덟째 바퀴). 비평 53의 4위(견적을 받고 싶은 날을 고객이 고름, 보낸 뒤 화면의 "가구 링크 복사"), 7위의 나머지(가구별로 문을 지나는 치수), 벽 사이 가구의 여유 한 줄(하거나 닫음). 견적에 답하는 쪽 `?answer`의 캡처를 비평에 줄 것.
- 자동 연계: 견적 뒤의 철회와 답하는 쪽의 "거절" 맞추기(세 번 넘어옴: 하거나 닫음), `benchUse`를 고객용 견적서의 한 줄로.
- 잠재 고객: 가게·진열(스웨덴 남부의 남은 업종) 또는 Småland·Blekinge 공공 전시장. 리서치에 벤치마크용 6회를 먼저 떼어 줄 것. 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음).

## 2026-12-28 18:52 UTC (52차)

출발점: 51차 항목의 "다음에 볼 것"과 검수 51의 목록 밖 결함 아홉(D1 ~ D9). **푸시 권한 통과**(`git push origin main` → "Everything up-to-date". 작업 폴더는 이미 492f11a = origin/main). 프로젝트 문서의 갱신(12-28 13:20 UTC)이 저장소(13:22)와 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 cb951cd**(state ready, 배포 2026-12-28 13:05:00 UTC. 이 세션이 Netlify에서 읽음) = 51차의 사이트 커밋 = 저장소 main의 사이트 코드(그 뒤 두 커밋은 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(161 → 164개). 메일 0통. 푸시한 사이트 커밋은 둘: eaaac52, 검수 뒤 103a666.

평가(51차, 합계 20): 근거 4 / 사업 진전 4 / 사이트·자료 3 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(일곱째 바퀴. 개인 구매자, 무마감 포디움 둘 + 투명 오일 받침 셋, 직접 수령, 견본을 먼저, 보낸 뒤 고치다가 비우고, 다른 가구를 담고, 옛 요청을 철회하거나 남기고, 고치는 중에 친구가 준 주문 링크를 엶. 첫 화면 → 주문 → 보내기 → 고치기 → 비우기 → 큐브 담기 → 철회/유지 → 링크 열기 → 보내기. 1280 영어·390 스웨덴어·320 영어, POST 가로챔. 스크립트 `docs/design/walk-52.cjs`, 화면 `docs/design/empty-1280-en-52.png`, `ask-390-sv-52.png`, `sample-1280-en-52.png`). **opus 비평은 이번에도 없음**(51차가 다시 하라고 했으나 검수 51의 결함 아홉이 먼저였음: 53차에 반드시). 찾은 막힘과 고친 것:
1. **고치는 중에 주문을 비우면 "대체"가 말없이 풀려 옛 요청이 살아 있음**(검수 51의 D1, 51차의 F3 고침이 만든 틈) → 비워도 대체는 남고, 빈 화면이 "SK-…는 보낸 그대로 우리에게 있다. 지금 더하는 것이 그것을 대체한다"고 말하며 두 단추를 줌: "Withdraw SK-… instead"(그 자리에서 철회를 보냄) / "Keep SK-…: what I add next is a separate order". 다른 가구를 담아 돌아오면 "고치는 중" 띠가 그대로 있음.
2. **고치는 중에 같은 탭에서 주문 링크를 열면 그 링크의 주문이 옛 요청을 말없이 대체함**(D2) → 링크로 연 주문은 대체하지 않고 맨 위에서 물음: "Should it replace SK-…?" 예 / 아니오. 답하지 않고 보내면 따로 가는 요청(옛 것은 그대로: 잃는 것이 없는 쪽).
3. **문 폭 칸이 7자에서 잘려 "1 200 mm"가 "1 200 m"이 됨**(D3) → 16자, "millimeter"·"millimetres"도 읽음.
4. **마감이 섞인 주문에서 견본이 어느 마감인지 말할 수 없음**(51차의 "다음에 볼 것") → 견본을 고르고 주문에 마감이 둘 이상이면 마감마다 체크 칸(모두 켜짐). 접수·보낸 뒤 화면·기록에 실림.
5. D5: 철회를 보내는 동안 "Change the request"가 눌리지 않음 / D8: 철회가 실패하면 초점이 철회 단추로.
6. D4(이 세션이 봄): 링크 주문을 "아니오, 따로"로 답하면 옛 요청과의 "함께 견적"도 꺼짐(그만두기와 같은 규칙).
사이트로 풀 수 없는 막힘(그대로): 하중 수치, 판매자 연락처, 견본의 값과 우편료, 수령 장소의 주소, 견적이 오는 날 수. 이 고객이 메일 없이 끝내지 못하는 곳: 견본 값(견적에서), 수령 장소(견적에서). 하지 않은 것: D6(기록 표의 이중 대체), D7(견주지 못한 문 폭의 원문이 고치기에서 사라짐), D9(철회가 기록 표에 없음), 벽 사이 가구의 "여유를 빼라" 한 줄, opus 비평.

바꾼 것
- 사이트(가): 위 1 ~ 6(고객 화면 7건).
- 서비스의 폭(나): 고를 수 있는 것 **34 / 40 → 35 / 41**(견본의 마감 고르기). 품목 7종 그대로. PLAN 9절 52차.
- 자동 연계(다): AUTOMATION 37절: 빈 화면에서 보낸 철회의 접수 꼴(51차의 철회와 같은 필드, 메일·구매자 유형 없음), 접수의 `sample` 필드가 마감 이름을 실음, 기록의 `choices.sampleFinishes`. 조건 6 / 12 그대로.
- 잠재 고객(라): **471곳**(+7: 스웨덴 중간 도시의 미술·디자인·건축. 리서치의 9곳 가운데 7곳. 적합도 2 ~ 3뿐, 전시 설계 전문은 새로 찾지 못함). MARKETING 52차 절.
- 운영(마): 다루지 않음(Riksbank의 referensränta는 12-30 뒤).
- 벤치마크: **새 곳 없음**. 리서치가 낸 Plinth Supply는 46차에 이미 본 곳(리서치가 "BENCHMARK에 없음"이라 적었으나 틀림: 문서에 두 번 나옴). 이번에 다시 읽힌 것만 BENCHMARK 52차 절에 적음.
- 테스트 164개(+3: 긴 문 폭 보관, 기록의 견본 마감, 새 문안이 두 언어에. 51차의 테스트 한 줄은 16자에 맞춤).

내린 판단(DIRECTION 표에 7줄): 비운 주문도 대체를 유지하고 화면이 묻는다(51차 판단의 수정) / 링크 주문은 묻고, 답이 없으면 따로 / 견본 마감은 체크 칸, 값은 그대로 견적에서 / 비평 50의 3위(선택 사양을 가구마다)는 닫음 / 리서치 9곳 가운데 7곳만 / Plinth Supply는 새 벤치마크로 세지 않음 / D6·D7·D9는 낮음으로 남김.

### 검수 목록 (52차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`. 개인 구매자는 이름·메일·`#consumer-ack`·`#handover-collect`로 보낼 수 있음)
STU52 = `?order&items=podium.400.400.1000.18.raw.oil*2~riser.300.300.200.18.birch.oil*3&buyer=private`
1. `STU52`: `#narrowest-mm`에 `1 200 mm` → 칸에 그대로 `1 200 mm`(전에는 `1 200 m`), `#narrowest-verdict` "Every piece has at least one side under 1200 mm. …" / "Varje möbel har minst en sida under 1200 mm. …". ` 1200 mm`, `800 millimeter`도 판정이 나옴. `80 cm`는 전처럼 `#narrowest-range` + "Use 800 mm".
2. `STU52`: 선택 사양 묶음을 펴고 견본("Send me a finish sample before I approve" / "Skicka ett ytprov innan jag godkänner")을 체크 → 그 밑 `#sample-finishes`: "Your order has more than one finish. A sample of which?" / "Beställningen har mer än en ytbehandling. Ytprov av vilken?", 체크 칸 `#sample-finish-raw` "Birch, unfinished (sanded)" / "Björk, obehandlad (slipad)"와 `#sample-finish-birch` "Birch, clear oil" / "Björk, klar olja", 둘 다 켜짐(1280에서 x 882, 360 × 104, 390에서 x 48, 322 × 104). 둘 다 끄면 `#sample-none` "No finish is ticked: the quote asks which one." 마감이 하나뿐인 주문(`?order&items=cube.400.350.400.18.birch.oil*1`)에는 `#sample-finishes` 없음.
3. 2번에서 `#sample-finish-raw`를 끄고 보냄 → POST `sample=requested: Birch, clear oil. Price in the quote`, 보낸 뒤 `#done-sample` "Finish sample first: Birch, clear oil" / "Ytprov först: Björk, klar olja".
4. 보낸 뒤 `#done-change-btn` → 줄마다 Remove / "Ta bort"로 비움 → 빈 화면에 `#empty-replaces`(1280에서 x 64, y 372, 632 × 135, 390에서 350 × 158): "SK-… is still with us as you sent it. What you add next replaces it when you send." / "SK-… ligger kvar hos oss som ni skickade den. Det ni lägger till nu ersätter den när ni skickar.", 단추 `#empty-withdraw` "Withdraw SK-… instead" / "Dra tillbaka SK-… i stället", `#empty-keep` "Keep SK-…: what I add next is a separate order" / "Behåll SK-…: det jag lägger till nu är en separat beställning". `sessionStorage`의 `sockel-replaces-v1`이 그 번호로 **남아 있음**(51차에는 지워짐).
5. 4번 뒤 `?p=cube`에서 "Add to order" → `?order`: `#replaces-top` "You are changing SK-…" 있음. 보내면 `replaces=SK-…: changed by the customer before the quote, drop that request`.
6. 4번의 빈 화면에서 `#empty-withdraw` → POST: `form-name=order`, `orderRef=SK-…`, `replaces=SK-…: WITHDRAWN by the customer before the quote. Drop that request; nothing replaces it.`, `items=none: withdrawal of SK-…`. 화면: `#empty-withdrawn` "SK-… is withdrawn. No quote will be written for it and nothing is owed."(초점이 그 줄), `#empty-replaces` 사라짐, `sockel-replaces-v1` 없음.
7. 4번의 빈 화면에서 `#empty-keep`에 초점을 두고 Enter → `#empty-kept` "SK-… stays as you sent it. This is a separate order." / "SK-… ligger kvar som ni skickade den. Det här är en separat beställning."(초점이 그 줄), `sockel-replaces-v1` 없음.
8. `STU52`를 보냄 → `#done-change-btn` → 같은 탭에서 `?order&items=podium.500.500.900.18.birch.oil*2&buyer=private` → `#replaces-ask`(1280에서 x 64, y 358, 687 × 91, 390에서 350 × 152): "You were changing SK-…, and this order was opened from a link. Should it replace SK-…?" / "Ni höll på att ändra SK-…, och den här beställningen öppnades från en länk. Ska den ersätta SK-…?", 단추 `#replaces-ask-yes` "Yes, it replaces SK-…" / "Ja, den ersätter SK-…", `#replaces-ask-no` "No, SK-… stays as sent" / "Nej, SK-… ligger kvar som den skickades". 이때 `#replaces-top`·`#replaces-line`은 **없음**.
9. 8번에서 "Yes" → `#replaces-ask` 사라지고 `#replaces-top`(초점), 보내면 `replaces=SK-…: changed by the customer before the quote, drop that request`. "No" → `#replaces-kept` "SK-… stays as you sent it. This is a separate order."(초점), 보내면 `replaces=none`, `belongsWith=none`(`#belongs-with` 체크 안 됨). 답하지 않고 보내면 `replaces=none`.
10. 보낸 뒤 화면에서 철회를 보내는 동안(`#done-withdraw-yes`를 누르고 응답 전) `#done-change-btn`이 `disabled`. 철회가 500으로 실패하면 초점이 `#done-withdraw-btn`.
11. `npm test` 164개 통과. 그 가운데 "session 52" 묶음 하나(테스트 셋).
12. 화면 오류 0, 가로 넘침 0: 1280 영어·390 스웨덴어의 첫 화면·`STU52`·빈 화면·링크 질문 화면, 320 영어의 `STU52`(이 세션이 잼. 답하는 쪽·내부 화면은 바꾸지 않아 재지 않음).

### 검수 결과
- **판정: 반영됨.** 첫 푸시 **eaaac52**: 검수 에이전트(sonnet, 이 세션의 작업을 보지 않음)가 Netlify에서 읽은 commit_ref eaaac52, state ready, 배포 2026-12-28 19:00:57 UTC. 그 커밋을 새 폴더에 빌드해(테스트 164개) 1280·390·320, 영어·스웨덴어로 본 **목록 12 / 12 있음**, 화면 오류는 일부러 낸 500뿐, 가로 넘침 0, 실제 제출 0건. 보고 전문은 `docs/design/verify-52.md`.
- 검수가 목록 밖에서 **높음 둘·중간 하나**를 찾아(이 세션이 새로 낸 "링크 주문의 물음"과 견본 마감의 옆길) 이 세션이 고쳐 **한 번 더 푸시: 103a666**. 떠 있는 commit_ref **103a666**, state ready, 배포 **2026-12-28 19:08:02 UTC**(이 세션이 Netlify에서 읽음). **두 번째 검수는 검수 에이전트가 아니라 이 세션이 직접 함**(푸시 전의 빌드를 1280 영어·390 스웨덴어로 걸음, `docs/design/walk-52b.cjs`. 떠 있는 커밋을 따로 복제해 빌드하지는 않음: 그 커밋 = 이 작업 폴더의 HEAD). **이번 세션의 사이트 배포 횟수: 2**.
  - V1(높음) 답하지 않은 링크 물음이 새로고침·다른 화면·비우기를 거치면 "대체"로 바뀜 → 물음을 탭의 다른 열쇠(`sockel-replace-ask-v1`)에 두어 답할 때까지 대체로 읽지 않음. 이 세션이 본 것: 새로고침 뒤에도 `#replaces-ask` 있음·`#replaces-top` 없음, 큐브를 담고 돌아와도 같음, 줄을 모두 지우면 빈 화면에 `#empty-replaces`(철회 / 남김), "Yes" 뒤 새로고침하면 `#replaces-top`이 남고 보내면 `replaces=SK-…: changed …`.
  - V2(높음) 답하지 않고 보내면 옛 요청과 "함께 견적"이 감 → 물음이 남아 있는 동안 `#belongs-with` 칸이 없고 `belongsWith=none`(이 세션이 봄: `replaces=none`, `belongsWith=none`).
  - V3(중간) 끈 견본 마감이 새로고침·고치기에서 다시 켜짐 → 탭에 보관(`sockel-sample-skip-v1`), 고치려고 다시 열 때 되돌림(이 세션이 봄: 새로고침 뒤 꺼진 채, 고쳐 보낸 요청도 `requested: Birch, clear oil`).
- 목록의 틀린 글(이 세션의 잘못): 8번의 y 358은 영어 값(스웨덴어 335), 4·8번의 390 크기는 스웨덴어 값(영어 350 × 141, 350 × 135). 9번의 "답하지 않고 보내면 `replaces=none`"은 103a666부터는 새로고침 뒤에도 맞고 `belongsWith=none`도 함께.
- 배포 주소를 한 번 열어 봄(검수): 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "net::ERR_TUNNEL_CONNECTION_FAILED"(프록시 403).
- **남긴 결함(53차가 먼저)**: V4(낮음) 문 폭 16자에서 "1 200 millimetrar" 같은 긴 꼴이 잘림 / V5(낮음) 빈 화면의 철회 확인 줄이 새로고침 뒤 사라짐 / 검수 51의 D6·D7·D9. 상세는 `docs/design/verify-52.md`.
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 Netlify Forms·메일, 실제 휴대폰·Safari·낭독기, 스웨덴어의 원어민 검토. 103a666의 고침은 독립 검수를 거치지 않음(53차가 검수 목록처럼 다시 볼 것: 위 V1 ~ V3의 "이 세션이 본 것").

막힌 것(오류 문구)
- 리서치: 열람 실패 1(hilkecollection.se/tjanster: `{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}`). 웹 호출 29 / 30. 찾지 못함: Linköping·Västerås·Umeå·Gävle·Halmstad의 새 후보, 중간 도시의 전시 설계 전문 스튜디오, 새 벤치마크(낸 곳이 이미 본 곳).
- 이 세션의 한계: opus 비평 없음(두 세션째). 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 스웨덴어 새 문장 아홉은 원어민 검토가 아님. 10번(철회 중의 단추, 실패 뒤 초점)은 소스로만 보고 화면으로 걷지 않음(검수에 맡김). 빈 화면의 철회는 메일 주소 없이 감(그 화면은 메일을 모름: 접수에서는 번호로 찾음). 운영(마)은 다루지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (53차)
- **먼저**: 떠 있는 커밋이 103a666인지. 103a666의 V1 ~ V3 고침을 독립적으로 다시 걷기("검수 결과"의 줄). 남긴 결함 V4·V5.
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(여덟째 바퀴). **opus 비평을 반드시**(두 세션 걸렀음: 캡처를 주고 순위를 받음). D6·D7·D9, 벽 사이 가구의 "잰 폭에서 여유를 빼라" 한 줄.
- 자동 연계: 견적 뒤의 철회와 답하는 쪽의 "거절"을 맞추기, 기록 책상(한 건)에도 `replaces` 줄, 철회를 기록 표에(D9).
- 잠재 고객: 스코네 1차 후보의 2027 봄 일정 재확인(P-08·P-44·P-50). 미술·디자인·건축의 중간 도시는 수확이 낮아 닫음. 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 새 법은 공포본이 나오면 9 §의 삭제만 대조하고 닫음.

## 2026-12-28 12:52 UTC (51차)

출발점: 50차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 b2765ad에 머물러 첫 시험은 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again.", `git fetch` → `merge --ff-only`(d08b699) 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신(12-28 07:35 UTC)이 저장소와 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 8c72f30**(state ready, 배포 2026-12-28 07:16:25 UTC. 이 세션이 Netlify에서 읽음) = 50차의 사이트 커밋 = 저장소 main의 사이트 코드(그 뒤 커밋 d08b699는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 가지가 새로 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(157 → 161개). 메일 0통.

평가(50차, 합계 20): 근거 4 / 사업 진전 4 / 사이트·자료 3 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(일곱째 바퀴. 말뫼의 설계 사무소, 회사, 전시 테이블 하나·포디움 넷·큐브 둘 = 35 200 kr 부가세 별도, Peppol 청구와 PO 번호, 사무실로 배송, 문 폭을 "80 cm"로 잼, 보낸 뒤 고치고, 다른 주문은 철회. 첫 화면 → 구성기(큐브) → 주문 → 보내기 → 보낸 뒤 → 고치기 → 다시 보내기 → 그만두기 → 철회. 1280·390·320, 영어·스웨덴어, POST 가로챔. 스크립트와 화면은 `docs/design/`의 `order-1280-en.png`, `sent-390-sv.png`, `reopened-390-sv.png`, `withdraw-ask-1280-en.png`). opus 비평은 이번에 없음(50차 비평의 남은 순위와 검수 50의 결함 열이 출발점). 찾은 막힘과 고친 것:
1. **고쳐 보낸 요청이 청구 방식을 Peppol → PDF로 되돌리고 조직번호·PO·받는 시간·케이블 대상·프로젝트를 잃음**(검수 50의 F2, 높음. 공공·기업 구매자에게는 청구서가 반려되는 길) → 다시 열 때 링크가 아니라 탭의 저장소로 되돌림: 보낸 그대로 돌아옴(이 세션이 1280·390에서 확인: 조직 이름·556677-8899·PO-77·Peppol 눌림·"Weekdays 8-11"·개막일). 40줄 상한도 사라짐(F8). 다시 연 화면은 더는 "링크에서 연 주문"이라 말하지 않음(F6).
2. **고치기를 그만두면 옛 요청과 "함께 견적"이 체크된 채 감**(F1, 높음: 같은 가구를 두 번) → 그만두면 체크가 꺼지고 초점은 양식 제목으로(F9). 주문을 비우면 `replaces`가 지워짐(F3).
3. **"고치는 중"이라는 띠가 390 폭에서 2 432 px 아래**(F6) → 주문 요약 제목 밑에 `#replaces-top` 한 줄(390에서 y 200)과 양식으로 가는 링크.
4. **보낸 요청을 그만두려면 메일뿐**(비평 50의 1위의 나머지) → 보낸 뒤 화면에 "Withdraw the request": 한 번 되묻고 보냄. 철회된 화면("Request withdrawn")은 새로고침해도 남고 같은 가구를 새 주문으로 여는 단추가 있음.
5. **문 폭에 "80 cm"·" 800 "·"1 200"을 적으면 새로고침에 사라지거나 읽히지 않음**(F7) → 적은 그대로 보관, " 800 "·"800 mm"·"1 200"은 mm로 읽고 "80 cm"는 "Use 800 mm" 단추.
6. **큐브를 쌓거나 벽에 걸 생각으로 담음**(비평 50의 5위: 그 말이 패널 맨 끝 12.5 px) → 구성기 제목 밑 한 줄, 주문 줄의 "Use", 주문서·사양서.
7. **운임 줄의 "in the quote"가 세 줄짜리 칸의 가운데에 떠 있음**(이 세션이 1280에서 봄: 값이 어느 줄의 것인지 읽히지 않음) → 값이 첫 줄("Freight")과 같은 높이.
8. 그 밖의 검수 50 결함: **F4** 수령 가능 시간이 120자 그대로 작업 지시서·보낸 뒤 화면에 / **F5** "함께" 보낸 요청을 고치면 그 연결이 남음 / **F10** 수령에서 받는 날 = 개막일이면 녹색이 아니라 중립색 + "That is the opening day itself: no day is left for setting up."
사이트로 풀 수 없는 막힘(그대로): 하중 수치, 판매자 연락처, 운임과 운송 일수의 값, 견적이 오는 날 수. 이 고객이 메일 없이 끝내지 못하는 곳: 포디움 넷에 모형 무게를 물을 때의 하중 답(견적에서), 승강기까지의 반입 값(견적에서). 이번에 하지 않은 것: 비평 50의 3위(선택 사양을 가구마다: 52차에 하거나 닫음), 9위, "작은 것" 여덟, 견본의 마감 고르기.

바꾼 것
- 사이트(가): 위 1 ~ 8(고객 화면 12건).
- 서비스의 폭(나): 고를 수 있는 것 **33 / 39 → 34 / 40**(보낸 요청의 철회). 품목 7종 그대로. PLAN 9절 51차.
- 자동 연계(다): AUTOMATION 36절: 여러 기록의 표가 대체된 요청을 지운 글씨로 보이고 "drop SK-…, do not quote it"를 말함(옛 것이 이미 견적 단계면 붉은 줄), 철회의 접수 꼴(새 필드 없음), 수령 시간 120자. 조건 6 / 12 그대로.
- 잠재 고객(라): **464곳**(+10: 덴마크의 가게·진열. 리서치의 12곳 가운데 10곳, 모두 "보류". 출처는 관광청 쪽 본문, 자체 사이트는 Designmuseum 숍 하나). MARKETING 51차 절.
- 운영(마): 이번에 다루지 않음(Riksbank의 referensränta는 12-30 뒤라 52차 이후).
- 벤치마크: 새 곳 없음. 전에 본 두 곳의 다른 쪽(Tylko의 제품 쪽, Opmaatzagen의 사이드보드 쪽)만 읽음. BENCHMARK 51차 절.
- 테스트 161개(+4: 기록 표의 대체 표시, 문 폭 보관, 120자, 새 문안이 두 언어에. 49차의 테스트 한 줄은 새 보관 방식에 맞춤).

내린 판단(DIRECTION 표에 9줄): 다시 여는 요청은 저장소로 되돌림 / 그만두면 "함께 견적"도 끔 / 철회는 화면에서, 새 양식 없이 / 수령의 같은 날은 녹색 아님(50차 판단의 수정) / 문 폭은 적은 그대로 보관 / 청구 주소는 기록에 싣지 않음(50차의 다음 일을 닫음) / 덴마크 가게는 10곳만, 가게 이름의 gmail은 대표 경로 / 덴마크 공공 전시장의 남은 넷은 닫음 / 비평 3위는 52차에 하거나 닫음.

### 검수 목록 (51차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`)
ARCH51 = `?order&items=table.1600.700.900.18.birch.oil*1~podium.400.400.1000.18.birch.oil*4~cube.400.350.400.18.birch.oil*2`
1. `?p=cube`: 제목 밑에 `#cube-use-note` "Stands on a floor, counter or table. Not for stacking or fixing to a wall: that is not tested." / "Står på golv, disk eller bord. Inte för stapling eller väggmontering: det är inte testat." 1280에서 x 28, y 322, 343 × 34 px, 390에서 x 20, 350 × 34.
2. `ARCH51`: 큐브 줄의 "Use" / 스웨덴어 같은 자리의 `[id^="cube-note-"]`에 같은 문장(1280에서 x 312, 342 × 34). 테이블·포디움 줄에는 없음.
3. `ARCH51`, 1280: `#freight-value`("in the quote")의 글이 `#freight-label`의 첫 줄과 같은 높이(칸의 위쪽 맞춤, 전에는 93 px 칸의 가운데).
4. `ARCH51`: `#narrowest-mm`에 `80 cm` → `#narrowest-range` "80 cm looks like centimetres." + 단추 `#narrowest-use-mm` "Use 800 mm" / "80 cm ser ut som centimeter." + "Använd 800 mm". 누르면 칸이 800, `#narrowest-verdict` "Every piece has at least one side under 800 mm. …". ` 800 `(앞뒤 빈칸), `800 mm`, `1 200`에는 바로 `#narrowest-verdict`. ` 800 `을 적고 새로고침 → 칸에 그대로 남음(전에는 빈칸).
5. `ARCH51`, 단체: 회사 이름, `#org-number` 556677-8899, `reference` PO-77, `#invoice-peppol`(+ `invoiceTo` 0007:5566778899), 이름·메일, 배송 주소, `receivingHours` "Weekdays 8-11", `deadline` 2027-04-10으로 보냄 → 보낸 뒤 화면에 `#done-change`(1280에서 x 64, 632 × 60)와 그 밑 `#done-withdraw`(632 × 40, 390에서 350 × 60): 단추 `#done-withdraw-btn` "Withdraw the request" / "Dra tillbaka förfrågan", 글 "No quote is written and nothing is owed." / "Ingen offert skrivs och ingenting ska betalas."
6. 5번에서 `#done-change-btn` → 주소는 `?order&lang=…`(items·c 없음), 주문 줄 3, **회사 이름·556677-8899·PO-77이 칸에 있고 `#invoice-peppol`의 `aria-pressed="true"`, 받는 시간 "Weekdays 8-11", 개막일 2027-04-10**. `.link-loaded` 없음. 주문 요약 제목 밑 `#replaces-top` "You are changing SK-…: this order replaces it when you send." / "Ni ändrar SK-…: den här beställningen ersätter den när ni skickar." + "Go to the order form" 링크(1280에서 x 64, y 244, 687 × 39, 390에서 y 200, 350 × 77). 양식의 `#replaces-line`은 그대로. 다시 보내면 POST에 `replaces=SK-…: changed by the customer before the quote, drop that request`, `invoiceMethod=peppol`, `reference=PO-77`, `orgNumber=556677-8899`, `receivingHours=Weekdays 8-11`.
7. 6번의 다시 연 화면에서 `#replaces-cancel`에 초점을 두고 Enter → `#replaces-line`·`#replaces-top` 사라짐, 초점 `#order-form-top`, `#belongs-with`가 **체크되지 않음**. 보내면 `replaces=none`, `belongsWith=none`.
8. 보낸 뒤 → `#done-change-btn` → 줄마다 Remove로 주문을 비움 → `sessionStorage`의 `sockel-replaces-v1`이 없음. 이어서 다른 가구를 담아 `?order`를 열면 `#replaces-top` 없음, `#belongs-with` 체크 안 됨.
9. `?order&items=cube.400.350.400.18.birch.oil*1&buyer=private`, 수령, `#collection-times`에 118자("…SLUT"으로 끝나는 글)로 보냄 → POST의 `jobSheet`와 보낸 뒤 `#done-collection-times`에 "SLUT"까지 있음(전에는 80자에서 잘림).
10. 9번의 보낸 뒤 화면: `#done-withdraw-btn` → 초점 `#done-withdraw-yes`, 글 "Withdraw SK-…?" / "Dra tillbaka SK-…?", 단추 "Yes, withdraw it" / "Ja, dra tillbaka den", "No, keep it" / "Nej, behåll den". "No" → 초점 `#done-withdraw-btn`. "Yes" → POST: `form-name=order`, `orderRef=SK-…`, `replaces=SK-…: WITHDRAWN by the customer before the quote. Drop that request; nothing replaces it.`, `items=none: withdrawal of SK-…`, `jobSheet=WITHDRAWAL of SK-…. No quote is to be written.` 화면: h1 "Request withdrawn" / "Förfrågan är tillbakadragen", `#withdrawn-line` "SK-… is withdrawn. No quote will be written for it and nothing is owed." / "SK-… är tillbakadragen. Ingen offert skrivs för den och ingenting ska betalas.", 단추 `#withdrawn-again` "Open the same pieces as a new order" / "Öppna samma möbler som en ny beställning". 새로고침해도 남음. `sessionStorage`의 `sockel-last-ref-v1`이 없음.
11. `?order&items=cube.400.350.400.18.birch.oil*3`: `#handover-collect`, `#strip-deadline` 2027-04-10, `#strip-add-receive`를 누르고 `#receive-by` 2027-04-10 → `#strip-verdict` class **`strip-note`**(녹색 아님), "In time for 10 April 2027, if the drawings are approved by 6 March 2027. The quote confirms the dates. That is the opening day itself: no day is left for setting up." / "… Det är själva öppningsdagen: ingen dag blir över för uppställning." 받는 날을 2027-04-08로 → `strip-ok`, 끝 문장 없음.
12. 내부 `?order&internal`(1280): "Overview of several order records"의 `#overview-files`에 기록 둘(옛 것과, `choices.replaces`가 옛 번호인 새 것)을 올리면 표 위에 `#drop-SK-옛` "SK-새 replaces SK-옛: drop SK-옛, do not quote it.", 옛 줄의 "Waits for"가 "nothing: replaced by SK-새"(줄은 지운 글씨), `#overview-count`에 "replaced by the customer 1". 새 것만 올리면 "the file of SK-옛 is not among these. …". (기록 파일은 주문 화면의 내부 단추나 접수 내용의 `orderRecord`에서. 테스트로도 확인.)
13. `npm test` 161개 통과. 그 가운데 "session 51" 묶음 하나(테스트 넷).
14. 화면 오류 0, 1280·390·320 폭에서 첫 화면·`?p=cube`·`ARCH51`·보낸 뒤·고치려고 다시 연 주문·철회된 화면의 가로 넘침 0(이 세션이 1280 영어, 390 스웨덴어, 320 영어로 잼. 답하는 쪽은 이번에 바꾸지 않아 다시 재지 않음. 내부 화면은 재지 않음).

### 검수 결과
- **판정: 반영됨.** 떠 있는 commit_ref **cb951cd**(이 세션의 푸시와 같음), state ready, 배포 2026-12-28 13:05:00 UTC(검수 에이전트가 Netlify에서 읽음, 이 세션이 현재 배포 id 6b325e63976acf7e9e4978f6을 다시 확인). 그 커밋을 새 폴더에 빌드해(테스트 161개) 1280·390·320, 영어·스웨덴어로 본 **목록 14 / 14 있음**. 화면 오류 0, 가로 넘침 0, 실제 제출 0건. **이번 세션의 사이트 배포 횟수: 1**. 보고 전문은 `docs/design/verify-51.md`.
- 목록의 틀린 글 하나(이 세션의 잘못): 6번의 "Go to the order form" 링크는 **1280 폭에서는 보이지 않음**(`.goto-form`은 521 px부터 숨김. 390·320에서는 보이고 동작). 1280에서는 양식이 옆 단에 보이므로 결함으로 세지 않음. 목록에는 "1280에서도 링크"처럼 적었음.
- 배포 주소를 한 번 열어 봄: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "net::ERR_TUNNEL_CONNECTION_FAILED"(프록시 403 connect_rejected: 이 환경의 네트워크가 막음).
- 다시 푸시하지 않음(판단): 목록은 모두 있고 아래 결함은 목록 밖. 배포를 묶으라는 지시(12-24)에 따라 52차의 푸시에 묶음.
- **목록 밖의 결함 아홉(52차가 먼저. D1 ~ D3부터)**: D1(중) 고치는 중에 하나뿐인 줄을 지우고 다른 가구를 담으면 대체가 말없이 풀려 `replaces=none`으로 감(옛 요청이 살아 있고 그 화면에는 철회 단추도 없음. 이 세션의 F3 고침이 만든 틈: 비우면 "이제 새 주문"이라고 말하고 옛 요청을 철회할지 물어야 함) / D2(중) 고치는 중에 같은 탭에서 주문 링크를 열면 그 링크의 주문이 옛 요청을 대체함 / D3(중) 문 폭 칸이 7자에서 잘려 "1 200 mm"가 "1 200 m"이 됨(칸의 `maxLength`) / D4(낮음) "함께" 보낸 요청의 고치기를 그만둬도 앞 요청과의 "belongs with"는 체크된 채(이 세션의 뜻과 같은 동작이나 띠가 말하지 않음) / D5(낮음) 철회를 보내는 동안 "Change the request"가 눌리고, 그때 새로고침하면 "Thank you."로 보임 / D6(낮음) 기록 표: 같은 요청을 대체한 기록이 둘이면 둘 다 견적 대상(`drop-` id 중복), 서로 대체하면 둘 다 버려짐 / D7(낮음) 견주지 못한 문 폭의 원문("80 cm")이 고치기에서 사라짐 / D8(낮음) 철회가 실패(500)한 뒤 초점이 body로 / D9(낮음) 철회는 기록 표에 나타나지 않음(철회에는 기록이 없음).
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 Netlify Forms(철회 접수가 어떻게 보이는지)·메일, 실제 휴대폰·Safari·낭독기, 내려받는 사양서·주문서 속의 큐브 문장, 스웨덴어의 원어민 검토.

막힌 것(오류 문구)
- 첫 푸시 시험(작업 폴더가 옛 커밋): "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → fetch 뒤 통과.
- 리서치: 열람 실패 1(visitaalborg.com의 한 쪽: "REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically."). 상한 28회를 한 번 넘김(29회). 벤치마크는 새 곳을 찾지 못함(Tylko의 쪽은 본문이 얇아 구성기·값·주문 방식 미확인).
- 찾지 못함: 덴마크 가게가 받침을 쓰거나 사는지(어느 쪽에도 없음), 10곳의 현재 영업 여부, 3곳의 대표 경로.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). opus 비평 없음. 스웨덴어 새 문장(철회 14줄 등)은 모국어 화자의 검토가 아님. 내부 화면의 12번은 테스트와 소스로만 보고 화면으로 올려 보지 않음(검수에 맡김). 고치려고 다시 열 때 이름·메일·주소는 그 화면을 새로고침한 뒤에는 돌아오지 않음(탭에 보관하지 않는 값, 띠가 확인하라고 말함). 철회 뒤 실제 Netlify Forms에 어떻게 보이는지는 볼 수 없음. 운영(마)은 다루지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (52차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지. 작업 폴더는 `git fetch` 뒤에 푸시를 시험할 것. 아래 "검수 결과"의 목록 밖 결함.
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(일곱째 바퀴, opus 비평을 다시). 비평 50의 3위(발·납작 포장·모서리·결 맞춤을 가구마다: **이번에 하거나 닫음**), 견본을 마감이 섞인 주문에서 어느 마감인지 고르기, 벽 사이에 놓는 가구의 "잰 폭에서 여유를 빼라" 한 줄(벤치마크 51).
- 자동 연계: 견적 뒤의 철회와 답하는 쪽의 "거절"을 맞추기, 기록 책상(한 건)에도 `replaces` 줄.
- 잠재 고객: 스코네 1차 후보의 2027 봄 일정 재확인(P-08·P-44·P-50) 또는 미술·디자인·건축(스웨덴 중간 도시). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 새 법은 공포본이 나오면 9 §의 삭제만 대조하고 닫음.

## 2026-12-28 06:52 UTC (50차)

출발점: 49차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 b2765ad에 머물러 첫 시험은 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again.", `git fetch` → `merge --ff-only`(49d25b6) 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신(12-28 01:40 UTC)이 저장소와 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 21e2147**(state ready, 배포 2026-12-28 01:12:33 UTC. 이 세션이 Netlify에서 읽음) = 49차의 사이트 커밋 = 저장소 main의 사이트 코드(그 뒤 커밋 49d25b6은 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(152 → 157개). 메일 0통.

평가(49차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(일곱째 바퀴. 룬드의 도자기·디자인 가게, 회사, 큐브 셋·받침 넷·전시 테이블 하나 = 25 850 kr 부가세 별도, 빌린 밴으로 수령, 개막일 없음 "3월에". 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤 → 답하는 쪽. 1280·390·320, 영어·스웨덴어, POST 가로챔). **opus 비평**(`docs/design/critique-50.md`, 순위 10). 찾은 막힘과 고친 것:
1. **보낸 뒤 틀린 것을 알아도 고칠 길이 없음**(비평 1위. FAQ는 "승인 전까지 바꿀 수 있다"는데 화면에는 인쇄·사본·"새 주문"뿐) → 보낸 뒤 화면에 "Something wrong? Change the request": 가구·선택·글 칸이 다시 열리고, 다시 보내면 `replaces=SK-…`가 접수 내용·기록·작업 지시서("REPLACES SK-…: drop that request")에 실림. 양식 위에 "You are changing SK-…" 띠와 "Send it as a separate request instead".
2. **첫 화면의 "Paying yourself?" 링크가 자기 돈으로 사는 회사를 개인 구매자로 바꿈**(비평 2위: `buyer=private`가 탭에 남아 회사 칸이 사라지고 소비자 조건이 나옴) → 링크에서 `buyer=private`를 빼고 글을 "Example: a plinth …"로. 학생 탭의 링크는 그대로.
3. **수령을 고르면 언제 올 수 있는지 말할 칸이 없음**(비평 4위) → "Which days and times can you collect?"(선택. 수령·"둘 다"에서). 접수 내용 `collectionTimes`, 기록, 작업 지시서("CAN COLLECT …"), 보낸 뒤 화면·사본.
4. **밴에 필요한 숫자가 수령 단추에서 1 600 px 위에 작게, 보낸 뒤에는 없음**(비평 8위) → 수령 단추 밑에 무게·가장 큰 것·가장 무거운 것 한 문단(`#van-line`, 14 px 본문색), 보낸 뒤 화면(`#done-van`)과 사본에도.
5. **문 폭에 90(cm)을 적고 보내면 말없이 버려짐**(비평 6위. 이 세션의 E7 고침이 만든 틈) → 30 ~ 299면 "90 looks like centimetres. [Use 900 mm]". 고치지 않고 보내면 `narrowestRaw`로 실리고 보낸 뒤 화면·사본에 "not compared, "90" is outside 300–5000 mm".
6. **개막일이 없는 손님에게 날짜 답이 "개막일" 이야기**(비평 7위) → 수령은 날짜 하나로 답함: "In time: ready to collect by 15 March 2027 if you approve the drawings by 8 February 2027. … Is that day an opening?" + 링크(둘째 날짜는 권유).
7. "보내고 싶은 스케치"(비평 10위: 파일을 붙일 곳이 없음) → Notes 안내를 "describe it here in words and sizes … Files cannot be attached here."
8. 검수 49의 결함: **E1**(배송에서 받는 날을 적으면 여유 0일이 녹색) → 운송 일수를 모르는 동안 배송은 녹색을 쓰지 않음("The pieces leave the workshop by 6 April 2027 if … The carrier's days come after that …"), 받는 날이 개막보다 늦으면 경고. `site.ts`에 `transitWorkingDays: null`(값이 오면 그만큼 거꾸로 세고 녹색이 돌아옴) / **E2**(못 지나는 가구가 "표준 선택뿐") → 새 사유 `wayIn`: 접수 내용·기록의 `openQuestions`·보낸 뒤 "The quote will answer"·견적의 빈칸 / **E3** 청구 주소와 체크를 탭에 보관 / **E4** 보낸 뒤 화면·사본에 "Invoice address: …" / **E5** → 위 6(녹색은 두되 문장이 그날이 개막이면 날을 더 적으라고 함: 판단) / **E6** 지난 날짜 안내가 어느 칸의 어느 날인지 말함 / **E7** 범위 밖 값은 칸 밑 한 줄, 보내기를 막지 않음, 정수만 견줌 / **E8** 납작 포장이면 작업 지시서가 "largest panel"로 / **E9** 안내를 label 밖으로(반입 폭·청구 주소), `#freight-label:focus-visible` 윤곽 / **E10** "Invoice address" / "Fakturaadress". 수령일 때 보낸 뒤의 "Latest day to receive" → "Latest day to collect".
사이트로 풀 수 없는 막힘(그대로): 하중 수치, 판매자 연락처, 운임과 운송 일수의 값, 견적이 오는 날 수. 이번에 하지 않은 비평 항목: 3위(선택 사양을 가구마다), 5위(쌓기·벽 고정 안 됨을 제목 밑으로), 9위(첫 화면의 가게용 한 줄)와 "작은 것" 여덟(PLAN 9절 50차에 까닭).

바꾼 것
- 사이트(가): 위 1 ~ 8(고객 화면 17건, 작업 지시서 3줄).
- 서비스의 폭(나): 고를 수 있는 것 **31 / 37 → 33 / 39**(수령할 수 있는 요일·시간, 보낸 요청 고치기). 품목 7종 그대로. PLAN 9절 50차.
- 자동 연계(다): AUTOMATION 35절: 새 사유 `wayIn`(견적의 말로 답하는 빈칸), 접수 필드 셋(`replaces`, `collectionTimes`, `narrowestRaw`), 작업 지시서 세 줄, `transitWorkingDays` 자리값. 조건 6 / 12 그대로.
- 잠재 고객(라): **454곳**(+5: 덴마크의 공공 전시장. 리서치의 11곳 가운데 자체 쪽을 본문으로 본 5곳만, 모두 "보류"). 3daysofdesign 2027은 6월 9 ~ 11일(공식 쪽 본문), CHART 8월 26 ~ 29일은 비공식 매체의 검색 결과뿐(미확인). MARKETING 50차 절.
- 운영(마): OPS 50차 절: 정부 법안 prop. 2026/27:12(riksdagen 공식 자료)에서 **공제액 3 500 kr을 새 법에 옮기지 않는다는 취지**와 면책 8개 호(3 kap. 5 §)의 앞부분을 읽음. 공포본 SFS 2026:1969와 의회 수정 여부는 여전히 미확인. 공개 자료 정리, 자문 아님.
- 벤치마크: Puffin Plastics(영국, 아크릴 좌대. 치수 계산기 + 장바구니, 치수에 따라 두께 자동). BENCHMARK 50차 절.
- 테스트 157개(+5: `wayIn`, 운송 일수와 `leaveBy`, 청구 주소 보관, 작업 지시서의 세 줄, 새 문안이 두 언어에).

내린 판단(DIRECTION 표에 10줄): 배송은 운송 일수를 모르는 동안 녹색을 쓰지 않음 / 수령은 날짜 하나로 "In time"(검수 49의 E5와 달리 녹색을 둠) / 운송 일수는 지어내지 않고 자리값 / 못 지나는 가구는 견적의 질문 / 보낸 요청은 고객이 스스로 고침(취소 단추는 51차) / 첫 화면 링크는 구매자 유형을 바꾸지 않음 / 범위 밖 반입 폭은 보내기를 막지 않음 / Thorvaldsens의 전화는 적지 않음 / 리서치의 약한 6곳은 넣지 않음 / 비평 3·5·9위는 51차.

### 검수 목록 (50차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`)
SHOP50 = `?order&items=cube.400.350.400.18.birch.oil*3~riser.400.250.150.18.birch.oil*4~table.1600.700.900.18.birch.oil*1`
1. `SHOP50`(배송): `#strip-deadline`에 2027-04-10 → `#strip-verdict` class `strip-note`(49차 그대로). `#strip-add-receive`를 누르고 `#receive-by`에 2027-04-06 → class **`strip-note`**(녹색 아님), 글 "The pieces leave the workshop by 6 April 2027 if the drawings are approved by 2 March 2027. The carrier's days come after that and the quote gives them, so approve earlier than that day." / "Möblerna lämnar verkstaden senast 6 april 2027 om ritningarna godkänns senast 2 mars 2027. Fraktdagarna kommer efter det och anges i offerten, så godkänn tidigare än den dagen."
2. 1번에서 `#receive-by`를 2027-04-30으로 → `strip-warn` "The latest day to receive the pieces, 30 April 2027, is after the opening, 10 April 2027. Check the two dates." / "Sista dag att ta emot möblerna, 30 april 2027, ligger efter öppningen, 10 april 2027. Kontrollera de två datumen." `#receive-by`를 2026-12-01로 → `strip-warn`과 `#past-date` 둘 다 "The latest day to receive the pieces, 1 December 2026, has passed. Check the year." / "Sista dag att ta emot möblerna, 1 december 2026, har passerat. Kontrollera årtalet."
3. `SHOP50`: `#handover-collect`를 누르고 `#strip-deadline`에 2027-03-15(받는 날 비움) → class `strip-ok`, "In time: ready to collect by 15 March 2027 if you approve the drawings by 8 February 2027. The quote confirms the dates. Is that day an opening?" / "Hinner: klart att hämta senast 15 mars 2027 om ni godkänner ritningarna senast 8 februari 2027. Offerten bekräftar datumen. Är den dagen en öppning?" + 단추 `#strip-add-receive` "Add the latest day you can collect, to leave days for setting up" / "Ange sista dag ni kan hämta, så finns dagar för uppställning". 누르면 초점이 `#receive-by`(전에는 수령에서 초점이 옮겨 가지 않음).
4. `SHOP50`, 수령: `#handover-note` 밑에 `#van-line`("Calculated weight of the order: about 66 kg. … 8 pieces. Largest footprint 1600 × 700 mm (900 mm high). … Heaviest single piece about 33 kg." / "Beräknad vikt för beställningen: cirka 66 kg. … 8 möbler. …"). 1280에서 x 854, 388 × 102 px, 390에서 x 20, 350 × 102, 320에서 280 × 136. 그 밑에 칸 `#collection-times`(label "Which days and times can you collect? optional" / "Vilka dagar och tider kan ni hämta? valfritt"; 1280에서 388 × 41, 390에서 350 × 42). 배송에서는 둘 다 없음, `#handover-both`에서는 둘 다 있음.
5. `SHOP50`: `#narrowest-mm`(이제 `type="text"`, 폭 160 px, label 글은 "Narrowest door or lift on the way in, in mm optional"뿐, 안내 `#narrowest-hint`는 label 밖)에 90 → `#narrowest-range`(class `warn`) "90 looks like centimetres." + 단추 `#narrowest-use-mm` "Use 900 mm" / "90 ser ut som centimeter." + "Använd 900 mm", 이어서 "Give the clear opening in whole millimetres, from 300 to 5000 (90 cm is 900). The request can be sent without it." 단추를 누르면 칸이 900, `#narrowest-verdict` "Every piece has at least one side under 900 mm. …". 0·299·5001·800.5에는 `#narrowest-range`만(단추 없음: 0과 5001과 800.5), `#narrowest-verdict` 없음. **보내기는 막히지 않음.**
6. `SHOP50`, 수령, 단체, `#narrowest-mm` 380, `#collection-times` "Mondays", 이름·메일·회사 이름·`#invoice-address`를 채워 보내면: POST에 `manualReasons=wayIn`, `orderRecord.openQuestions`가 `["wayIn"]`, `collectionTimes=Mondays`, `replaces=none`, `jobSheet`에 "CAN COLLECT". 보낸 뒤 화면의 "The quote will answer" / "Offerten svarar på"에 "Whether the pieces that do not pass your narrowest opening can be made or packed another way" / "Om möblerna som inte går genom er smalaste öppning kan göras eller packas på annat sätt", "Invoice and delivery"에 "Invoice address: …" / "Fakturaadress: …", "Your choices"에 `#done-collection-times` "Can collect: Mondays" / "Kan hämta: Mondays", `#done-van`(무게 줄), "Latest day to collect" 표기(받는 날을 적었을 때). `#done-copy-top`으로 받은 사본(.txt)에 "kg", "Mondays", 청구 주소가 있음.
7. 6번에서 380 대신 90을 둔 채 보내면: POST에 `narrowestMm`이 없고 `narrowestRaw=not compared: "90" is outside 300-5000 mm`, 보낸 뒤 `#done-narrowest-raw` "Narrowest door or lift: not compared, "90" is outside 300–5000 mm" / "Smalaste dörr eller hiss: inte jämfört, ”90” ligger utanför 300–5000 mm".
8. 보낸 뒤 화면: `#done-email` 밑에 `#done-change`(1280에서 x 64, 632 × 60, 390에서 350 × 80), 단추 `#done-change-btn` "Something wrong? Change the request" / "Blev något fel? Ändra förfrågan"(295 × 40), 글 "Your pieces and choices open again. The new request replaces SK-…." / "Möblerna och valen öppnas igen. Den nya förfrågan ersätter SK-….". 누르면 주문 화면이 열리고: 주문 줄 3, `#handover-collect`의 `aria-pressed="true"`, 날짜·`#collection-times`·이름·메일이 그대로(회사 이름은 다시 적어야 함), 양식 위 `#replaces-line` "You are changing SK-…. When you send, this request replaces it. Check your contact details and the text fields." / "Ni ändrar SK-…. När ni skickar ersätter den här förfrågan den. Kontrollera kontaktuppgifterna och textfälten." + 단추 `#replaces-cancel` "Send it as a separate request instead" / "Skicka som en separat förfrågan i stället", `#belongs-line`은 **없음**.
9. 8번에서 다시 보내면: POST에 `replaces=SK-…: changed by the customer before the quote, drop that request`, `belongsWith=none`, `orderRecord.choices.replaces`가 그 번호, `jobSheet` 첫머리에 "REPLACES SK-…". 보낸 뒤 `#done-replaces` "Replaces SK-…: that request is dropped." / "Ersätter SK-…: den förfrågan stryks.". `#replaces-cancel`을 누르고 보내면 `replaces=none`.
10. `SHOP50`, 단체, 배송: `#invoice-address-differs`를 켜고 `#invoice-address`(label 글은 "Invoice address" / "Fakturaadress"뿐, `aria-describedby="invoice-address-hint"`)에 주소를 적고 새로고침 → 체크와 주소가 **남아 있음**.
11. 첫 화면: `#hero-private`의 글 "Example: a plinth 300 × 300 × 900 mm is 5 313 kr incl. VAT. Collect it, or add delivery →" / "Exempel: ett podium 300 × 300 × 900 mm kostar 5 313 kr inkl. moms. Hämta själv, eller lägg till frakt →", href에 `buyer=private`가 **없음**(`&vat=inc`는 있음). 새 탭에서 그 링크 → 담기 → `?order`: "Who is ordering?"에서 켜진 단추는 "Company or organisation" / "Företag eller organisation".
12. `SHOP50`: Notes 안내 "A size outside the limits, or anything else the form does not cover: describe it here in words and sizes, and we answer in the quote. Files cannot be attached here." / "Ett mått utanför gränserna eller något annat som formuläret inte täcker: beskriv det här med ord och mått, så svarar vi i offerten. Filer går inte att bifoga här."
13. `?order&items=cube.400.350.400.18.birch.oil*3`, 1280: `#both-instead`에 초점을 두고 Enter → 초점 `#freight-label`, 윤곽 2 px solid(전에는 없음).
14. 내부(테스트로 확인): 납작 포장 + 반입 폭이면 작업 지시서에 "largest panel"이 있고 "before gluing up"이 없음. `brand.transitWorkingDays`는 null.
15. `npm test` 157개 통과. 그 가운데 "session 50" 묶음 하나(테스트 다섯).
16. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·`SHOP50`(수령)·보낸 뒤·고치려고 다시 연 주문의 가로 넘침 0(이 세션이 세 폭 모두에서 잼. 답하는 쪽과 `?order&internal`은 이번에 바꾸지 않아 다시 재지 않음).

### 검수 결과
- **판정: 반영됨.** 떠 있는 commit_ref **8c72f30**(이 세션의 푸시와 같음), state ready, 배포 2026-12-28 07:16:25 UTC(검수 에이전트가 Netlify에서 읽음, 이 세션이 deploy id 6b320cbdd78e30ad93f7496e를 다시 확인). 그 커밋을 새 폴더에 빌드해(테스트 157개) 1280·390·320, 영어·스웨덴어로 본 **목록 16 / 16 있음**. 화면 오류 0, 가로 넘침 0. **이번 세션의 사이트 배포 횟수: 1**. 보고 전문은 `docs/design/verify-50.md`.
- 배포 주소를 한 번 열어 봄: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."
- 다시 푸시하지 않음(판단): 목록은 모두 있고 아래 결함은 목록 밖. 배포를 묶으라는 지시(12-24)에 따라 51차의 푸시에 묶음. **F1 ~ F3은 이번에 새로 넣은 "요청 고치기"의 결함이라 51차의 첫 일.**
- **목록 밖의 결함 열(51차가 먼저. F1 ~ F3부터)**: F1(높음) "Send it as a separate request instead"를 누르면 옛 요청과 "함께 견적" 체크(`#belongs-line`)가 켜진 채 나타나 그대로 보내면 `belongsWith=옛 번호`가 실림 / F2(높음) 고쳐 보내면 청구 방식(Peppol → PDF)·조직번호·PO·받는 시간·케이블 대상·프로젝트 이름이 말없이 사라짐(띠는 "확인하라"고만 함) / F3(중) 고치기를 그만두고 주문을 비운 뒤 만든 다른 주문도 `replaces=옛 번호`로 나감(탭에 남은 값) / F4(중) 수령 가능 시간이 120자까지 적히는데 작업 지시서·보낸 뒤 화면은 80자에서 잘림(POST의 `collectionTimes`는 전체) / F5(중) "함께" 보낸 요청을 고치면 그 연결이 사라짐 / F6(중) 다시 연 화면이 "링크에서 연 주문"이라고 말하고 "고치는 중" 띠는 390에서 2 432 px 아래 / F7(낮음) 문 폭의 " 800 "·"80 cm"·"1 200"이 새로고침에 사라짐 / F8(낮음) 41줄 주문은 고치기에서 40줄 / F9(낮음) 키보드로 `#replaces-cancel`을 누르면 초점이 body로 / F10(낮음) 수령에서 받는 날 = 개막일이면 여유 0일이 녹색.
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 Netlify Forms(새 필드 셋이 받아지는지)·메일, 실제 휴대폰·Safari·낭독기·인쇄, `transitWorkingDays`에 값이 있을 때의 화면, 내부 화면과 답하는 쪽, 스웨덴어의 원어민 검토.

막힌 것(오류 문구)
- 첫 푸시 시험(작업 폴더가 옛 커밋): "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → fetch 뒤 통과.
- 리서치: 열람 실패 4(denfrie.dk, glholtegaard.dk, roennebaeksholm.dk, kongegaarden.dk): "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry. …" 검색·열람 30 / 30회에서 멈춤. 덴마크 전시장은 목표 10 ~ 14곳에 5곳.
- 찾지 못함: SFS 2026:1969 공포본, 의회가 법안을 고쳤는지, Forårsudstillingen 2027 날짜, CHART 2027의 공식 날짜, 벤치마크의 값·부가세 표시·하중.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 스웨덴어 새 문장은 모국어 화자의 검토가 아님(비평이 "Displaybrygga"와 du/ni 섞임을 원어민에게 물으라고 함: 손대지 않음). 고친 요청을 다시 열 때 회사 이름·조직번호·PO는 돌아오지 않음(띠가 확인하라고 말함). 내부 화면에서 `wayIn` 빈칸은 테스트·소스로만.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (51차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋(8c72f30)과 같은지. 작업 폴더는 `git fetch` 뒤에 푸시를 시험할 것. 위 "검수 결과"의 F1 ~ F10(F1·F2·F3부터: 고치기를 그만두면 `replaces`를 지우고 Belongs 체크를 끄기, 고칠 때 청구 방식·조직번호·PO·케이블 대상·프로젝트를 되살리기, 띠를 주문 요약 위로).
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(일곱째 바퀴). 비평 50의 3위(발·납작 포장·모서리·결 맞춤을 가구마다: 주문 줄의 체크), 5위(큐브의 "쌓기·벽 고정 안 됨"을 제목 밑과 주문 줄로), 9위(첫 화면의 가게용 한 줄과 "How ordering works"), 1위의 나머지(보낸 요청 **취소** 단추, 다시 열 때 회사 이름·PO), "작은 것"(수령이면 "any freight" 빼기, 공공 안내 줄, 날짜 표기).
- 서비스의 폭: 견본을 마감이 섞인 주문에서 어느 마감인지 고르기.
- 자동 연계: 내부 화면이 `replaces` 기록을 올리면 옛 기록을 닫으라고 말하기, `invoiceAddress`를 견적 초안의 고객 칸으로.
- 잠재 고객: 덴마크 공공 전시장의 남은 넷(Kongegaarden, Den Frie, Gl. Holtegård, Rønnebæksholm: 자체 쪽부터) 또는 가게·진열(덴마크). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 새 법은 공포본이 나오면 9 §의 삭제만 대조하고 닫음.

## 2026-12-28 00:52 UTC (49차)

출발점: 48차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 b2765ad에 머물러 첫 시험은 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again.", `git fetch` → `merge --ff-only`(edddfac) 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신(12-27 20:40 UTC)이 저장소와 같음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 603cd60**(state ready, 배포 2026-12-27 19:14:44 UTC. 이 세션이 Netlify에서 읽음) = 48차의 사이트 커밋 = 저장소 main의 사이트 코드. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(148 → 152개). 메일 0통.

평가(48차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **상업 갤러리 운영자**(일곱째 바퀴. 말뫼의 작은 갤러리, 4월 10일 개막, 포디움 다섯·진열 받침 셋 = 33 000 kr 부가세 별도, AB, PDF 청구, 배송일지 밴으로 수령일지 미정. 첫 화면 → 구성기 → 주문 → 보내기 → 보낸 뒤 → 답하는 쪽. 1280·390, 영어·스웨덴어, POST 가로챔). **opus 비평을 다시 맡김**(`docs/design/critique-49.md`, 순위 10). 찾은 막힘과 고친 것:
1. **녹색 "In time"이 여유 0일을 안심시킴**(비평 2위 = 검수 48의 D1·D2): 개막 4월 10일만 적으면 "3월 6일까지 승인하면 맞는다"가 녹색인데, 3월 6일 + 5주가 개막 당일이고 그것도 작업장을 떠나는 날 기준 → 받을 수 있는 날을 모르는 동안은 **녹색을 쓰지 않음**: "Counted to the day the pieces leave the workshop: drawings approved by 6 March 2027. Delivery and setting up come after that." + 링크 "Add the latest day you can receive them"(누르면 접힌 날짜 묶음이 열리고 그 칸에 초점). 받는 날을 적으면 "In time for 6 April 2027, if …"(어느 날짜 기준인지 문장에: D7). 승인일이 한 주 안이면 경고색 "Possible on paper, but …"(D1). 연도를 치는 동안(0202 등)에는 판정 없음(D7).
2. **밴이냐 배송이냐를 합계 옆에서 정할 수 없음**(비평 5위): 운임 줄에 둘째 링크 "Not sure? Quote both". 두 합계를 고르면 밴에 싣는 치수 줄(가구 수, 가장 큰 바닥, 가장 높은 것)이 배송 상태에서도 보임.
3. **수령 + PDF 청구면 회사 주소를 어디에서도 묻지 않음**(비평 6위. 관리자가 메일로 물어야 했음) → 단체가 수령을 고르면 "Company address for the invoice"(필수), 배송이면 체크 "The invoice address is not the delivery address"를 켰을 때만.
4. **"nothing is charged, before you approve"가 승인하면 바로 청구된다는 말로 읽힘**(비평 7위) → 보낸 뒤 첫 문단: "Nothing is built before you approve them. You pay by invoice after you have the pieces; the quote states how many days you have."
5. **큰 가구가 문을 지나는지 묻는 곳이 없음**(48차에서 넘어온 후보) → 배송·수령 단추 밑에 "Narrowest door or lift on the way in, in mm"(선택). 적으면 조립된 가구의 세 변이 모두 그 폭 이상인 것을 이름으로 알림, 아니면 "Every piece has at least one side under 800 mm. Turning room and the height of the opening are not checked." 보낸 뒤 화면·기록·작업 지시서에 실림.
6. 검수 48의 나머지: D3(똑같은 두 줄에서 윗줄을 지우면 열림이 뒤바뀜) → 지울 때 열린 줄의 열쇠를 다시 매김 / D4(전환 단추 뒤 초점이 body로) → 켜진 "E-invoice (Peppol)" 단추로 / D5(안내가 label 안) → 밖으로, `aria-describedby` / D6(`212 000-1124`, 긴 줄표, `16…`, `SE…01`) → 같은 번호로 읽음 / D8(내부 화면 320 폭 넘침 44 px) → 0.
사이트로 풀 수 없는 막힘(그대로): **보낸 뒤 언제 답이 오는지와 물을 곳**(비평 1위: 견적이 오는 날 수와 판매자 메일은 YJ의 값, 자동 메일은 외부 서비스), 하중 수치(비평 3위의 뿌리), 운임의 값. 이번에 하지 않은 비평 항목: 3·4·8·9·10위(PLAN 9절 49차에 까닭).

바꾼 것
- 사이트(가): 위 1 ~ 6(고객 화면 12건, 내부 화면 3건).
- 서비스의 폭(나): 고를 수 있는 것 **29 / 35 → 31 / 37**(반입 폭, 다른 청구 주소). 품목 7종 그대로. PLAN 9절 49차.
- 자동 연계(다): AUTOMATION 34절: 지급 일수 0·공차 0을 견적의 빈칸으로, `site.ts`에 값이 있으면 견적 칸을 미리 채움, 청구서 초안의 "Skickas som: e-faktura (Peppol)", 접수 필드 둘(`narrowestMm`, `invoiceAddress`), 작업 지시서의 반입 폭 줄. 조건 6 / 12 그대로.
- 잠재 고객(라): **449곳**(+6: 스웨덴의 folkhögskola·예비 미술학교. 리서치의 13곳 가운데 전시나 대표 경로가 본문으로 확인된 6곳만). 확인된 세 전시가 5월 18 ~ 31일, 2027 날짜는 공개 전(5월 하순으로 추정). MARKETING 49차 절.
- 운영(마): OPS 49차 절: 새 제조물책임법 **SFS 2026:1969**의 조문을 비공식 사이트(lagen.se)에서 읽음: 이름을 붙여 파는 쪽이 제조자, 업무용으로만 쓰인 재산의 손해는 빠짐, 3년·10년·25년, 옛 법은 시행 전에 나온 제품에. **공제액 3 500 kr이 없어졌는지는 미확인, 공식 게시본은 열지 못함.** 공개 자료 정리, 자문 아님.
- 벤치마크: ArtDisplay(미국. 구성기 없는 문의형, 가져올 것 없음). BENCHMARK 49차 절.
- 테스트 152개(+4: 공공 번호의 여러 표기, 새 문안이 두 언어에, 반입 폭이 작업 지시서·기록·보관에, 0은 빈칸).

내린 판단(DIRECTION 표에 11줄): 받는 날을 모르면 녹색을 쓰지 않음 / 반입 폭은 고객이 잰 값만, "지나간다"고 말하지 않음, 납작 포장은 견주지 않음 / 청구 주소는 수령이면 필수 / 청구 주소를 기록에는 넣지 않음(32차 유지) / 0은 빈칸 / 운임 줄에 둘째 링크 / 치수 줄은 "둘 다"에서도 / 리서치의 약한 7곳은 넣지 않음 / 비평 1위는 사이트만으로는 하지 않음(자동 메일은 외부 서비스, 날 수는 YJ의 값) / 비평 3·4위는 50차 / 48차 판단 유지.

### 검수 목록 (49차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`)
GAL49 = `?order&items=podium.400.400.1000.18.birch.oil*3~podium.500.500.900.18.birch.oil*2~riser.400.250.150.18.birch.oil*3`
1. `GAL49`: `#strip-deadline`에 2027-04-10을 적으면 `#strip-verdict`의 class가 **`strip-note`**(녹색 `strip-ok` 아님), 글 "Counted to the day the pieces leave the workshop: drawings approved by 6 March 2027. Delivery and setting up come after that." / "Räknat till dagen då möblerna lämnar verkstaden: ritningarna godkända senast 6 mars 2027. Leverans och uppställning kommer efter det." + 단추 `#strip-add-receive` "Add the latest day you can receive them" / "Ange sista dag ni kan ta emot dem". `#strip-date`는 1280에서 x 64, 687 × 103 px, 390에서 x 20, 350 × 137, 320에서 280 × 177.
2. 1번의 단추를 누르면 초점이 `form [name="receiveBy"]`로. 그 칸에 2027-04-06을 적으면 판정이 `strip-ok` "In time for 6 April 2027, if the drawings are approved by 2 March 2027. The quote confirms the dates." / "Hinner till 6 april 2027, om ritningarna godkänns senast 2 mars 2027. Offerten bekräftar datumen."
3. 2번의 칸에 **오늘 + 38일**을 적으면 `strip-warn` "Possible on paper, but the drawings would have to be approved by …, within a week from today, and the quote has to reach you first. …" / "Möjligt på papperet, men …". 2027-01-08이면 `strip-warn` "For 8 January 2027: tighter than the usual 5 weeks. …" / "Till 8 januari 2027: snävare än …"(1월 8일 뒤에 검수하면 지난 날짜 안내). 받는 날을 비우고 `#strip-deadline`에 0202-04-10을 넣으면 `#strip-verdict`가 **없음**.
4. `GAL49`: 합계 표의 운임 줄에 링크 둘: `#collect-instead` "Collect near Malmö instead: no freight"와 `#both-instead` "Not sure? Quote both" / "Osäker? Offerera båda". 둘째를 누르면 `#freight-value`가 "both in the quote" / "båda i offerten", `#handover-both`의 `aria-pressed="true"`, `.handling-line`("8 pieces. Largest footprint 500 × 500 mm …")이 보이고, 초점은 `#freight-label`.
5. `GAL49`: `#handover-note` 밑에 `#narrowest-mm`(글 "Narrowest door or lift on the way in, in mm" / "Smalaste dörr eller hiss på vägen in, i mm", 선택). 800을 적으면 `#narrowest-verdict`(class `muted small`) "Every piece has at least one side under 800 mm. Turning room and the height of the opening are not checked." / "Varje möbel har minst en sida under 800 mm. …". 380을 적으면 class `warn` "Will not pass 380 mm assembled: Podium 400 × 400 × 1000; Podium 500 × 500 × 900 mm. …" / "Går inte genom 380 mm monterad: …"(받침 400 × 250 × 150은 이름에 없음).
6. `GAL49`: `#org-number`에 `212 000-1124`, `162120001124`를 적어도 `#public-body-hint`가 나옴(`556677-8899`에는 없음). 안내는 label **밖**(칸의 label 글은 "Organisation number optional"뿐, 칸에 `aria-describedby="public-body-hint"`). `#public-body-peppol`에서 Enter를 누르면 초점이 `#invoice-peppol`(`aria-pressed="true"`).
7. `GAL49`(단체, 배송): 체크 줄 `#invoice-address-differs-line` "The invoice address is not the delivery address" / "Fakturaadressen är en annan än leveransadressen", 칸 `#invoice-address`는 없음. `#handover-collect`를 누르면 `#invoice-address`("Company address for the invoice" / "Företagets adress för fakturan")가 **필수**로 나오고 체크 줄은 사라짐.
8. 7번에서 주소·이름·메일·회사 이름을 채우고 5번의 380을 둔 채 보내면: POST에 `narrowestMm=380`, `invoiceAddress=…`, `orderRecord` 안에 `"narrowestMm": 380`. 보낸 뒤 화면에 `#done-narrowest` "Narrowest door or lift on the way in: 380 mm" / "Smalaste dörr eller hiss på vägen in: 380 mm", 첫 문단에 "You pay by invoice after you have the pieces" / "Ni betalar mot faktura efter att ni har fått möblerna"가 있고 "nothing is charged" / "inget debiteras"는 **없음**.
9. `?order&items=podium.400.400.1000.18.birch.oil*1~podium.400.400.1000.18.birch.oil*1`, 390 × 844: `#line-more-2`로 둘째 줄만 열고 첫 줄을 Remove → 남은 줄이 **열린 채**([false,true] → [true]). 첫 줄만 열고 첫 줄을 Remove → 남은 줄은 **닫힌 채**([true,false] → [false]).
10. `?order&internal`, 320 × 640, 두 언어: 가로 넘침 **0**(전에는 44 px).
11. 내부(테스트로 확인, 화면으로는 보지 않음): 견적 칸의 지급 일수 0·공차 0이면 빈칸 목록에 "Payment days (0 is read as not filled in)", "Permitted deviation (mm; 0 is read as not filled in)". 청구서 초안의 줄 "Sent as: e-invoice (Peppol)" / "Skickas som: e-faktura (Peppol)"는 **소스로만**(`documents.ts`의 `howWords`).
12. `npm test` 152개 통과. 그 가운데 "session 49" 묶음 하나(테스트 넷).
13. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·구성기·`GAL49`·보낸 뒤·답하는 쪽·`?order&internal`의 가로 넘침 0(이 세션이 세 폭 모두에서 잼).

### 검수 결과
- **판정: 반영됨.** 떠 있는 commit_ref **21e2147**(이 세션의 푸시와 같음), state ready, 배포 2026-12-28 01:12:33 UTC(검수 에이전트가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해(테스트 152개) 1280·390·320, 영어·스웨덴어로 본 **목록 13 / 13 있음**(11번은 화면으로도 확인함). 화면 오류 0, 가로 넘침 0. **이번 세션의 사이트 배포 횟수: 1**. 보고 전문은 `docs/design/verify-49.md`.
- 배포 주소를 한 번 열어 봄: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry."
- 다시 푸시하지 않음(판단): 목록은 모두 있고 아래 결함은 목록 밖. 배포를 묶으라는 지시(12-24)에 따라 50차의 푸시에 묶음.
- **목록 밖의 결함 열(50차가 먼저. E1·E2부터)**: E1(중) 배송에서 받는 날을 적으면 그날 작업장을 떠나는 일정이어도 녹색 "In time"(개막 4-10 + 받는 날 4-30이면 여유 0일이 다시 녹색: 받는 날이 개막보다 늦을 때의 갈래가 없음) / E2(중) 반입 폭 380으로 "못 지남" 경고를 받고 보내도 `manualReasons`가 none이고 사본이 "only standard choices": 견적이 답할 질문으로 잡히지 않음 / E3(낮음) 청구 주소가 새로고침에 사라짐(배송 주소는 남음) / E4(낮음) 청구 주소가 보낸 뒤 화면과 사본에 없음 / E5(낮음) 수령은 개막일만 적어도 여유 0일이 녹색 / E6(낮음) 판정이 빈 칸이나 다른 칸의 날짜를 가리킬 때가 있음 / E7(낮음) 반입 폭 0·299·5001은 안내 없이 보내기만 막히고 800.5는 801로 판정 / E8(낮음) 납작 포장인데 작업 지시서는 "조립품과 대조" / E9(낮음) 안내문이 label 안이라 칸의 이름이 김(반입 폭·청구 주소), `#freight-label`의 초점 표시 없음 / E10(낮음) "Företagets adress"는 학교·지자체에 어색.
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 Netlify Forms(새 필드 둘이 받아지는지)·메일, 실제 휴대폰·Safari·낭독기·인쇄, `site.ts`에 값이 있을 때의 미리 채움, 스웨덴어의 원어민 검토.

막힌 것(오류 문구)
- 첫 푸시 시험(작업 폴더가 옛 커밋): "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → fetch 뒤 통과.
- 셸 명령이 두 번 "This is not a judgement against Bash. Repeat the identical Bash call once now"로 되돌아옴 → 같은 명령을 한 번 더 하니 통과.
- 리서치: 열람 실패 3: regionblekinge.se `"error_type":"SERVER_ERROR"` / folkhogskola.nu의 Blekinge 쪽 "failed at its site (client_error)" / regeringen.se의 법안 PDF `"error_type":"PROVENANCE_REQUIRED" … "The permission request for this URL was not answered in time. Do not retry."` 검색·열람 30 / 30회에서 멈춤.
- 찾지 못함: 2027 학생 전시 날짜(0곳), 학교가 받침을 구하는 방식, 공제액 3 500 kr의 삭제 여부, SFS 2026:1969의 공식 게시본, 값이 바로 나오는 새 좌대 구성기(두 번째).
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기·Excel로 보지 못함(Chromium만). 스웨덴어 새 문장은 모국어 화자의 검토가 아님. 내부 화면의 0·낱말 고침은 테스트·소스로만. G5(48차)는 여전히 소스로만. H7(320의 DXF 단추)과 비평 47의 5·9위는 손대지 않음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (50차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋(21e2147)과 같은지. 작업 폴더는 `git fetch` 뒤에 푸시를 시험할 것. 위 "검수 결과"의 E1 ~ E10(E1·E2부터).
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(일곱째 바퀴). 비평 49의 4위(답하는 쪽에 무엇을 승인하는지: 가구 목록·날짜. 견적 링크에 실을 것), 3위(무거운 전시물 칸의 자리: 하중 수치 없이), 내부 화면의 0·낱말을 화면으로, G5를 화면으로.
- 서비스의 폭: 반입 폭을 구성기에서도(큰 가구를 짜는 순간에) 보일지, 승강기의 깊이(둘째 치수)까지 견줄지.
- 자동 연계: 접수 내용의 `invoiceAddress`를 견적 초안의 고객 칸으로 옮기는 길(기록 밖), 고객 이름·주소를 한 번만 적기.
- 잠재 고객: 공공 전시장(덴마크) 또는 가게·진열(덴마크의 남은 곳). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 새 법의 공식 게시본에서 공제액·면책만 대조하고 닫음.

## 2026-12-27 18:52 UTC (48차)

출발점: 47차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 b2765ad에 머물러 첫 시험은 "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again.", `git fetch` → `merge --ff-only`(eec091b) 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신(12-27 13:21 UTC)이 저장소(13:25)보다 새롭지 않음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 b2d646c**(state ready, 배포 2026-12-27 13:05:19 UTC. 이 세션이 Netlify에서 읽음) = 47차의 사이트 커밋 = 저장소 main의 사이트 코드(그 뒤 커밋 셋은 문서만: `git diff b2d646c HEAD -- src index.html public` 빈 결과). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 브랜치가 새로 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(145 → 148개). 메일 0통.

평가(47차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(일곱째 바퀴. 3월 20일 개막, 포디움 여섯·전시 테이블 하나·바닥 좌대 하나, 배송일지 수령일지 미정, 시의 조직번호와 PO 번호, 스웨덴어. 주문 화면 → 보내기 → **내부 화면에서 견적 → 답 → 완성 → 인도 → 청구서 초안까지**. 1280·390·320, 영어·스웨덴어, POST 가로챔). opus 비평은 이번에 맡기지 않음(검수 47의 결함과 비평 47의 남은 순위가 먼저였음). 찾은 막힘과 고친 것:
1. **"개막에 맞는가"의 답이 양식의 아래쪽에 있음**(비평 47의 2위. 1280에서 날짜 칸 y ≈ 1 595, 390에서 ≈ 3 100) → 주문 요약의 시기 상자 바로 밑에 날짜 칸 `#strip-deadline`(양식의 날짜 칸과 같은 값). 적으면 그 자리에서 "In time, if the drawings are approved by 13 February 2027." 또는 "Tighter than the usual 5 weeks. …"
2. **시의 조직번호를 적어도 청구 방식은 PDF 그대로**: 공공 기관은 전자청구서만 받는데(lagen 2018:1277) 화면은 일반 안내 한 줄뿐 → 번호가 2로 시작하면(국가·시·레기온의 번호) 칸 밑에 "This number belongs to a public body. Public bodies in Sweden take e-invoices only. [Switch to e-invoice (Peppol)]". 누르면 Peppol로 바뀜(자동으로 바꾸지는 않음: 판단).
3. **내부 화면: 스웨덴어로 온 요청의 견적서가 영어로 시작**(관리자가 언어 단추를 기억해야 함. 청구서 초안도 같음) → 기록에 요청의 언어(`choices.language`)를 넣고 견적서·청구서 초안이 그 언어로 시작.
4. 검수 47의 결함: H1(390에서 금액·날짜가 줄 끝에서 끊김) → 금액에 줄바꿈 없는 공백, 날짜는 `.nowrap` / H2(똑같은 두 줄이 함께 열림) → 열림의 열쇠에 "같은 줄 가운데 몇째" / H3("quote both"인데 요약의 운임 줄이 그대로, 링크가 말없이 수령으로) → 줄의 글 "Freight, or none if you collect: the quote states both totals", 값 "both in the quote", 링크 없음 / H4(320에서 세 단추 89 × 100 px) → 360 px 이하에서 세로로(280 × 44 px) / H5(표시를 적다 만 줄에 접기 단추 없음) → 표시가 비어 있으면 단추가 남아 접힘 / H6 → `role="group"` + `aria-labelledby="handover-title"`. H7(320의 "CAD (DXF)" 둘째 줄)은 그대로(낮음).
5. 검수 45의 뒤늦은 결함: G1(390 구성기에서 Shift+Tab의 초점이 붙은 3D 화면 밑으로: 이 세션이 다시 재서 39개 가운데 24개가 가려짐) → `scroll-padding-top: 252px`(가려진 것 0, `#sets` 링크는 y 252에 그대로) / G2(Belongs 체크를 푼 것이 새로고침에 되돌아감) → 탭에 보관 / G3(건너뛰기 링크가 체크 줄을 지나침) → 줄을 양식 제목 밑으로 / G5("Keep my earlier answer" 뒤 초점) → `setFresh(true)`(**소스로만, 화면으로 보지 않음**) / G6(주문서 파일에 두 합계의 말이 없음) → 한 줄.
사이트로 풀 수 없는 막힘(그대로): 하중 수치, 견적이 오는 날 수, 운임의 값, 판매자 정보, 지급 일수·공차의 값. 기술자에게 남은 것: 견적서의 "Peppol ID missing"(조직번호에서 미루어 채우지 않음: 판단), 큰 가구가 문을 지나는지 묻는 칸 없음(벤치마크 48에서 나온 후보, 49차).

내부 화면을 두 합계 기록으로 걸은 결과(두 번 넘어온 일. `docs/AUTOMATION.md` 33절): 견적서에 배송 합계 53 600 kr과 수령 합계 50 700 kr 두 줄, 답 링크에 `&collect=50700`, 답 화면에서 "Vi hämtar nära Malmö"로 승인 → `answerRecord`를 붙여 넣으면 기록이 수령 주문이 되고 Peppol ID가 기록에 남음 → 완성·인도 날짜 → 청구서 초안은 운임 줄 없이 50 700 kr(부가세 포함 63 375 kr), "Er referens: PO 4471", Peppol ID, 지급 30일. **끊긴 곳 없음, 화면 오류 0.** 관리자가 한 일을 셈: 칸 12개(고객 이름·주소 2번, 운임, 완성일, 유효일, 지급 일수, 공차, 답 붙여 넣기, 날짜 2, 청구서 번호·날짜), 파일 올리기 5번, 내려받기 6번, 언어 고르기 2번 → 0번(3번의 고침). 걸으며 본 것: 지급 일수 0·공차 0도 "빈칸 아님"으로 통과함(49차: 0은 묻기), 청구서 초안의 "Skickas som: peppol"은 번역되지 않은 낱말.

바꾼 것
- 사이트(가): 위 1 ~ 5(고객 화면 13건, 내부 화면 1건).
- 서비스의 폭(나): 고를 수 있는 것 29 / 35 그대로(새 선택 사양 없음: 날짜 칸은 있던 값의 둘째 자리, 전자청구서 안내는 있던 선택으로 가는 길). 품목 7종 그대로. PLAN 9절 48차.
- 자동 연계(다): AUTOMATION 33절(내부 화면을 화면으로 걸음, 개입 수를 셈, 기록에 언어). 새 접수 필드 0(`orderRecord` 안의 `choices.language` 하나). 조건 6 / 12 그대로.
- 잠재 고객(라): 443곳(+4: 덴마크의 전시 설계·시노그래피 스튜디오. 본문으로 업종을 확인한 곳만 넣음, 모두 "보류": 덴마크 판매 조건 전). P-435 Keramikgalleriet의 경로를 고침(Högbo Bruk 공용 창구로 보임: 추정), P-434 Heagård는 여전히 미확인. MARKETING 48차 절. 3daysofdesign 2027 날짜는 찾지 못함.
- 운영(마): OPS 48차 절: 새 제조물책임법은 **riksdagen 공식 쪽에서 확인**(prop. 2026/27:12, bet. 2026/27:CU4, 2026-11-25 가결, 2027-01-01부터 적용). SFS 번호 "(2026:1969)"와 조문(제조자 정의, 공제액, 면책, 기간, 경과 규정)은 여전히 미확인. 공개 자료 정리, 자문 아님. Riksbank의 referensränta는 12-30 뒤라 이번에 보지 않음.
- 벤치마크: The Plinth Store(멜버른. **구성기 없는 견적형**이라 구성기 비교는 못 함. 가져올 것: 반입 가능 폭 묻기). BENCHMARK 48차 절.
- 테스트 148개(+3: 공공 조직번호 판정, 새 문안이 두 언어에 있음, 기록의 언어).

내린 판단(DIRECTION 표에 12줄): 날짜 칸을 요약에 하나 더(같은 값) / 공공 조직번호는 안내 + 한 번 누르기(자동 전환 아님) / 기록에 언어(연락처 아님) / 기록에 이름·주소는 여전히 넣지 않음(32차 유지) / Peppol ID를 조직번호에서 미루어 견적서에 적지 않음 / 초점 여백 252 px / 360 px 이하 세로 단추 / 똑같은 줄의 열쇠 / 약한 단서의 덴마크 6곳은 목록에 넣지 않음 / 반입 폭 칸은 49차 / decisions에서 옮길 것 없음 / 47차 판단 유지.

### 검수 목록 (48차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`)
MIX46 = `?order&items=table.1800.900.900.18.birch.oil*1~podium.400.400.1000.18.birch.oil*3~platform.1200.800.150.18.birch.oil*1`
TECH48 = `?order&items=podium.500.500.1000.18.birch.oil*4~podium.400.400.1200.18.birch.oil*2~table.2000.800.900.18.birch.oil*1~platform.1500.1000.200.18.birch.oil*1`
ANS46 = `?answer=SK-20261227-AB12-Q1&total=41250&collect=38350&until=2027-01-20`
1. `TECH48`: 주문 요약의 시기 상자(`#ready-strip`) 바로 밑에 `#strip-date`: 글 "Opening or date needed" / "Öppning eller önskat datum"과 날짜 칸 `#strip-deadline`. 1280에서 x 64, 폭 687, 높이 40 px. 390에서 x 20, 폭 350, 높이 40. 320에서 폭 280, 높이 63(두 줄).
2. 1번의 칸에 2027-03-20을 적으면 `#strip-verdict`가 "In time, if the drawings are approved by 13 February 2027. The quote confirms the dates." / "Hinner, om ritningarna godkänns senast 13 februari 2027. Offerten bekräftar datumen."(승인 날짜는 보는 날에 따라 달라지지 않음: 필요한 날에서 거꾸로 셈), 양식의 `[name=deadline]` 값도 2027-03-20. 2027-01-15를 적으면 "Tighter than the usual 5 weeks. Send the request anyway and choose "Faster if possible" in the form: the quote says whether the date can be met." / "Snävare än de vanliga 5 veckorna. …"(1월 말 뒤에 검수하면 지난 날짜 안내 "This date has passed. Check the year."가 나옴).
3. `TECH48`: `#org-number`에 `212000-1124`를 적으면 칸 밑에 `#public-body-hint` "This number belongs to a public body. Public bodies in Sweden take e-invoices only." + 단추 `#public-body-peppol` "Switch to e-invoice (Peppol)" / "Numret tillhör en offentlig organisation. Offentlig sektor i Sverige tar bara emot e-faktura." + "Byt till e-faktura (Peppol)". 누르면 청구 방식의 "E-invoice (Peppol)" / "E-faktura (Peppol)"이 켜지고 안내는 사라짐. `556677-8899`에는 안내 없음.
4. `ANS46`, 390 × 844: 위 상자 `#answer-total`의 금액("41 250 kr", "51 562,50 kr", "38 350 kr", "47 937,50 kr")과 날짜 "2027-01-20"이 줄 끝에서 끊기지 않음(날짜는 `span.nowrap`). 가로 넘침 0.
5. `?order&items=podium.400.400.1000.18.birch.oil*2`, 390 × 844: `#line-more-1`을 눌러 열고 "Give each piece its own number"(`#split-1`)를 누르면 똑같은 줄이 둘. `#line-more-1`을 누르면 **첫 줄만** 닫힘(`.order-item.line-open`이 [false, true]. 전에는 둘이 함께).
6. `MIX46`: `#handover-both`를 누르면 주문 요약의 운임 줄 `#freight-label`이 "Freight, or none if you collect: the quote states both totals" / "Frakt, eller ingen om ni hämtar: offerten anger båda summorna", 값 `#freight-value` "both in the quote" / "båda i offerten", 링크 `#collect-instead`는 **없음**. `#handover-deliver`를 누르면 "Freight" + 링크 "Collect near Malmö instead: no freight"로 돌아옴.
7. `MIX46`: 세 단추의 묶음 `#handover-choices`에 `role="group"`, `aria-labelledby="handover-title"`(그 id의 h2 "Delivery or collection"). 320 × 640에서 세 단추가 세로로(각 280 × 44 px), 390에서는 한 줄(각 113 × 68 px).
8. `MIX46`, 390: `#line-more-2`를 눌러 열고 "+ Add your own number or mark"(`#mark-add-2`)를 누른 뒤 아무것도 적지 않으면 `#line-more-2`가 **남아 있고** `aria-expanded="true"`, 누르면 줄이 닫힘.
9. `?p=podium&w=400&d=400&h=1000&t=18&f=oil`, 390 × 844: 맨 아래로 내린 뒤 패널의 마지막 요소에서 Shift+Tab을 되풀이하면 초점이 놓인 요소의 위쪽이 그때의 3D 화면(`.stage`) 아래 끝보다 위에 있는 일이 없음(이 세션: 39개 가운데 0, 고치기 전 24). `?p=riser&w=400&d=250&h=150&t=18&f=raw#sets`는 로드 뒤 `#sets`의 위쪽이 y ≈ 252.
10. 한 탭에서 `?order&items=podium.400.400.1000.18.birch.oil*1`을 채워 보낸 뒤(POST 가로챔) `?order&items=riser.400.250.150.18.birch.raw*1`을 열면: 체크 줄 `#belongs-line`("Belongs with SK-…")이 제목 `#order-form-top`("Who is ordering?") **밑에** 있음. 체크를 풀고 새로고침하면 **풀린 채**.
11. `TECH48`에서 `#handover-both`를 누르고 "Order sheet for approval (with drawings)" / "Beställningsblad för godkännande (med ritningar)"로 받은 `sockel-order-sheet.html`에 "The quote states two totals: with delivery, and if you collect near Malmö. You choose when you approve." / "Offerten anger två summor: …"이 있음.
12. 내부: `TECH48&lang=sv`를 채워 보낸 POST의 `orderRecord`에 `"language": "sv"`. 그 기록을 `?order&internal`의 `#record-file`에 올리면 "Quote in Swedish"가 켜져 있고 견적서 파일이 "Offert SK-…"로 시작. 영어로 보낸 기록과 `language`가 없는 옛 기록은 "Quote in English".
13. `npm test` 148개 통과. 그 가운데 "session 48" 둘(테스트 셋).
14. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·구성기·`TECH48`·`MIX46`·`ANS46`·`?order&internal`의 가로 넘침 0. (검수 뒤 고쳐 적음: `?order&internal`은 이 세션이 1280에서만 쟀고, 320에서는 44 px 넘침)
소스로만 볼 것: `Answer.tsx`의 `#answer-keep` 단추가 `setFresh(true)`를 부름(G5).

### 검수 결과
- **판정: 일부만(사이트의 바뀐 것은 모두 반영됨, 목록 14번의 한 칸이 틀림).** 떠 있는 commit_ref **603cd60**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-27 19:14:44 UTC(검수 에이전트가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해(테스트 148개) 1280·390·320, 영어·스웨덴어로 본 **목록 1 ~ 13 모두 있음**, G5는 소스로 있음. 화면 오류 0. 주문서 파일은 실제로 내려받음. **없는 것: 14번 가운데 `?order&internal`의 320 폭 가로 넘침 44 px**(영어·스웨덴어. 파일 칸 `#record-file`·`#overview-files` 탓. 앞 커밋 b2d646c에도 같은 44 px: 이 세션이 만든 것이 아니라 **이 세션이 1280에서만 재고 "넘침 0"이라 적은 것이 틀림**). 나머지 화면의 넘침 0. **이번 세션의 사이트 배포 횟수: 1**. 보고 전문은 `docs/design/verify-48.md`.
- 배포 주소를 한 번 열어 봄: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry."
- 다시 푸시하지 않음(판단): 넘침은 내부 화면의 320 폭뿐이고 아래 결함도 가벼워, 배포를 묶으라는 지시(12-24)에 따라 49차의 푸시에 묶음.
- **목록 밖의 결함 여덟(49차가 먼저)**: D1(중) 승인 기한이 오늘·내일이어도 `#strip-verdict`는 녹색 "In time"(아래 양식은 "within a week" 경고를 냄 → `approvalSoon`이면 판정도 경고색과 그 문장) / D2(중 아래) 배송에서 개막일만 적으면 판정이 무엇을 기준으로 한 것인지 말하지 않음(양식의 `openingOnly` 안내와 맞출 것) / D3(낮음) 똑같은 두 줄에서 윗줄을 지우면 남은 줄의 열림이 뒤바뀜(`lineKey`의 순번이 당겨짐 → 줄마다 고유 id가 맞는 답) / D4(낮음) `#public-body-peppol`을 누른 뒤 초점이 body로(→ Peppol 단추나 조직번호 칸으로) / D5(낮음) 안내와 단추가 `<label>` 안이라 조직번호 칸의 이름이 길어짐(→ label 밖으로, `aria-describedby`) / D6(낮음) `212 000-1124`, 긴 줄표, 16으로 시작하는 12자리에는 안내가 없음 / D7(낮음) 연도를 치는 동안 "date has passed"가 뜸, 수령일도 적었을 때 판정이 어느 날짜 기준인지 / D8(낮음, 전부터) 내부 화면 320 폭 넘침 44 px.
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 휴대폰·Safari·낭독기, G5의 화면 동작, 스웨덴어 문장의 자연스러움.

막힌 것(오류 문구)
- 첫 푸시 시험(작업 폴더가 옛 커밋): "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → fetch 뒤 통과.
- 리서치: 열람 실패 2: meinertz.com "Not fetched: … failed at its site (client_error), and nothing of the page was retrieved." / spantstudio.dk "REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically." 검색·열람 30 / 30회에서 멈춤.
- 찾지 못함: 덴마크 후보 가운데 본문으로 확인된 것은 4곳뿐(Aarhus·Odense 0), JAC Studios의 대표 메일, 3daysofdesign 2027 날짜, 광고 비용, Heagård의 자체 쪽, 새 법의 SFS 번호와 조문, 구성기가 있는 새 벤치마크.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기·Excel로 보지 못함(Chromium만). opus 비평 없음. G5는 소스로만. 스웨덴어 새 문장은 모국어 화자의 검토가 아님. "2로 시작하면 공공 기관"은 조직번호의 첫 자리 규칙에 기댄 것으로, 교회(församling)도 2로 시작함(안내 문장은 "public body"로 뭉뚱그림). 내부 화면은 1280 폭에서만 걸음.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (49차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋(603cd60)과 같은지. 작업 폴더는 `git fetch` 뒤에 푸시를 시험할 것. 위 "검수 결과"의 D1 ~ D8(D1·D2·D3부터).
- 사이트: 가상 고객은 **상업 갤러리 운영자**(일곱째 바퀴), opus 비평을 다시 맡길 것. 비평 47의 5위(개인에게는 파일 묶음을 접거나 보낸 뒤로)·9위("무엇을 올리나" 고르기), H7(320의 DXF 단추), G5를 화면으로.
- 서비스의 폭: **반입 가능 폭**(가장 좁은 문·승강기)을 묻는 칸과, 조립된 가구가 그 폭을 못 지나면 주문 화면에서 알림(벤치마크 48). 문 폭의 기준값은 지어내지 말고 고객이 적은 값과 가구의 두 작은 치수를 견줄 것.
- 자동 연계: 지급 일수 0·공차 0을 견적의 빈칸으로 볼지(지금은 통과), 청구서 초안의 "Skickas som: peppol" 낱말, `site.ts`의 값이 있으면 지급 일수·공차 칸을 미리 채우기.
- 잠재 고객: 대학·학생(덴마크는 했으므로 스웨덴 전역의 folkhögskola 미술·공예 과정) 또는 공공 전시장(덴마크). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 새 법은 prop. 2026/27:12의 조문(riksdagen.se의 proposition 쪽)을 한 번 열어 제조자 정의·공제액·경과 규정 대조.

## 2026-12-27 12:52 UTC (47차)

출발점: 46차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 b2765ad에 머물러 첫 시험은 "non-fast-forward" 안내, `git fetch` → `merge --ff-only`(1b9fa35) 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신(12-27 07:30 UTC)이 저장소(07:45)보다 새롭지 않음 → 저장소가 기준. **시작할 때 떠 있는 커밋은 772a60d**(state ready, 배포 2026-12-27 07:09:47 UTC. 이 세션이 Netlify에서 읽음) = 46차의 사이트 커밋 = 저장소 main의 사이트 코드(1b9fa35는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(144 → 145개). 메일 0통.

평가(46차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(여섯째 바퀴. 5월 졸업전, 자기 돈, 휴대폰, 무마감 포디움 300 × 300 × 900 하나. 첫 화면의 "Paying yourself?" 링크 → 구성기 → 주문 화면. 390·1280·320, 영어·스웨덴어, POST 가로챔). opus 비평 `docs/design/critique-47.md`(캡처 열 장). 찾은 막힘과 고친 것:
1. **값이 얼마로 끝날지 모름**: 주문 화면은 5 313 kr + 모르는 운임. 두 값을 다 받는 길은 주소 칸 밑의 체크 하나(390에서 y ≈ 2 700)였음(비평 1위) → 배송·수령 옆의 셋째 단추 "Not sure: quote both".
2. 첫 값(첫 화면 링크, 구성기의 값 표지)이 운임이 빠진 값인 줄 모름(8위) → "…incl. VAT. Collect it, or add delivery →", 값 표지 "Estimated price, incl. 25% VAT, before delivery".
3. 보내기 바로 위에서 마지막으로 읽는 말이 "cannot be returned"(4위) → 체크 문장이 "I can cancel free of charge until I approve the drawings."로 시작(뜻은 그대로).
4. 보낸 뒤 견적이 언제 오는지 모름(3위) → 날 수는 YJ의 값이라 적지 않고 "You do nothing until then."만 더함.
5. 검수 46의 결함: G1(줄을 지우면 다른 줄이 열림) → 열림을 줄의 내용으로 보관 / G2(표시 있는 줄의 죽은 단추) → 단추 없음 / G3 → 단추 이름에 가구 이름, `aria-controls` / G6 → 답 화면 위 상자에 수령 합계 / G7 → `#sets` 링크가 휴대폰에서 세트에 닿음 / G8 → 영어 CSV 쉼표 / G9 → 치수 글자 좌우 12 px.
하지 않은 것(판단, DIRECTION 표): 비평 2·5·7·9·10위는 48차, 6위(우편번호만)와 체크를 승인 때로 옮기는 것은 하지 않음, G4·G5는 실기기 확인 전에는 손대지 않음. 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 견적이 오는 날 수, 운임의 값, 판매자 정보. 학생에게 남은 것: 날짜 칸이 양식의 아래쪽(390에서 y ≈ 3 100)에 있어 "전시에 맞는가"의 답이 늦음, 양식이 파일·CAD 묶음 뒤(y ≈ 1 675)에서 시작.

바꾼 것
- 사이트(가): 위 1 ~ 5(고객 화면 9건).
- 서비스의 폭(나): 고를 수 있는 것 29 / 35 그대로("두 합계"는 45차에 센 것. 찾기 쉬워짐). 품목 7종 그대로. PLAN 9절 47차.
- 자동 연계(다): AUTOMATION 32절. 새 접수 필드 0, 기록 경로 그대로. 내부 화면을 두 합계 기록으로 걷는 것은 이번에도 하지 않음(테스트만). 조건 6 / 12 그대로.
- 잠재 고객(라): 439곳(+13: Borås 3, Halmstad 5, Sandviken 1, Uppsala 4의 갤러리. **목록 쪽에서만 확인, 대표 경로 확인 0**, 검색 결과만 2). MARKETING 47차 절. 2027년 행사 날짜는 찾지 못함.
- 운영(마): OPS 47차 절: 낮은 좌대에 사람이 올라섰을 때의 책임. 자기 이름으로 파는 자도 제조자, 안내는 면책이 아니라 판단 요소(추정), 2024-12-13 뒤의 소비자 제품은 GPSR. 새 법 (2026:1969)의 문구는 민간 사이트의 요약(공식 원문 미대조). 공개 자료 정리, 자문 아님.
- 벤치마크: Pickawood(값에 부가세·배송 포함, 8 ~ 11주, 제작 전 사람 확인). BENCHMARK 47차 절.
- 테스트 145개(+1: 셋째 선택과 수령 합계의 글이 두 언어에 있음. 가구 목록 테스트의 기대값을 쉼표와 스웨덴어 세미콜론으로 고침, 체크 문장의 되보이기 문안을 맞춤).

내린 판단(DIRECTION 표에 17줄): 셋째 단추 / 개인의 기본은 그대로 배송 / 답 화면 위의 수령 합계 / 줄의 열림은 내용으로 / 영어 CSV 쉼표(46차 수정) / 체크 문장의 순서 / 체크는 주문 때 그대로 / 날 수 없이 "You do nothing until then" / 값에 "before delivery" / 우편번호만은 하지 않음 / 단가의 öre는 둠 / 비평 2·5·7·9·10위는 48차 / G4·G5는 그대로 / 13곳은 확인용 목록 / 낮은 좌대는 안내 + 표시 + 시험을 목표 / decisions에서 옮길 것 없음 / 46차 판단 유지(구분자만 수정).

### 검수 목록 (47차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`)
MIX46 = `?order&items=table.1800.900.900.18.birch.oil*1~podium.400.400.1000.18.birch.oil*3~platform.1200.800.150.18.birch.oil*1`
ANS46 = `?answer=SK-20261227-AB12-Q1&total=41250&collect=38350&until=2027-01-20`
PRIV = `?p=podium&w=300&d=300&h=900&t=18&f=raw&vat=inc&buyer=private`
1. `MIX46`의 "Delivery or collection" / "Leverans eller hämtning" 밑에 단추 셋: `#handover-deliver` "Delivery" / "Leverans", `#handover-collect` "Collection near Malmö (no freight)" / "Hämtning nära Malmö (ingen frakt)", `#handover-both` "Not sure: quote both" / "Osäker: offerera båda". 390에서 셋이 한 줄(각 113 × 68 px), 1280에서 한 줄(각 폭 125 px, x 854 / 985 / 1116). 옛 체크 `#both-totals`는 없음.
2. 1번에서 `#handover-both`를 누르면 `aria-pressed=true`, `#handover-note`가 "The quote states two totals: with delivery to the address below, and if you collect near Malmö. You choose when you approve. If freight is too much, collect or say no: it costs nothing." / "Offerten anger två summor: …det kostar ingenting.", 주소 칸(`[name=deliveryAddress]`)은 그대로 있음. 단체명·이름·메일·주소를 채워 보내면 보낸 글의 `totalForCollectionToo`가 "yes: state both totals in the quote", 보낸 뒤 화면에 `#done-both-totals`. "Delivery"를 누르고 보내면 "no".
3. `ANS46`: 위 상자 `#answer-total`에 "Quote total: 41 250 kr excl. VAT (51 562,50 kr incl. VAT). Valid until 2027-01-20." 다음 줄 `#answer-total-collect` "If you collect near Malmö instead: 38 350 kr excl. VAT (47 937,50 kr incl. VAT). You choose below when you approve." / "Om ni hämtar nära Malmö i stället: 38 350 kr exkl. moms (47 937,50 kr inkl. moms). Ni väljer nedan när ni godkänner.". `collect`가 없는 링크(`?answer=SK-20261227-CD34-Q1&total=41250&until=2027-01-20`)에는 없음.
4. `MIX46`, 390 × 844: 둘째 줄의 `#line-more-2`를 눌러 열고 첫 줄(Display table)의 "Remove"를 누르면, 첫 줄이 된 Podium이 **열린 채**(`.order-item.line-open`)이고 Floor plinth는 닫혀 있음(전에는 반대).
5. `MIX46`, 390: `#line-more-2`의 `aria-label`이 "Details and drawing: Podium 400 × 400 × 1000"(열면 "Hide details: …") / "Detaljer och ritning: …", `aria-controls="line-spec-2"`(그 id의 요소가 있음). 줄을 열어 "+ Add your own mark"(`#mark-add-1`)로 표시를 적으면 그 줄의 `#line-more-1`은 **없고** 줄은 열려 있음.
6. `?p=riser&w=400&d=250&h=150&t=18&f=raw#sets`, 390 × 844: 로드 뒤(약 0.2초) `#sets`("Sets")의 위쪽이 화면 y ≈ 250(3D 화면 240 px 바로 밑), `scrollY` ≈ 532. 전에는 y 930(화면 밖). 첫 화면 Shops 탭의 "Three risers as steps"(`#shop-steps`)가 이 주소.
7. `MIX46`의 "More files…" 안 `#piece-list`: 영어 `sockel-pieces.csv`의 첫 줄 `line,own_mark,piece,…`, 둘째 줄 `1,,Display table,1800,900,900,18,"Birch, clear oil",1,7550,7550,44`. 스웨덴어는 전과 같이 `1;;Utställningsbord;1800;900;900;18;Björk, klar olja;1;7550;7550;44`.
8. `PRIV`, 390 × 844: 3D 화면의 치수 글자(`.readout`) 왼쪽 12 px, 오른쪽 끝 378 px, 한 줄(높이 29 px). `?p=table&w=1800&d=900&h=900&t=18&f=oil` 320 × 640: 왼쪽 12, 오른쪽 308, 두 줄(58 px), 가로 넘침 0.
9. `PRIV`: 값 밑의 글이 "Estimated price, incl. 25% VAT, before delivery" / "Uppskattat pris, inkl. 25 % moms, före frakt"(390의 붙은 막대와 값 묶음 두 곳). 첫 화면 `/`의 링크 "Paying yourself? A plinth 300 × 300 × 900 mm is 5 313 kr incl. VAT. Collect it, or add delivery →" / "Betalar du själv? Ett podium 300 × 300 × 900 mm kostar 5 313 kr inkl. moms. Hämta själv, eller lägg till frakt →".
10. `?order&items=podium.300.300.900.18.birch.raw*1&buyer=private&vat=inc`: 보내기 위의 체크(`[name=consumerAck]`) 글이 "I can cancel free of charge until I approve the drawings. I understand that after that, pieces made to my measurements cannot be returned under the right of withdrawal. The quote states any exception." / "Jag kan avboka utan kostnad tills jag har godkänt ritningarna. …". "What happens next"의 1번이 "We e-mail you a written quote with freight and dates. You do nothing until then." / "Vi mejlar en skriftlig offert med frakt och datum. Ni behöver inte göra något innan dess.".
11. `npm test` 145개 통과. 그 가운데 "session 47"의 하나.
12. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·`PRIV`·MIX46·ANS46의 가로 넘침 0.

### 검수 결과
- **판정: 반영됨.** 떠 있는 commit_ref **b2d646c**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-27 13:05:19 UTC(검수 에이전트가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해(테스트 145개) 1280·390·320, 영어·스웨덴어로 본 **목록 1 ~ 12 모두 있음**. 화면 오류 0, 넘침 0. CSV는 실제로 내려받음. **이번 세션의 사이트 배포 횟수: 1**. 보고 전문은 `docs/design/verify-47.md`.
- 배포 주소를 한 번 열어 봄: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry."
- **목록 밖의 결함 일곱(48차가 먼저)**: H1 390의 답 화면 위 상자에서 금액·날짜가 줄 끝에서 끊김("(51 / 562,50 kr", "2027-01- / 20": `Answer.tsx`의 `kr()`이 줄바꿈 없는 공백을 보통 공백으로 바꿈 → 화면에는 U+00A0, 날짜에 nowrap) / H2 내용이 똑같은 두 줄은 함께 열리고 닫힘(47차의 `lineKey` 탓 → 줄마다 고유 id) / H3 "quote both"를 골라도 주문 요약의 운임 줄은 그대로이고 그 줄의 "Collect near Malmö instead"가 선택을 말없이 수령으로 바꿈(both일 때 줄의 글을 바꾸고 링크를 숨김) / H4 320에서 세 단추가 89 × 100 px, 스웨덴어 수령 단추는 다섯 줄(360 이하는 세로로) / H5 표시를 적었다 지운 줄, "Give each piece its own number" 뒤의 줄은 열린 채 접기 단추가 없음(빈 칸이면 단추를 남김) / H6(낮음) 세 단추 묶음에 `role="group"`·제목 연결 없음 / H7(낮음, 전부터) 320의 구성기에서 "CAD (DXF)"가 둘째 줄.
- 문제없던 것(검수가 봄): 세 단추의 키보드 선택·전환·새로고침 뒤 상태, 링크의 `bothTotals` 복원, 수량을 바꾼 뒤의 열림.
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 휴대폰·Safari·낭독기·Excel, 실제 접수(POST 가로챔), 내부 견적 화면.

막힌 것(오류 문구)
- 첫 푸시 시험(작업 폴더가 옛 커밋): "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → fetch 뒤 통과.
- 리서치: 열람 실패 1: gallerivillastaden.se "ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched." konstguiden.com은 앞 100,000자만 읽힘. 검색·열람 30 / 30회에서 멈춤.
- 찾지 못함: 13곳의 대표 메일·매체(11곳), 2027년 konstrunda·아트페어 날짜, 아홉 도시의 새 갤러리, 새 법 (2026:1969)의 공식 원문·면책·공제액, 스웨덴 보험사의 약관, 올라서다 다친 사례.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기·Excel로 보지 못함(Chromium만). 비평은 캡처 열 장으로만(접힌 묶음·오류 상태·보낸 뒤 화면은 보지 못함). 내부 화면(견적 → 답 → 청구서 초안)을 걷지 않음. 스웨덴어 새 문장은 모국어 화자의 검토가 아님. 체크 문장의 순서 바꿈은 법률 검토가 아님. 320 폭의 치수 글자는 여전히 두 줄.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (48차)
- **45차 검수가 뒤늦게 돌아옴(12-27 14:30 UTC)**: 아래 45차 항목의 "검수 결과"에 G1 ~ G6. 지금 판에서 다시 확인하고 닫을 것: G1(390 폭 구성기에서 Shift+Tab의 초점이 3D 화면 뒤로), G2(Belongs 체크를 푼 것이 새로고침에 되돌아감), G3(건너뛰기 링크가 Belongs 줄을 지나침), G5(Keep 뒤의 초점), G6(주문서에 두 합계의 말).
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지. 작업 폴더는 `git fetch` 뒤에 푸시를 시험할 것.
- 사이트, 먼저 할 것: 검수 47의 H1 ~ H7(위 "검수 결과": H1·H2·H3·H5부터). 그다음 비평 47의 2위(날짜 칸을 주문 요약의 시기 상자로), 5위(개인에게는 파일 묶음을 접거나 보낸 뒤로), 9위("무엇을 올리나" 고르기), 46차가 넘긴 자를 것 3·4.
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(일곱째 바퀴).
- 자동 연계: 내부 화면에서 두 합계 기록으로 견적 → 답 → 청구서 초안까지 화면으로(두 번 넘어옴).
- 서비스의 폭: 더 튼튼한 사양을 견적서의 따로 한 줄로(목공소 답 뒤), 수량 할인표는 단가표 뒤.
- 잠재 고객: 미술·디자인·건축(덴마크). 47차 13곳 가운데 적합도 4인 둘의 자기 쪽. 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 다음 항목은 새 법 (2026:1969)의 공식 원문 대조.

## 2026-12-27 06:52 UTC (46차)

출발점: 45차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 b2765ad에 머물러 있어 첫 시험은 "non-fast-forward" 안내였고, `git fetch` → `merge --ff-only`(ee7ffc0) 뒤 `git push origin main` → "Everything up-to-date"). **45차는 푸시 뒤 검수·대시보드 게시·보고 없이 끝나 있었음**: LOG에 "검수 결과" 절이 없고 data.json 첫 칸이 "검수 대기", 프로젝트 문서의 갱신 시각(12-26 19:32 UTC)이 저장소(12-27 01:25)보다 옛것 → 저장소가 기준, 복구할 것 없음. **시작할 때 떠 있는 커밋은 ee7ffc0**(state ready, 배포 2026-12-27 01:15:10 UTC. 이 세션이 Netlify에서 읽음) = 저장소 main = 45차의 사이트 커밋. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(140 → 144개). 메일 0통.

평가(45차, 합계 18): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 3. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(여섯째 바퀴. 말뫼의 사무소, 고객의 쇼룸에 모형용 테이블 1800 × 900 × 900 하나, 포디움 셋, 바닥 좌대 하나. 자기 가구 목록에 줄을 옮기고, 고객이 승인함. 1280·390·320, 영어·스웨덴어, POST 가로챔). opus 비평은 받지 않음(비평 45의 남은 순위를 따름). 찾은 막힘과 고친 것:
1. **두 합계를 받은 고객이 승인할 때 어느 쪽인지 메시지로 적어야 함**(45차가 넘김: 메시지는 사람이 읽고 기록을 고쳐야 함) → 견적 링크에 `&collect=`, 승인 화면에 `#answer-handover` 단추 둘(필수). 답 기록이 기록을 수령 주문으로 바꾸고 금액에서 운임 줄을 뺌.
2. **무게를 적어도 "답이 아니오일 수 있다" 뒤가 없음**(비평 45의 4위) → 무게를 적으면 "If a piece does not suit the weight" 선택(기본 견적에서 물음 / 더 튼튼한 사양도 / 그 가구를 뺌).
3. **주문의 줄을 가구 목록에 손으로 옮겨 적어야 함** → "More files" 아래 "Piece list (CSV)".
4. 휴대폰: 주문 줄 하나가 423 px(9위) → 274 px("Details and drawing"). 구성기의 3D 화면이 388 px(8위) → 스크롤하면 240 px.
5. "5 pieces. Largest footprint…"가 배송 주문에도 나옴(자를 것 2) → 수령일 때만.
6. 색 없는 링크가 브라우저 기본 파랑(첫 화면 셋, 주문 화면 여덟) → 잉크색.
하지 않은 것(판단, DIRECTION 표): 자를 것 3·4는 47차, 자를 것 5("Public sector:" 줄)는 따르지 않음. 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 견적이 오는 때, 운임의 값, 판매자 정보. 건축 사무소 직원에게 남은 것: 고객 이름으로 된 견적은 "Is someone else placing the order?"의 링크로 넘김(36차), 더 튼튼한 사양의 값은 목공소 답 뒤.

바꾼 것
- 사이트(가): 위 1 ~ 6.
- 서비스의 폭(나): 고를 수 있는 것 27 / 33 → **29 / 35**(하중이 맞지 않을 때의 선택, 가구 목록 파일). 품목 7종 그대로. PLAN 9절 46차. 목공소 질문지 21번(바닥 좌대, 스웨덴어. 보내지 않음).
- 자동 연계(다): AUTOMATION 31절. `applyQuoteReply`가 답의 `handover`를 읽음(고르지 않은 답·합계가 다른 답·두 합계가 없던 견적은 거부). 작업 지시서 "IF A PIECE DOES NOT SUIT THAT WEIGHT". 접수 필드 +3(`ifNotSuitable`, `handover`, `handoverPick`). 조건 6 / 12 그대로.
- 잠재 고객(라): 426곳(+12: 스웨덴 북부·중부의 학교. 대표 경로 확인 7, 미확인 5. 검색 결과만 4). MARKETING 46차 절. 2027 봄 전시 날짜는 찾지 못함.
- 운영(마): OPS 46차 절: referensränta 2027 상반기는 12-26 저장본에 없음(2.00 %는 2026 하반기). 공개 자료 정리, 자문 아님.
- 벤치마크: Plinth Supply(캐나다. 단계 치수, 즉시 값, 하중을 조건과 함께 게시). BENCHMARK 46차 절.
- 테스트 144개(+4: 답 링크의 수령 합계, 수령으로 승인한 기록, 하중 선택, 가구 목록). 옛 테스트 둘의 기대값에 새 칸(`collectTotalExVatKr`, `ifUnsuitable`)을 더함.

내린 판단(DIRECTION 표에 14줄): 승인 화면의 배송·수령 단추 / 하중 선택 칸 / 휴대폰 주문 줄 접기 / 3D 화면 240 px / 치수 줄은 수령일 때만 / 잉크색 링크 / 가구 목록 CSV / "Public sector:" 줄은 둠 / 자를 것 3·4는 47차 / 45차의 검수를 함께 / 12곳 / 하중을 조건과 함께 적는 것은 시험 뒤 / 29 / 35 / decisions에서 옮길 것 없음.

### 검수 목록 (46차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`, 답 화면의 보내기는 `#answer-send`)
MIX46 = `?order&items=table.1800.900.900.18.birch.oil*1~podium.400.400.1000.18.birch.oil*3~platform.1200.800.150.18.birch.oil*1`
ANS46 = `?answer=SK-20261227-AB12-Q1&total=41250&collect=38350&until=2027-01-20`
1. `ANS46`에서 "Approve the quote and its drawings"(`input[name=answer][value=approve]`)를 고르면 `#answer-handover`: "The quote states two totals. Which one do you approve?" / "Offerten anger två summor. Vilken godkänner ni?", 줄 둘 "With delivery to our address" 41 250 kr excl. VAT (51 562,50 kr incl. VAT) / "We collect near Malmö (no freight)" 38 350 kr excl. VAT (47 937,50 kr incl. VAT)(스웨덴어 "Med leverans till vår adress" / "Vi hämtar nära Malmö (ingen frakt)"). 다른 답을 고르면 사라짐.
2. 1번에서 이름·메일·체크를 채우고 둘 가운데 고르지 않으면 보내지지 않음(POST 없음). 수령(`input[name=handoverPick][value=collect]`)을 고르고 보내면 보낸 글의 `handover`가 "collect near Malmö (total ex VAT 38350 kr)", `answerRecord`에 `"handover":"collect","collectTotalExVatKr":38350`. 보낸 뒤 `#answer-done-handover` "Approved for collection near Malmö. The collection day is booked with you when the pieces are ready." / "Godkänt för hämtning nära Malmö. …", `#answer-done-total`은 38 350 kr. 새로고침해도 남음.
3. `collect`가 없는 답 링크(`?answer=SK-20261227-CD34-Q1&total=41250&until=2027-01-20`)에서는 승인을 골라도 `#answer-handover`가 없음.
4. `MIX46`: "Go to that field"(`#load-goto`)로 가서 `[name=heaviestObjectKg]`에 60을 적으면 "Which piece does it stand on?" 칸 다음에 `#if-unsuitable`: "If a piece does not suit the weight" / "Om en möbel inte passar för vikten", 선택 셋 "Ask me in the quote (standard)" / "Quote a stronger version too" / "Leave that piece out"(스웨덴어 "Fråga mig i offerten (standard)" / "Offerera även ett starkare utförande" / "Ta bort den möbeln"). 무게를 지우면 사라짐.
5. 4번에서 둘째를 고르고 보냄(단체명·이름·메일, 수령): 보낸 글의 `ifNotSuitable`이 "quote a stronger version too", `jobSheet`에 "IF A PIECE DOES NOT SUIT THAT WEIGHT", 보낸 뒤 화면 `#done-if-unsuitable` "If a piece does not suit the weight: quote a stronger version too" / "Om en möbel inte passar för vikten: offerera även ett starkare utförande".
6. `MIX46`, 390 × 844: 줄마다 `#line-more-1` "Details and drawing" / "Detaljer och ritning"(`aria-expanded=false`). 닫힌 첫 줄(`.order-item`)의 높이 약 274 px(영어) / 250 px(스웨덴어), 누르면 약 423 / 429 px이고 단추가 "Hide details" / "Dölj detaljer". 닫힌 줄에도 치수·마감·수량·값·"Change in 3D"·"Remove"는 보임. 바닥 좌대 줄의 "Use" 줄은 닫혀 있어도 보임. 1280 폭에서는 단추가 없고(`display: none`) 모든 줄이 보임.
7. `MIX46`, 배송(기본): `.handling-line`("5 pieces. Largest footprint…" / 스웨덴어 같은 줄)이 **없음**. "Collection near Malmö (no freight)"를 누르면 생김.
8. `MIX46`: 접힌 묶음 "More files: drawings as SVG, piece list for a spreadsheet" / "Fler filer: ritningar som SVG, möbellista för kalkylblad"(`details.order-downloads`) 안 `#piece-list` "Piece list (CSV)" / "Möbellista (CSV)". 누르면 `sockel-pieces.csv`가 받아짐: 머리줄 + 세 줄 + 합계 줄, 둘째 줄 `1;;Display table;1800;900;900;18;Birch, clear oil;1;7550;7550;44`(스웨덴어 `1;;Utställningsbord;…;Björk, klar olja;…`), 끝 줄에 29250.
9. 구성기 `?p=table&w=1800&d=900&h=900&t=18&f=oil`, 390 × 844: 3D 화면(`.stage`) 높이 약 388 px. 400 px 스크롤하면 240 px(`.app.compact`), 맨 위로 오면 다시 388 px. 1280 폭에서는 바뀌지 않음.
10. 첫 화면 `/`과 `MIX46`: 보이는 링크(`a`) 가운데 계산된 색이 `rgb(0, 0, 238)`인 것이 0(전에는 첫 화면 "Paying yourself?…", "Three that nest", "Ask for a finish sample first", 주문 화면 "Add another piece"의 품목 링크).
11. `npm test` 144개 통과. 그 가운데 "session 46"의 넷.
12. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·`?p=table`·MIX46·ANS46의 가로 넘침 0.

### 검수 결과
- **판정: 반영됨.** 떠 있는 commit_ref **772a60d**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-27 07:09:47 UTC(검수 에이전트가 Netlify에서 한 번에 읽음). 그 커밋을 새 폴더에 빌드해(테스트 144개) 1280·390·320, 영어·스웨덴어로 본 **46차 목록 1 ~ 12 모두 있음**. 화면 오류 0, 넘침 0. **이번 세션의 사이트 배포 횟수: 1**. 보고 전문은 `docs/design/verify-46.md`.
- **45차 목록(그 세션이 검수하지 못한 것)도 같은 빌드에서 봄: 1 ~ 18 가운데 17 있음, 10번은 바뀜(46차: "You choose when you approve")**. 17번의 테스트 수는 지금 144.
- 배포 주소를 한 번 열어 봄: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류: "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time."
- 목록의 글이 틀린 곳(검수가 찾음, 위를 고쳐 적음): 4번의 선택 칸은 무게 칸 "바로 아래"가 아니라 "Which piece does it stand on?" 칸 다음(약 196 px 아래). 7번의 줄은 "5 pieces"(포디움이 셋이라 다섯 개).
- **목록 밖의 결함 아홉(47차가 먼저)**: G1 휴대폰에서 줄의 열림이 줄 번호에 묶여, 열린 줄 위의 줄을 지우면 다른 줄이 열림(줄의 고유 값으로 보관) / G2 표시를 적은 줄은 늘 열려 있는데 단추는 "Details and drawing"·`aria-expanded=false`이고 눌러도 변화 없음(그 줄은 단추를 숨김) / G3 접기 단추의 이름이 줄마다 같고 `aria-controls` 없음, 펼친 내용이 단추 위에 생김(가구 이름을 `aria-label`에) / G4 3D 화면의 줄어듦이 브라우저의 scroll anchoring에 기댐: 끄면 148 px 튐, iOS Safari는 미확인(실기기 확인, 필요하면 `scrollBy` 보정) / G5 위로 올릴 때 y < 24에서 화면이 커지며 약 160으로 밀림(해제 때 보정) / G6 두 합계의 답 화면 위 "Quote total"은 배송 금액만 보이고 선택 칸이 연락 칸 뒤(두 합계를 함께 적거나 선택 칸을 위로) / G7(45차의 것) 390에서 "Three risers as steps"가 `#sets`로 가지 않음(y 930. 로드 뒤 `scrollIntoView`) / G8 영어 CSV도 구분자가 `;`라 영어 설정 Excel에서 한 열로 열릴 수 있음(Excel 미확인. 영어는 `,`) / G9 휴대폰 3D 화면의 치수 글자가 왼쪽 끝에 붙고 320에서 두 줄(46차 전부터: 좌우 여백).
- 검수가 보지 못한 것: 배포 주소의 화면, 실제 휴대폰·Safari·낭독기·Excel, 내부 견적 화면.

막힌 것(오류 문구)
- 첫 푸시 시험(작업 폴더가 옛 커밋): "hint: its remote counterpart. If you want to integrate the remote changes, hint: use 'git pull' before pushing again." → fetch 뒤 통과.
- 리서치: 오류를 낸 열람 없음. 검색·열람 30 / 30회에서 멈춤(두 번째 벤치마크는 열지 못함).
- 찾지 못함: 2027 봄 전시 날짜(모든 학교), 5곳의 대표 경로, Gävleborg·Västmanland·Örebro län의 새 후보, 2027-01-01부터의 referensränta, Plinth Supply의 세금 표시·재질.
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 두 합계 기록의 견적 → 답 → 청구서 초안은 테스트로만 확인(내부 화면을 걷지 않음). opus 비평 없음. 스웨덴어 새 문장은 모국어 화자의 검토가 아님. 3D 화면 높이는 스크롤 위치로 바꿈(실제 손가락 스크롤의 떨림은 보지 못함).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (47차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지. 작업 폴더는 `git fetch` 뒤에 푸시를 시험할 것. 검수·게시·보고의 시간을 남길 것(45차는 푸시에서 끝남).
- 사이트, 먼저 할 것: 검수 46의 G1 ~ G9(위 "검수 결과": G1·G2·G6·G7부터). 그다음 자를 것 3·4("Indicative prices" 상자, DXF·SVG 단추를 한 묶음), 3D 화면 높이가 바뀔 때의 움직임을 손가락 스크롤로(터치 에뮬레이션).
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(여섯째 바퀴), opus 비평을 받을 것.
- 자동 연계: 내부 화면에서 두 합계 기록으로 견적 → 답 → 청구서 초안까지 화면으로, 답 기록의 `handover`를 견적 초안의 점검 목록에.
- 서비스의 폭: 더 튼튼한 사양을 견적서의 따로 한 줄로(목공소 답 뒤), 수량 할인표는 단가표 뒤.
- 잠재 고객: 미술·디자인·건축(덴마크) 또는 상업 갤러리(스웨덴 중간 도시). 상한 30회.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 한 번, 그 뒤 닫음). 다음 항목은 낮은 좌대에 사람이 올라섰을 때의 책임.

## 2026-12-27 00:52 UTC (45차)

출발점: 44차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더는 이번에는 main의 끝(b2765ad)에 있었음. `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-26 19:31 UTC)은 저장소 data.json(19:32)과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 aa67fe6**(state ready, 배포 2026-12-26 19:11:15 UTC. 이 세션이 Netlify에서 읽음): 저장소 main(b2765ad)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(136 → 140개). 메일 0통.

평가(44차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(여섯째 바퀴. 예테보리의 도자·디자인 가게, 봄 재개점 전에 큐브 넷과 받침 여섯(세 높이), 어쩌면 테이블 하나. 발주 번호 없음, PDF 청구, 411 19로 배송. 1280·390, 영어·스웨덴어, POST 가로챔). **opus 비평을 받음**(`docs/design/critique-45.md`: 순위 아홉, 키보드, 자를 것 다섯). 찾은 막힘과 고친 것:
1. **보낸 뒤 빠뜨린 가구를 담으면 앞 요청과 이어지지 않는 둘째 주문이 됨**(비평 1위: 운임 두 번, 또는 메일) → 양식 맨 위에 "Belongs with SK-…" 줄(기본 체크, 풀 수 있음). 보낸 글·작업 지시서·견적 초안·보낸 뒤 화면에 실림.
2. **받침 세트가 수량을 무시함**(비평 2위: 수량 2에 세트를 누르면 1 + 1 + 1) → 세트 × 수량, 단추에 "2 sets (6 pieces): 11 200 kr".
3. **세트가 1280 폭에서 접힌 아래(y 944)에 있음**(비평 3위) → 받침에서는 흔한 치수 바로 아래(y 550). "다른 높이는 하나씩" 한 줄.
4. **배송이냐 수령이냐를 운임을 모른 채 골라야 함**(비평 5위, 42차부터 넘어온 "두 합계") → 주소 아래 체크 "Show the total for collection near Malmö too", 견적서가 수령 합계 줄을 스스로 적음. 우편번호 안내에서 구역 번호를 뺌.
5. **얻을 수 없는 날짜**(비평 6위: 구성기의 "Approved today, that would be about 31 January 2027") → 지움. 첫 화면 "Not yet"의 납기 줄을 구성기와 맞춤.
6. 날짜 칸이 박물관의 말(비평 7위) → "Opening date or date needed".
7. 키보드: 붙은 막대가 초점을 가림(검수 44의 F1, 비평도 두 폭에서 확인) → `scroll-padding-bottom`.
하지 않은 것(판단, DIRECTION 표): 하중이 맞지 않을 때의 선택(4위, 46차), "견적을 언제까지" 칸(두지 않음), 날짜 두 칸의 순서(두지 않음), 휴대폰 3D 화면 높이(8위)와 주문 줄 접기(9위)는 46차로, 자를 것 2 ~ 5. 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 견적이 오는 때, 운임의 값, 판매자 정보.

바꾼 것
- 사이트(가): 위 1 ~ 7. **44차 검수의 결함 F1 ~ F6을 닫음**: F1(막대가 초점을 가림), F2(801 ~ 1240 px에서 치수 줄을 한 줄 아래로, 801 ~ 900은 더 아래), F3(바닥 좌대의 "올라서지 말 것"을 주문 화면의 줄·주문서·사양서·작업 지시서·견적 초안에), F4(고쳐 답할 때 이름·단체를 채움. 메일은 보관하지 않으므로 비어 있음), F5(앞 답은 새 답을 보낸 때에 바뀜, "Keep my earlier answer"), F6(건너뛰기 링크가 첫 Tab). 가게 탭의 글을 줄이고 링크 둘("Three risers as steps", "A floor plinth for the window").
- 서비스의 폭(나): 고를 수 있는 것 26 / 32 → **27 / 33**("두 합계를 견적에"). 품목 7종 그대로. PLAN 9절 45차.
- 자동 연계(다): AUTOMATION 30절. 작업 지시서에 "BELONGS WITH", "TWO TOTALS asked for", 바닥 좌대의 NOTE. 견적 초안의 점검 목록에 같은 셋. 견적서의 수령 합계 줄(`quoteCollectTotalExVat`). 접수 양식에 필드 둘(`totalForCollectionToo`, `belongsWith`: index.html에 등록, 38차의 테스트가 빠진 등록을 잡음). 조건 6 / 12 그대로.
- 잠재 고객(라): 414곳(+13: 스웨덴 중간 도시의 가게. Jönköping 2, Falun 3, Luleå 2, Östersund·Växjö·Borås·Eskilstuna·Visby·Västerås 1씩. 대표 경로 확인 2곳). MARKETING 45차 절.
- 운영(마): OPS 45차 절: referensränta 2027 상반기는 여전히 미확인(총괄 쪽은 앞부분만 읽혀 "미게시"로 단정하지 않음). 공개 자료 정리, 자문 아님.
- 벤치마크: Market Stall Co(호주, 합판 좌대 세 개 세트, 수량 할인표. BENCHMARK 45차 절). 북유럽의 공개 값은 찾지 못함.
- 테스트 140개(+4: 세트 × 수량, 두 합계의 링크·견적서·작업 지시서, 이어진 요청, 바닥 좌대의 경고).

내린 판단(DIRECTION 표에 15줄): 세트가 수량을 따름 / 받침의 세트를 위로 / 두 합계를 함(견적에서 고름) / 이어지는 요청은 기본 체크, 연락 칸은 다시 적음 / 구역 번호를 뺌 / "오늘 승인하면"을 지움 / 날짜 칸 이름 / "견적을 언제까지" 칸은 두지 않음 / 하중의 선택 칸은 46차 / 휴대폰 화면 둘은 46차 / 가게 탭 / Peppol 빈칸은 닫음 / 13곳 / 리서치 상한 / decisions에서 옮길 것 없음.

### 검수 목록 (45차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`, 배송 주소 칸은 `[name=deliveryAddress]`, 구성기의 담기 단추는 `.buybar .primary`)
MIX = `?order&items=cube.400.350.400.18.birch.domino*4~platform.1200.800.150.18.birch.domino*1`
ANSWER = `?answer=SK-20261226-AB12-Q1&total=41250&until=2027-01-20`
1. 받침 `?p=riser&w=400&d=250&h=150&t=18&f=raw`: 묶음 `#sets`("Sets" / "Set")가 흔한 치수 바로 아래(1280 폭에서 위쪽 y 약 550: 전에는 944). 단추 "Three levels: 400 × 250 × 100 / 150 / 200 … 5 600 kr" / "Tre nivåer: …". 아래 `#sets-other` "Follows the quantity you set: quantity 2 adds two of each height. Other heights? Set the height and add risers one by one." / "Följer antalet ni anger: antal 2 ger två av varje höjd. Andra höjder? Ställ in höjden och lägg till en brygga i taget."
2. 1번에서 수량을 2로(1280: 왼쪽 단 아래쪽의 "+", 390: 아래 막대의 "+") 하면 세트 단추가 "2 sets (6 pieces): 11 200 kr" / "2 set (6 st): 11 200 kr". 누르면 주문 화면에 세 줄, 수량이 각각 2(높이 100·150·200).
3. 구성기(`?p=cube`)의 값 아래 글에 "Approved today" / "Godkänt i dag"가 **없음**("Planned production time: about 5 weeks from approved drawings. The quote confirms the time for your order."는 있음).
4. 첫 화면 `/`의 "Shops" / "Butiker" 탭(`#tab-shops` → `#shops`): 글이 "…and a low floor plinth lifts a large piece in the window. … The invoice comes as a PDF by email, with no purchase order." / "…och ett lågt golvpodium lyfter ett större föremål i fönstret. …". 링크 다섯: "Design a riser", `#shop-steps` "Three risers as steps" / "Tre bryggor som trappa", "Or a cube", `#shop-platform` "A floor plinth for the window" / "Ett golvpodium för fönstret"(→ `?p=platform`), 견본.
5. 첫 화면 "What is settled, and what is not yet"의 "Not yet": "Lead time: the planned production time is shown with the price, and the quote confirms it once the workshop has answered in writing. Freight: stated in the quote." / "Leveranstid: den planerade produktionstiden visas vid priset, …".
6. `MIX`의 바닥 좌대 줄에 `#floor-note-2`: "Use" / "Användning" 옆 "For objects only. Not a stage or a step: do not stand or walk on it." / "Bara för föremål. Ingen scen och inget trappsteg: stå eller gå inte på det."
7. `MIX`에서 "Order sheet for approval (with drawings)"(`button.order-sheet`)로 받은 파일에 6번의 문장이 있음. `?p=platform`의 "Drawings and specification sheet" 안 사양서(`button.spec-sheet`) 파일에도 있음.
8. `MIX`, 배송: 주소 칸에 "Kungsgatan 5, 411 19 Göteborg"를 적으면 `.zone-note`가 "Postcode 411 19 noted. The freight price to it is a separate line in the quote." / "Postnummer 411 19 är noterat. Fraktpriset dit står som en egen rad i offerten."("carrier zone" / "zon … av 12"는 없음).
9. `MIX`, 배송: 주소 칸 아래 `#both-totals-line` 체크 "Show the total for collection near Malmö too, so I can choose in the quote optional" / "Visa även summan vid hämtning nära Malmö, så väljer jag i offerten valfritt". 수령을 고르면 사라짐. 체크하고 새로고침해도 체크가 남음.
10. 9번을 체크하고 보냄(단체명·이름·메일·주소): 보낸 글의 `totalForCollectionToo`가 "yes: state both totals in the quote", `jobSheet`에 "TWO TOTALS asked for"와 "NOTE, piece 2: FLOOR PLINTH for objects only". 보낸 뒤 화면에 `#done-both-totals` "The quote states two totals: with delivery, and if you collect near Malmö. You choose when you approve." / "Offerten anger två summor: …".
11. 10번 뒤 같은 탭에서 `?p=table`의 담기: 주문 화면의 양식 맨 위 `#belongs-line`(1280: x 854, y 136, 폭 388)에 체크된 "Belongs with SK-…, sent earlier from this browser tab: quote both together, with one freight line. Untick if this is a separate order." / "Hör ihop med SK-…, som skickades tidigare från den här fliken: …". 보내면 보낸 글의 `belongsWith`가 "SK-…: quote both together, one freight line", `jobSheet`에 "BELONGS WITH SK-…", 보낸 뒤 화면에 `#done-belongs`. 체크를 풀고 보내면 `belongsWith`가 "none"이고 `#done-belongs`가 없음. 새 탭(보낸 적 없음)에서는 줄이 없음.
12. `MIX`: 첫 Tab에 `a.skip-link` "Skip to your details" / "Hoppa till era uppgifter"(전에는 다섯째).
13. 구성기 `?p=podium`, 1280 × 800과 390 × 844: Tab을 70번 누르는 동안 초점이 간 것의 아래쪽이 붙은 막대(`.buybar`)의 위쪽보다 아래에 있는 일이 없음(막대 안의 단추는 뺌).
14. 구성기 `?p=platform&w=2400&d=1200&h=290`, 폭 801·840·900·901·1000·1240: 인물 줄(`.figure-pick`)과 치수 줄(`.readout`)의 상자가 겹치지 않음(두 언어).
15. `ANSWER`에서 승인으로 보낸 뒤(이름 "Anna Ex", 단체 "Butik AB") `#answer-again`: 양식의 이름·단체 칸에 앞 값, 메일은 빔. 안내에 "…replaces the one you sent, once you send it. …"와 `#answer-keep` "Keep my earlier answer" / "Behåll mitt tidigare svar". 누르면 앞 답의 화면(`#answer-done`). 고쳐 답하는 도중 새로고침하면 앞 답의 화면(44차의 7번 끝 문장 "새로고침해도 양식"은 이제 반대).
16. `MIX`의 날짜 칸 이름 "Opening date or date needed" / "Öppningsdatum eller önskat datum".
17. `npm test` 140개 통과. 그 가운데 "session 45"의 넷.
18. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·`?p=riser`·`?p=platform`·MIX·ANSWER의 가로 넘침 0.

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-45.md`. **이 검수는 12-27 14:30 UTC에야 돌아옴**: 그 사이 46·47차가 돌았으므로 이 절은 뒤늦게 끼워 넣은 것이고, 대시보드·프로젝트 문서는 47차의 것을 그대로 둠)
- **판정: 반영됨.** commit_ref **ee7ffc0**(이 세션의 사이트 커밋), state ready, 배포 2026-12-27 01:15:10 UTC(검수의 첫 조회는 aa67fe6, 다음 조회에서 ee7ffc0). 그 커밋을 새 폴더에 빌드해(테스트 140개) 1280·390, 영어·스웨덴어로 본 검수 목록 **1 ~ 18 모두 있음**. 화면 오류 0, 1280·390·320 넘침 0. **이번 세션의 사이트 배포 횟수: 1**.
- 검수가 끝날 때 떠 있던 것은 **b2d646c**(47차, 배포 12-27 13:05:19 UTC, ee7ffc0를 포함). 같은 목록을 그 판에 돌리면 9번만 다름: 체크 상자 대신 셋째 단추 "Not sure: quote both"(47차의 변경). 테스트 145개.
- 배포 주소 열람은 실패(한 번): "Not fetched: https://sockel-lab.netlify.app failed at its site (client_error), and nothing of the page was retrieved." 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함**(46·47차가 이 목록 없이 지나갔으므로 **48차가 지금 판에서 다시 확인하고 닫을 것**):
  - G1(중). 390 폭 구성기에서 키보드 초점이 위에 붙은 3D 화면 뒤로 숨음(ee7ffc0: Tab·Shift+Tab 모두. b2d646c: Tab은 정상, **Shift+Tab은 여전**) → 좁은 화면에 3D 화면 높이만큼 `scroll-padding-top`.
  - G2(중 아래). "Belongs with" 체크를 풀고 새로고침하면 다시 체크됨: 그대로 보내면 따로인 주문이 묶임 → 푼 상태를 탭에 보관. (b2d646c는 소스로만 확인)
  - G3(중 아래). 건너뛰기 링크를 누르면 미리 체크된 `#belongs-line`이 화면 위로 지나감 → 줄을 양식 제목 아래로. (소스로만)
  - G4(낮음, b2d646c에서 고쳐져 있음). 390에서 "Three risers as steps"를 눌러도 세트가 화면 밖.
  - G5(낮음). "Keep my earlier answer" 뒤 초점이 body로 떨어짐 → 이때도 `setFresh(true)`. (소스로만)
  - G6(낮음). 두 합계를 요청해도 주문서 파일에는 그 말이 없음 → 한 줄. (ee7ffc0에서만 확인)
- 옆 길에서 정상(검수): 390의 받침 수량 3(3 / 3 / 3, 16 800 kr), 수령으로 바꿔 보내면 "no", 개인 구매자의 두 합계, 390 스웨덴어의 Belongs 줄, 320의 바닥 좌대 문구, Answer again → Keep.
- 보지 않은 것(검수): 배포 주소의 실제 화면, 실제 기기·Safari·낭독기, Netlify Forms의 실제 수신, 견적서의 수령 합계 줄(테스트로만).

막힌 것(오류 문구)
- 리서치: 오류를 낸 열람 없음. finnishdesignshop의 한 쪽은 상품 정보 없음, Riksbank 두 쪽은 앞 100,000자만 읽힘. 검색·열람 30 / 30회에서 멈춤(규칙 지킴. 보조 스크립트 하나를 만들었다 지움).
- 찾지 못함: 공개 값이 있는 북유럽의 합판 진열 집기 판매자, 스웨덴의 작은 가게가 집기를 사는 방식·예산, 2027-01-01부터의 referensränta, Norrköping·Kalmar·Sundsvall·Gävle·Halmstad의 가게, 13곳 가운데 11곳의 대표 경로(7곳은 검색 결과만 봄: 영업 여부 미확인).
- 이 세션의 한계: 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 견적서의 수령 합계 줄은 테스트로만 확인(내부 보기에서 견적을 만들어 보지 않음). 스웨덴어 새 문장은 모국어 화자의 검토가 아님. "Belongs with" 줄은 같은 탭에서만 보임(다른 기기·다음 날에는 Notes에 적어야 함).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (46차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지. 시각은 `date -u`로(알림의 "1:52am"은 UTC가 아님).
- 사이트, 먼저 할 것: 검수 45가 찾은 것(아래 "검수 결과"). 그다음 비평 45의 남은 순위: 8위(휴대폰 구성기의 3D 화면을 스크롤하면 240 px로), 9위(390 폭 주문 줄을 접기: 지금 5,000 px 넘음), 4위(하중이 맞지 않을 때 "빼기 / 묻기"), 자를 것 2 ~ 5("7 pieces. Largest footprint…"는 수령일 때만, "Indicative prices" 상자, DXF·SVG 단추를 한 묶음, "Public sector:" 줄), 기본 파란 링크(가게 탭·"Add another piece")를 잉크색으로.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(여섯째 바퀴). 옆 길은 푸시 전에 스크립트로, 키보드로도.
- 자동 연계: 내부 보기에서 `bothTotals`가 든 기록으로 견적을 끝까지 만들어 수령 합계 줄을 눈으로 확인, 승인 화면에서 "배송 / 수령"을 고르는 단추(지금은 메시지에 적음).
- 서비스의 폭: 수량 할인표(Market Stall Co: 5개부터 5 %)를 둘지는 목공소 단가표가 온 뒤. 목공소 질문지 21번(바닥 좌대)을 스웨덴어로.
- 잠재 고객: 미술·디자인·건축(덴마크) 또는 대학·학생(스웨덴 북부). 리서치 상한은 이번처럼 "30회, 넘으면 멈춤".
- 운영: Riksbank의 2027 상반기 referensränta(1월 첫 주에 총괄 쪽을 다시).

## 2026-12-26 18:52 UTC (44차)

출발점: 43차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 35차의 커밋에 머물러 있어 첫 시험은 "hint: … integrate the remote changes", `git fetch`·`merge --ff-only` 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-26 13:40 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 4d67229**(state ready, 배포 2026-12-26 13:16:12 UTC. 이 세션이 Netlify에서 읽음): 저장소 main(75021e0)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(132 → 136개). 메일 0통.

평가(43차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **상업 갤러리 운영자**(여섯째 바퀴. 3월 13일 개막, 포디움 다섯(400 × 400 × 1000 둘, 300 × 300 × 1200 둘, 600 × 600 × 500 하나)과 받침 셋, 투명 오일, 말뫼 211 34로 배송, PDF 청구. 1280·390, 영어·스웨덴어, POST 가로챔). opus 비평은 이번에 받지 않음(판단: 비평 43의 남은 순위와 검수 43의 결함이 먼저). 찾은 막힘과 고친 것:
1. **1280 폭 구성기에서 값과 담기 단추가 보이지 않음**(왼쪽 단을 2,150 px 내려야 나옴. 비평 43의 8위, 세 번 넘어옴) → 왼쪽 단 아래에 붙은 막대(값, 부가세 표시, 담기).
2. **보내기가 말없이 멈춤: 청구 메일을 한 번 더 적어야 함**("같은 주소" 체크가 꺼져 있고 상자가 글 위에 따로 놓여 눈에 안 띔) → 체크를 기본으로 켜고 한 줄로 나란히. 주문 화면 1280 폭 3,013 → 2,879 px, 390 폭 5,606 → 5,475 px(새 탭·단체).
3. **바닥에 놓는 큰 작품용 좌대를 짤 수 없음**(포디움은 높이 300부터, 받침은 900 × 400까지) → 일곱째 품목 **바닥 좌대**(`?p=platform`).
4. 하중을 물을 곳이 구성기에 없음(비평 43의 7위 나머지) → 값 아래 한 줄(`#config-load`).
5. 접근성(비평 43): 건너뛰기 링크, 입력 칸 테두리 1.5:1 → 3.5:1, 줄 단추의 이름.
사이트로 풀 수 없는 막힘(그대로): 하중 수치, 견적이 오는 때, 운임·반입의 값, 판매자 정보, 칠한 흰 좌대(칠은 하지 않음: 33차 판단).

바꾼 것
- 사이트(가): 위 1 ~ 5. **43차 검수의 결함 E1 ~ E9를 닫음**: E1("Answer again"과 대신한다는 한 줄), E2(답을 견적 번호별로 보관), E3(합계는 답한 때의 값), E4(번호 없는 주소에서는 마지막 답), E5(승인 칸의 두 값이 답을 바꿔도 남음), E6(빈 화면에도 지운 줄의 알림과 초점), E7(되살리면 알림을 비움), E8(견적서 결재 줄의 öre), E9(견적서와 주문서의 케이블 줄에 구멍의 종류).
- 서비스의 폭(나): 품목 6 → **7종**(바닥 좌대: 폭 600 ~ 2400, 깊이 400 ~ 1200, 높이 100 ~ 290, 600 mm마다 리브, 3 450 kr부터). ROI는 PLAN 9절 44차. 판화 랙은 두지 않음, 합판 카운터는 보류. 고를 수 있는 것 26 / 32 그대로.
- 자동 연계(다): AUTOMATION 29절. 청구서 초안이 기록의 참조·Peppol ID를 읽음. Q2 초안 자동 열기는 닫음. 조건 6 / 12 그대로.
- 잠재 고객(라): 401곳(+14: 덴마크의 상업 갤러리, 모두 보류. 대표 메일 확인 4곳). Enter Art Fair 2027은 8-26 ~ 29(공식 쪽), CHART 2027은 미게시. MARKETING 44차 절.
- 운영(마): OPS 44차 절: referensränta 2027 상반기는 여전히 게시 전, ALOS 25 원문은 열람 실패(요약만: 조문 번호별 내용 미확인). 공개 자료 정리, 자문 아님.
- 벤치마크: Pareti Mobile Walls, ShopPOPdisplays(미국, 둘 다 구성기 아님. BENCHMARK 44차 절).
- 테스트 136개(+4: 바닥 좌대의 리브와 범위, 견적서의 케이블 종류와 öre, 청구서 초안의 Peppol 줄, "같은 주소" 기본값은 42차 테스트를 고침).

내린 판단(DIRECTION 표에 13줄): 바닥 좌대를 넣음 / 판화 랙은 두지 않고 카운터는 보류 / 붙은 막대 / "같은 주소" 기본 / Answer again의 규칙 / Q2 초안은 닫음 / 접근성 셋 / 넘어온 다섯(번호 단추 하나로, 회색 글, "모든 가구에" 힌트, `shared=1`, 답 쪽의 개인용 글)은 닫음 / 비평 없이 감 / 덴마크 14곳은 보류 / ALOS 25 원문은 YJ의 목록으로 / F1 ~ F6은 45차로 / decisions에서 옮길 것 없음.

### 검수 목록 (44차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`, 배송 주소 칸은 `[name=deliveryAddress]`)
ORDER = `?order&items=table.1800.800.900.18.birch.domino*1~podium.400.400.1100.18.birch.domino*3~cabinet.900.400.1200.18.birch.domino`
ONE = `?order&items=podium.300.300.900.18.raw.domino*1`
ANSWER = `?answer=SK-20261226-AB12-Q1&total=41250&until=2027-01-20`
ANSWER2 = `?answer=SK-20261227-CD34-Q1&total=10000.5&until=2027-01-20`
1. 새 품목 `?p=platform`: 제목 "Floor plinth" / "Golvpodium", 설명 "Low, wide plinth for a floor sculpture, a large vessel or a group of objects" / "Lågt, brett podium för en golvskulptur, ett stort kärl eller en grupp föremål". 기본 치수 1200 × 800 × 150(읽는 줄 `.readout`), 값 5 950 kr(투명 오일, 부가세 별도). Common sizes 넷: "800 × 800 × 150 5 350 kr", "1200 × 800 × 150 5 950 kr", "1200 × 1200 × 200 7 100 kr", "1800 × 900 × 200 8 400 kr". 범위: 폭 600 ~ 2400, 깊이 400 ~ 1200, 높이 100 ~ 290.
2. 1번 화면의 안내(`.note`): "For an object that stands near the floor. Not a stage or a step: do not stand or walk on it. It is not load-tested, so we give no load figure. 1 rib inside, so the top is carried at least every 600 mm. Open underneath." / "För ett föremål som står nära golvet. Ingen scen och inget trappsteg: stå eller gå inte på det. … 1 ribba inuti, …". 폭을 1800으로 하면 "2 ribs" / "2 ribbor", 600이면 "No rib inside at this width." / "Ingen ribba inuti vid den här bredden."
3. 첫 화면(`/`)의 품목 묶음(`#pieces`)에 일곱째 "Floor plinth … From 3 450 kr" / "Golvpodium … Från 3 450 kr". 구성기의 품목 단추에도 "Floor plinth" / "Golvpodium"(일곱째).
4. 1번에서 담기: 주문 화면의 줄 제목 "Floor plinth" / "Golvpodium", 치수 1200 × 800 × 150 mm. 보낸 글(POST)의 `items`가 "1 x Floor plinth, 1200 x 800 x 150 mm, …"로 시작. 줄의 "Drawing (SVG)" 단추로 파일이 받아짐.
5. 구성기, 1280 폭(`?p=podium&w=400&d=400&h=1000&t=18&f=oil`): 왼쪽 단 맨 아래에 붙은 막대 `.buybar`(x 0, y 740, 폭 400, 높이 60: 800 높이 창)에 "5 250 kr", "Estimated price, excl. VAT" / "Uppskattat pris, exkl. moms", 단추 "Add to order" / "Lägg till i beställning". 막대 안에 수량 단추는 보이지 않음(1280 폭). 왼쪽 단을 끝까지 내려도 마지막 글이 막대에 가리지 않음. 누르면 주문 화면으로 감. 390 폭에서는 전과 같은 아래 막대(수량 단추 있음).
6. 5번 화면의 값 아래 `#config-load`: "Something heavy going on it? No load test has been done, so there is no figure in kg. Give its weight on the order page and the quote answers." / "Ska något tungt stå på den? Inget belastningsprov är gjort, så det finns ingen siffra i kg. Ange vikten på beställningssidan så svarar offerten."
7. E1: `ANSWER`에서 승인으로 보낸 뒤(이름·메일·체크) 화면 아래 `#answer-again-line` "Sent the wrong answer, or something changed? Answer again" / "Blev svaret fel, eller har något ändrats? Svara igen". `#answer-again`을 누르면 양식이 다시 나오고 `#answer-again-note` "A new answer to the same quote replaces the one you sent. Say in the message what changed, if you can." / "Ett nytt svar på samma offert ersätter det ni skickade. …"에 초점, 견적 번호 칸에 같은 번호. 새로고침해도 양식(앞의 답은 탭에서 지워짐).
8. E2: `ANSWER`에 답을 보내고 `ANSWER2`에 답을 보낸 뒤 `ANSWER`를 다시 열면 첫 답의 화면(`#answer-done`)이 그대로.
9. E3: `ANSWER2`에 승인을 보낸 뒤 주소의 total을 99999로 바꿔 열어도 `#answer-done-total`은 "Quote total: 10 000,50 kr excl. VAT (12 500,63 kr incl. VAT)."
10. E4: `?answer`(번호 없음)를 열면 이 탭에서 마지막으로 보낸 답의 화면. 번호를 손으로 적어 보낸 답도 새로고침 뒤 남음.
11. E5: `ANSWER`에서 승인을 골라 `#answer-reference`에 "PO 1", `#answer-peppol`에 "0007:2120000000"을 적고 다른 답을 골랐다가 승인으로 돌아오면 두 값이 남아 있음.
12. E6: `ONE`에서 줄의 "Remove": 빈 화면("Nothing here yet.")에 `#line-removed` "Line removed: 1 × Podium 300 × 300 × 900." / "Raden togs bort: 1 × Podium 300 × 300 × 900."이 있고 초점이 거기(`document.activeElement.id === 'line-removed'`).
13. E7: `?p=bench`에서 하나 담고 `ONE`을 열어(치워 둔 줄 `#aside-note`) 줄을 "Remove"한 뒤 `#aside-add`: `#line-removed`가 **없음**.
14. E8·E9와 청구서 초안(코드): `npm test` 136개 통과. 그 가운데 "session 44"의 셋: 바닥 좌대의 리브 수, 견적서의 "Cable opening: notch at the floor and hole in the top (in P-02)"와 결재 줄의 öre, 청구서 초안의 "Peppol ID: 0007:5560000000" / "Peppol-ID: saknas i underlaget".
15. E9(주문서): `ORDER`에서 "More choices"(`details.more-choices`)를 열어 `#cable-hole`을 고르고 "Order sheet for approval (with drawings)"(`button.order-sheet`)로 받은 파일에 "cable opening: hole in the top only" / "kabelöppning: bara hål i toppskivan"이 있음(전에는 "cable opening"뿐).
16. `ORDER`(단체, 새 탭): `#invoice-same`이 **처음부터 체크**되어 있고 "Email address for invoices" 칸이 보이지 않음. 단체명·이름·메일·주소만 적어 보내면 보내지고 보낸 글의 `invoiceTo`가 연락 메일과 같음. 체크를 풀면 칸이 나옴. 체크 상자와 글이 한 줄에 나란히(전에는 상자가 글 위에 따로).
17. `ORDER`: Tab을 누르면 몇 번 안에 `a.skip-link` "Skip to your details" / "Hoppa till era uppgifter"가 화면 왼쪽 위(x 8, y 8)에 나타남. Enter를 누르면 초점이 `#order-form-top`.
18. `ORDER`: 입력 칸(`[name=organisation]`)의 테두리 색 rgb(138, 138, 138). 구성기의 치수 칸(`.dim-value input`)도 같음.
19. `ORDER`: 줄 단추의 `aria-label`: "One fewer: Display table 1800 × 800 × 900", "One more: …", "Remove: Display table 1800 × 800 × 900" / "En färre: Utställningsbord …", "Ta bort: …".
20. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·`?p=platform`·ORDER·ANSWER의 가로 넘침 0. 주문 화면 높이(ORDER, 영어, 새 탭·단체): 2,879 px(1280)·5,475 px(390)(43차의 3,013·5,606에서 줄어듦: 청구 메일 칸이 처음에는 접혀 있음).

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-44.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **aa67fe6**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-26 19:11:15 UTC(검수가 Netlify에서 한 번에 읽음). 그 커밋을 새 폴더에 빌드해(테스트 136개) 1280·390·320, 영어·스웨덴어로 본 검수 목록 **1 ~ 20 모두 있음**. 화면 오류 0, 넘침 0, 주문 화면 높이 2,879 / 5,475 px. **이번 세션의 사이트 배포 횟수: 1**.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry." 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함(모두 45차로: 사이트 코드의 푸시는 한 세션에 한 번)**:
  - F1(중간, 이 세션). 1280 폭의 붙은 막대가 왼쪽 단에서 키보드 초점이 간 단추(마감, 부가세 보기, 수량, 단 안의 담기)를 가림 → `.panel`에 `scroll-padding-bottom`(막대 높이 + 여유).
  - F2(중간, 이전부터로 보임). 801 ~ 약 1230 px 폭에서 3D 화면 위의 인물 선택 줄과 치수·도면 단추가 겹침(1280은 정상) → 그 폭에서 치수 줄을 한 줄 아래로.
  - F3(중간 아래, 이 세션). 바닥 좌대의 "올라서지 말 것"이 구성기에만 있고 주문 화면·주문서·사양서·작업 지시서에는 없음 → 같은 문장을 그 문서들에.
  - F4(낮음, 이 세션). "Answer again" 뒤 이름·메일·단체명이 비어 있음 → 앞 답의 값으로 채움(메일은 보관하지 않으므로 이름·단체만).
  - F5(낮음, 이 세션). "Answer again"을 누르는 즉시 앞 답의 보관이 지워지고 취소가 없음 → 새 답을 보낸 때에 덮어쓰고 "Keep my earlier answer" 링크.
  - F6(낮음, 이 세션). 건너뛰기 링크가 다섯째 Tab → 머리말 앞에 둠.
- 옆 길에서 정상(검수): 바닥 좌대의 최소·최대 치수(3D·도면·주문), 막대의 줄바꿈(801·820·1024, 스웨덴어, 수량 2 이상)과 "Change in 3D", `?p=platform&internal`, 청구 체크의 새로고침과 Peppol 왕복, 개인 구매자.
- 보지 않은 것(검수): 배포 주소의 실제 화면, Netlify Forms의 실제 수신, 실제 기기·Safari·Firefox·낭독기, 바닥 좌대가 든 견적서 파일.

막힌 것(오류 문구)
- 리서치 열람 실패: etageprojects.com 등 6건 "PROVENANCE_REQUIRED … not answered in time"(검색 결과가 아닌 주소였다고 리서치 담당이 스스로 적음. 모두 차단되어 내용 없음, 재시도 없음), skr.se의 ALOS 25 PDF "ROBOTS_UNREACHABLE … (robots.txt) could not be read", eBay.de 두 건 "client_error".
- 리서치 담당의 규칙 어김(스스로 적음): 검색·열람 **84회**(정한 약 35회의 두 배 넘음), 검색 결과에 없던 주소 6건을 열려 함(위), 제외 목록의 두 곳(cutmy, Modulor) 열람. 외부 연락·가입·개인 연락처 기록 없음.
- 찾지 못함: 치수로 값이 나오는 새 합판 좌대 구성기, CHART·Gallery Weekend 2027 날짜, 1200 × 1200 낮은 좌대의 공개 값, 합판 카운터의 값, ALOS 25 조문, 2027-01-01부터의 referensränta(게시 전), 덴마크 6곳의 대표 경로.
- 이 세션의 한계: opus 비평 없음. 실제 휴대폰·Safari·낭독기로 보지 못함(Chromium만). 바닥 좌대의 리브 간격 600 mm와 "판 한 장에 들어감"은 계산이며 목공소 확인이 아님(임시값). 스웨덴어 "Golvpodium"·"ribba"는 모국어 화자의 검토가 아님. 청구서 초안의 Peppol 줄은 테스트로만 확인.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (45차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋(aa67fe6)과 같은지. `git fetch` 뒤에 푸시를 시험할 것(작업 폴더가 옛 커밋에 머물러 있음).
- 사이트, 먼저 할 것: 검수의 결함 **F1 ~ F6**(F1·F3이 먼저). 그다음: 바닥 좌대를 첫 화면 갤러리 탭의 글과 슬라이드에 한 줄, 바닥 좌대의 3D 화면에서 인물 옆 비례, 구성기의 "가장 싼 구성" 단추가 바닥 좌대에서 맞는 값을 주는지, 견적 답의 머리말 아래 줄(43차 결함 7).
- 넘어온 것: 배송·수령 두 합계(42차부터: **45차에 하거나 닫음**). 스웨덴어 품목 이름과 "du"·"ni"는 한 사람의 확인 뒤에.
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(여섯째 바퀴). opus 비평을 받을 것. 새로 넣은 것의 옆 길은 푸시 전에 스크립트로(이번에 한 것처럼), 키보드로도 한 번(F1이 그 길에서 나옴).
- 자동 연계: F3과 함께 작업 지시서에 "not a stage" 줄, 견적 초안에 Peppol ID 없음을 빈칸 목록으로.
- 서비스의 폭: 목공소 질문지에 21번(바닥 좌대의 리브 간격·상판 두께, 사람이 올라섰을 때)을 스웨덴어로 더함. 낮은 전시 좌대를 파는 북유럽의 곳과 값.
- 잠재 고객: 가게·진열(스웨덴 전역) 또는 미술·디자인·건축(덴마크). 리서치 담당에게 횟수 상한을 "넘으면 멈추고 보고"로 줄 것(84회).
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤).

## 2026-12-26 12:52 UTC (43차)

출발점: 42차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 35차의 커밋에 머물러 있어 첫 시험은 "hint: … integrate the remote changes", `git fetch`·`merge --ff-only` 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-26 07:36 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 ad8f93d**(state ready, 배포 2026-12-26 07:19:44 UTC. 이 세션이 Netlify에서 읽음): 저장소 main(1066173)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 새 브랜치 `survey`가 보였으나 main이 아님). `npm ci`·테스트·빌드 통과(126 → 132개). 메일 0통.

평가(42차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(여섯째 바퀴. 5월 8일 개막, 포디움 세 높이 여섯·벤치 둘·테이블 하나, 투명 오일, 배송 262 32, 1층 반입, Peppol, 참조 번호, 60 kg, 관장의 종이 결재. 1280·390, 영어·스웨덴어로 네 번 끝까지 보냄(POST 가로챔). **opus 비평**: 순위 8·자를 것 5·접근성·결함 8·스웨덴어. 전문은 `docs/design/critique-43.md`). 비평의 판정은 "보내기까지는 메일 0통. 끊기는 곳은 견적 승인". 찾은 막힘과 고친 것:
1. **승인할 때 발주 번호와 Peppol ID를 적을 칸이 없음**(1위) → `?answer`에서 단체가 승인을 고르면 `#answer-reference`·`#answer-peppol`. 보낸 뒤 `#answer-done-ids`와 사본에 실림. 새로고침해도 답이 남음(결함 5).
2. **견적서가 관장이 서명할 종이가 못 됨**(2위) → 견적서에 참조·프로젝트·Peppol ID 없음·"For your internal approval" 줄, 케이블 줄에 어느 가구인지. 주문 기록에 `reference`·`project`·`peppolMissing`.
3. **케이블 구멍이 테이블에 맞지 않음**(3위) → `#cable-hole` "Hole in the top only". (발·모서리를 일부 가구에만 고르는 힌트는 넣지 않음: 44차.)
4. **보낸 뒤 화면과 사본에 행정이 묻는 것이 없음**(4위) → `#done-admin` "Invoice and delivery".
5. **승인 기한을 두 화면이 다르게 말함**(5위) → 배송이면 보낸 뒤에도 "before" + 배송 시간 문장.
6. **둘째 메일 주소가 새로고침에 사라짐**(6위, 결함 1) → 탭에 보관. 힌트를 "the manager who approves"로.
7. **60 kg를 묻는 칸이 4,000 px 아래**(7위의 절반) → `#load-goto`가 묶음을 열고 칸으로 감. 구성기의 한 줄은 44차.
8. 결함: 무게 176 / 178 kg(3) → 한 숫자, 조직번호 "abc" 통과(4) → 열 자리, "Ta bort" 뒤 초점이 BODY(접근성) → `#line-removed`, 답 사본의 겹친 말(6), 라디오의 파란색(8).
하지 않은 것(판단, DIRECTION 표): 1280 폭의 붙은 담기 막대(8위), 자를 것 다섯, 건너뛰기 링크, 입력 칸 테두리 대비 1.49, 줄 단추의 `aria-label`, 스웨덴어 품목 이름, 머리말 아래 줄(결함 7). 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 견적이 오는 때, 운임·반입·케이블의 값, 판매자 정보(견적서는 여전히 "PROV").

바꾼 것
- 사이트(가): 위 1 ~ 8. **42차 검수의 결함 D1 ~ D8을 닫음**: D1(보낸 뒤의 주문서가 접수에 담긴 프로젝트·단체·참조·`pn`·`kg`·`cp`를 씀), D2(지난 날짜에는 승인 기한이 안 뜸), D3 ~ D5(치워 둔 것은 덮어쓰지 않고 덧붙이며 링크의 줄은 빼고 치움), D6(빈 주문 화면에도 되살리기 줄, 보내도 버리지 않음), D7(개인정보 글을 동작에 맞춤), D8(지난 "받는 날"이면 날짜 묶음이 열려 있음), 구성기의 겹친 합계 줄(`.qty-total`을 지움).
- 자동 연계(다): AUTOMATION 28절. 조건 6 / 12 그대로. "project를 기록·견적서·작업 지시서에"를 닫음.
- 서비스의 폭(나): 고를 수 있는 것 25 / 31 → **26 / 32**(케이블 "상판 구멍만"). 품목 6종 그대로.
- 잠재 고객(라): 387곳(+12: 스코네 밖의 공공 전시장. 대표 경로 확인 5곳, 2027 날짜는 Millesgården 하나). MARKETING 43차 절.
- 운영(마): OPS 43차 절: referensränta 2026 하반기 2.00 %, 2027 상반기는 게시 전(미확인). 공개 자료 정리, 자문 아님.
- 벤치마크: Slimline Warehouse(호주), BAUHAUS 합판 재단(독일). 둘 다 구성기 아님(BENCHMARK 43차 절).
- 테스트 132개(+6): 치워 둔 주문의 세 경우, 둘째 주소, 상판 구멍만, 견적서의 참조·결재 줄, 승인 때의 번호, 무게.
- 화면 길이(ORDER, 영어, 새 탭·단체. 검수가 잰 값): 1280 폭 2,995 → 3,013 px, 390 폭 5,566 → 5,606 px(하중 줄의 단추와 개인정보 문장). 이 세션이 처음 적은 2,709·5,359는 앞서 개인용 주소를 연 탭에서 잰 값이라 틀렸음(검수 E10). `?answer`에서 승인을 고른 높이 1,828(1280)·1,785(390). 넘침 0, 화면 오류 0(1280·390·320, 두 언어, 첫 화면·구성기·주문·견본·답).

내린 판단(DIRECTION 표에 13줄): 승인 쪽의 두 칸 / 견적서의 넷(Peppol 없음은 이유 목록 밖) / 상판 구멍만 / 무게는 합한 뒤 반올림 / 치워 둔 주문의 규칙 / 개인정보 글과 둘째 주소 / 조직번호 열 자리 / 스웨덴어 넷은 고치고 품목 이름은 두기 / DXF와 Common sizes는 닫음 / 44차로 넘긴 여덟 / 12곳은 3차 후보 / 구간 단가와 이자 숫자는 두지 않음 / decisions에서 옮길 것 없음.

### 검수 목록 (43차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것. 보내기 단추는 `form button.primary`, 배송 주소 칸은 `[name=deliveryAddress]`, "More choices"는 `details.more-choices`)
ORDER = `?order&items=table.1800.800.900.18.birch.domino*1~podium.400.400.1100.18.birch.domino*3~cabinet.900.400.1200.18.birch.domino`
LINK = `?order&items=podium.300.300.900.18.raw.domino*1&c=handover.collect&buyer=private`
ANSWER = `?answer=SK-20261226-AB12-Q1&total=41250&until=2027-01-20`
1. `ANSWER`: "Approve the quote and the drawings"를 고르면 단체 칸 아래, 승인 체크 위에 `#answer-reference` "Your reference or PO number for the invoice (optional)" + 힌트 "Leave empty if you gave it in the request and it has not changed." / "Er referens eller inköpsordernummer på fakturan" · "Lämna tomt om numret redan står i förfrågan och inte har ändrats.", `#answer-peppol` "Peppol ID or GLN, if the request had none" / "Peppol-ID eller GLN, om det saknades i förfrågan"(1280 폭 y 1,268쯤). 다른 답을 고르면 둘 다 없음. `ANSWER&total=4250&inc=1`(개인)에는 없음.
2. 1번에서 "PO 4500123456"·"0007:2120000000"을 적고 보낸 뒤: `#answer-done-ids` "Reference or PO number: PO 4500123456 · Peppol ID or GLN: 0007:2120000000" / "Referens eller inköpsordernummer: … · Peppol-ID eller GLN: …". 보낸 글(POST)에 `reference`·`peppolId`와 `answerRecord` 안의 같은 값. **새로고침해도** 같은 화면(`#answer-done`). 사본(.txt)의 합계 줄은 "Total: 41 250 kr excl. VAT (51 562,50 kr incl. VAT)"(말이 겹치지 않음), 끝 줄은 "… This file is your copy."
3. `ORDER&pn=Kv.+Abborren&kg=45`(단체): 단체명 "Kommunens konsthall", `#invoice-peppol`, 조직번호 212000-0000, 참조 "PO 4500123456", 이름·메일, `#copy-to`에 chef@example.com, 주소 "Storgatan 1 / 262 32 Ängelholm"을 적고 **새로고침**: `#copy-to`에 주소가 남음. 힌트 "For example the manager who approves, or the designer who drew the pieces. …" / "Till exempel chefen som ska godkänna internt, …".
4. 3번에서 `#org-number`에 "abc": 칸이 유효하지 않음(말풍선 "Ten digits, for example 212000-0000" / "Tio siffror, till exempel 212000-0000"). PDF 청구(`#invoice-email`)에서는 형식을 보지 않음.
5. `ORDER`: "More choices" 안 `#cable-hole` "Hole in the top only" / "Bara hål i toppskivan". 고르면 `#cable-note` "A round hole about 60 mm through the top, in the middle, and no notch at the floor. For a table, …" / "Ett runt hål, cirka 60 mm, mitt i toppskivan och inget urtag vid golvet. Passar bord, …". 보낸 글의 `cableOpening`이 "hole in the top only, …". 셋째 단추는 스웨덴어로 "Urtag vid golvet och hål i toppskivan".
6. `ORDER`: 합계 아래 `#load-line` 끝의 `#load-goto` "Go to that field" / "Gå till fältet": 누르면 "More choices"가 열리고 초점이 `[name=heaviestObjectKg]`.
7. `ORDER`: 마지막 줄의 "Remove": `#line-removed` "Line removed: 1 × Display cabinet 900 × 400 × 1200." / "Raden togs bort: 1 × Utställningsskåp 900 × 400 × 1200."에 초점(`document.activeElement.id === 'line-removed'`).
8. 3번을 개막일 2027-05-08만 적고(배송) 보낸 뒤: `#done-approve-by` "To keep your date, approve the quote and the drawings before 3 April 2027. How many days before depends on the delivery time, which the quote gives. …" / "… godkännas före den 3 april 2027. Hur många dagar före beror på leveranstiden, …". 수령(collect)이면 전처럼 "by … at the latest".
9. 8번의 화면: 가구 목록 아래 `#done-admin` "Invoice and delivery" / "Faktura och leverans": "Project: Kv. Abborren", "Ordered by: Kommunens konsthall (212000-0000)", "Reference on the invoice: PO 4500123456", "Invoice: E-invoice (Peppol), ID not given yet (you can give it when you approve the quote)", "Deliver to: Storgatan 1, 262 32 Ängelholm"(메모를 적었으면 "Your notes: …") / "Projekt: …", "Beställare: …", "Referens på fakturan: …", "Faktura: E-faktura (Peppol), ID saknas än (kan anges när offerten godkänns)", "Leveransadress: …". `#done-copy-top`으로 받은 .txt에도 같은 줄. 스웨덴어 제목 "Era val"(전에는 "Valen").
10. D1: 9번 화면을 **새로고침**한 뒤 `button.order-sheet`로 받은 파일에 "Kv. Abborren", "Kommunens konsthall", "PO 4500123456"이 있고 "Open or change this order" 링크가 `pn=Kv.+Abborren&kg=45`를 실음.
11. D2: `ORDER`의 날짜 칸(`input[name=deadline]`)에 2026-01-05: `#past-date`는 있고 `#approve-by`는 **없음**. 2027-05-08로 고치면 `#approve-by` "… must be approved before 3 April 2027. …".
12. D3: `?p=bench`에서 하나 담고 LINK를 엶 → `#aside-note`. **같은 LINK를 다시 엶** → `#aside-note`가 그대로 있음(1 piece).
13. D4: 12번에서 `#aside-add` → LINK를 다시 엶 → `#aside-note`(벤치 1) → `#aside-add`: "300 × 300 × 900" 줄은 **하나**(겹치지 않음).
14. D6: `?p=bench`에서 하나 담고 LINK를 열어 줄을 모두 "Remove": "Nothing here yet." 아래 `#aside-note`와 `#aside-add`가 보임. LINK에서 그대로 보낸 뒤 `#done-new`를 눌러도 `#aside-note`가 보임(버려지지 않음).
15. D7: `ORDER`의 보내기 단추 아래 "… What you type stays in this browser tab until you close it. After sending, the page keeps the sent request until you start a new order or close the tab." / "… Det som skrivs här finns kvar i den här webbläsarfliken tills den stängs. Efter att förfrågan skickats visar sidan den tills en ny beställning påbörjas eller fliken stängs."
16. D8: `ORDER`(배송)에서 날짜 묶음(`details.date-more`)을 열어 `input[name=receiveBy]`에 2026-01-05를 적고 묶음의 제목을 눌러 접으려 해도 **열려 있음**. 보내기를 누르면 그 칸에 브라우저의 알림이 뜸(말없이 막히지 않음).
17. 구성기 `?p=podium&w=300&d=300&h=900&t=18&f=raw`에서 +를 한 번: `#total-qty` "2 of these: 8 500 kr" 한 줄뿐, `.qty-total`은 **없음**.
18. 무게: 3번을 보낸 글(POST)의 `weightKg`와 `orderRecord` 안 `workshop.weightKg`가 같은 수. `orderRecord.choices`에 `reference` "PO 4500123456", `project` "Kv. Abborren", `peppolMissing` true.
19. `?sample`: 단체 칸의 이름 "Organisation, company or school" / "Organisation, företag eller skola". `ANSWER`의 승인 체크 글 "… and I may order for the organisation or for myself." / "… och har behörighet att beställa för organisationen, eller beställer för egen del." 두 쪽의 라디오·체크가 검정(`accent-color`).
20. 코드: `npm test` 132개 통과, 그 가운데 "session 43"의 여섯(견적서의 "Er referens: …", "Projekt: …", "Peppol-ID för fakturan saknas", "För ert interna godkännande", "Kabelöppning (i T-01)"과 승인 때의 번호가 기록으로 들어가는 것).
21. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·구성기·ORDER·`?sample`·ANSWER(승인을 고른 상태)의 가로 넘침 0. 주문 화면 높이(ORDER, 영어, 새 탭·단체): 3,013 px(1280)·5,606 px(390). (검수 뒤 정정: 처음 적은 2,709·5,359는 개인으로 열린 화면의 값이었음.)

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-43.md`)
- **판정: 반영됨(사이트 기능 기준). 검수의 글자 그대로의 판정은 "일부만": 빠진 기능은 없고, 21번에 이 세션이 적은 높이 수치가 틀렸음.** 떠 있는 commit_ref **4d67229**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-26 13:16:12 UTC(검수가 Netlify에서 읽고, 이 세션이 다시 읽어 같음). 그 커밋을 새 폴더에 빌드해(테스트 132개) 1280·390·320, 영어·스웨덴어로 본 검수 목록 **1 ~ 20 있음, 21 일부**(오류 0·넘침 0은 맞고, 높이는 단체 화면에서 3,013 / 5,606 px. 위 21번을 고쳐 적음). **이번 세션의 사이트 배포 횟수: 1**.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time". 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함(모두 44차로: 사이트 코드의 푸시는 한 세션에 한 번)**:
  - E1(중간, 이 세션). 견적에 답을 보낸 탭에서는 새로고침·다시 열기 뒤에 고쳐 답할 단추가 없음 → "Answer again" 단추(저장값을 지움, 앞의 답을 대신한다는 한 줄).
  - E2(낮음, 이 세션). 답의 저장 칸이 하나라 다른 견적에 답하면 앞의 답이 사라지고 빈 양식이 다시 나옴 → 견적 번호를 키로 저장.
  - E3(낮음, 이 세션). 다시 연 뒤의 사본 합계가 답한 때의 값이 아니라 지금 주소의 `total` → 보낼 때의 total·inc를 저장.
  - E4(낮음, 이 세션). 번호를 손으로 적었거나 고쳐 보낸 답은 새로고침에 사라짐 → 주소에 번호가 없으면 저장값을 되살림.
  - E5(낮음, 이 세션). 승인 칸의 발주 번호·Peppol ID가 답을 바꿨다 돌아오면 지워짐 → 두 칸을 state로.
  - E6(낮음 ~ 중간, 이 세션). 마지막 남은 줄을 지우면 `#line-removed`가 없고 초점이 BODY → 빈 화면에도 그 줄을 그림.
  - E7(낮음, 이 세션). 빈 화면에서 `#aside-add`로 되살리면 "Line removed" 글이 그때 나타나 남음 → 되살리거나 담을 때 비움.
  - E8(낮음, 이 세션). 견적서 결재 줄의 금액은 크로나로 반올림(40 813 kr), 답 화면은 öre까지(40 812,50 kr) → 자릿수 규칙을 하나로.
  - E9(낮음). 주문서 파일과 견적서의 케이블 줄에 구멍의 종류(상판 구멍만 / 홈)가 없음 → 그 줄에 선택 이름과 가구를 붙임.
  - E10·E11(기록). 21번의 높이, LOG 머리 시각이 "13:52 UTC"였음(예약 시각 1:52pm을 UTC로 잘못 읽음. 실제는 12:52 UTC) → 둘 다 이 커밋에서 고침.
- 옆 길에서 정상(검수): 다른 답으로 보낼 때 승인 칸의 값이 따라가지 않음, 개인의 보낸 뒤 화면에 단체 줄이 없음, 치워 둔 주문이 두 링크에 걸쳐 남고 "Leave them out" 뒤 사라짐, 청구 방식을 바꾸면 조직번호 형식 검사가 꺼졌다 켜짐, 링크의 `c=cable.hole`, `?order&internal`의 무게가 고객 화면과 같음, 320 폭에서 긴 참조·프로젝트 글의 넘침 0.
- 보지 않은 것(검수): 배포 주소의 실제 화면, Netlify Forms가 새 칸을 받는지, 실제 휴대폰·Safari·낭독기, 인쇄 미리보기.

막힌 것(오류 문구)
- 리서치: 오류가 뜬 열람 실패는 없음. Etsy 목록 한 건은 "Sorry, this item and shop are currently unavailable". 리서치 담당이 스스로 적은 규칙 어김: 검색·열람 41회(정한 약 35회를 6회 넘김). P-386의 출처는 검색 결과만 보고 본문을 열지 않음. 외부 연락·가입·개인 연락처 기록 없음.
- 찾지 못함: 7곳의 대표 경로(P-381 ~ P-387), 11곳의 2027 일정, Karlskrona konsthall, 치수를 넣으면 값이 나오는 자작 합판 좌대 사이트, 2027-01-01부터의 referensränta(게시 전).
- 이 세션의 한계: 실제 휴대폰·Safari·화면 낭독기로 보지 못함(Chromium만). 떠 있는 판에서 양식이 실제로 받아지는지, 특히 `answer` 양식의 새 칸 `reference`·`peppolId`가 Netlify Forms에 잡히는지는 볼 수 없음. 견적서 파일(내부 화면에서 만드는 것)은 테스트로만 확인하고 화면에서 뽑아 보지 않음. 스웨덴어 고침은 모국어 화자의 검토가 아님. "발주 번호가 결재 뒤에 나온다"는 가정.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (44차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). `git fetch` 뒤에 푸시를 시험할 것(작업 폴더가 옛 커밋에 머물러 있음).
- 사이트, 먼저 할 것: 검수의 결함 **E1 ~ E9**(E1·E6이 먼저: 답을 고쳐 보내는 단추, 마지막 줄을 지운 뒤의 알림). 그다음 비평 43에서 남은 것: **1280 폭 구성기의 붙은 담기 막대**(8위: 담기 단추 y 2,156), **구성기의 하중 한 줄**(7위의 나머지: "Heavy object? We have no load figure yet. …"), 주문 줄의 번호 단추 둘을 하나로(자를 것 1, 다섯 줄에서 약 400 px), 합계 아래 회색 글 넷 줄이기, 건너뛰기 링크 "Skip to your details", 입력 칸 테두리 대비(#cfcfcf → 3:1), 줄 단추의 `aria-label`에 가구 이름, 발·모서리가 "모든 가구에"라는 힌트, 견적 답의 머리말 아래 줄.
- 넘어온 것(42차에서): 친구에게 보낸 링크의 화면(`shared=1`), 견적 답 쪽의 개인용 글(`inc=1`이면 회사 칸을 숨김), 배송·수령 두 합계(**44차에 하거나 닫음**).
- 스웨덴어: 품목 이름("Displaykub" → "Utställningskub" 등)과 "Radsumma, exkl. moms" 통일은 한 사람의 확인 뒤에. 첫 화면의 "du"와 "ni"가 섞인 곳을 "ni"로 맞출지.
- 사이트: 가상 고객은 **상업 갤러리 운영자**(여섯째 바퀴). 걸을 때 opus 비평. 화면 높이를 잴 때는 새 탭에서, 단체인지 개인인지 적을 것. 시각은 `date -u`로 읽을 것. 새로 넣은 것마다 옆 길(새로고침, 같은 주소 다시 열기, 보낸 뒤)을 푸시 전에 걷기.
- 자동 연계: 청구서 초안이 기록의 `choices.reference`·`peppolId`를 미리 채우게, 답의 종류별 다음 문서(Q2 초안. **44차에 하거나 닫음**).
- 서비스의 폭: 새 품목 후보의 ROI를 한 번 다시 볼 차례(27차 뒤로 보지 않음).
- 잠재 고객: 상업 갤러리(덴마크) 또는 가게·진열(스웨덴 전역). 43차의 7곳 대표 경로.
- 운영: Riksbank의 2027 상반기 referensränta(12-30 뒤 같은 쪽에서).

## 2026-12-26 06:52 UTC (42차)

출발점: 41차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 35차의 커밋에 머물러 있어 첫 시험은 "hint: … integrate the remote changes", `git fetch`·`merge --ff-only` 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-26 01:40 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 fba7793**(state ready, 배포 2026-12-26 01:15:18 UTC. 이 세션이 Netlify에서 읽음): 저장소 main(9f5fc7f)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(121 → 126개). 메일 0통.

평가(41차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 5월에 앞둔 대학생**(다섯째 바퀴. 자기 돈으로 사는 개인, 휴대폰, 포디움 300 × 300 × 900 무마감 하나 = 5,313 kr 부가세 포함, 동기와 넷이면 21,250 kr, 말뫼 근처 수령. 첫 화면 → Students 탭 → 구성기 → 주문 화면(Private) → 보내기(POST 가로챔) → 보낸 뒤 화면. 1280·390. **opus 비평**: 직접 걸어 순위 8·자를 것 6·슬라이드 판정·접근성 셋·결함 여섯. 전문은 `docs/design/critique-42.md`). 비평의 판정은 "보내기까지는 메일 0통으로 됨. 막는 곳은 보낸 직후". 찾은 막힘과 고친 것:
1. **보낸 뒤 화면이 메일 주소도, 자동 메일이 없다는 것도, 승인 기한도 말하지 않고 새로고침하면 "Nothing here yet."**(비평 1위) → `#done-email` "We send the quote to 〈주소〉. No automatic e-mail comes before the quote, so keep a copy now." + 사본 단추 `#done-copy-top`, 날짜를 적었으면 `#done-approve-by`, 접수가 탭에 남음, `#done-new`로 비움, 보낸 뒤 초점이 제목으로.
2. **학생의 길이 첫 화면의 세 화면 아래(탭 y 2,836)** (2위) → CTA 아래 `#hero-private` "Paying yourself? A plinth 300 × 300 × 900 mm is 5 313 kr incl. VAT →"(390 폭 y 476. 개인·부가세 포함으로 열림).
3. **이름·메일·전화·주소가 3D에 다녀오면 사라짐**(4위) → 탭에 보관, 보내면 지움. 개인정보 줄에 한 문장.
4. **수량 4인데 값은 한 개 값**(6위) → 구성기 `#total-qty` "4 of these: 21 250 kr", 휴대폰 아래 줄은 합계와 "4 pieces ·".
5. **빈 칸으로 보내면 라벨이 화면 밖**(8위) → 입력 칸에 `scroll-margin-top: 96px`.
6. **링크를 열면 브라우저에 담아 둔 주문이 말없이 지워짐**(결함 1) → `#aside-note` "The link replaced the order you had in this browser (N pieces)." + "Add those pieces to this order" / "Leave them out".
7. **지난 날짜에 "Send the order anyway"라고 하고는 막음**(결함 3) → `#past-date` "This date has passed. Check the year.". **수령인데 "delivery day"**(결함 4) → "Latest day you can collect".
하지 않은 것(판단, DIRECTION 표): 친구에게 보낸 링크의 화면(3위), 견적 답 쪽의 개인용 글(5위), 배송·수령 두 합계(7위), 자를 것 여섯, 단추 테두리 대비와 묶음 라벨(접근성 2·3), "견적은 며칠 안에" 줄(값은 YJ). 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 확정 날짜, 질문할 메일 주소, 견적이 오는 때.

바꾼 것
- 사이트(가): 위 1 ~ 7. **41차 검수의 결함 X1 ~ X8을 닫음**: X1(줄을 지우거나 나누면 무마감 되돌리기를 비움), X2(슬라이드는 키보드 초점 `:focus-visible`일 때만 멈춤), X3(프로젝트 이름·무게·케이블 가구를 보낸 뒤와 `pn` 없는 링크에서 비움, 링크로 연 화면에 `#link-project-clear` "Not this project? Remove the name"), X4(주문서의 링크에 `pn`·`kg`·`cp`), X5(`#link-project` 줄바꿈), X6(줄의 표시 칸이 320 폭에서 넘치지 않음), X7(390 폭 슬라이드의 장마다 `object-position`: 스튜디오 75 %, 가게 80 %, 벤치 48 %), X8("같은 메일"을 청구 초안에 함께 둠).
- 자동 연계(다): AUTOMATION 27절. 조건 6 / 12 그대로. 견적서에 도면 싣기는 닫음(판단).
- 잠재 고객(라): 375곳(+11: 덴마크의 디자인·건축 대학, 미술 아카데미, højskole, 졸업전 전시장. 모두 보류, 대표 경로 확인 6곳). MARKETING 42차 절.
- 운영(마): OPS 8-42 덴마크의 개인·학교에 팔 때(원격 판매 문턱 99,680 SEK, 맞춤품 예외는 덴마크 법 § 18에도, DKK 의무 미확인). 공개 자료 정리, 자문 아님.
- 벤치마크: The Plinth Store(호주), Quelldesign. 둘 다 구성기 없음(BENCHMARK 42차 절).
- 테스트 126개(+5): 청구 초안의 same, 연락 칸 읽기, 접수 되읽기, 치워 둔 주문, 주문서 링크의 pn·kg·cp.
- 화면 길이(ORDER, 영어): 1280 폭 2,957 → 2,995 px, 390 폭 5,528 → 5,566 px(개인정보 줄의 한 문장). 첫 화면 390 폭 4,038 → 4,021 px. 넘침 0, 화면 오류 0(1280·390·320, 두 언어, 첫 화면·구성기·주문·견본·답).

내린 판단(DIRECTION 표에 12줄): 보낸 뒤 화면의 세 줄과 탭에 남는 접수 / "며칠 안에" 줄은 넣지 않음 / 연락 칸 보관(동의는 아님) / 치워 둔 주문 / 프로젝트 이름을 비우는 때 / 슬라이드는 키보드 초점만 / 단가의 öre는 그대로 / 개인용 링크 한 줄 / Files 묶음과 견적서의 도면은 닫음 / 43차로 넘긴 다섯 / 덴마크 11곳(Afgang은 P-10에) / 덴마크는 보류, 열 때 SEK·스웨덴 부가세.

### 검수 목록 (42차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼. 양식을 보낼 때는 POST를 가로챌 것)
ORDER = `?order&items=table.1800.800.900.18.birch.domino*1~podium.400.400.1100.18.birch.domino*3~cabinet.900.400.1200.18.birch.domino`
STUDENT = `?p=podium&w=300&d=300&h=900&t=18&f=raw&vat=inc&buyer=private`
1. `/`: "Start a design" 단추 아래 `#hero-private` "Paying yourself? A plinth 300 × 300 × 900 mm is 5 313 kr incl. VAT →" / "Betalar du själv? Ett podium 300 × 300 × 900 mm kostar 5 313 kr inkl. moms →"(390 폭 y 476쯤). 누르면 STUDENT가 열림.
2. STUDENT(390 폭): 아래 줄의 +를 세 번 누르면 `#buybar-total` "21 250 kr"와 "4 pieces · Estimated price, incl. 25% VAT" / "4 st · Uppskattat pris, inkl. 25 % moms". 1280 폭에서는 값 아래 `#total-qty` "4 of these: 21 250 kr" / "4 sådana: 21 250 kr". 수량 1이면 둘 다 없음.
3. STUDENT에서 담아 `?order`(Private): 이름·메일·주소를 적고 새로고침하면 그대로 남음. 보내기 단추 아래 "… What you type stays in this browser tab until you send the request or close the tab." / "… Det som skrivs här finns kvar i den här webbläsarfliken tills förfrågan skickas eller fliken stängs."
4. `?order`: 날짜 칸에 2026-01-05를 적으면 `#past-date` "This date has passed. Check the year." / "Datumet har passerat. Kontrollera årtalet."("sooner than our usual" 글은 없음). 2027-05-20으로 고치면 사라짐.
5. `?order`에서 "Collection near Malmö"를 고르면 날짜 아래 접힌 묶음의 제목 `#date-more-title` "Latest day you can collect" / "Sista dag för upphämtning", 안의 칸 "Latest day you can collect the pieces" / "Sista dag möblerna kan hämtas". 배송이면 "Latest delivery day, or delivery on an exact day".
6. `?order`(Private, 수령, 개막일 2027-05-20, 메일 anna@example.com)를 보낸 뒤: 제목 `#order-done-heading` "Thank you."에 초점. `#done-email` "We send the quote to anna@example.com. No automatic e-mail comes before the quote, so keep a copy now." + `#done-copy-top` "Download a copy (.txt)"(누르면 `sockel-SK-….txt`) / "Offerten skickas till anna@example.com. Inget automatiskt mejl kommer före offerten, så spara en kopia nu.". `#done-approve-by` "To keep your date, the quote and the drawings need your approval by 15 April 2027 at the latest. You approve on the page the quote links to." / "För att hålla datumet behöver offerten och ritningarna godkännas senast den 15 april 2027. …". 날짜를 적지 않았으면 이 줄은 없음.
7. 6번 뒤 새로고침: 같은 참조 번호의 같은 화면. `#done-new` "Start a new order (this page then shows the empty order)"를 누르면 "Nothing here yet.", 다시 새로고침해도 그대로. 보낸 뒤 `?order`에 새 가구를 담으면 주문 화면이 열리고 이름·메일 칸은 비어 있음.
8. `?p=bench`에서 하나 담은 뒤 `?order&items=podium.300.300.900.18.raw.domino*1&c=handover.collect&buyer=private`: 맨 위 `#aside-note` "The link replaced the order you had in this browser (1 piece)." + `#aside-add` "Add those pieces to this order" + `#aside-drop` "Leave them out" / "Länken ersatte beställningen som fanns i den här webbläsaren (1 möbel)." "Lägg till de möblerna i den här beställningen" "Lämna dem utanför". 새로고침해도 남고, `#aside-add`를 누르면 벤치 줄이 더해지고 글이 사라짐.
9. X1: ORDER → `#all-raw-apply` → 첫 줄 "Remove" → `#all-raw-undo`가 **없음**(글은 "All pieces are now unfinished."도 아님: 처음 꼴이거나 없음).
10. X2: `/`(1280): 슬라이드의 셋째 점을 마우스로 누르고 마우스를 그림 밖으로 옮기면 7 ~ 8초 뒤 다음 장. Tab으로 초점을 슬라이드 안에 두면 넘어가지 않음.
11. X3: `ORDER&pn=Kv.+Abborren&kg=45` → `#link-project` "Order for Kv. Abborren." 옆 `#link-project-clear` "Not this project? Remove the name" / "Inte det här projektet? Ta bort namnet"(누르면 이름 줄이 사라짐). 이어서 같은 탭에서 ORDER(`pn` 없음)를 열면 `#link-project` 없음, "More choices"의 무게 칸이 비어 있음.
12. X4: `ORDER&pn=Kv.+Abborren&kg=45`에서 `#order-sheet`로 받은 파일의 "Open or change this order" 링크가 `…&pn=Kv.+Abborren&kg=45`로 끝남.
13. X5·X6: 390·320 폭 `ORDER&pn=`+x 60자: 가로 넘침 0. 첫 줄의 "+ Add your own number or mark"를 열어도 넘침 0.
14. X7: 390 폭 `/`: 둘째 장(테이블)의 다리 끝, 셋째 장(가게)의 흰 큐브 아래, 넷째 장(벤치)의 사람 머리가 잘리지 않음.
15. X8: ORDER(단체): `#invoice-same`을 체크하고 새로고침하면 체크가 남음.
16. 빈 양식(단체)에서 보내기: 첫 빈 칸 `organisation`의 위가 화면 위에서 96 px쯤(라벨이 보임).
17. 코드: `npm test` 126개 통과, 그 가운데 "session 42"의 다섯.
18. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·STUDENT·ORDER·`?sample`·`?answer=SK-20261226-AB12-Q1&total=4250&inc=1&until=2027-01-20`의 가로 넘침 0. 주문 화면 높이(ORDER, 영어): 2,995 px(1280)·5,566 px(390).

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-42.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **ad8f93d**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-26 07:19:44 UTC(검수가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해(테스트 126개) 1280·390·320, 영어·스웨덴어로 본 검수 목록 **1 ~ 18 모두 있음**(10번은 마우스를 뺀 뒤 6.0초에 넘어감: 목록의 "7 ~ 8초"보다 빠름). 화면 오류 0. **이번 세션의 사이트 배포 횟수: 1**.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time". 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함(모두 43차로: 사이트 코드의 푸시는 한 세션에 한 번)**:
  - D1(중간, 이 세션). 보낸 뒤 화면에서 받는 주문서에 프로젝트 이름·`pn`·`kg`·`cp`가 빠짐(보낼 때 비우기 때문). 새로고침 뒤에는 단체명·PO도 빠짐 → 접수(`sent`)에 이 값들을 담아 주문서가 그것을 쓰게 함.
  - D2(중간, 이 세션). 지난 날짜를 적으면 "This date has passed" 아래에 "1 December 2025까지 승인"이 함께 뜸 → `approval`의 조건에 `!pastDate`.
  - D3(중간, 이 세션). 담아 둔 벤치 → 주문 링크 → 고르지 않고 같은 링크를 다시 열면 치워 둔 벤치가 말없이 사라짐 → 새로 치울 것이 없으면 저장된 것을 덮어쓰지 않음.
  - D4(중간, 이 세션). 치워 둔 것을 더한 뒤 같은 링크를 다시 열고 또 더하면 링크의 가구가 겹침 → 치울 때 링크와 같은 줄은 뺌.
  - D5(낮음 ~ 중간, 이 세션). 링크 A(고르지 않음) 다음에 링크 B를 열면 처음의 자기 주문이 사라짐 → 이미 치워 둔 것에 덧붙임.
  - D6(낮음, 이 세션). 링크의 줄을 모두 지우면 빈 화면에 되살리기 줄이 없고, 보내면 치워 둔 가구가 말없이 버려짐 → 빈 화면에도 줄을 보임.
  - D7(낮음, 이 세션). 보낸 뒤에도 접수 안의 메일·배송 주소가 탭에 남는데 글은 "보내거나 탭을 닫을 때까지"라고 함 → 글을 "탭을 닫을 때까지"로 고치거나 접수에서 주소를 뺌.
  - D8(중간, 42차 이전부터로 보임). 지난 "받는 날"을 적고 날짜 묶음을 접은 뒤 보내면 아무 말 없이 막힘(console "invalid form control … not focusable") → 지난 날짜면 묶음을 열어 둠.
  - 참고: 구성기에서 수량이 2 이상이면 같은 합계가 두 줄("4 × … ="와 `#total-qty`) → 하나를 지움.
- 옆 길에서 정상: 새로 담기·링크 열기·"Back to start" 뒤에 옛 접수가 다시 나오지 않음, 연락 칸은 단체↔개인 전환에 남고 보낸 뒤 비워짐, 지운 프로젝트 이름은 돌아오지 않음, 320 폭 넘침 0.
- 보지 않은 것(검수): 배포 주소의 실제 화면과 실제 접수, 실제 휴대폰·Safari·Firefox·낭독기, `?order&internal`, 견본·답 화면의 보내기, DXF/SVG의 내용, 옛 커밋과의 실행 비교.

막힌 것(오류 문구)
- 리서치 열람 실패 1건(다시 시도하지 않음): detfynskekunstakademi.dk "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry. …".
- 리서치 담당이 스스로 적은 규칙 어김: 검색·열람 42회(정한 약 40회를 2회 넘김), 위 주소는 검색 결과가 아니라 위키백과 본문에 인용된 주소(열리지 않음). 외부 연락·가입·개인 연락처 기록 없음.
- 찾지 못함: 덴마크 5곳의 대표 경로, 대부분 학교의 2027 졸업전 날짜, DKK 표시 의무, 번호 없는 덴마크 학교의 부가세 분류, Riksbank의 2027 상반기 referensränta, 치수를 넣으면 값이 나오는 덴마크·네덜란드의 합판 구성기.
- 이 세션의 한계: 실제 휴대폰·Safari·화면 낭독기로 보지 못함(Chromium만). 떠 있는 판에서 양식이 실제로 받아지는지는 볼 수 없음. X7의 값은 비평이 찍어 본 값이며 이 세션은 가게 장만 눈으로 봄.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (43차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). `git fetch` 뒤에 푸시를 시험할 것(작업 폴더가 옛 커밋에 머물러 있음).
- 사이트, 먼저 할 것: 검수의 결함 **D1 ~ D8**(D1 ~ D4·D8이 중간)과 구성기의 겹친 합계 줄. 그다음 비평 42에서 남은 것: **친구에게 보낸 링크의 화면**(3위: `shared=1`, "One person sends the request for everyone", 고친 링크 복사), **견적 답 쪽의 개인용 글**(5위: `inc=1`이면 회사 칸을 숨기고 주문 화면의 동의와 같은 말), **배송·수령 두 합계**(7위, 견적 틀과 함께), 자를 것 여섯(구성기의 `.nest-hint`를 가능한 크기일 때만, 보낸 뒤 화면의 파일 단추 셋을 하나로, "Print or save as PDF" 등), 고르지 않은 단추의 테두리 대비(약 1.3:1 → 3:1)와 `div.choices`의 `role="group"`.
- 넘어온 것: DXF의 가려진 선·블록(**43차에 하거나 닫음**), 번호를 한 번에 매기기, 300 × 300 × 900을 "Common sizes"에 넣을지(개인 고지의 "suggested size"와 맞출 것).
- 첫 화면 슬라이드(걸을 때마다): 첫째 장의 한 점을 300 × 300 × 900 무마감으로 다시 찍을지, 다섯째 장의 도면을 화면 언어에 맞추기.
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(여섯째 바퀴). 걸을 때 opus 비평.
- 자동 연계: `project`를 주문 기록·견적서·작업 지시서에, 답의 종류별 다음 문서(Q2 초안).
- 잠재 고객: 공공 전시장(스웨덴 전역의 남은 곳) 또는 상업 갤러리(덴마크). Konstrundan 2027을 ÖSKG에서.
- 운영: Riksbank의 2027 상반기 referensränta(1월 초에 공식 쪽).

## 2026-12-26 00:52 UTC (41차)

출발점: 40차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git fetch` 뒤 `git push origin main` → "Everything up-to-date". 작업 폴더가 35차의 커밋에 머물러 있어 fetch 전의 첫 시험은 "hint: … integrate the remote changes"). 프로젝트 문서의 갱신 시각(12-25 21:40 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 43f421a**(state ready, 배포 2026-12-25 21:29:00 UTC. 이 세션이 Netlify에서 읽음): 저장소 main(bc585d1)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치가 새로 보이나 지시는 main만). `npm ci`·테스트·빌드 통과(116 → 121개). 메일 0통.

평가(40차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(다섯째 바퀴. 말뫼의 5 ~ 15명 사무소, 고객의 작은 전시에 넣을 가구를 지정하고 주문은 고객에게 넘김. 모형 테이블 1800 × 800 × 900 하나, 포디움 400 × 400 × 1100 셋, 전시 캐비닛 900 × 400 × 1200 하나, 투명 오일 = 32,450 kr 부가세 별도. 첫 화면 → 설계자 탭 → 구성기 → 주문 화면. 1280·390. **opus 비평**: 캡처 14장과 코드, 순위 8개·자를 목록 6개·슬라이드 판정·접근성 셋·넘어온 항목 넷의 판정. 전문은 `docs/design/critique-41.md`). 비평의 판정은 "메일 0통으로는 아직 못 끝냄: 막는 곳은 넘기는 순간과 고객이 승인할 문서". 찾은 막힘과 고친 것:
1. **링크를 받은 고객이 어느 프로젝트인지 모르고, 설계자가 아는 무게·케이블 가구가 링크에 없음**(비평 1위) → 넘기기 묶음에 `#project-name` "Project name". 링크가 `pn`(프로젝트 이름)·`kg`(가장 무거운 전시물)·`cp`(케이블 구멍을 낼 가구)를 실음. 받은 쪽 맨 위에 `#link-project` "Order for 〈이름〉.". 프로젝트 이름은 주문서 제목과 접수(`project`)에도. 설계자의 메일은 싣지 않음(판단): 안내 문장으로 대신.
2. **고객이 승인할 문서에 승인할 자리가 없음**(3위) → 주문서 끝에 "Approval" 묶음: 승인 줄과 "This sheet is not an order to Sockel …". 단추 둘을 하나로 합치는 것은 42차.
3. **줄의 "Drawing (SVG)"에 표시가 실리지 않음**(4위의 작은 것. 안내문은 실린다고 말함) → 줄의 도면 제목과 파일 이름에 표시.
4. **전시 캐비닛의 선반 수가 주문 화면에 없음**(5위) → 캐비닛 줄에 "Shelves: 2 fixed, about 376 mm clear between them"(`#shelves-〈줄〉`). 고르는 것은 두지 않음(판단).
5. **설계자 탭의 단추가 엉뚱한 테이블을 엶**(7위: 1200 × 1000 × 450 무마감) → 슬라이드와 같은 1800 × 800 × 900 투명 오일.
6. **"Not the buyer?"가 넘기기 묶음과 같은 일**(자를 목록 1·2) → 지움. 링크로 연 주문에서는 넘기기 묶음도 보이지 않음.
하지 않은 것(판단, DIRECTION 표): DXF의 가려진 선·블록(2위, 42차), 번호 한 번에 매기기(4위의 큰 쪽), 선반 수 고르기(5위), 하중 줄을 길이 칸 아래로(6위), 설계자 탭을 품목 타일 뒤로(7위의 반), 1280 폭 구성기의 붙는 담기 줄(8위의 반), 파일 단추를 한 묶음으로(자를 목록 4), 회색 세 문단 줄이기(5·6). 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 확정 날짜, 질문할 메일 주소, 고객에게 붙일 파일이 .html인 것(브라우저의 인쇄 창으로만 PDF가 됨).

바꾼 것
- 사이트(가): 위 1 ~ 6. **40차 검수의 결함 V5 ~ V8과 둘째 검수의 W1 ~ W6을 닫음**: V5(답 쪽에서 공백만 적은 이름·글에 "Write something other than spaces here."), V6(띄어쓰기 없는 긴 글이 보낸 뒤 화면에서 줄바꿈), V7(링크의 `until`은 실제 날짜, `total`은 소수 둘째 자리까지의 금액일 때만 읽음), V8(수령으로 바꾼 뒤 초점이 운임 줄 `#freight-label`, 답을 보낸 뒤 제목 `#answer-done`), W1(마우스와 키보드의 멈춤을 따로 셈), W2(마우스일 때만 hover로 멈춤), W3(다음 그림을 받은 뒤에만 넘김), W4(아래), W5(설명 막대를 그림 밑으로, 390 폭의 그림을 6:5로), W6(담기 단추를 둘째 줄로 내리는 경계 380 → 430 px).
- 첫 화면 슬라이드(YJ 지시: 걸을 때마다 봄): **참고 사진을 빼고 다섯째 장을 치수 도면으로**(같은 테이블 1800 × 800 × 900의 세 면, 사이트가 내려 주는 SVG 그대로). 순서 갤러리 → 스튜디오 → 가게 → 벤치 → 도면. 설명 글에 그 가구의 치수. **나뭇결을 자작답게**(`textures.ts`: 무늬 한 칸 900 → 1800 mm, 띠 16 → 6, 짙기 0.09 → 0.035, 띠의 뾰족함 5 → 2, 잘린 면의 진한 겹을 밝힘. 구성기의 3D도 같이 바뀜). 렌더 넷을 다시 찍음: 가구를 모으고 화각을 34 → 26 ~ 29로 좁힘, 가게 장면의 상자를 뚫던 그릇을 뺌.
- 주문 화면(가·나): 합계 아래 `#all-raw` "All pieces unfinished instead: 27 800 kr excl. VAT. Change"(누르면 모든 줄이 무마감, `#all-raw-undo` "Put the finishes back"으로 되돌림). PDF 청구에 `#invoice-same` "Send the invoice to the same e-mail as the contact e-mail below"(체크하면 청구 메일 칸이 사라지고 접수의 `invoiceTo`가 연락 메일). 휴대폰(800 px 이하)에서 양식에 닿기 전까지 아래에 `#fill-bar` "32 450 kr excl. VAT · Fill in your details ↓".
- 자동 연계(다): 인도 확인서(배송일 때)에 "Om något är skadat / If something is damaged" 묶음(`#damage-report`: 수령증에 적었는지, 어느 가구인지, 풀어 본 뒤의 파손은 주문 번호와 사진으로·운송사는 7일, 법정 권리는 그대로). 접수에 `project` 칸(index.html에 등록, 등록 테스트 있음). AUTOMATION 26절. 조건 6 / 12 그대로.
- 잠재 고객(라): 364곳(+11: 스코네 밖의 건축·인테리어·전시 디자인 사무소. 전시 실적을 본문으로 본 곳은 Marge·Elding Oscarson·AOKI 셋). MARKETING 41차 절.
- 운영(마): OPS 6-41 ALOS 25의 인도·결함·지연 조항(SKR의 PDF를 도구 요약으로 읽음. 위험 이전만 다루는 조항과 운송 파손의 통지 기한은 찾지 못함). 공개 자료 정리, 자문 아님. Riksbank의 2027 상반기 referensränta는 아직 미확인.
- 벤치마크: HAY New Order 구성기(DWG·저장/공유·품목 목록), plinths.co.uk(부가세 별도·포함 함께, 재료별 납기 영업일). 두 곳 모두 소개·상품 쪽만 읽고 구성기 화면은 보지 못함(BENCHMARK 41차 절).
- 테스트 121개(+5): 링크의 프로젝트·무게·케이블 가구, 캐비닛의 선반 수와 사이 높이, 답 링크의 날짜와 금액 읽기, 인도 확인서의 파손 묶음(배송만), `project` 칸의 등록.
- 화면 길이(같은 주문, 이 세션이 바꾸기 전과 뒤를 잼): 단체 1280 폭 2,954 → 2,957 px, 390 폭 5,442 → 5,528 px(선반 줄, 무마감 줄, 프로젝트 칸은 접힌 묶음 안). 첫 화면 390 폭 4,038 px. 넘침 0, 화면 오류 0(1280·390·320).

내린 판단(DIRECTION 표에 16줄): 참고 사진을 슬라이드에서 뺌·다섯째는 도면 / 순서 / 자작의 결 / 설명 막대는 그림 밑 / 링크에 프로젝트·무게·케이블 가구, 메일은 싣지 않음 / 주문서의 승인 줄 / "모두 무마감이면" 함 / 붙는 막대는 양식으로 가는 막대로 / "같은 메일"은 함·PO와 Peppol 접기는 닫음 / 날짜 단추 셋과 견본을 날짜 앞으로는 닫음 / 인도 확인서의 파손 묶음은 함 / 선반은 보이기만 / "Not the buyer?" 지움 / DXF 블록은 42차 / 리서치 12곳 가운데 11곳 / 공공 주문의 날짜는 목공소 답 뒤(ALOS 25의 지연 위약금).

### 검수 목록 (41차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 영어는 `&lang=en`, 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼)
ORDER = `?order&items=table.1800.800.900.18.birch.domino*1~podium.400.400.1100.18.birch.domino*3~cabinet.900.400.1200.18.birch.domino`
1. `/`: 첫 화면 오른쪽 `.hero-slides`(1280 폭: x 582 ~ 1280, 그림 `.hero-slides-stage` 698 × 765 px, 그 **밑**에 설명 막대 `.hero-slides-bar` y 836, 높이 65 px. 390 폭: 그림이 6:5, 그 밑에 설명). 첫 장의 설명 "Podiums to the height you set. Left: 400 × 400 × 1100 mm. Render." / "Podier i den höjd ni väljer. Till vänster: 400 × 400 × 1100 mm. Rendering.", 링크 `#slide-link` "Design a podium →".
2. 점 다섯. 둘째 "Model table, 1800 × 800 × 900 mm, and an open cabinet. Render."(링크 `?p=table&w=1800&d=800&h=900&t=18&f=birch`), 셋째 "Risers in three heights on a table, cubes on the floor. Render.", 넷째 "Bench, 1600 × 400 × 450 mm, and podiums in black stain. Render.", 다섯째 "The same table as a drawing, for CAD as SVG or DXF." / "Samma bord som ritning, för CAD som SVG eller DXF."와 링크 "Open it and download →" / "Öppna och ladda ner →"(흰 바탕의 치수 도면이 잘리지 않고 통째로 보임). "Reference photo"라는 장은 **없음**.
3. `/slides/gallery.jpg`·`studio.jpg`·`shop.jpg`·`bench.jpg`·`drawing.svg`가 200으로 열림. `/slides/reference.jpg`는 없음(404 또는 첫 화면). 렌더의 나무에 굵고 진한 줄무늬가 없음(옅은 결).
4. 슬라이드는 6 ~ 7초 뒤 다음 장으로 넘어감. `#slide-link`에 키보드 초점을 둔 채 마우스가 그림 위를 지나갔다 나와도 7초 뒤 같은 장. 터치(마우스가 아닌 포인터)로 그림을 쳐도 넘김이 멈추지 않음.
5. 390 폭 `?p=riser&w=300&d=300&h=150&t=18&f=birch&lang=sv`: 아래 줄의 담기 단추 "Lägg till i beställning"이 둘째 줄에 한 줄로(358 × 44 px), 넘침 0. 320 폭은 288 × 44 px.
6. ORDER`&lang=en`: 합계 표 아래 `#all-raw` "All pieces unfinished instead: 27 800 kr excl. VAT. Change" / "Alla möbler obehandlade i stället: 27 800 kr exkl. moms. Ändra". `#all-raw-apply`를 누르면 `#all-raw-done` "All pieces are now unfinished." 와 `#all-raw-undo` "Put the finishes back" / "Återställ ytbehandlingarna", 줄의 마감이 모두 무마감. 되돌리면 처음 글.
7. ORDER: 캐비닛 줄(셋째)에 "Shelves" / "Hyllplan" `#shelves-3` "2 fixed, about 376 mm clear between them" / "2 fasta, cirka 376 mm fritt mellan dem".
8. ORDER를 링크로 열면 `#handoff`와 `#not-buyer`가 **없음**. 같은 탭에서 `?order`를 다시 열면(링크가 아님) `#handoff` "Is someone else placing the order?"가 있고, 펴면 `#project-name` "Project name" / "Projektnamn". "Kv. Abborren, plan 2"를 적고 "Copy link to this order"를 누르면 복사된 주소가 `…&pn=Kv.+Abborren%2C+plan+2`로 끝남. `#not-buyer`는 어디에도 없음.
9. `ORDER&pn=Kv.+Abborren%2C+plan+2&kg=45&cp=P-01`: 맨 위 `#link-project` "Order for Kv. Abborren, plan 2." / "Beställning för Kv. Abborren, plan 2.", 주소가 `?order`로 줄어듦. "More choices"의 가장 무거운 전시물 칸이 45.
10. `?order`(8번 뒤)에서 `#order-sheet`로 받은 파일: 제목 줄에 "Kv. Abborren, plan 2 · 5 pieces", 끝에 "Approval"과 "Design and prices approved, excluding freight. Name and date: ___", "This sheet is not an order to Sockel: the order is the approved quote." / "Godkännande", "Utformning och priser godkända, exklusive frakt. …", "Bladet är ingen beställning till Sockel: …".
11. `?order`: 첫 줄의 "+ Add your own number or mark"(`#mark-add-1`)를 눌러 M-01을 적고 그 줄의 "Drawing (SVG)"를 누르면 `sockel-table-1800x800x900-M-01.svg`가 받아지고 제목에 "M-01 ·".
12. `?order`: 운임 줄의 `#collect-instead`를 누르면 줄이 "Collection near Malmö 0 kr", 초점이 `#freight-label`.
13. `?order`(단체): 청구 방식 "PDF by email"(`#invoice-email`, 처음부터 골라져 있음)에서 `#invoice-same` "Send the invoice to the same e-mail as the contact e-mail below" / "Skicka fakturan till samma e-postadress som kontaktadressen nedan". 체크하면 `#invoice-to` 칸이 사라짐. 보낼 때 POST의 `invoiceTo`가 연락 메일과 같음.
14. 390 폭 ORDER: 화면 아래 `#fill-bar` "32 450 kr excl. VAT" + "Fill in your details ↓" / "Fyll i uppgifter ↓"(검은 띠, 높이 52 px쯤). 누르거나 양식 제목까지 내리면 사라짐. 1280 폭에서는 보이지 않음.
15. `/`의 "Architects and designers" 탭: 단추의 주소가 `?p=table&w=1800&d=800&h=900&t=18&f=birch`.
16. `?answer=SK-20261225-AB12-Q1&total=24750&until=2027-99-99`: 합계는 보이고 "Valid until" 글은 없음. `&total=0.001`이면 `#answer-total` 없음. `…&total=24750&until=2027-01-20`에서 "Ask for a change first"를 고르고 이름에 공백만 적어 보내면 `#answer-blank-name` "Write something other than spaces here." / "Skriv något annat än mellanslag här.". 글 칸에 띄어쓰기 없는 300자를 적어 보내면(POST 가로챔) 보낸 뒤 화면의 가로 넘침 0, 초점이 `#answer-done`.
17. 코드로만 볼 수 있는 것: `npm test` 121개 통과, 그 가운데 "session 41"의 다섯("carries the project name …", "counts the fixed shelves …", "reads only a real day …", "puts a damage report on the delivery receipt …", "registers the project field …"). `?order&internal`에서 handedOver 앞 단계의 기록으로 받는 인도 확인서(배송)에 `id="damage-report"`.
18. 화면 오류 0, 1280·390·320 폭과 두 언어에서 첫 화면·구성기·주문 화면·답 화면의 가로 넘침 0. 주문 화면 높이(ORDER, 영어): 2,957 px(1280)·5,528 px(390).

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-41.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **fba7793**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-26 01:15:18 UTC(검수가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해(테스트 121개) 1280·390·320, 영어·스웨덴어로 본 검수 목록 **1 ~ 18 모두 있음**. 화면 오류 0. **이번 세션의 사이트 배포 횟수: 1**.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry. …". 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함(모두 42차로: 사이트 코드의 푸시는 한 세션에 한 번)**:
  - X1(중간, 이 세션이 만든 것). 모두 무마감 → 첫 줄 삭제 → 남은 수량 2의 줄을 나누면 "Put the finishes back"이 다시 나와 다른 줄의 마감을 붙임(검정 포디움 하나가 투명 오일이 되고 값이 바뀜) → 줄을 지우거나 나누거나 더하면 되돌리기를 비움.
  - X2(중간, 이 세션). 슬라이드의 점이나 멈춤 단추를 누르면 초점이 남아 넘김이 계속 멈춤(단추 이름은 "Stop the slides" 그대로. 터치로 점을 쳐도 같음) → 키보드 초점(`:focus-visible`)일 때만 멈춤.
  - X3(중간, 이 세션). 프로젝트 이름과 링크의 무게가 주문을 보낸 뒤의 다음 주문과 `pn` 없는 다른 링크에도 따라감. 링크로 연 화면에서는 고치거나 지울 수 없는데 접수의 `project`에 실림 → 보낸 뒤와 새 링크에서 비우고, 값이 있으면 화면에 보이고 지울 수 있게.
  - X4(낮음 ~ 중간, 이 세션). 주문서 끝의 "Open or change this order" 링크에 `pn`·`kg`·`cp`가 없음 → `noteToLink`를 붙임.
  - X5(낮음, 이 세션). 띄어쓰기 없는 긴 `pn`이면 390 폭에서 가로 넘침 427 px → `#link-project`에 `overflow-wrap: anywhere`.
  - X6(낮음, 41차 이전부터). 320 폭에서 줄의 표시 칸을 열면 넘침 42 px → 입력 칸과 안내 글의 폭 제한.
  - X7(낮음, 이 세션). 390 폭 슬라이드에서 벤치 장의 사람 머리 위와 테이블·가게 장의 아래가 조금 잘림 → 장마다 `object-position`.
  - X8(낮음, 이 세션). "같은 메일" 체크가 새로고침 뒤 풀림 → 청구 초안(`invoiceDraft`)에 함께 둠.
- 보지 않은 것(검수): 배포 주소의 실제 화면과 실제 접수·알림, 실제 휴대폰·Safari·Firefox·낭독기, 인쇄/PDF, CAD에서 DXF 열기, 느린 회선의 슬라이드, 문서(잠재 고객·ALOS 25·벤치마크)의 내용.

막힌 것(오류 문구)
- 리서치 열람 실패 3건(다시 시도하지 않음): independentdekor.se·inputinterior.se·hittaarkitekt.se 모두 "ROBOTS_UNREACHABLE: This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. …".
- 리서치 담당이 스스로 적은 규칙 어김: 검색·열람이 정한 약 35회가 아니라 약 56회, 여섯 대상에 검색을 두 번씩, 두 주소(ALOS 25의 PDF, Riksbank)를 두 번 열람(실패한 쪽의 재시도는 아님). 외부 연락·가입·개인 연락처 기록 없음.
- 찾지 못함: 두 벤치마크의 구성기 화면, ALOS 25의 위험 이전 조항과 운송 파손 통지 기한, Riksbank의 2027 상반기 referensränta, Indicum·Konkret의 대표 메일.
- 이 세션의 한계: DXF를 CAD 프로그램에서 열어 보지 못함(비평 2위를 42차로 넘긴 이유의 하나). 다섯째 장의 도면 안 글자는 영어뿐(스웨덴어 화면에서도).
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).

다음에 볼 것 (42차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). `git fetch` 뒤에 푸시를 시험할 것.
- 사이트, 먼저 할 것: 검수의 결함 **X1 ~ X8**(X1·X2·X3이 중간). 그다음 비평 41에서 남은 것: **DXF의 가려진 선을 따로 층으로, 가구·면마다 블록**(2위. `ezdxf` 같은 도구로 구조를 검사), **주문서 단추 둘을 하나로**(새 탭에 열어 인쇄 창. 3위의 남은 반), 번호를 한 번에 매기기(4위), 파일 단추를 "Files" 한 묶음으로(자를 목록 4. 비평 40에서도 넘어옴 → **42차에 하거나 닫음**), 합계 아래 회색 세 문단을 한 줄로.
- 첫 화면 슬라이드(걸을 때마다): 다섯째 장의 도면을 화면 언어에 맞추기, 꽃병의 각진 옆선, 스튜디오 장면의 흰 상자를 건물 모형으로.
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(다섯째 바퀴). 걸을 때 opus 비평.
- 자동 연계: 견적서에 도면을 함께 싣기(40차에서 넘어옴 → **42차에 하거나 닫음**), 답의 종류별 다음 문서(수정 견적 Q2 초안), `project`를 주문 기록과 견적서에 싣기.
- 잠재 고객: 대학·학생(덴마크). Konstrundan 2027을 ÖSKG에서, 1월 말 접촉 전 P-08의 개조 시기와 P-44·P-50의 봄 날짜.
- 운영: Riksbank의 2027 상반기 referensränta(1월 초에 공식 쪽), ALOS 25의 원문을 사람이 대조할 곳(4항·19 ~ 23항)을 YJ에게 남길지 판단.

## 2026-12-25 18:52 UTC (40차)

출발점: 39차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git fetch` 뒤 `git push origin main` → "Everything up-to-date". fetch 전의 첫 시험은 작업 폴더가 뒤처져 "hint: … integrate the remote changes"). 프로젝트 문서의 갱신 시각(12-25 13:45 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 98603ec**(state ready, 배포 2026-12-25 13:17:00 UTC. Netlify에서 읽음): 저장소 main(ff57538)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(112 → 116개). 메일 0통. LOG에 39차 항목이 두 번 들어 있어 검수 전 판을 지움.

평가(39차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 4. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(다섯째 바퀴. 말뫼의 도자·디자인 가게, 1인 유한회사, 부가세 별도, PDF 청구, 직접 수령. 받침 300 × 300 × 150 여섯, 큐브 400 둘, 포디움 400 × 400 × 1000 하나, 투명 오일 = 24,750 kr 부가세 별도. 첫 화면 → 가게 탭 → 구성기 → 주문 화면. 1280·390. **opus 비평**: 캡처 10장과 코드, 순위 8개·자를 목록 8개·`?answer`의 문안·접근성 셋. 전문은 `docs/design/critique-40.md`). 찾은 막힘과 고친 것:
1. **휴대폰의 아래 줄에 수량이 없어 하나만 담김**(비평 1위. 수량 칸은 y≈2270) → 아래 줄 `.buybar`에 − 수량 +(`#buybar-qty`, 단추 44 × 44 px), 단추가 "Add 3 to order".
2. **세 품목을 담으려면 첫 화면을 세 번 다녀옴**(3위) → 주문 화면의 마지막 줄 아래 `#add-more` "Add another piece:"와 품목 여섯의 링크.
3. **수령이 여덟 칸 뒤에 있고 그때까지 합계는 "before freight"**(5위) → 합계 표의 운임 줄에 `#collect-instead` "Collect near Malmö instead: no freight"(누르면 수령으로 바뀌고 줄이 0 kr).
4. **단추가 사는 것으로 읽힘**(4위) → "Send request for a quote" / "Skicka offertförfrågan".
5. **어떻게 승인하는지**(39차 비평 2위에서 넘어옴) → 견적에 답하는 쪽 `?answer`(아래).
6. 접근성: 줄 표시 안내의 흐린 글(불투명도 75 % → 색 #5c5c5c), 품목·두께 단추에 `aria-pressed`, 휴대폰의 주문·답 화면 입력 칸 16 px(iPhone 확대 방지).
하지 않은 것(판단, DIRECTION 표): 인도 방식을 합계 위로 올리기, PDF 청구자에게 PO·Peppol 접기와 "같은 메일" 한 칸(6위), 주문 전체의 "모두 무마감이면" 줄(7위), 첫 화면 머리글과 사진(8위: 사진은 YJ의 답 대기), 휴대폰 주문 화면의 붙는 줄(2위). 사이트로 풀 수 없는 막힘(그대로): 값 자체(가게에는 비쌈), 하중 수치, 견본 값, 확정 날짜, 질문할 메일 주소.

바꾼 것
- 사이트(가): 위 1 ~ 6. **39차 검수의 결함 여덟을 닫음**: D1(체크하고 날짜가 빈 동안 날짜 묶음이 접히지 않음), D2(품목 탭을 바꾸면 "Add to order"로 돌아감: 줄 고치기는 같은 품목일 때만), D3(고치는 중에는 세트 단추 없음), D4("Add as a new line instead"는 무엇이 바뀐 뒤에만), D5(줄의 그림도 `&line`), D6(다른 탭에서 줄이 지워지거나 바뀌었으면 새 줄로 담음), D7(스웨덴어: 견본 링크 "Bara se en yta först?", 사본 "kopia av förfrågan", "Designa →", "Behövs ett mått …", "Förfrågan har bara standardval"), D8(개인의 주문서 제목 "For when" / "Till när").
- 견적에 답하는 쪽(가·다): `?answer=〈견적 번호〉&total=…&until=…`. 견적 번호 칸(꼴 검사), 합계와 유효일 줄 `#answer-total`, 네 답(승인 / 무엇을 빼고 승인 / 먼저 변경 요청 / 거절), 승인이면 동의 칸과 경고 `#answer-binding`, 이름·메일. 접수 양식 `answer`(index.html에 등록, 등록 테스트 있음). 보낸 뒤 화면에 답과 합계, 사본 내려받기(`sockel-answer-〈번호〉.txt`), "자동 메일은 없다"고 적음. 유효일이 지났으면 승인을 고를 수 없음. 주문 화면의 세 단계 둘째 줄이 "… on the page the quote links to, …"로.
- 자동 연계(다): 견적서의 끝 문단 `#how-to-answer`가 그 쪽의 링크. 내부 화면의 승인 양식 첫 칸 `#a-answer`에 접수의 `answerRecord`를 붙이면 승인 기록으로(합계가 기록과 다르면 거부, "빼고 승인"·변경·거절은 무엇을 할지 글로). AUTOMATION 25절, **조건 6 / 12**(11번).
- 잠재 고객(라): 353곳(+9: 스코네의 뮤지엄 숍 넷·도자 가게 둘·가게 셋. 대표 경로 확인 4, 미확인 5. Skissernas 숍은 보류). MARKETING 40차 절. Konstrundan 2027은 3-26 ~ 4-4(작업실 한 곳의 쪽, 공식 미확인).
- 운영(마): OPS 7-40 운송 중 파손과 화물 보험(운송사 책임 150 SEK/kg·8.33 SDR/kg, 건별 보험의 공개 값 다섯). 공개 자료 정리, 자문 아님.
- 벤치마크: Mybanner, Made in Ply(BENCHMARK 40차 절. 승인 화면은 보지 못함. 온라인에서 견적을 승인받는 곳은 찾지 못함).
- 테스트 116개(+4): 견적 번호와 답 링크 읽기, 답에서 승인 기록으로(합계·번호·종류·바뀐 견적), 견적서의 답 링크, 답 양식의 이름이 index.html에 등록됨.
- 화면 길이(같은 주문, 이 세션이 잼): 단체 1280 폭 2,954 px 그대로(스웨덴어 2,909), 390 폭 5,275 → 5,488(5,514). 넘침 0, 화면 오류 0.

내린 판단(DIRECTION 표에 13줄): 답은 넷 가운데 하나 / "빼고 승인"은 수정 견적을 부름 / 링크의 합계가 기록과 다르면 거부, 지난 견적은 승인 불가 / 조건 11을 채워진 것으로(결제는 청구서, 온라인 결제 없음) / 단추 글 / 줄 고치기는 같은 품목만 / 가게 탭은 무마감 그대로 / 비평에서 이번에 하지 않은 것 / "제안 치수 그대로"와 가게용 머리글·검색 쪽을 닫음 / 리서치 12곳 가운데 9곳만 / 건별 화물 보험을 운임 줄에(가정) / referensränta는 문안에 넣지 않음 / 휴대폰 주문 화면이 길어진 것을 받아들임.

### 검수 목록 (40차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼)
ORDER = `?order&items=riser.300.300.150.18.birch.domino*6~cube.400.400.400.18.birch.domino*2~podium.400.400.1000.18.birch.domino`
ANSWER = `?answer=SK-20261225-AB12-Q1&total=24750&until=2027-01-20`
1. ANSWER: 제목 "Answer the quote" / "Svara på offerten", 견적 번호 칸 `#answer-quote`에 SK-20261225-AB12-Q1, `#answer-total` "Quote total: 24 750 kr excl. VAT (30 937,50 kr incl. VAT). Valid until 2027-01-20." / "Offertens summa: 24 750 kr exkl. moms (30 937,50 kr inkl. moms). Giltig till 2027-01-20.". 답 넷(라디오, 미리 고른 것 없음): "Approve the quote and its drawings", "Approve, but leave something out", "Ask for a change first", "Decline, at no cost" / "Godkänn offerten och ritningarna", "Godkänn, men utan något", "Be om en ändring först", "Tacka nej, utan kostnad". 화면 높이 1280 폭 1,412 px(영어). 가로 넘침 0.
2. ANSWER에서 "Approve …"을 고르면: 동의 칸 "I have read the quote and its drawings, …", 경고 `#answer-binding` "An approval is an order: …" / "Ett godkännande är en beställning: …", 단추 `#answer-send`가 "Approve the quote" / "Godkänn offerten". 이름·메일을 적고 동의에 체크해 보내면 POST의 `form-name=answer`, `answerRecord`가 `{"schema":"sockel-answer/1","quote":"SK-20261225-AB12-Q1","answer":"approve",…,"totalExVatKr":24750,…}`. 보낸 뒤 `#answer-done` "Quote approved" / "Offerten är godkänd", `#answer-done-total`, `#answer-copy`로 `sockel-answer-SK-20261225-AB12-Q1.txt`가 받아짐.
3. ANSWER에서 "Approve, but leave something out" → 글 칸 "What to leave out"(필수), 단추 "Ask for the revised quote". "Decline, at no cost" → "Reason"(선택), 단추 "Decline the quote", 보낸 뒤 "Quote declined".
4. `?answer=SK-20261225-AB12-Q1&total=24750&until=2026-12-01`: "The quote was valid until 2026-12-01.", 첫 라디오(승인)가 비활성. `?answer`(번호 없음)에 hello를 적으면 칸이 유효하지 않음(브라우저의 꼴 검사), `#answer-total` 없음.
5. ORDER: 마지막 줄 아래 `#add-more` "Add another piece: Podium Bench Display cabinet Display table Display cube Display riser" / "Lägg till en möbel till: …"(링크 여섯, `?p=podium` 등).
6. ORDER: 합계 표 `#freight-row`에 단추 `#collect-instead` "Collect near Malmö instead: no freight" / "Hämta nära Malmö i stället: ingen frakt". 누르면 줄이 "Collection near Malmö 0 kr"가 되고 단추가 사라짐.
7. ORDER: 보내기 단추 "Send request for a quote" / "Skicka offertförfrågan". `#next-steps`의 둘째 "You approve the quote and the drawings on the page the quote links to, or say no at no cost." / "Ni godkänner offert och ritningar på sidan som offerten länkar till, eller tackar nej utan kostnad."
8. 390 폭 `?p=riser&w=300&d=300&h=150&t=18&f=birch`: 아래 줄 `.buybar`에 − 1 +(`#buybar-qty`, 단추 44 × 44 px). +를 두 번 누르면 3, 단추 "Add 3 to order" / "Lägg till 3 i beställningen"(단추 오른쪽 끝 x = 374, 넘침 0). 1280 폭에서는 그 묶음이 보이지 않음.
9. ORDER를 연 뒤 `?p=riser&w=300&d=300&h=150&t=18&f=birch&line=1`: `#update-line` 있음, `#add-instead` **없음**, 세트 단추(`.sets button`) 없음. `&h=200`으로 열면 `#add-instead` 있음. 거기서 품목 탭의 다른 품목을 누르면 `#update-line`이 없어지고 "Add to order". 품목 탭의 고른 단추에 `aria-pressed="true"`.
10. ORDER: 줄의 그림 `a.order-thumb`의 주소가 `…&line=1`로 끝남.
11. ORDER: "Latest delivery day, or delivery on an exact day"를 펴고 "The delivery must arrive on exactly that day"에 체크, 날짜는 비운 채 묶음의 제목을 눌러도 묶음이 접히지 않음.
12. ORDER`&lang=sv`: 견본 링크 "Bara se en yta först? Be om ett ytprov". ORDER`&buyer=private`에서 `#order-sheet`로 받은 파일의 날짜 묶음 제목이 "For when" / "Till när"("For whom and for when" 아님. 날짜를 하나 적어야 묶음이 나옴).
13. 코드로만 볼 수 있는 것(내부 화면): `npm test` 116개 통과, 그 가운데 "approves a record from an answer given on the site only when …", "puts the link to the answer page on the quote …", "finds each name the answer page posts in index.html". 견적서의 `<p id="how-to-answer">`. `?order&internal`에서 quoted 기록을 올리면 승인 양식의 첫 칸 `#a-answer`.
14. 화면 오류 0, 1280·390 폭과 두 언어에서 첫 화면·구성기·주문 화면·답 화면의 가로 넘침 0. 주문 화면 높이(ORDER): 영어 2,954 px(1280)·5,488 px(390), 스웨덴어 2,909·5,514.

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-40.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **6d62926**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-25 19:13:31 UTC(검수가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해(테스트 116개) 1280·390, 영어·스웨덴어로 본 검수 목록 **1 ~ 14 모두 있음**. 주문 화면 높이 넷이 목록과 같음, 가로 넘침 0, 화면 오류 0. 내려받기와 POST(가로챔)를 실제로 확인. 13번은 화면으로도 봄: 견적서의 답 링크 → 승인 → 내부 `#a-answer`에서 Ready, 합계를 바꾸면 거부. Netlify에 `answer` 양식이 등록돼 있다고 적음(접수 0). **이번 세션의 사이트 배포 횟수: 1**.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry. …". 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함(모두 41차로: 사이트 코드의 푸시는 한 세션에 한 번)**:
  - V1(높음, 이 세션이 만든 것). 구성기의 아래 줄 단추가 320 폭에서 20 px, 360 폭에서 50 ~ 59 px로 눌려 글이 잘림(수량 묶음 때문. 390 폭은 80 ~ 89 px로 읽힘) → 좁은 폭에서는 단추를 둘째 줄 전체 폭으로.
  - V2(중간, 이 세션). 링크에서 `until`을 지우거나 번호를 고치면 지난 견적도 승인이 보내짐. 기록에 유효일이 없어 내부 화면도 통과할 수 있음 → `markQuoted`가 유효일을 기록에 남기고 `applyQuoteReply`가 답의 날짜와 견줌.
  - V3(중간, 이 세션). "빼고 승인"에 적은 글이 "그대로 승인"으로 바꿔도 `answerRecord`와 보낸 뒤 화면에 남음 → 승인이면 글을 비움.
  - V4(중간, 이 세션). 줄을 고치다 품목 탭을 바꾸면 수량이 그 줄의 것(6)으로 남아 다른 품목이 여섯 담김 → 품목이 바뀌면 수량 1.
  - V5(낮음). 공백만 적은 이름·글은 안내 없이 보내지지 않음. V6(낮음). 띄어쓰기 없는 긴 글이 보낸 뒤 화면을 넘침(390 폭). V7(낮음). 링크의 `until=2027-99-99`, `total=0.001`을 그대로 보임. V8(낮음). 수령으로 바꾼 뒤와 답을 보낸 뒤 키보드 초점이 본문으로 감.
- 보지 않은 것(검수): 배포 주소의 실제 화면과 실제 접수·알림, 다른 브라우저·실제 휴대폰·낭독기, 개인 구매자의 답 링크(`&inc=1`), 승인 뒤의 내부 단계.

### YJ의 말 뒤에 더한 것 (12-25 21시쯤 UTC, 같은 세션)
YJ: "메인화면에 이미지도 적절한지 검토할 것. … 슬라이드로 포폴이나 렌더링, 레퍼런스 이미지 등을 자동 로테이션 … 이미지 출처는 당장은 목업 테스트이니 신경쓰지 말고 최적을 찾아나갈 것. 나머지는 계속 진행" (DIRECTION에 절을 더함).
- **검토**: 기존 `hero.jpg`는 소나무 합판의 벽 선반·책·쿠션·러그를 보임. Sockel의 품목은 오른쪽 아래의 상자 하나뿐이고 자작이 아님. 분위기는 좋으나 "무엇을 파는가"를 보여 주지 못함 → 대표 이미지로는 맞지 않고, 참고 사진 한 장으로는 쓸 만함.
- **바꾼 것**: 첫 화면 오른쪽이 슬라이드 다섯(`.hero-slides`). 렌더 넷은 새 쪽 `?scene=gallery|shop|bench|studio`에서 구성기와 같은 판으로 만들어 찍음(`public/slides/*.jpg`, 1400 × 1700, 58 ~ 80 kB). 장마다 설명 한 줄과 그 구성으로 가는 링크, 멈춤 단추, 점 다섯. 6초마다 넘어감.
- 검수의 결함 **V1 ~ V4를 닫음**: V1(380 폭 이하에서는 담기 단추가 둘째 줄 전체 폭: 320 폭에서 288 × 44 px), V2(기록이 견적의 유효일을 갖고, 그 뒤의 답은 승인이 되지 않음), V3(승인이면 글을 보내지 않음), V4(줄을 고치다 품목을 바꾸면 수량 1). V5 ~ V8은 41차.
- 테스트 116개(유효일 뒤의 답을 한 테스트에 더함).

#### 검수 목록 2 (슬라이드와 V1 ~ V4)
S1. `/`: 첫 화면 오른쪽(1280 폭: x 582 ~ 1280, 높이 830 px. 390 폭: 글 아래, 390 × 488 px)에 `.hero-slides`. 첫 장의 설명 "Three podiums, 800 to 1300 mm high. Render." / "Tre podier, 800 till 1300 mm höga. Rendering."와 링크 `#slide-link` "Design a podium →" / "Designa ett podium →"(주소 `?p=podium&w=400&d=400&h=1100&t=18&f=birch`).
S2. 6 ~ 7초 뒤 설명이 "Risers as steps on a table, cubes on the floor. Render."로 바뀜. `#slides-toggle`(aria-label "Stop the slides" / "Stoppa bildspelet")을 누르면 라벨이 "Play the slides" / "Spela bildspelet"이 되고 7초 뒤에도 같은 장.
S3. 점 다섯(`.hero-slides .dot`, 누르는 넓이 28 × 44 px, aria-label "Show slide 5 of 5"). 다섯째를 누르면 "Reference photo: plywood in a reading corner." / "Referensbild: plywood i en läshörna.", 링크 없음. 넷째는 "A table for models and a cabinet. Render.", 셋째는 "A bench and two podiums in black stain. Render.".
S4. `/slides/gallery.jpg`·`shop.jpg`·`bench.jpg`·`studio.jpg`·`reference.jpg`가 200으로 열림. `?scene=gallery`가 화면 오류 없이 3D 장면을 그림.
S5. 320 폭 `?p=riser&w=300&d=300&h=150&t=18&f=birch`: 아래 줄의 담기 단추가 둘째 줄에 288 × 44 px, 글 "Add to order"가 한 줄. 390 폭은 한 줄 그대로(89 × 46 px). 넘침 0.
S6. `?answer=SK-20261225-AB12-Q1&total=24750&until=2027-01-20`: "Approve, but leave something out"에 글을 적고 "Approve the quote and its drawings"로 바꿔 보내면 POST에 `message`가 없고 `answerRecord`의 `message`가 빈 글, 보낸 뒤 화면에 그 글이 없음.
S7. ORDER(위 목록의 것)를 연 뒤 `?p=riser&w=300&d=300&h=150&t=18&f=birch&line=1`: 수량 6. 품목 탭에서 Podium을 누르면 수량 1, 단추 "Add to order".
S8. 코드: `npm test` 116개, "approves a record from an answer …" 안에 유효일 뒤의 답("stopped being valid").
S9. 1280·390·320 폭, 두 언어에서 첫 화면의 가로 넘침 0, 화면 오류 0.

#### 검수 결과 2
(따로 띄운 둘째 검수 에이전트, sonnet. 전문은 `docs/research/verify-40b.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **43f421a**, state ready, 배포 2026-12-25 21:29:00 UTC(검수가 Netlify에서 읽음). 그 커밋을 새 폴더에 빌드해 본 S1 ~ S9 모두 있음(테스트 116개, 화면 오류 0, 첫 화면 가로 넘침 0). 배포 주소는 이번에는 열지 않음(로그인 뒤). **이번 세션의 사이트 배포 횟수: 2**(둘째는 YJ의 말로).
- 검수가 찾은 목록 밖의 것(41차로):
  - W1(중간). 슬라이드 링크에 키보드 초점이 있어도 마우스가 지나가면 다시 넘어감 → hover와 focus를 따로 셈.
  - W2(중간). 터치로 그림을 치면 넘김이 멈추는데 단추는 "Stop" 그대로 → 마우스일 때만 hover로 멈춤.
  - W3(중간). 그림이 늦게 오면 설명만 넘어가고 회색 판이 보임 → 다음 그림을 받은 뒤 넘김.
  - W4(중간, 눈으로 본 판단). 렌더의 나뭇결이 소나무처럼 굵어 "birch"와 어긋남. 390 폭에서 가구가 작게 보임. 참고 사진은 팔지 않는 벽 선반 → 결을 옅게, 카메라를 가까이, 사진은 설명을 보태거나 뺌.
  - W5(낮음). 390 × 844에서 설명·링크·단추가 첫 화면 아래 → 그림 높이를 줄임.
  - W6(중간, 구성기). 스웨덴어 "Lägg till i beställning" 단추가 381 ~ 390 폭에서 두세 줄이 되고 2 ~ 11 px 넘침 → 단추를 둘째 줄로 내리는 경계를 380에서 430 px쯤으로.

막힌 것(오류 문구)
- 리서치 열람 실패 1건: malmo.se의 뮤지엄 숍 쪽 "ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched."(다시 시도하지 않음). Riksbank 쪽은 도구가 앞 100,000자만 읽음. 규칙 위반으로 적힌 것 없음(외부 연락·개인 연락처 없음. 개인 이름 메일·휴대번호는 기록하지 않았다고 적음).
- 찾지 못함: 온라인에서 견적을 링크·서명으로 승인받는 주문 제작 업체, ÖSKG의 Konstrundan 2027 공식 날짜, Riksbank의 2027 상반기 referensränta 원문, 새 9곳 가운데 5곳의 대표 경로.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)". 사용자의 연결 하나가 로그인이 만료돼 빠져 있음(이 작업에는 쓰지 않음).
- 세션 중 셸 명령 한 번이 2분 제한으로 끊김(문서 한 줄을 뒤집어 읽으려던 명령. 다른 방법으로 읽음).

다음에 볼 것 (41차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). `git fetch` 뒤에 푸시를 시험할 것.
- 사이트, 먼저 할 것: 검수의 결함 **V5 ~ V8**(V1 ~ V4는 같은 세션에 닫음)과 둘째 검수의 **W1 ~ W6**(W6: 스웨덴어 담기 단추가 381 ~ 390 폭에서 넘침, W4: 렌더의 결이 자작답지 않음). **첫 화면 슬라이드를 걸어 볼 때마다 함께 봄**(YJ 지시: 구성·순서·문구, 더 나은 렌더나 사진). 그다음 비평 40에서 남은 것: PDF 청구의 "같은 메일" 한 칸과 PO·Peppol 접기(6위, 39차에서도 넘어옴 → **41차에 하거나 닫음**), 주문 전체의 "모두 무마감이면 … kr" 한 줄(7위), 휴대폰 주문 화면의 붙는 줄(2위), 날짜를 단추 셋으로·견본을 날짜 앞으로(39차 비평 1·3위, 두 번 넘어옴 → **41차에 하거나 닫음**).
- `?answer`: 견적서에 도면을 함께 싣기(지금은 답 쪽이 "견적과 도면을 앞에 두라"고만 함), 답의 종류별로 내부 화면이 다음 문서(수정 견적 Q2 초안)를 열기. 떠 있는 판에서 접수 양식 `answer`가 실제로 받아지는지는 YJ의 Netlify 화면에서만 보임.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(다섯째 바퀴). 걸을 때 opus 비평.
- 자동 연계: 인도 확인서에 파손 신고의 틀(세 번 넘어옴 → 41차에 하거나 닫음).
- 잠재 고객: 대학·학생(덴마크) 또는 미술·디자인·건축(스웨덴 전역). Konstrundan 2027을 ÖSKG에서, Annabell·Designtorget의 대표 경로. 1월 말 접촉 전: P-08의 개조 시기, P-44·P-50의 봄 날짜.
- 운영: Riksbank의 2027 상반기 referensränta 원문(1월 초), ALOS 25의 인도·위험 조문.

## 2026-12-25 12:52 UTC (39차)

출발점: 38차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git fetch` 뒤 `git push origin main` → "Everything up-to-date". fetch 전의 첫 시험은 작업 폴더가 세 세션 뒤처져 "hint: … integrate the remote changes"로 보였음: 38차가 적어 둔 그대로). 프로젝트 문서의 갱신 시각(12-25 07:45 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 2b7076c**(state ready, 배포 2026-12-25 07:28:36 UTC. Netlify에서 읽음): 저장소 main(28aacc1)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(105 → 112개). 메일 0통.

평가(38차, 합계 21): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **상업 갤러리 운영자**(다섯째 바퀴. 말뫼의 1인 갤러리, 유한회사, 부가세 별도, PDF 청구. 좌대 350 × 350 × 1100 넷, 500 × 500 × 900 둘, 낮은 받침 300 × 300 × 150 셋, 투명 오일 = 38,450 kr 부가세 별도·운임 전. 2027-04-10 개막 전의 정해진 날에 배송, 견본 먼저. 첫 화면 → 구성기 → 주문 화면 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어. **opus 비평**: 캡처 12장과 코드, 순위 8개·자를 목록 20개·스웨덴어 표. 전문은 `docs/design/critique-39.md`). 찾은 막힘과 고친 것:
1. **"정확히 그날"에 체크하고 날짜를 비우면 말없이 버려짐**(비평 1위. 요청이 `exactDeliveryDay=no`로 가고 값 줄에서도 빠짐. 24차부터) → 체크한 동안 날짜 칸 `#receive-by`가 필수, 접힌 날짜 묶음이 펴지고 `#exact-day-hint`가 경고로 바뀜("… The request cannot be sent with this box ticked and no day."). 날짜가 주말·공휴일이면 `#exact-day-off`("That day is a weekend or a public holiday. The quote says whether the carrier can deliver then."). 2027-04-10은 토요일.
2. **주문 줄을 3D에서 고치면 줄이 둘이 됨**(36차 비평 8위, 네 번 넘어옴) → 줄의 링크가 "Change in 3D"(`&line=N`), 구성기의 단추가 "Save the change to line N"(`#update-line`)과 "Add as a new line instead"(`#add-instead`). 줄의 표시·자리·수량은 남음(`replaceLine`).
3. **양식이 길고, 고르지 않을 것이 펼쳐져 있음**(5위) → "More choices"를 모든 폭에서 접고(무게·놓이는 방식·표준이 아닌 선택이 있으면 펴서 시작), 넘기는 묶음 `#handoff`를 단체에게도 접음. 조직 안내 한 줄과 privacy의 둘째 문장을 빼고 설명 글 다섯을 줄임. **같은 주문으로 잰 길이**(바꾸기 전 판 2b7076c를 따로 빌드): 단체 1280 폭 3,956 → 2,954 px(스웨덴어 3,860 → 2,909), 390 폭 5,701 → 5,321(5,676 → 5,367). 개인 1280 폭 3,607 → 2,653(3,490 → 2,601), 390 폭 5,199 → 5,060(5,140 → 5,093).
4. **갤러리 탭의 단추가 무마감에서 시작**(8위) → `f=birch`(투명 오일).
5. **어떻게 승인하는지 화면에 없음**(2위) → 세 단계의 둘째를 "… by replying to the quote, …"로(지금의 사실). 메일 없이 답하는 쪽(`?answer`)은 40차.
하지 않은 것(판단): 날짜를 단추 셋으로(1위의 나머지), 견본을 날짜 앞으로(3위), PDF 청구의 "같은 메일·같은 주소"(4위), 날짜 문장 하나로(6위), 담은 뒤 구성기에 머물기(7위), DXF 접기(C8: 받지 않음). 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 운임, 견본 값, 확정 날짜, 질문할 메일 주소.

바꾼 것
- 사이트(가): 위 1 ~ 5. **38차 검수의 결함 여섯을 닫음**: 2(두 답 `heaviestOn`·`accessDetails`가 보낸 뒤 화면 `#done-heaviest-on`·`#done-access-details`, 요청 사본, 주문 기록, 작업 지시서에), 3(승인일이 오늘부터 한 주 안이면 `#approve-by`가 경고가 되고 "That is within a week, and the quote and the drawings have to reach you first. …", 요청에 `tight`), 4(개인의 `#send-total`은 값 보기와 상관없이 "Total incl. VAT"), 5(수령 + 납작 포장이면 "handed over as labelled parts, wrapped"), 6(스웨덴어: 보낸 뒤 화면·주문서·링크 안내에서 du를 주어 없는 꼴로, 비평의 표 대부분을 반영. 견본의 이름, 시간의 이름 둘, 첫 화면 머리글, 견적서의 "Platt emballage"는 남김), 8(승인용 주문서에 "For whom and for when": 기관, 참조, 개막일, 받는 날).
- 자동 연계(다): 위의 두 답이 기록과 지시서까지. 견적서(배송)에 인도 조건 한 줄 `#delivery-terms`("Delivery terms: delivered free to that address (fritt levererat). …" / "Leveransvillkor: fritt levererat till den adressen. …"). AUTOMATION 24절.
- 잠재 고객(라): 344곳(+14: 스코네의 상업·사설 갤러리. Österlen 6, Malmö 2, Lund 2, Ystad·Helsingborg 1씩, Kristianstad 권역 2. 대표 경로 확인 6, 미확인 8). P-54·P-57 보충(메일은 여전히 미확인). MARKETING 39차 절.
- 운영(마): OPS 6-39 견적서의 인도 조건(köplagen 7·13 §, "fritt levererat", DAP/DDP, ALOS 05와 **ALOS 25**). 공개 자료 정리, 자문 아님.
- 벤치마크: Sora, Billebault Socles(BENCHMARK 39차 절. 구성기·결제 화면은 보지 못함).
- 테스트 112개(+7): 두 답이 기록에 실리고 읽힘, 지시서의 두 줄, 승인일 한 주, 배송 견적의 인도 조건, 줄 바꾸기, 수령 + 납작 포장의 글, 스웨덴어의 du.

내린 판단(DIRECTION 표에 16줄): 정해진 날은 날짜 필수 / 날짜 단추 셋은 40차 / 승인일 한 주 안이면 경고와 `tight`(한 주는 자리값) / "More choices"와 넘기는 묶음을 접음 / DXF 단추는 접지 않음 / 조직 안내 한 줄과 privacy 둘째 문장을 뺌 / 개인의 금액은 항상 부가세 포함 / 인도 조건은 "fritt levererat"로 고정(판매자 위험이 늘어 운송 보험을 운송 견적과 함께 물을 것) / 줄은 3D에서 고치면 바뀜 / 36차 비평 7위는 닫음(링크에 글을 싣지 않음) / 갤러리 단추는 투명 오일 / 승인은 "견적에 답장"이라고 적고 답하는 쪽은 40차 / 이번에 하지 않은 것 / ALOS 05만 들지 않음 / Galleri Cozmo는 보류하지 않음 / 리서치의 규칙 위반(검색 두 번)은 적고 씀.

### 검수 목록 (39차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 마지막 빌드에서 Chromium으로 잼)
ORDER = `?order&items=podium.350.350.1100.18.birch.domino*4~podium.500.500.900.18.birch.domino*2~riser.300.300.150.18.birch.domino*3`
1. ORDER: `details.more-choices`가 **1280 폭에서도 접혀** 있음(제목 "More choices: packing, edges, …" / "Fler val: montering, kanter, …"). 화면 높이: 단체 영어 2,954 px(1280)·5,321 px(390), 스웨덴어 2,909·5,367. ORDER`&buyer=private`: 2,653·5,060 / 2,601·5,093. 가로 넘침 0.
2. ORDER: `#handoff`가 접힌 `details`, 제목 "Is someone else placing the order?" / "Är det någon annan som beställer?". 펴면 단추 "Copy link to this order". "Who is ordering?"의 단추 아래에 조직 안내 글이 없음. 보내기 단추 아래 첫 줄은 "We use these details only to handle this order." 한 문장.
3. ORDER: "Latest delivery day, or delivery on an exact day"를 펴고 "The delivery must arrive on exactly that day"에 체크, 날짜는 비움 → `#exact-day-hint`가 경고 상자(`class="warn"`)로 "… The request cannot be sent with this box ticked and no day." / "… Förfrågan kan inte skickas med rutan ikryssad utan dag.", `#receive-by`에 `required`, 보내기가 막힘.
4. 3에서 날짜 2027-04-10(토요일) → `#exact-day-off` "That day is a weekend or a public holiday. The quote says whether the carrier can deliver then." / "Den dagen är en helg eller helgdag. Offerten anger om transportören kan leverera då.". 2027-04-09면 없음.
5. ORDER: 체크 없이 `#receive-by`에 오늘 + 39일 → `#approve-by`가 경고 상자이고 끝에 "That is within a week, and the quote and the drawings have to reach you first. The quote says whether the date can be kept." / "Det är inom en vecka, och offerten och ritningarna måste hinna fram först. …". 2027-04-09면 회색 작은 글.
6. ORDER: "Collection near Malmö (no freight)" + (More choices를 펴고) "Flat-packed" → 수령 설명에 "handed over as labelled parts, wrapped" / "som märkta delar, inplastade". "assembled and wrapped"는 없음.
7. ORDER`&buyer=private`: 합계 위의 "excl. VAT" 단추를 눌러도 `#send-total`은 "Total incl. VAT: 48 063 kr. …" / "Totalt inkl. moms: 48 063 kr. …".
8. ORDER: Company "Galleri Exempel AB", reference "PO-77", 개막일 2027-04-10, 받는 날 2027-04-09 → `#order-sheet` 단추로 받은 파일에 "For whom and for when", "Ordered for: Galleri Exempel AB", "Reference or PO number: PO-77", 두 날짜 / "För vem och till när", "Beställs för:", "Referens eller inköpsordernummer:". 단추 아래 설명은 "One file to print or save as PDF, with the prices, the drawings, the terms and the dates you filled in: …".
9. ORDER: `#access-choices`의 둘째 단추(실내, 1층) → `#access-details`에 글, More choices의 무게 60과 `#heaviest-on`에 글, 필수 칸을 채워 보냄 → POST의 `orderRecord`(JSON)의 `choices`에 `heaviestOn`·`accessDetails`, `jobSheet`에 "- WAY IN as described by the customer: …"와 "- Heavy objects stand on (customer's words): …". 보낸 뒤 화면 `#done-heaviest-on` "It stands on: …" / "Det ska stå på: …", `#done-access-details` "Where the pieces go and the way in: …" / "Var möblerna ska stå och vägen in: …". 요청 사본 내려받기에도 두 줄.
10. ORDER: `#next-steps`의 둘째 "You approve the quote and the drawings by replying to the quote, or say no at no cost." / "Ni godkänner offert och ritningar genom att svara på offerten, eller tackar nej utan kostnad."
11. `?order&items=podium.350.350.1100.18.birch.domino*4*G-1~riser.300.300.150.18.birch.domino*3`: 줄의 링크가 "Change in 3D" / "Ändra i 3D", 주소 끝이 `&line=1`. 그 구성기에서 `#update-line` "Save the change to line 1" / "Spara ändringen på rad 1", `#add-instead` "Add as a new line instead" / "Lägg till som ny rad i stället"(390 폭의 아래 줄 단추도 같은 글). 이어서 `?p=podium&w=350&d=350&h=1000&t=18&f=birch&line=1`을 열어 그 단추를 누르면 `?order`로 돌아와 줄은 그대로 둘, 첫 줄이 350 × 350 × 1000, 표시 G-1과 수량 4가 남음. `&line=9`면 "Add to order".
12. 첫 화면 `?`: "Who is it for?"의 Galleries 탭 `#galleries a.cta`의 주소가 `?p=podium&w=400&d=400&h=1000&t=18&f=birch`.
13. 스웨덴어 보낸 뒤 화면(9를 `&lang=sv`로): "Referensnummer: SK-…", "Förfrågan", "Valen", 단계의 글에 du·din·dig 없음.
14. 코드로만 볼 수 있는 것(내부 화면의 견적서): `npm test` 112개 통과, 그 가운데 "states the delivery terms on a delivered quote and not on a collected one". 견적서의 `<li id="delivery-terms">`.
15. 화면 오류 0, 1280·390 폭과 두 언어에서 첫 화면·구성기·주문 화면·보낸 뒤 화면의 가로 넘침 0.

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-39.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **98603ec**(이 세션의 사이트 커밋과 같음), state ready, 배포 2026-12-25 13:17:00 UTC(Netlify에서 읽음. 이 세션도 한 번 더 읽어 같은 배포 6b2e6cc…임을 확인). 그 커밋을 새 폴더에 빌드해(테스트 112개) 1280·390, 영어·스웨덴어로 본 검수 목록 **1 ~ 15 모두 있음**(14는 테스트와 코드로만). 화면 높이 여덟 값이 목록과 같음, 가로 넘침 0, 정상 흐름의 화면 오류 0. 내려받기와 POST(가로챔)를 실제로 확인. **이번 세션의 사이트 배포 횟수: 1**.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … permission request … was not answered in time". 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 목록 밖의 결함(모두 40차로: 사이트 코드의 푸시는 한 세션에 한 번)**:
  - D1(중간, 이 세션이 만든 것). "정확히 그날"에 체크하고 날짜를 비운 채 날짜 묶음을 **접으면** 보내기가 경고 없이 막힘(필수 칸이 접힌 묶음 안에 있음) → 체크한 동안에는 묶음을 접지 못하게 하거나 보낼 때 펴서 칸에 초점.
  - D2(중간, 이 세션). 줄을 고치는 중에 품목 탭을 바꿔도 단추가 "Save the change to line 1"이고 누르면 포디움 줄이 벤치로 덮임 → 품목이 바뀌면 단추를 "Add to order"로 돌리거나 글에 품목 이름을.
  - D3(중간, 이 세션). 고치는 중의 세트 단추는 줄을 바꾸지 않고 더함 → 고치는 중에는 세트 단추를 숨김.
  - D4(중간, 이 세션). 표시 없는 줄을 열고 바로 "Add as a new line instead"를 누르면 새 줄 없이 수량만 3 → 6(같은 구성은 합쳐지는 `addToOrder`의 규칙) → 그 단추는 구성이 바뀐 뒤에만 보이게.
  - D5(낮음). 줄의 그림은 `&line` 없이 열려 예전처럼 줄이 둘이 됨 → 그림의 링크에도 `&line`.
  - D6(낮음). 다른 탭에서 줄을 지운 뒤 저장하면 말없이 버려짐.
  - D7(낮음). 스웨덴어 du가 남은 곳: 단체 화면의 견본 링크("Vill du bara se en yta först?"), 단체의 요청 사본("kopia av din förfrågan"), 개인의 고지(개인은 du가 맞음).
  - D8(낮음). 개인의 주문서에서 "For whom and for when" 아래에 날짜만 있음 → 개인이면 제목을 "For when"으로.
- 보지 않은 것(검수): 배포 주소의 실제 화면과 실제 접수, 내부 화면, 다른 브라우저·실제 휴대폰, 인쇄 모양.

막힌 것(오류 문구)
- 리서치 열람 실패 16건(전문은 `docs/research/prospects-skane-galleries-benchmark-39.md` 끝): skanekonst.se·konstkalendern.se·galleri1.eu "ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched.", osterlen.se의 여름 안내·kristianstadsbladet.se·ystadsallehanda.se·skr.se의 ALOS 05 파일·icc.se "failed at its site (client_error), and nothing of the page was retrieved.", inkop-112.atspace.com "REDIRECT DETECTED … Status: 302 Found". 리서치 담당이 셸에서 riksdagen.se를 한 번 받으려다 막힘: "curl: (56) CONNECT tunnel failed, response 403"(우회하지 않음). 규칙 위반으로 스스로 적은 것: 기존 행 둘(Gustus, Galleri Fågel)에 검색을 두 번씩(지시는 한 번). 외부 연락·개인 연락처 없음, 쪽 안의 링크는 열지 않음.
- 찾지 못함: Gustus·Galleri Fågel·Loyal의 대표 메일, 새 14곳 가운데 8곳의 대표 경로, 2027년 Konstrundan 날짜, ALOS 25의 위험 이전 조문, 벤치마크 두 곳의 구성기·결제 화면.
- Unsplash 연결 실패(쓰지 않는 도구): "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)".
- 배포 주소 열람 실패(검수의 한 번): "PROVENANCE_REQUIRED … permission request … was not answered in time".

다음에 볼 것 (40차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). 다르면 보고 맨 위에. 작업 폴더가 뒤처져 있을 수 있으니 `git fetch` 뒤에 푸시를 시험할 것.
- 사이트, 먼저 할 것: **견적에 답하는 쪽 `?answer`**(비평 39의 2위: 승인 / 선택을 빼고 승인 / 거절. 조건 "승인"을 채우는 유일한 길. `?sample`과 같은 꼴, 접수 양식에 등록할 것). 그다음 날짜를 단추 셋 + 칸 하나로(1위의 표), 견본을 날짜 앞으로(3위. 수령이면 견본 받을 주소가 없음), PDF 청구의 "같은 메일·같은 주소"(4위: 청구 주소를 아무도 묻지 않음), 날짜 문장 하나로(6위), 담은 뒤 구성기에 머물기(7위). **그 전에 39차 검수의 결함 D1 ~ D5·D7·D8**(위 검수 결과. D1 ~ D4는 39차가 만든 것).
- 세 번 넘어온 것: 주문 줄의 "제안 치수 그대로" 표시, 가게용 첫 화면 머리글과 검색 쪽 시안 → **40차에 하거나 닫는 판단**.
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(다섯째 바퀴). 걸을 때 opus 비평.
- 자동 연계: `?answer`의 답을 승인 기록(`markApproved`)과 잇기, 인도 확인서에 파손 신고의 틀(주문 번호 + 줄 + 겉포장 사진).
- 잠재 고객: 대학·학생(덴마크) 또는 가게·진열(스코네의 박물관 숍). Galleri1·Cozmo의 대표 경로, 2027 Konstrundan 날짜. 1월 말 접촉 전: P-08의 개조 시기, P-44·P-50의 봄 날짜.
- 운영: 2027년 기준금리를 Riksbank에서(1월 초), ALOS 25의 인도·위험 조문 원문, OPS 7번(보험 문항에 운송 보험).
- 리서치를 맡길 때: "쪽 안의 링크를 열지 않는다"는 이번에 지켜짐(지시문에 따로 적은 효과). "행마다 검색 한 번"은 풀어도 됨(찾지 못해 두 번 한 것).

## 2026-12-25 06:52 UTC (38차)

출발점: 37차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git fetch` 뒤 `git push origin main` → "Everything up-to-date". fetch 전의 첫 시험은 작업 폴더가 한 세션 뒤처져 non-fast-forward로 보였음). 프로젝트 문서의 갱신 시각(12-25 01:29 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 d34f502**(state ready, 배포 2026-12-25 01:15:48 UTC. Netlify에서 읽음): 저장소 main(fc05a4e)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(98 → 104개). 메일 0통.

평가(37차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(다섯째 바퀴. 직장의 1280 폭, 가끔 390. 포디움 400 × 400 × 1000 여섯, 벤치 1500 × 400 × 450 둘, 전시 테이블 1800 × 900 × 750 하나, 투명 오일, 전시장으로 배송. 알고 싶은 것: 관장에게 올릴 구매 요청의 합계, 개막에 맞는 날짜, 반입, Peppol 청구와 참조, 도면, 하중. 첫 화면 → 구성기 → 주문 화면 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어. **opus 비평**: 캡처 8장과 코드, 순위 8개와 스웨덴어 표. 전문은 `docs/design/critique-38.md`). 찾은 막힘과 고친 것:
1. **개막일만 적으면 화면이 "5주 전까지 승인"이라고 답하는데 그날은 가구가 목공소를 떠나는 날**(비평 1위, 전시를 놓칠 수 있는 유일한 실수) → 배송이고 개막일만 있으면 경고 `#opening-only`("This counts to the day the pieces leave the workshop. … Fill in the latest day you can receive the pieces …")가 나오고 접힌 "받을 수 있는 마지막 날" 묶음이 펴짐. 승인 줄(`#approve-by`)은 배송이면 "must be approved before 〈날짜〉. How many days before depends on the delivery time, which the quote gives." 배송에서 필요한 날이 오늘 + 5주와 같은 날이면 "빠듯함"(화면의 경고와 요청의 `manualReasons`에 `tight`).
2. **관장에게 올릴 한 장이 접혀 있고, 값이 따로 붙는 선택이 합계에 보이지 않음**(2위) → 주문서 단추 `#order-sheet` "Order sheet for approval (with drawings)"를 내려받기의 맨 앞으로(인쇄·DXF는 그 아래, SVG만 접힘). 반입·정해진 날·급행·납작 포장·모서리·맞춤·케이블·발·견본을 고르면 합계의 운임 줄 아래 `#also-row` "Also priced in the quote: carrying in, …"가 화면과 주문서에 나옴.
3. **지자체에 "PDF by email"이 기본이고, Peppol을 고르면 ID를 몰라 보내지 못함**(3위) → 단추 위에 `#public-hint` "Municipality, region or state authority? Choose E-invoice (Peppol): a PDF is normally not accepted." Peppol ID는 **비워도 보낼 수 있음**(접수에는 "Peppol ID missing: ask for it in the quote"). 조직번호 열 자리를 적으면 `#peppol-fill` "Use 0007:〈번호〉 …" 단추가 채워 줌. Peppol일 때 참조 칸의 안내가 공공 구매자용으로 바뀜.
4. **무게 한 칸이 가구 아홉 점 가운데 어느 것인지 묻지 않고, 벤치가 시험 전이라는 말이 주문 화면에 없음**(4위) → 무게를 적으면 `#heaviest-on` "Which piece does it stand on?", 왼쪽 무게 줄 아래에 항상 보이는 `#load-line` "Not load tested yet, benches included. … The answer can be no." 수치는 넣지 않음.
5. **반입이 어디까지인지 묻지 않고 계단·승강기만 메모로 보냄**(5위) → 반입을 고르면 바로 아래 `#access-details` "Where should the pieces end up, and what is the narrowest way in?"(안내에 가장 큰 가구의 치수). 받는 시간 칸의 안내에 "받는 사람이 다르면 이름과 전화".
6. **"View in 3D"에 다녀오면 메모와 무게가 말없이 사라짐**(6위) → 메모·무게·올려 둘 가구·반입 길을 탭에 남김(`sessionStorage`의 `sockel-order-draft-v1`, 보낸 뒤 지움). 이름·메일·전화·주소는 여전히 남기지 않음(36차 판단 유지).
7. **첫 화면의 기관 절차가 청구(5) → 제작(6) 순서라 선금처럼 읽힘**(7위) → 둘을 바꾸고 "Delivery is to the street door or loading dock; carrying in can be added."
8. **날짜 띠가 "오늘 승인하면"에서 출발**(8위) → `#ready-strip` "About 5 weeks from the day you approve the drawings, plus delivery. Not before 〈날짜〉, even if you could approve today (〈오늘〉). First comes the quote with the drawings."
9. 스웨덴어: 단체가 보는 글에 du와 ni가 섞임(37차 검수 6, 비평의 표) → 단체가 보는 글은 ni 또는 주어 없는 말로, du는 개인만 보는 글에만. 고친 열쇠 스물 남짓(아래 검수 목록 14). 어색한 말 다섯("Var ska möblerna lämnas?", "Inbärning, markplan", "Pappersfaktura per post", "Snabbare om möjligt", "Fler val: montering, … belastning … ytprov").
하지 않은 것(판단): 무게를 가구마다 따로 받기, 날짜 띠에 개막일을 되풀이하기(8위의 끝), 보낸 뒤 화면의 "Dina val" 몇 곳(개인도 보는 글), 37차 비평 7위(개인의 양식 순서), 36차 비평 7·8위. 사이트로 풀 수 없는 막힘(그대로): 하중 수치, 운임, 지급 일수, 확정 날짜, 질문할 메일 주소.

바꾼 것
- 사이트(가): 위 1 ~ 9. **37차 검수의 결함 열하나 가운데 일곱을 닫음**: 2(주소의 `buyer`를 읽은 뒤 지움: 단체로 바꾸고 새로고침해도 단체), 6(스웨덴어), 8(부가세 포함 단가가 .50으로 끝나면 öre까지: "5 312,50 kr" × 2 = "10 625 kr"), 9(개인에게 "Your name", 단추는 "Delivery" / "Collection near Malmö (no freight)"), 10(고지의 "Prices on this page" → "Prices are shown"), 11(개인의 Terms에 "after you have received the pieces"), 1의 절반(질문 창구가 없다는 것과 메모로 묻는 길을 보내기 아래 `#questions-line`에 적음. 메일 주소 자체는 YJ의 값). 남긴 것: 3·4(YJ·운송사의 값), 5(제안 치수 표시), 7(띠와 휴업 달력). 보낸 뒤 화면에 **"When the delivery arrives"** 세 줄(`#done-arrival`, 배송일 때만. 요청 사본에도). 구성기의 마감 안내에 "Lacquer is not offered either." 주문 화면의 길이(이 고객의 주문, 단체): 1280 폭 3,809 → **3,956 px**, 390 폭 5,303 → **5,655 px**로 **길어짐**(새 줄과 칸 때문. 처음에 적은 3,607 / 5,153은 같은 탭에 남은 개인 화면을 잰 값이었고 검수가 바로잡음).
- 자동 연계(다): 내부 화면에서 **개인 주문의 견적은 판매자 정보(site.ts의 seller 다섯 값)가 없으면 만들지 않음**(`quoteMissing`의 넷째 인자. 단체 견적은 전처럼 견본 표시로 나옴). 반입 길·올려 둘 가구·Peppol ID 없음이 접수 양식에 실려 견적 전에 되묻는 일이 줄어듦(측정값 없음). 조건 5 / 12, 개입 측정값 26회 그대로. AUTOMATION 23절.
- 서비스·품목(나): 고를 수 있는 것 25 / 31 그대로(Peppol ID를 비울 수 있게 된 것은 선택 사양이 아니라 입력의 opt-out), 품목 6종 그대로. 래커는 제공하지 않는다고 적음(판단). PLAN 9절 38차.
- 잠재 고객·광고(라): 315 → **330곳**(스코네의 시립·협회 전시장 15: Klippan, Åstorp, Båstad, Örkelljunga, Hässleholm, Staffanstorp, Ängelholm, Bromölla, Osby, Höör, Svedala, Simrishamn, Limhamn, Sjöbo, Bjuv. 좌대 보유는 모두 미확인, 적합도·담당은 추정). 기존 행의 대표 경로 일곱을 메움(P-04, 58, 66, 71, 72, 202, 225). 1차 후보 열 곳의 2027 봄 날짜를 다시 봄: 일곱 곳 확인, **Lunds konsthall(P-08)은 개조 글이 검색됨(열람 실패)**: 접촉 전 확인. MARKETING 38차 절.
- 운영(마): OPS 6번 아래에 **배송이 파손돼 왔을 때 받는 사람이 할 일과 기한**(NSAB 2015 §27: 보이는 것은 즉시, 숨은 것은 7일. 1974:610에는 7일이 없음. 소비자는 받을 때 위험 이전, 사업자는 인도 조건이 없으면 운송사에 넘길 때일 수 있음 → **견적서에 인도 조건을 적어야 함**). 공개 자료 정리이며 자문 아님.
- 벤치마크: Bänkskivor Online(SE), form.bar(DE). 구성기 화면은 둘 다 보지 못함. BENCHMARK 38차 절.

내린 판단(DIRECTION 표에 13줄): 주문서 단추를 맨 앞(DXF는 묶음 밖 유지) / 값이 따로 붙는 선택을 합계 아래 한 줄로 / Peppol ID는 비워도 보냄, 공공 구매자 안내, 0007 채우기 / 개막일만 적은 배송에 경고, 같은 날은 빠듯함 / 메모·무게·반입 길만 탭에 남김 / 질문 창구가 없음을 그대로 적음 / 스웨덴어 호칭의 규칙 / 개인 견적은 판매자 정보 없이는 만들지 않음 / 도착 안내에 "3일"을 쓰지 않음 / 래커 없음 / 인도·수령 단추의 말을 주어 없이 / 미룬 것 / 1차 후보에 Klippan·Båstad를 더하고 Lund는 확인 뒤.

37차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(38차 작성)". 유지 일곱, 수정 둘(주소의 `buyer`, 금액 줄의 말), 다시 미룸 하나.

보낸 메일: 없음.

가정·자리값으로 남긴 것: 새 문안 전부(영어는 비평의 문안을 세션이 고침, 스웨덴어는 비평과 세션의 글, 원어민 검토 없음). "PDF is normally not accepted"는 OPS 3번의 정리(lag 2018:1277)에 기댄 말이며 기관마다의 실제 요구는 미확인. "Carriers want to hear within 7 days"는 NSAB 2015 §27과 DHL·Schenker 안내의 요약(운송사를 정하기 전). 도착 안내가 법률 문구로 충분한지는 검토 없음.

보지 못한 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기, Chromium 밖의 브라우저, 실제 휴대폰, 스웨덴어 원어민 검토, 리서치의 원문 대조(WebFetch 요약), 고친 뒤의 화면에 대한 둘째 비평, 내부 화면에서 개인 견적이 막히는 것(테스트로만 확인). **리서치 담당이 규칙을 어김**: 벤치마크 담당이 검색 결과가 아닌 쪽 안의 링크 10건을 열었다고 스스로 적음(bankskivoronline.se 5, form.bar 4, exhibitionplinths.co.uk 1. 외부 연락·양식 제출·개인 연락처 없음). 잠재 고객 담당은 eslov.se에서 도구가 plus.eslov.se로 이동을 시도했다고 적음(내용 받지 못함).

### 검수 목록 (38차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 마지막 CSS 뒤의 빌드에서 Chromium으로 잰 것. 주문 화면의 주소 A = `/?order&items=podium.400.400.1000.18.clear.domino*6~bench.1500.400.450.24.clear.domino*2~table.1800.900.750.18.clear.domino*1`, B = `/?order&items=podium.300.300.900.18.raw.domino*2~riser.300.300.100.18.raw.domino*1&buyer=private`)
1. A: 내려받기의 첫 단추가 `#order-sheet` "Order sheet for approval (with drawings)"("Beställningsblad för godkännande (med ritningar)"). 1280: 306 × 39, y 약 1,975. 390: y 약 2,319. 누르면 `sockel-order-sheet.html`이 받아짐. 그 아래 "Print or save as PDF", `#order-dxf` "All drawings for CAD (DXF)", 접힌 묶음의 제목 "More files: drawings as SVG"("Fler filer: ritningar som SVG").
2. A: 표준 선택에서는 `#also-row`가 없음. "Carried indoors, ground floor"를 누르면 합계의 운임 줄 아래 `#also-row` "Also priced in the quote" / "carrying in"("Prissätts också i offerten" / "inbärning"). 1280: 420 × 30, y 약 1,459. 그 상태에서 받은 주문서에도 같은 줄.
3. A: `#ready-strip` "About 5 weeks from the day you approve the drawings, plus delivery. Not before 〈오늘 + 5주〉, even if you could approve today (〈오늘〉). First comes the quote with the drawings."("Cirka 5 veckor från den dag ritningarna godkänns, plus leverans. Inte före den …"). 수령을 고르면 ", plus delivery"가 없음.
4. A: `#load-line` "Not load tested yet, benches included. Tell us the heaviest object under More choices and the quote answers. The answer can be no."("Inte belastningsprovat än, det gäller även bänkarna. …"). 1280: y 약 1,659. 390에서도 보임.
5. A, "Company or organisation": 청구 단추 위 `#public-hint` "Municipality, region or state authority? Choose E-invoice (Peppol): a PDF is normally not accepted."("Kommun, region eller statlig myndighet? Välj E-faktura (Peppol): PDF godtas normalt inte."). `#invoice-peppol`을 누르면 `#invoice-to`에 `required`가 없고 이름 옆에 "optional", `#invoice-hint`에 "Don't know it? Leave this empty: the quote asks for it …", `#reference-hint`가 "Public buyers usually need a reference code on the invoice …". `#org-number`에 `212000-1124`를 적으면 `#peppol-fill` "Use 0007:2120001124 (check with your finance office if you use a GLN)"가 나오고, 누르면 `#invoice-to`가 `0007:2120001124`가 되고 단추는 사라짐. Peppol ID를 비운 채 보내면 POST의 `invoiceTo`가 "Peppol ID missing: ask for it in the quote".
6. A, 배송: 반입 단추의 둘째·셋째를 누르면 `#access-details`(이름 "Where should the pieces end up, and what is the narrowest way in?", "Var ska möblerna stå, och hur ser vägen in ut?")가 나오고 안내가 "… Your largest piece is 1800 × 900 mm, 750 mm high."로 끝남. 첫째("To the street door (standard)")에서는 없음. 적은 글이 POST의 `accessDetails`.
7. A, 배송: 개막일(`input[name=deadline]`)만 적으면 `#opening-only` 경고 "This counts to the day the pieces leave the workshop. …"("Det här räknas till dagen då möblerna lämnar verkstaden. …")가 나오고 `details.date-more`가 펴짐. 받을 수 있는 마지막 날을 적거나 수령을 고르면 경고가 없음. 개막일이 오늘 + 10주면 `#approve-by` "With about 5 weeks of production, the drawings must be approved before 〈날짜〉. How many days before depends on the delivery time, which the quote gives."(수령이면 "… need your approval by 〈날짜〉 at the latest."). 개막일이 정확히 오늘 + 35일이면 "That is sooner than our usual 5 weeks. …" 경고도 나옴(수령이면 나오지 않음).
8. A: "More choices" 안의 무게 칸에 120을 적으면 `#heaviest-on` "Which piece does it stand on?"("Vilken möbel ska det stå på?")가 나옴. 적은 글이 POST의 `heaviestOn`.
9. A: 메모·무게·`#heaviest-on`·`#access-details`를 적고 구성기(`/?p=podium&w=400&d=400&h=1000&t=18&f=clear`)에 갔다가 `/?order`로 돌아오면 넷이 그대로, 이름·메일 칸은 빔. 보낸 뒤 `sessionStorage`의 `sockel-order-draft-v1`이 없음.
10. A: 보내기 단추 아래 개인정보 줄 다음에 `#questions-line` "A question before you send? Write it under Notes and send the request: … There is no e-mail address or phone number for questions yet: they come with the seller's details in the quote."("En fråga före förfrågan? …").
11. B: 열린 뒤 주소에 `buyer`가 없음(`/?order`), "Private"가 눌려 있음. 새로고침해도 Private. "Company or organisation"을 누르고 새로고침하면 Company. Private에서: 단가 "5 312,50 kr"와 "2 312,50 kr", 첫 줄의 값 "10 625 kr". 이름 칸이 "Your name"("Ditt namn"). 인도 단추가 "Delivery" / "Collection near Malmö (no freight)"("Leverans" / "Hämtning nära Malmö (ingen frakt)"). 수령을 고르면 `#send-total`이 "… No freight: collection near Malmö."("Ingen frakt: hämtning nära Malmö."). "Terms" 묶음의 첫 줄이 "Payment: after you have received the pieces, by bank transfer …".
12. A, 배송으로 보낸 뒤 화면: `#done-arrival` 제목 "When the delivery arrives"("När leveransen kommer")와 세 줄("Check the pallet before you sign. …" / "Damage found after unpacking: tell us as soon as you can … Carriers want to hear within 7 days." / "Your statutory rights to complain about faults are not affected by this."). 1280: 632 × 약 170. 390: 350 × 약 266(sv 314). 요청 사본(.txt)에도 같은 제목과 세 줄. 수령으로 보내면 없음.
13. `/`(1280): "How ordering works for institutions"의 다섯째가 "Production and delivery"(글 끝 "Delivery is to the street door or loading dock; carrying in can be added."), 여섯째가 "Invoice"("Tillverkning och leverans" → "Faktura"). 구성기(`/?p=podium&w=400&d=400&h=1000&t=18&f=clear`)의 마감 안내에 "Lacquer is not offered either."("Lackering erbjuds inte heller.").
14. A`&lang=sv`: 머리 위 작은 글 "Beställning", 반입 제목 "Var ska möblerna lämnas?", 단추 "Inbärning, markplan"·"Inbärning via trappa eller hiss", 청구 단추 "Pappersfaktura per post", 날짜 제목 "När behövs möblerna?", 단추 "Snabbare om möjligt", 묶음 제목 "Fler val: montering, kanter, kabelöppning, fötter, belastning, matchning, ytprov", 보내기 위 "Förfrågan är inte bindande. Så här går det till:", 아래 "… Inget byggs innan ritningarna är godkända." 화면에 "du kan fortfarande"가 없음.
15. 길이와 넘침: A(단체, 영어, 새 탭)의 문서 높이 1280: 약 3,956 px(37차의 판 3,809), 390: 약 5,655 px(5,303). 스웨덴어 3,860 / 5,630. (처음 올린 목록의 3,607 / 5,153은 틀린 값: 검수 결과 참조.) 1280·390, 영어·스웨덴어의 첫 화면·구성기·A·B·보낸 뒤 화면에서 가로 넘침 0, 화면 오류 0. 테스트 104개(`npm test`. 검수 뒤의 둘째 푸시에서 105개).
16. (둘째 푸시) 빌드한 `index.html`의 숨은 `order` 양식에 `name="accessDetails"`와 `name="heaviestOn"`이 있음. A의 `#handoff` 안내가 "Not in the link: contact details, address, receiving hours, the way in, notes, …"("… mottagningstider, vägen in, meddelande …").
(로컬 빌드에서는 POST를 가로채 200으로 답하게 함. 날짜는 검수하는 날을 기준으로 계산. 내부 화면의 개인 견적 막힘은 테스트 "makes no quote for a private buyer while the seller details are missing"으로만 봄.)

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-38.md`)
- **첫 검수의 판정: 일부만.** 떠 있는 commit_ref **805c57c**(첫 푸시와 같음), state ready, 배포 2026-12-25 07:14:41 UTC(첫 조회는 d34f502, 2분 뒤 805c57c). 그 커밋을 새 폴더에 빌드해(테스트 104개) 1280·390, 영어·스웨덴어로 본 검수 목록: **1 ~ 14 있음, 15는 수치가 틀림**: 단체 화면은 짧아지지 않고 3,809 → 3,956 px(1280), 5,303 → 5,655 px(390)로 길어졌음. 이 세션이 적은 3,607 / 5,153은 개인 화면의 값(같은 탭에서 개인으로 본 뒤에 잼). 넘침 0, 화면 오류 0. 내려받기와 POST(가로챔)를 실제로 확인.
- 배포 주소 열람은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry…" 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 결함과 처리**:
  - 1(심각, 이 세션이 만든 것). 새 칸 `accessDetails`·`heaviestOn`이 `index.html`의 숨은 `order` 양식에 등록돼 있지 않아 실제 접수에서는 사라짐(Netlify의 등록 필드를 API로 확인) → **고쳐서 둘째 푸시**: 두 이름을 양식에 더하고, 보내는 이름이 모두 등록돼 있는지 보는 테스트를 더함(105개).
  - 7(낮음). 링크에 실리지 않는 것의 안내에 반입 길이 빠짐 → 둘째 푸시에 넣음.
  - 2(중간). 보낸 뒤 화면·사본·작업 지시서에 두 답이 없음 → 39차(주문 기록에 싣는 일과 함께).
  - 3(중간). 개막일과 받는 날이 모두 오늘 + 36일이면 "내일 전에 승인"이 나오는데 경고가 없음 → 39차(견적이 오는 데 걸리는 날은 YJ의 값. 그 전에는 "견적이 먼저 와야 함"을 승인 줄에 붙이는 쪽).
  - 4(중간, 21차부터). 개인이 "excl. VAT"를 고르면 고지는 "incl. 25% VAT", 금액 줄은 "Subtotal excl. VAT" → 39차(개인에게는 금액 줄을 항상 부가세 포함으로).
  - 5(중간). 수령 + 납작 포장에서 "handed over assembled"와 "you screw them together"가 함께 보임 → 39차.
  - 6(낮음). 스웨덴어 단체 화면에 du가 남은 곳(주문서 안내, "Är du inte beställaren?", 구성기, 보낸 뒤 화면) → 39차.
  - 8(낮음). 승인용 주문서에 개막일·받는 날·기관명·참조가 없음 → 39차.
- **둘째 검수의 판정: 반영됨**(둘째 푸시 뒤, 새 에이전트, sonnet). 떠 있는 commit_ref **2b7076c**(둘째 푸시와 같음), state ready, 배포 2026-12-25 07:28:36 UTC(한 번 조회). Netlify의 `order` 양식 등록 필드에 `accessDetails`·`heaviestOn`이 있음. 그 커밋을 새 폴더에 빌드: 테스트 105개, 숨은 양식에 두 이름, `#handoff`의 "the way in"("vägen in"), 가로챈 POST에 `accessDetails=Hall 2`·`heaviestOn=A1`, 높이 3,956 / 5,655(영어)·3,860 / 5,630(스웨덴어), 넘침 0, 오류 0. 배포 주소는 열지 않음(첫 검수의 실패 뒤 다시 시도하지 않음). **이번 세션의 사이트 배포 횟수: 2**(첫 푸시, 검수 결함을 고친 둘째 푸시).
- 보지 않은 것(검수): 배포 주소의 실제 화면과 실제 접수, 실제 휴대폰, 다른 브라우저, 인쇄, 화면 낭독기, 내부 화면, 견본 요청 화면, 스웨덴어 원어민 검토.

막힌 것(오류 문구)
- 리서치 열람 실패(잠재 고객, 41건): 대부분 "ROBOTS_UNREACHABLE: This site's rules for automated access (robots.txt) could not be read, so the page was not fetched."(malmo.se 7, hassleholm 4, bjuv.se 3, wallakra.com 4, ronneby.se 2, fojab.se 2, lomma.se, lund.se의 개조 글 등), "SERVER_ERROR: There was an error while fetching."(sjobo.se 2), "failed at its site (client_error)"(staffanstorp.se, konstihoor.se, hoganas.se, forstbergling.com, gallerikvis.se 등), "REDIRECT DETECTED … 302 Found"(keramisktcenter.se). 전체는 `docs/research/prospects-skane-venues-38.md`의 끝.
- 리서치 열람 실패(운영·벤치마크): NSAB 사본 하나 `{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}`(다른 사본으로 읽음), exhibitionplinths.co.uk 두 쪽 "The page content is empty".
- 찾지 못함: "말없이 서명해도 소비자의 권리가 남는다"는 당국의 문장, 1974:610의 7일 규정(없음), 두 벤치마크의 구성기 화면·주문 상태 쪽·부가세 전환 단추, P-03·P-54·P-57·P-64·P-67·P-74·P-198·P-40의 대표 메일, P-08·P-44·P-50·P-147의 2027 봄 날짜, Eslöv의 상설 시립 전시장, 2027-01-01부터의 Riksbank 기준금리(이번에는 찾지 않음: 1월 초).
- 연결되지 않은 것(이 일에 쓰지 않음): Unsplash 커넥터 "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)".

다음에 볼 것 (39차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). 다르면 보고 맨 위에.
- 사이트, 먼저 고칠 것: 38차 검수가 찾은 결함 2 ~ 6·8(위 검수 결과. 먼저 2: 두 답을 보낸 뒤 화면·사본·기록에, 4: 개인의 금액 줄, 3: 승인 줄), **주문 화면의 길이**(단체 390 폭 5,655 px: 38차에 350 px 늘어남. 줄일 곳을 찾을 것), 37차 검수의 남은 것 5(주문 줄에 "제안 치수 그대로" 표시)·7(띠와 휴업 달력), 비평 38의 남은 것(무게를 가구마다, 띠에 개막일 되풀이, 보낸 뒤 화면의 du), 36차 비평 7·8위(세 번 넘어옴: 39차에 하거나 닫는 판단을 내릴 것), 37차 비평 7위(개인의 양식 순서).
- 사이트: 가상 고객은 **상업 갤러리 운영자**(다섯째 바퀴). 걸을 때 opus 비평. 후보: 구성기에서 "이 구성에 대해 묻기"(form.bar: 구성 링크가 함께 가게. 받을 주소가 생긴 뒤), 첫 화면의 접힌 묶음 셋을 하나로.
- 자동 연계: 견적서에 **인도 조건**(도착지 인도, 위험이 넘어가는 때)의 빈칸을 더하기(OPS 6번 38차: 조건이 없으면 사업자 구매에서는 운송사에 넘길 때 위험이 넘어갈 수 있음). 파손 신고의 틀(주문 번호 + 줄 + 겉포장 사진)을 인도 확인서에. `heaviestOn`·`accessDetails`를 주문 기록과 작업 지시서에 싣기.
- 서비스: 견본과 본 주문의 납기를 나눠 적기(견본 값이 온 뒤), 케이블 구멍의 위치(목공소 답 뒤).
- 잠재 고객: 다음 세그먼트는 **상업 갤러리**(스코네의 대표 경로 미확인 메우기와 Österlen의 여름 갤러리) 또는 대학·학생(덴마크). 1월 말 접촉 전: P-08의 개조 시기, P-44·P-50의 봄 날짜.
- 운영: 2027년 기준금리를 Riksbank에서(1월 초), 견적서의 인도 조건 문구(Incoterms·ALOS 05와의 관계), OPS 7번의 남은 것(보험 문항).
- 리서치를 맡길 때: "쪽 안의 링크도 검색 결과에 없으면 열지 않는다"를 지시문에 따로 적을 것(38차에 10건).

## 2026-12-25 00:52 UTC (37차)

출발점: 36차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date". 작업 폴더가 한 세션 뒤처져 있어 `git fetch` 뒤 다시 시험함). 프로젝트 문서의 갱신 시각(12-24 19:27 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 21be5dd**(state ready, 배포 2026-12-24 19:11:55 UTC. Netlify에서 읽음): 저장소 main(cce281f)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(96 → 98개). 메일 0통.

평가(36차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 5 / 인계 4. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(넷째 바퀴. 휴대폰 390 폭, 자기 돈으로 삼, 포디움 300 × 300 × 900 둘과 받침 하나, 무마감, 말뫼 근처에서 직접 수령, 같은 반 둘과 함께 살 수도 있음. 알고 싶은 것: 실제로 내는 돈, 언제 되는지, 취소가 되는지, 어떻게 내는지. 첫 화면의 학생 탭 → 구성기 → 주문 화면 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어. **opus 비평**: 캡처와 코드, 순위 8개. 전문은 `docs/design/critique-37.md`). 찾은 막힘과 고친 것:
1. **"Private"를 잊음**(비평 6위, 막힘): 학생 탭에서 들어와도, 새로고침해도, 친구가 보낸 링크를 열어도 주문 화면이 "Company or organisation"으로 시작 → 학생 탭의 단추가 `&buyer=private`를 싣고, 고른 것은 탭에 남고(`sessionStorage`의 `sockel-buyer`), 개인이 복사한 주문 링크는 `&buyer=private`로 끝남.
2. **개인 고지 일곱 문단이 첫 입력 칸 앞에 약 750 px**(3위) → 세 줄(`#consumer-short`: 값은 부가세 포함 / 도면 승인 전에는 무료로 바꾸거나 취소 / 승인 뒤에는 맞춤품 철회 불가, 예외는 견적에)만 보이고 전문은 접힌 묶음 `#consumer-full`. 390 폭에서 묶음 265 px. **동의 칸은 보내기 단추 바로 위**(`#consumer-ack`)로.
3. **동의 칸이 고지와 어긋남**(4위: 고지는 제안 치수 그대로면 예외일 수 있다고 하는데 동의 칸은 예외가 없음) → 동의 칸 끝에 "The quote states any exception."
4. **수령을 고르면 낼 돈이 맞지만 2,300 px 위에 있음**(2위) → 보내기 단추 위에 `#send-total` "Total incl. VAT: 12 938 kr. No freight: you collect near Malmö."(배송이면 "Freight is added in the quote, before you approve anything."). 수령일 때 합계 아래의 글도 "You collect, so no freight is added."로.
5. **언제 내는지가 세 문장으로 갈림**(1위) → 개인의 안내를 한 문장으로: "You pay after you have received the pieces: we send an invoice then … The quote states how many days you have to pay." (며칠인지는 YJ의 값: 그대로 빈칸)
6. **같이 주문하면 누가 보내는지 없음, 설계자용 묶음이 개인에게도 보임**(5·7위) → 개인이면 `#handoff`가 접힌 한 줄 "Ordering together with classmates or friends?"(한 사람이 보내고 청구서를 받는다, 두 번 보내지 않게), "Not the buyer?" 줄과 "Also send the quote and drawings to" 칸은 개인에게 보이지 않음.
7. 학생 탭의 글이 36차에 바뀐 단추 이름과 달랐음 → "+ Add your own number or mark"로 맞춤.
하지 않은 것(판단): 개인의 양식 순서 바꾸기(7위의 나머지), 견적을 한 번 눌러 승인하는 쪽(8위: 주문 기록을 둘 곳이 생긴 뒤. AUTOMATION 7절), 학생 할인. 사이트로 풀 수 없는 막힘(그대로): 지급 일수, 견적이 오기까지의 시간, 수령 장소의 주소.

바꾼 것
- 사이트(가): 위 1 ~ 7. **36차 검수의 결함 가운데 넷을 닫음**: 1(함께 받을 주소가 보낸 뒤 화면 `#done-copy-to`와 요청 사본 .txt에 나옴), 3(반입 설명을 단추에 맞춤: "the driver unloads at the street door, or at the loading dock if you have one"), 9(390 폭에서 양식 위의 "Not the buyer?" 줄을 숨김: 같은 링크의 묶음이 바로 위), 4의 절반(보내기 위의 금액 줄이 운임 전인지 말함). 남긴 것: 2(구성기 360 ~ 375 폭의 단추 줄바꿈), 5(스웨덴어 ni/du), 6(띠의 예로 든 날), 7(나누기 되돌리기), 8(표시 안내의 줄바꿈). 주문 화면의 길이(이 고객의 주문, 개인): 390 폭 5,090 → **4,460 px**, 1280 폭 3,861 → **3,502 px**. 단체는 390 폭 4,900 px.
- 자동 연계(다): 함께 받을 주소는 **주문 기록에 싣지 않음**(기록에는 연락처를 넣지 않는다는 28차 판단). 접수 양식의 `copyTo`와 고객의 사본에만. 개인 주문의 견적서가 꼭 담아야 하는 것 넷을 AUTOMATION 22절에(판매자 정보, 철회권이 있는지, **합의한 인도 날짜**, 지급 조건: 리서치 C). 조건 5 / 12, 개입 측정값 26회 그대로.
- 서비스·품목(나): 고를 수 있는 것 25 / 31 그대로, 품목 6종 그대로. 학생 할인은 두지 않음(판단). PLAN 9절 37차.
- 잠재 고객·광고(라): 300 → **315곳**(덴마크 코펜하겐 권역의 가게·진열 8, 미술·디자인·건축 7. 모두 **보류**: 국경 간 부가세와 운임이 먼저. 적합도·담당은 추정). MARKETING 37차 절.
- 운영(마): OPS 2번 아래에 **개인에게 원격으로 팔 때의 의무**(계약 전 정보, 확인, 맞춤품 예외, 인도 30일 기본, 입증 2년·책임 3년). 공개 자료 정리이며 자문 아님. 2027-01-01부터의 기준금리는 2차 자료에 2,00 %, **Riksbank 공식 발표는 미확인**.
- 벤치마크: Sokkelfabriek(NL), Träbutiken(SE). 결제 화면은 열지 않음. BENCHMARK 37차 절.

내린 판단(DIRECTION 표에 9줄): 개인이라는 선택을 탭과 링크에 남김 / 개인 고지는 세 줄 + 접힌 전문, 동의 칸은 단추 위 / 동의 칸에 예외 문장 / 보내기 위에 금액 한 줄(모든 고객) / 개인에게는 넘기는 묶음을 "같이 주문" 한 줄로, 함께 받을 주소 칸은 단체만 / 함께 받을 주소는 기록에 싣지 않음 / 반입 설명을 단추에 맞춤(36차 판단 수정) / 학생 할인 없음 / 36차 비평 7·8위와 이번 비평 7·8위는 38차 뒤로, 덴마크 15곳은 보류.

36차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(37차 작성)". 유지 일곱, 수정 둘(반입 설명, 함께 받을 주소의 자리), 다시 미룸 하나(비평 7·8위).

보낸 메일: 없음.

가정·자리값으로 남긴 것: 새 문안 전부(세션의 글. 스웨덴어는 세션이 씀, 원어민 검토 없음), "인도 뒤에 청구서를 보낸다"는 순서(33차부터 화면의 세 단계에 있던 것을 개인 안내에 옮겨 적음. 지급 일수는 빈칸), 세 줄로 줄인 고지가 법이 요구하는 "분명한 고지"로 충분한지(전문은 같은 화면의 접힌 묶음과 보낸 뒤 화면·사본에 있음. 법률 검토 없음).

보지 못한 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기, Chromium 밖의 브라우저, 실제 휴대폰, 스웨덴어 원어민 검토, 리서치의 원문 대조, 고친 뒤의 화면에 대한 둘째 비평. 리서치 담당이 검색 결과가 아닌 이동 주소 하나(thirdnaturearchitects.com)를 한 번 요청했다고 스스로 적음(열리지 않음, 그 곳은 목록에서 뺌. 외부 연락·개인 연락처 없음).

### 검수 목록 (37차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 마지막 CSS 뒤의 빌드에서 Chromium으로 잰 것. 주문 화면의 주소 A = `/?order&items=podium.300.300.900.18.raw.domino*2~riser.300.300.100.18.raw.domino*1`)
1. `/`에서 탭 "Students"(`#tab-students`): `#students` 안의 링크 둘의 주소가 `&vat=inc&buyer=private`로 끝남. 글에 `"+ Add your own number or mark"`(`"+ Lägg till eget nummer eller egen märkning"`)가 있음. 첫 링크를 누른 뒤 `sessionStorage`의 `sockel-buyer`가 `private`.
2. `A&buyer=private`: "Who is ordering?"의 "Private"("Privatperson")가 눌린 채로 열림. 새로고침해도 그대로. `buyer` 없이 새 탭에서 A를 열면 "Company or organisation".
3. A, Private: `.consumer-note` 안에 `#consumer-short`의 세 줄("Prices are shown incl. 25% VAT." / "Cancel or change free of charge until you approve the drawings. Nothing is built or charged before that." / "After approval, pieces made to your measurements cannot be returned under the 14-day right of withdrawal. The quote states any exception.")과 접힌 `#consumer-full`(제목 "All terms for private buyers (withdrawal, delivery time, complaints, the seller)", "Alla villkor för privatpersoner (ångerrätt, leveranstid, reklamation, säljaren)"). 묶음은 1280: 388 × 약 245, 390: 350 × 약 265. 펴면 일곱 줄이고 "It replaces the 30 days that apply when no time is agreed (konsumentköplagen)."로 끝나는 줄이 있음. 묶음 안에 체크 칸이 없음.
4. A, Private: 그 위의 안내가 "You pay after you have received the pieces: we send an invoice then, and you pay it by bank transfer (bankgiro or account number on the invoice). Card and Swish are not offered. The quote states how many days you have to pay."("Du betalar när du har fått möblerna: …").
5. A, Private: `#handoff`가 접힌 `details`(약 42 px 높이. 1280: y 약 1,356, 390: y 약 1,616), 제목 "Ordering together with classmates or friends?"("Beställer ni tillsammans, till exempel som klass?"). 펴면 "Send them the link so everyone can check their own line. One person sends the request and gets the invoice: agree first who that is, so the order is not sent twice."와 단추 "Copy link to this order". 누르면 클립보드의 주소가 `…&buyer=private`로 끝남(수령을 골랐으면 `&c=handover.collect&buyer=private`). `#not-buyer`와 `#copy-to`가 없음. "Company or organisation"으로 바꾸면 36차의 묶음("Is someone else placing the order?")과 `#copy-to`가 다시 나옴.
6. A: 보내기 단추 위 `#send-total`. Private·배송: "Total incl. VAT: 12 938 kr. Freight is added in the quote, before you approve anything." "We collect near Malmö (no freight)"를 누르면 "Total incl. VAT: 12 938 kr. No freight: you collect near Malmö."("Totalt inkl. moms: 12 938 kr. Ingen frakt: ni hämtar nära Malmö."). 단체·부가세 별도 보기: "Subtotal excl. VAT: 10 350 kr. …". 1280: 388 × 약 40, y 약 3,196. 390: 350 × 약 40, y 약 4,154.
7. A, Private: `#consumer-ack` 체크 칸이 `#send-total`과 보내기 단추 사이. 글 끝이 "… once I have approved the drawings. The quote states any exception."("… Offerten anger eventuella undantag."). 체크하지 않고 보내면 POST가 나가지 않음. 체크하면 POST에 `customerType=private`, `consumerAck=on`.
8. A, 수령을 고르면 합계 아래의 글(`p.demo`)이 "Indicative prices, confirmed together with your drawings. You collect, so no freight is added."("… Ni hämtar själva, så ingen frakt tillkommer."). 배송이면 "… Delivery is quoted separately."
9. A, "Company or organisation": `#copy-to`에 주소를 적고 보내면 보낸 뒤 화면의 "Your choices" 목록 끝 `#done-copy-to`에 "The quote and drawings are also sent to 〈주소〉. Only you can approve."("Offert och ritningar skickas även till 〈주소〉. Bara ni kan godkänna."). 요청 사본(`sockel-SK-….txt`)에도 그 주소가 있음. Private로 보내면 이 줄이 없고 POST에 `copyTo`가 없음.
10. A, 배송·"To the street door (standard)": 설명이 "Standard for pallet freight: the driver unloads at the street door, or at the loading dock if you have one. You move the pieces in from there."("… chauffören lossar vid porten, eller vid lastkajen om ni har en. …").
11. A, "Company or organisation": 1280에서는 양식 위에 `#not-buyer`가 보이고(y 약 122), 390에서는 보이지 않음(`display: none`).
12. 길이와 넘침: A·Private의 문서 높이 390: 약 4,460 px(36차의 판은 5,090), 1280: 약 3,502 px(3,861). 1280·390, 영어·스웨덴어의 첫 화면·구성기·A·보낸 뒤 화면에서 가로 넘침 0, 화면 오류 0. 테스트 98개(`npm test`).
(로컬 빌드에서는 POST를 가로채 200으로 답하게 함. 클립보드는 Playwright의 권한 `clipboard-read`·`clipboard-write`. 검수용 스크립트는 A 하나로 2 ~ 12, 첫 화면 1.)

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-37.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **d34f502**(올린 커밋과 같음), state ready, 배포 2026-12-25 01:15:48 UTC. 첫 조회에는 이전 배포 21be5dd였고 2분 뒤의 조회에서 새 배포를 확인. 이번 세션의 사이트 배포 횟수: 1.
- 떠 있는 커밋을 새 폴더에 빌드해(테스트 98개) 1280·390, 영어·스웨덴어로 본 검수 목록: **1 ~ 12 모두 있음**, 10 px를 넘는 수치 차이 없음, 화면 오류 0(THREE/WebGL 경고만), 가로 넘침 0. 클립보드(주문 링크)와 요청 사본(.txt)을 실제로 받아 확인. POST는 모두 로컬에서 가로챔.
- 배포 주소를 여는 것은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry." 로그인 화면은 보지 못함. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 결함**(휴대폰의 개인 구매자로 봄. **38차의 사이트 푸시에 묶음**):
  - 1(심각으로 적힘). 사이트에 질문할 창구(메일·전화·양식)가 없고 판매자 정보는 "견적에"만 → 38차가 판단: 값(메일 주소)은 `site.ts`의 seller 자리에 YJ의 값이 와야 나옴. 그때까지는 주문 화면의 Notes가 유일한 창구라는 것을 바닥글에 적을지.
  - 2(중간, 이 세션이 만든 것). 주소에 `buyer=private`가 남아 "Company"로 바꾸고 새로고침하면 다시 Private → 단추를 누를 때 주소의 `buyer`를 지움.
  - 3(중간). 지급 일수, 견적까지 걸리는 시간, 수령 장소가 없음(YJ의 값: 기존 목록에 있음).
  - 4(중간). 배송이면 운임의 범위도 모른 채 보냄(운송 견적 뒤).
  - 5(중간). 철회 예외의 기준인 "sizes suggested on the site"가 어느 치수인지 알 수 없음 → 주문 줄에 "제안 치수 그대로"를 표시.
  - 6(중간). 스웨덴어 개인 화면에 du/ni가 섞임(36차부터. 이번의 금액 줄·수령 글이 ni) → 개인에게는 du로.
  - 7(중간). 띠의 "오늘 승인하면 1월 29일쯤"에 연말 휴업이 반영되지 않음 → 휴업 달력이 걸리면 한 줄.
  - 8(낮음). 단가 5 313 kr × 2인데 줄 합 10 625 kr(반올림).
  - 9(낮음). 개인에게도 "Contact name", "Deliver to us / We collect".
  - 10(낮음). 사본(.txt)의 고지에 "Prices on this page".
  - 11(낮음). "Terms" 묶음의 지급 문장에 "받은 뒤에 낸다"가 없음.
- 보지 않은 것(검수): 배포 주소의 실제 화면, 실제 접수·메일, 인쇄, SVG·DXF·OBJ·주문서 내려받기(이번에 바뀌지 않음), 화면 낭독기, 다른 브라우저와 실제 휴대폰, 법률 문구, 스웨덴어 원어민 검토.

막힌 것(오류 문구)
- 배포 주소 열람 실패(검수의 한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."
- 리서치 열람 실패 3건: tredjenatur.dk/en/profile "REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically.", thirdnaturearchitects.com/approach "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry.", riksdagen.se의 SFS 2005:59 쪽 "REDIRECT DETECTED … Status: 302 Found"(법 본문은 data.riksdagen.se에서 읽음). 주소는 `docs/research/prospects-denmark-shops-consumer-37.md`의 끝.
- 찾지 못함: 2027-01-01부터의 Riksbank 기준금리(공식 발표), 벤치마크 두 곳의 결제 화면·주문 상태 쪽·치수 입력 뒤의 즉시가, 구속력 없는 요청만을 다루는 Konsumentverket 안내, 덴마크 15곳의 영업 여부와 좌대 보유.
- 연결되지 않은 것(이 일에 쓰지 않음): Unsplash 커넥터 "SdkHttpError … (CLIENT_HTTP_NOT_IMPLEMENTED)".

다음에 볼 것 (38차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). 다르면 보고 맨 위에.
- 사이트, 먼저 고칠 것: 37차 검수의 결함 1 ~ 11(먼저 2: 주소의 `buyer`를 지우기, 6: 개인 화면의 스웨덴어를 du로, 5: 제안 치수 표시), 36차 검수의 남은 것(2·5·6·7·8), 36차 비평 7위(케이블 대상 가구와 가장 무거운 전시물을 링크의 `c=`에), 8위(주문에서 "View in 3D"로 고치면 그 줄을 바꿔 끼우기), 37차 비평 7위(개인의 양식 순서: 누구 → 수령/배송 → 날짜 → 선택 → 연락처).
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(다섯째 바퀴). 걸을 때 opus 비평. 후보: ① 첫 화면의 접힌 묶음 셋을 하나로, 머리글(35차부터 미룸) ② 합계 아래의 넓이·무게 줄 접기 ③ 휴대폰에서 줄의 값을 이름 줄로.
- 자동 연계: 개인 견적서에 AUTOMATION 22절의 넷(판매자 정보, 철회권 여부, 합의한 인도 날짜, 지급 조건)이 빠지면 만들지 않게 `quoteMissing`에 더하기. 제안 치수 그대로인 주문을 기록에서 알아보기(철회권 예외가 아닐 수 있음).
- 서비스: 견본과 본 주문의 납기를 나눠 적기(견본 값이 온 뒤), 케이블 구멍의 위치(목공소 답 뒤).
- 잠재 고객: 1차 후보 표의 곳마다 2027 봄 전시 날짜를 한 번 더(1월 말 접촉 전). 다음 세그먼트는 공공 전시장을 덴마크(셸란 밖)로 또는 스코네의 대표 경로 미확인 메우기.
- 운영: 2027년 기준금리를 Riksbank에서(1월 초), OPS 7번의 남은 것(보험 문항).
- 기록을 쓸 때: 작업 폴더가 한 세션 뒤처져 있을 수 있음: 푸시 시험 전에 `git fetch origin && git merge --ff-only origin/main`.

## 2026-12-24 18:52 UTC (36차)

출발점: 35차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-24 13:25 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 c09825c**(state ready, 배포 2026-12-24 13:10:23 UTC. Netlify에서 읽음): 저장소 main(c50a966)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(95 → 96개). 메일 0통.

평가(35차, 합계 21): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 5. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(넷째 바퀴. 말뫼의 작은 전시 설계 사무소, 책상의 1280 폭과 가끔 휴대폰. 시립 전시장의 전시를 그리는 중: 전시 테이블 1800 × 900 × 750 하나와 포디움 400 × 400 × 1000 셋, 가구마다 자기 가구표의 번호 M-01 ~ M-03, CAD에 얹을 DXF, **주문은 자기가 아니라 고객(전시장)이 함**. 알고 싶은 것: 예산에 적을 값(부가세 별도)과 언제 되는지. 첫 화면의 설계자 탭 → 구성기 → 주문 화면. 1280·390, 영어·스웨덴어. **opus 비평**: 캡처 6장과 코드, 순위 8개. 전문은 `docs/design/critique-36.md`). 찾은 막힘과 고친 것:
1. **포디움 셋에 번호 셋을 줄 수 없음**(비평 1위, 막힘): 한 줄에 수량 3, 표시는 하나 → 수량이 2 이상인 줄에 "Give each piece its own number"(`#split-N`): 낱개 줄 N개로 나뉘고 표시 칸이 열림. 링크가 싣는 40줄을 넘는 나눔은 단추가 없음.
2. **주문 링크가 접힌 묶음 안에 있어 "누가 주문하나?"에 답이 없음**(2위) → 합계 아래의 묶음 `#handoff` "Is someone else placing the order?"와 양식 맨 위의 "Not the buyer? Copy the link to this order instead"(`#not-buyer`).
3. **DXF가 접힌 묶음 안에만 있어 CAD 파일이 없는 것처럼 보임**(3위) → 구성기 3D 화면 위 "CAD (DXF)"(`.readout-dxf`), 주문 화면의 인쇄 단추 옆 "All drawings for CAD (DXF)"(`#order-dxf`).
4. **고객이 보내고 나면 설계자가 견적·도면을 받지 못함**(4위) → 전화 아래 "Also send the quote and drawings to"(`#copy-to`, 선택. 접수 양식의 `copyTo`).
5. **"Approve today"는 아무도 닿을 수 없는 날짜**(5위. 요청·견적·도면이 먼저) → 조건문으로: "About 5 weeks from approved drawings. If the drawings are approved on 〈오늘〉, the pieces are ready about 〈날짜〉. Delivery time is added. The quote confirms the date."
6. **예산에 낼 주문서에 운임과 제작 기간이 없음**(6위) → 주문서의 합계에 두 줄.
7. 링크가 싣지 않는 것의 안내가 틀림(7위: 케이블 대상 가구와 가장 무거운 전시물도 빠짐) → 안내 글만 바로잡음. 링크에 싣는 것은 37차.
하지 않은 것(판단): 주문에서 치수를 고치면 새 줄이 생기는 것(8위: 줄을 바꿔 끼우기), 휴대폰에서 줄의 값을 이름 줄로 올리기. 사이트로 풀 수 없는 막힘(그대로): 견적이 오기까지의 시간(YJ의 값), 운임의 값, 납기의 확정.

바꾼 것
- 사이트(가): 위 1 ~ 7. **35차 검수의 결함 일곱을 닫음**: 수령이면 세 단계의 첫 줄이 "… with the dates and the collection week"(결함 1), 사업자 보기의 굵은 줄이 "Subtotal, excl. VAT, before freight"(2), 개인 고객 초안의 낼 금액은 한 번(3. 표는 VAT 줄에서 끝남), 날짜 묶음 아래의 같은 문장을 뺌(4), "Faster if possible"이면 띠가 날짜 대신 "the quote states the date and the price"(5. 더 이른 날짜를 넣었을 때는 그대로: 아래의 경고가 답함), 보낸 뒤 화면 "Unloaded at the street door (standard)"(6), 1280 폭의 띠는 합계 표와 같은 420 px(7). 결함 8(새로고침 뒤 이름·메일·주소가 남지 않음)은 두기로 판단. 주문 화면은 길어짐: 이 고객의 주문 A는 1280 폭 3,596 → **3,736 px**, 35차의 주문(받침 넷·큐브 둘)은 390 폭 4,296 → **4,913 px**(링크 묶음 236, 나누기 단추 둘, 함께 받을 주소 칸, 양식 위의 한 줄, 띠 + 39, DXF 단추. 받아들이되 37차에 접을 후보로 넘김).
- 자동 연계(다): 청구서 초안을 회계 프로그램이 읽는 파일로 내는 것은 **만들지 않기로 닫음**(리서치: Fortnox·Spiris·Bokio의 기본 기능에 고객 청구서의 파일 가져오기가 없음. SIE 4는 전표만). 대신 내부 화면에 "Copy the rows for the accounting program"(`#invoice-rows`): 줄을 탭으로 나눈 글(설명·수량·단가·VAT %)로 복사. AUTOMATION 21절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 서비스·품목(나): 고를 수 있는 것 23 → **25 / 31**(줄을 낱개로 나누어 번호 주기, 견적·도면을 함께 받을 사람). 품목 6종 그대로. PLAN 9절 36차.
- 잠재 고객·광고(라): 285 → **300곳**(스톡홀름·예테보리·남부 밖의 상업·사설 갤러리 15. 요약 열람, 적합도·담당은 추정). P-17 Växjö Konsthall은 좌대를 갖고 있음(시민 참여전 안내의 문장), P-45 Nässjö의 대표 경로를 찾음, P-22는 미확인. **스코네 1차 후보 한 표**(세 번 미룬 일)를 MARKETING 36차 절에 둠: 10곳.
- 운영(마): OPS 3번에 회계 프로그램의 청구서 가져오기(없음)와 API·요금. 기준금리는 2026-07-01 ~ 12-31의 2,00 %가 최신 공식 값, **2027 값은 미확인**(공식 발표를 찾지 못함).
- 벤치마크: Stocubo, Cubit(둘 다 독일의 모듈 선반, 요약 열람). BENCHMARK 36차 절.

내린 판단(DIRECTION 표에 10줄): 수량 줄을 낱개로 나누는 단추, 한도 40줄 / 주문 링크는 합계 아래의 묶음으로, DXF는 묶음 밖으로 / 견적을 함께 받을 주소는 주문자가 적고 링크에는 싣지 않음, 승인은 주문자만 / 날짜 띠는 조건문, 급행이면 날짜 없이 / 굵은 줄의 이름, 개인 초안의 표 / 보낸 뒤 화면의 "street door", 고르는 자리의 설명은 그대로 / 청구서 파일 내보내기는 만들지 않고 줄 복사 / 새로고침 뒤 연락처를 남기지 않음 / 비평 7·8위는 37차 / 새 갤러리 15곳은 운송 견적 전에는 접촉 후보로 올리지 않음.

35차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(36차 작성)". 유지 여섯, 수정 둘(띠의 글, 굵은 줄), 다시 미룸 하나(청구 묶음 접기와 첫 화면 머리글).

보낸 메일: 없음.

가정·자리값으로 남긴 것: 새 문안 전부(세션의 글. 스웨덴어는 opus의 제안을 다듬음, 원어민 검토 없음), "함께 받을 주소로 견적을 보낸다"는 약속(접수 양식에 칸만 생김. 실제로 보내는 것은 관리자의 일: AUTOMATION 21절), 새 15곳의 적합도와 구매 담당(추정).

보지 못한 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기, Chromium 밖의 브라우저, 스웨덴어 원어민 검토, 리서치의 원문(모두 요약 열람), 고친 뒤의 화면에 대한 둘째 비평. 리서치 담당이 galleristrombom.se를 세 번 요청해 "다시 시도는 한 번"을 한 번 넘겼다고 스스로 적음(외부 연락·개인 연락처 없음, 그 곳은 목록에 넣지 않음).

### 검수 목록 (36차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 마지막 CSS 뒤의 빌드에서 Chromium으로 잰 것. 주문 화면의 주소 A = `/?order&items=table.1800.900.750.18.raw.domino*1~podium.400.400.1000.18.raw.domino*3`)
1. A, 둘째 줄(포디움, 수량 3) 아래 단추 `#split-2` "Give each piece its own number"("Ge varje möbel ett eget nummer"). 1280: 약 212 × 40, y 약 800. 390: y 약 907. 첫 줄(수량 1)에는 `#split-1`이 없음. 누르면 줄이 4개가 되고 `input[name=mark-2]`, `mark-3`, `mark-4`가 열리며 초점이 `mark-2`에. 표시 안내 글은 한 번만 보임.
2. A: 표시를 여는 글이 "+ Add your own number or mark"("+ Lägg till eget nummer eller egen märkning").
3. A, 합계·무게 줄 아래 묶음 `#handoff`: 제목 "Is someone else placing the order?"("Är det någon annan som beställer?"), 글 "Send them the link. It carries the pieces, your marks and the choices. They fill in the invoice details and send the request.", 단추 "Copy link to this order"("Kopiera länk till beställningen"). 1280: 687 × 약 195, y 약 1,356. 390: 350 × 약 236. 1번처럼 나누고 M-01 ~ M-03을 적은 뒤 누르면 단추가 "Link copied", 클립보드의 주소가 `…podium.400.400.1000.18.raw.domino*1*M-01~…*1*M-02~…*1*M-03`. 그 아래 안내 글은 "Not in the link: contact details, address, receiving hours, notes, the heaviest object, and which pieces get a cable opening."
4. A: 인쇄 단추 옆 `#order-dxf` "All drawings for CAD (DXF)"("Alla ritningar för CAD (DXF)"), 약 217 × 39. 누르면 `sockel-drawings.dxf`가 받아지고 안에 "SECTION"과 적은 표시(M-02)가 있음. 접는 묶음의 제목은 "More files: order sheet and drawings (SVG)"("Fler filer: beställningsblad och ritningar (SVG)")이고 그 안에 링크 단추·DXF 단추는 없음.
5. A, 양식 맨 위(`Who is ordering?` 위) `#not-buyer` "Not the buyer? Copy the link to this order instead"("Är du inte beställaren? Kopiera länken till beställningen i stället"). 1280: y 약 122. 누르면 "Link copied".
6. A, 전화 칸 아래 `#copy-to`: 이름 "Also send the quote and drawings to" + optional("Skicka även offert och ritningar till"), 안내 "For example the architect or designer who drew the pieces. Only the person ordering can approve.". 1280: 388 × 41. 390: 350 × 41. 적고 보내면 POST에 `copyTo=…`.
7. A, 처음 상태(사업자, 배송): 굵은 줄이 "Subtotal, excl. VAT, before freight 19 950 kr"("Delsumma, exkl. moms, före frakt"). "We collect near Malmö (no freight)"를 누르면 "Subtotal, excl. VAT".
8. A: 띠 `#ready-strip`이 "About 5 weeks from approved drawings. If the drawings are approved on 〈오늘〉, the pieces are ready about 〈오늘 + 5주〉. Delivery time is added. The quote confirms the date."("Cirka 5 veckor från godkända ritningar. Om ritningarna godkänns den 〈오늘〉 är möblerna klara omkring den 〈날짜〉. Leveranstiden tillkommer. Offerten bekräftar datumet."). 1280: 420 × 약 96, 합계 표(420)와 왼쪽 선이 같음. 390: 350 × 약 116. 수령이면 "… ready to collect about 〈날짜〉. The quote confirms the date."(Delivery time 문장 없음). "Faster if possible"을 누르면 "Faster production asked for: the quote states the date and the price. The usual time is about 5 weeks from approved drawings.". "Approve today"라는 글은 없음. 날짜 묶음 아래에 같은 문장(`.ready-date`)이 없음.
9. A, 수령을 고르면 `#next-steps`의 첫 줄이 "We send a written quote with the dates and the collection week."("Vi skickar en skriftlig offert med datum och hämtningsvecka."). 배송이면 "… with freight and dates.".
10. A를 배송·"To the street door (standard)"로 보낸 뒤 화면: "Unloaded at the street door (standard)"("Lossas vid porten (standard)"). 보낸 뒤 화면에 "loading dock"·"lastkaj"이 없음.
11. A, "More files" 묶음의 "Download order sheet" → `sockel-order-sheet.html`의 합계에 "Freight / not included, stated in the quote"("Frakt / ingår inte, anges i offerten")와 "Production time / about 5 weeks from approved drawings"("Produktionstid / cirka 5 veckor från godkända ritningar"). 수령을 고른 뒤에는 "Collection near Malmö / no freight".
12. 구성기 `/?p=table&w=1800&d=900&h=750&t=18&f=raw`: 치수 글 옆에 "Drawing (SVG)"(120 × 29)와 `.readout-dxf` "CAD (DXF)"(90 × 29). 1280: y 약 24. 390: y 약 348. 누르면 `sockel-table-1800x900x750.dxf`.
13. `/?order&internal&items=podium.300.300.1100.18.raw.domino*1`의 `#record-paste`에 `docs/research/fixtures-35/SK-20261101-PRIV.json`을 붙이고 `#i-customer`에 이름·주소를 적으면: `#invoice-rows` "Copy the rows for the accounting program"을 누를 때 클립보드에 `Podium 300 × 300 × 1100 mm, 18 mm birch plywood BB/BB, Birch, unfinished (sanded)⇥2⇥4550⇥25`(⇥ = 탭)와 줄바꿈, 단추가 "Rows copied". `#invoice-draft`의 파일에는 "11 375 kr"이 한 번뿐이고 "Total incl. VAT" 줄이 없음("To pay, incl. VAT: 11 375 kr"은 있음).
14. 1280·390 폭, 영어·스웨덴어: 첫 화면, 구성기, A, 보낸 뒤 화면에서 가로 넘침 0, 화면 오류 0. 테스트 96개(`npm test`).
(로컬 빌드에서는 POST를 가로채 200으로 답하게 함. 클립보드는 Playwright의 권한 `clipboard-read`·`clipboard-write`. 내부 화면은 `&lang=sv`에서도 영어.)

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-36.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **21be5dd**(올린 커밋과 같음), state ready, 배포 2026-12-24 19:11:55 UTC. 첫 조회에는 이전 배포 c09825c였고 19:17:15 UTC의 조회에서 새 배포를 확인. 이번 세션의 사이트 배포 횟수: 1.
- 떠 있는 커밋을 새 폴더에 빌드해(테스트 96개) 1280·390, 영어·스웨덴어로 본 검수 목록: **1 ~ 14 모두 있음**, 10 px를 넘는 수치 차이 없음, 화면 오류 0, 가로 넘침 0. 내려받기(DXF 둘, 주문서, 청구서 초안)와 클립보드(주문 링크, 청구서 줄)를 실제로 받아 확인. POST는 모두 로컬에서 가로챔(Netlify 접수 0건).
- 배포 주소를 여는 것은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry." 로그인 화면은 보지 못함. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 결함**(심각 없음. "묶어서" 지시에 따라 **37차의 사이트 푸시에 묶음**):
  - 1(중간). 적은 `copyTo` 주소가 보낸 뒤 화면과 요청 사본(.txt)에 나오지 않음 → 37차: 두 곳과 주문 기록에 싣기.
  - 2(낮음). 구성기 360 ~ 390 폭에서 치수 글이 왼쪽 끝에 붙고, 360·375에서는 "CAD (DXF)"가 둘째 줄로.
  - 3(낮음). 반입 설명의 "loading dock or the street door"가 단추 "To the street door"와 어긋남(36차는 두기로 판단: 37차가 다시 봄).
  - 4(낮음). 주문서는 "Total incl. VAT"인데 화면은 "… before freight". 보낸 뒤 화면에도 운임 전이라는 말이 없음.
  - 5(낮음). 스웨덴어 호칭이 섞임(주문 화면 ni/era, 보낸 뒤 화면 du/din).
  - 6(낮음). 띠의 "오늘 승인된다면"의 오늘은 견적 전이라 여전히 닿을 수 없는 날(조건문이지만 예로 든 날이 오늘).
  - 7(낮음). 40줄 한도를 넘으면 나누기 단추가 설명 없이 없음. 나눈 것을 되돌리는 단추도 없음.
  - 8(낮음). 표시 안내의 줄바꿈이 어색함(1280, 390 sv). 390에서 입력 예시 글이 잘림.
  - 9(낮음). 390에서 링크 복사 단추가 둘(묶음과 양식 위). 나눈 뒤 화면이 약 1,000 px 길어짐.
- 보지 않은 것(검수): 배포 주소의 실제 화면, 실제 접수·메일, 인쇄, 화면 낭독기, 다른 브라우저와 실제 휴대폰, DXF를 CAD에서 열기, 스웨덴어 원어민 검토, 개인 고객의 전체 흐름.

막힌 것(오류 문구)
- 배포 주소 열람 실패(검수의 한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."
- 리서치 열람 실패(잠재 고객·벤치마크 11건): gallerinord.se·destinationsundsvall.se·gallerik.se·garvaregarden.com·konstkalendern.se(둘)·vaxjo.se "ROBOTS_UNREACHABLE: This site's rules for automated access (robots.txt) could not be read, so the page was not fetched.", nassjo.se의 행사 쪽·stocubo.de의 주문 절차 쪽 "failed at its site (client_error), and nothing of the page was retrieved.", galleristrombom.se·gallerinaturnara.se "REDIRECT DETECTED ... Status: 302 Found". 주소는 `docs/research/prospects-galleries-north-benchmark-36.md`의 끝.
- 리서치 열람 실패(운영 2건): riksbank.se/sv/rss/nyheter와 kleer.se의 FAQ "Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved.". `docs/research/accounting-import-rate-36.md`의 끝.
- 찾지 못함: 2027-01-01부터의 Riksbank 기준금리(공식 발표), Sundsvall·Gävle의 갤러리, P-22·P-45의 좌대 보유 여부, 세 프로그램에서 Peppol XML을 판매 청구서로 가져오는 기능, Fortnox 고객 가져오기의 열 이름.

다음에 볼 것 (37차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). 다르면 보고 맨 위에.
- 사이트, 먼저 고칠 것: 36차 검수의 결함 1 ~ 9(먼저 1: `copyTo`를 보낸 뒤 화면·사본·주문 기록에), 비평 7위(케이블 대상 가구와 가장 무거운 전시물을 링크의 `c=`에 싣기. "."과 "~"를 부호화), 8위(주문에서 "View in 3D"로 고치면 그 줄을 바꿔 끼우기: "Change size or finish" / "Update the order").
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(넷째 바퀴). 걸을 때 opus 비평. 후보: ⓪ 390 폭의 주문 화면이 36차에 약 600 px 길어짐: 링크 묶음을 휴대폰에서는 한 줄로 접을지 ① 학생 탭 여섯 줄·개인 고지 일곱 문단(34차부터) ② 휴대폰에서 줄의 값을 이름 줄로, 주문 줄의 단추 접기 ③ 합계 아래의 넓이·무게 줄 접기 ④ 첫 화면의 접힌 묶음 셋을 하나로, 머리글(35차부터 미룸).
- 자동 연계: `copyTo`를 주문 기록(`sockel-order/1`)에 싣고 견적서를 만들 때 "함께 보낼 곳"으로 보이기(이번에는 접수 양식의 칸뿐), 개인 견적의 지급 일수(YJ의 값 뒤).
- 서비스: Stocubo에서 본 것(케이블 구멍의 위치를 고르기: 목공소 답 뒤), 견본과 본 주문의 납기를 나눠 적기(견본 값이 온 뒤).
- 잠재 고객: 다음 세그먼트는 가게·진열 또는 미술·디자인·건축의 덴마크(보류로). 1차 후보 표의 곳마다 2027 봄 전시 날짜를 한 번 더(1월 말 접촉 전).
- 운영: 2027년 기준금리(새해 전 마지막 영업일에 발표된다는 보도: 1월 초에 다시), OPS 7번의 남은 것.
- 기록을 쓸 때: 검수용 스크립트는 주문 화면 A 하나로 1 ~ 11, 구성기 12, 내부 화면 13. 시각은 `date -u`(vitest가 적는 시각은 다른 시간대).

## 2026-12-24 12:52 UTC (35차)

출발점: 34차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 분리된 HEAD라 첫 `git push origin main`은 "Updates were rejected … its remote counterpart" 안내로 거절, fetch·checkout·ff 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-24 07:29 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 0dc768b**(state ready, 배포 2026-12-24 07:21:13 UTC. 12:53 UTC에 Netlify에서 읽음): 저장소 main(e001a26)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(93 → 95개). 메일 0통.

평가(34차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 5 / 인계 4. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(넷째 바퀴. 도자기·선물 가게의 개인사업자, 휴대폰으로 봄. 진열창에 놓을 받침 600 × 300 × 150 넷과 큐브 400 둘, 무마감. 알고 싶은 것: 운임까지 얼마인지, 언제 오는지, 직접 가져갈 수 있는지, 보낸 뒤 무슨 일이 생기는지. 첫 화면 → 가게 탭 → 구성기 → 주문 화면 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어. **opus 비평을 다시 띄움**: 캡처 8장, 순위 8개). 찾은 막힘과 고친 것:
1. **보낸 뒤 무슨 일이 생기는지 모름**(비평 1위): 단추 위에 "사야 하는 것은 아니다"뿐 → 세 단계(`#next-steps`).
2. **직접 수령이 어디인지·무료인지가 고르는 자리에 없음**(2위) → 단추 "We collect near Malmö (no freight)".
3. **굵은 합계가 최종 금액으로 읽힘**(3위): 운임 안내는 아래의 작은 회색 글 → 합계 표 안의 줄 `#freight-row`, 배송이면 합계의 이름이 "Total incl. VAT, before freight".
4. **"ready"를 "도착"으로 읽고, 그 문장이 화면 끝에 묻힘**(4위, 33차 비평 6위) → 합계 아래의 띠 `#ready-strip`.
5. **반입 범위 단추가 390 폭에서 네 줄, 짐 내리는 곳(loading dock)이라는 말**(5위) → 세로로 쌓고 "To the street door (standard)".
6. "Deadline"이라는 제목이 가게에 맞지 않음(7위) → "When do you need it?" / "När behöver ni möblerna?".
하지 않은 것(판단): 청구 묶음을 "같은 메일로"로 접기(6위), 첫 화면의 머리글(8위), 주문 줄의 도면·표시 단추 접기, 첫 화면의 접힌 묶음 셋을 하나로. 사이트로 풀 수 없는 막힘(그대로): 운임의 값, 납기의 확정, 선택 사양의 값, 판매자 정보, 답하는 시간.

바꾼 것
- 사이트(가): 위 1 ~ 6. 34차 검수의 결함 넷: 공백만인 필수 칸을 막음(결함 1), 청구 방식별로 적은 글을 기억하고 Private에 다녀와도 남음(3), 새로고침 뒤에도 청구 방식·글이 남음(4, 탭에 저장하고 보낸 뒤 지움), 390 폭의 독촉 안내는 단추 아래 한 문단·카드의 금액 줄은 왼쪽(5). Peppol 안내 글을 출처에 맞춰 고침("10자리, 붙임표 없이", "GLN은 0088: + 13자리"). 390 폭의 주문 화면은 4,067 → **4,296 px**로 길어짐(세 단계와 띠. 받아들임).
- 자동 연계(다): 개인 고객 기록의 청구서 초안을 걸어 봄(세 번 미룬 일): "Sent as" 줄을 빼고 "To pay, incl. VAT" 줄을 넣음. AUTOMATION 20절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 서비스·품목(나): 새 선택지·품목 없음(23 / 29, 6종). PLAN 9절 35차.
- 잠재 고객·광고(라): 270 → **285곳**(스웨덴 남부 밖의 대학·학생 15: 예비 미술학교와 folkhögskola. 요약 열람, 적합도·담당은 추정, 좌대 보유 여부 미확인). MARKETING 35차 절.
- 운영(마): OPS에 Peppol ID의 꼴(34차의 미확인을 닫음: 맞음)과 자체 정적 시험의 값 후보(성적서에서 읽은 값, 규격 원문 아님). 기준금리 2027 값은 찾지 못함.
- 벤치마크: Luminati Display, Plinths and Stuff(둘 다 영국, 요약 열람). BENCHMARK 35차 절.

내린 판단(DIRECTION 표에 9줄): 운임은 합계 표의 한 줄 / 날짜는 합계 아래의 띠 / 보내기 위의 세 단계, 답하는 시간은 적지 않음 / 반입 범위의 첫 선택지 이름과 세로 쌓기 / 청구 칸은 탭에만 저장, 공백만은 막음 / Peppol ID의 꼴은 계속 검사하지 않음 / 개인의 초안에는 청구 방식 줄 없음, 기한 없음은 둠 / 비평 6·8위는 이번에 하지 않음 / 남부 밖의 학교는 운송 견적 전에는 접촉 후보로 올리지 않음.

34차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(35차 작성)". 모두 유지, 하나 보강(Peppol 안내의 글).

보낸 메일: 없음.

가정·자리값으로 남긴 것: 세 단계의 글과 띠의 글(세션의 문안. 스웨덴어는 opus의 제안을 고쳐 씀, 원어민 검토 없음), "Collection near Malmö 0 kr"(직접 수령에 운임이 없다는 11차의 조건에서. 수령 장소의 주소는 여전히 YJ의 값), 새 15곳의 적합도와 구매 담당(추정), 자체 시험의 2,000 N(성적서에서 읽은 값이지 규격 원문이 아님).

보지 못한 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기, Chromium 밖의 브라우저, 스웨덴어 원어민 검토, 리서치의 원문(모두 요약 열람), 고친 뒤의 화면에 대한 둘째 비평(검수 에이전트만 봄). 리서치 담당 하나가 검색 결과가 아닌 쪽 안의 링크 넷을 열었다고 스스로 적음(gbgkonstskola.se 둘, plinthsandstuff.com 둘. 외부 연락·개인 연락처 없음. P-272의 전시 날짜와 벤치마크 B-2의 문의 항목이 그 쪽에서 옴).

### 검수 목록 (35차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 마지막 CSS를 고친 뒤의 빌드에서 Chromium으로 잰 것. 주문 화면의 주소 A = `/?order&items=riser.600.300.150.18.raw.domino*4~cube.400.400.400.18.raw.domino*2`)
1. A, 처음 상태(배송): 합계 표의 줄 `#total-row` "Total incl. VAT, before freight 18 750 kr"("Totalt inkl. moms, före frakt"), 그 아래 줄 `#freight-row` "Freight / in the quote"("Frakt / i offerten"). 1280: 420 × 30, y 약 1,008. 390: 350 × 30, y 약 1,169. 옛 문단 `.freight-line`("Freight: separate line on the quote")은 없음.
2. A: 합계 표 바로 아래 띠 `#ready-strip` "Approve today: ready about 〈날짜〉, then the carrier's delivery time. The quote confirms the date."("Godkänn i dag: klart omkring 〈날짜〉, sedan transportörens leveranstid. Offerten bekräftar datumet."). 날짜는 보는 날 + 5주(12-24에 보면 28 January 2027). 1280: 687 × 57, y 약 1,055. 390: 350 × 77, y 약 1,216.
3. A, "Delivery or collection" 아래 둘째 단추가 "We collect near Malmö (no freight)"("Vi hämtar nära Malmö (ingen frakt)"). 누르면 `#total-row`가 "Total, incl. VAT", `#freight-row`가 "Collection near Malmö / 0 kr"("Hämtning nära Malmö / 0 kr"), 띠가 "Approve today: ready to collect about 〈날짜〉. The quote confirms the date.".
4. A, 배송 상태: "How far should the carrier bring the pieces?" 아래 `#access-choices`의 단추 셋 "To the street door (standard)", "Carried indoors, ground floor", "Carried indoors, stairs or lift"("Till porten (standard)", "Inburet, markplan", "Inburet, trappa eller hiss"). 390 폭: 세로로 셋, 각 350 × 36. 1280 폭: 가로로 셋.
5. A: 날짜 묶음의 제목이 "When do you need it?"("När behöver ni möblerna?"). "Deadline"이라는 제목은 없음.
6. A, 보내기 단추 바로 위 `#not-binding`: "Sending the request does not bind you to buy. What happens next:"와 번호 목록 `#next-steps` 세 줄 "We send a written quote with freight and dates." / "You approve the quote and the drawings, or say no at no cost." / "We build, hand over and then send the invoice."("Det här händer sedan:" / "Vi skickar en skriftlig offert med frakt och datum." / "Ni godkänner offert och ritningar, eller tackar nej utan kostnad." / "Vi bygger, lämnar över och skickar sedan fakturan."). 390: 350 × 188.
7. A: `#invoice-peppol`을 누르면 안내 `#invoice-hint`가 "Swedish Peppol IDs are usually 0007: followed by the 10-digit organisation number, without the hyphen. Some buyers use a GLN instead, written 0088: followed by 13 digits. Your finance office knows which. The organisation number above is then required."("Svenska Peppol-ID är oftast 0007: följt av organisationsnumret med 10 siffror, utan bindestreck. Vissa köpare använder i stället GLN, …").
8. A: organisation에 글을 적고 email 칸에 `faktura@example.org`, `#invoice-peppol`을 눌러 `0007:5560000000`과 조직번호 `556000-0000`을 적은 뒤 → `#invoice-email`을 누르면 칸에 `faktura@example.org`가 그대로, 다시 `#invoice-peppol`이면 `0007:5560000000`. "Private"를 눌렀다가 "Company or organisation"으로 돌아와도 방식(Peppol)·ID·조직번호·단체 이름이 남음. **새로고침 뒤에도** 넷이 남음.
9. A, Peppol 상태에서 name·email·deliveryAddress를 채우고 `#invoice-to`에 빈칸만 넣어 보내면: 보내지지 않고(POST 없음) 그 칸의 안내가 "Write something other than spaces here."("Skriv något annat än mellanslag här."). `#org-number`에 빈칸만 넣어도 같음. 둘을 바로 적으면 보내지고 POST에 `invoiceMethod=peppol`, `invoiceTo=0007:5560000000`, `orgNumber=556000-0000`. 보낸 뒤에는 탭의 `sessionStorage`에 `sockel-order-invoice-v1`이 없음.
10. `/?order&internal&items=podium.300.300.1100.18.raw.domino*1`의 `#record-paste`에 `docs/research/fixtures-34/SK-20261001-OVER.json`을 붙이면: 390 폭에서 `#reminder-en`(235 × 34)과 `#reminder-sv`(244 × 34)가 위아래로 놓이고 안내 글 `.reminder-note`가 그 아래 한 문단(350 × 56). 1280 폭: 단추 둘이 한 줄, 안내는 그 아래 줄(687 × 38).
11. 같은 화면의 `#overview-files`에 fixtures-34의 `SK-20261001-OVER.json`, `SK-20261002-PAID.json`, `SK-20261003-HAND.json`, `SK-20261220-SOON.json`을 올리면 390 폭의 카드에서 "kr ex VAT: …" 줄이 다른 줄처럼 왼쪽 정렬(1280 폭의 표에서는 오른쪽).
12. 같은 화면의 `#record-paste`에 `docs/research/fixtures-35/SK-20261101-PRIV.json`(개인, 직접 수령, handedOver)을 붙이면 "Handed over 2026-12-12: invoice draft". `#stage-invoice`의 고객 칸(textarea)에 이름·주소를 적으면 `#invoice-status` "Ready. 9 100 kr ex VAT, as in quote SK-20261101-PRIV-Q1.". `#invoice-draft`를 누르면 `sockel-invoice-draft-SK-20261101-PRIV.html`: "To pay, incl. VAT: 11 375 kr"가 있고 "Sent as"는 없음. 그 파일을 390 폭으로 열어 가로 넘침 0.
13. 1280·390 폭, 영어·스웨덴어: 첫 화면, 구성기(`/?p=riser&w=600&d=300&h=150&t=18&f=raw`), A, 보낸 뒤 화면에서 가로 넘침 0, 화면 오류 0. 390 폭의 A는 약 4,296 px. 테스트 95개(`npm test`).
(로컬 빌드에서는 POST를 가로채 200으로 답하게 함. 내부 화면은 `&lang=sv`에서도 영어.)

### 검수 결과
(따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-35.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **c09825c**(올린 커밋과 같음), state ready, 배포 2026-12-24 13:10:23 UTC. Netlify를 한 번 읽어 일치(13:10:37 UTC). 이번 세션의 사이트 배포 횟수: 1.
- 떠 있는 커밋을 새 폴더에 빌드해(테스트 95개) 1280·390, 영어·스웨덴어로 본 검수 목록: **1 ~ 13 모두 있음**, 10 px를 넘는 수치 차이 없음, 화면 오류 0, 가로 넘침 0. 내려받기 파일(독촉 .txt 둘, 개인 고객 초안)이 실제로 받아지고 목록의 글이 들어 있음. 390 폭의 주문 화면 캡처를 직접 봄: 잘림·겹침 없음.
- 배포 주소를 여는 것은 실패(한 번): "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry." 로그인 화면은 보지 못함. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **검수가 찾은 결함**(심각 없음. "묶어서" 지시에 따라 **36차의 사이트 푸시에 묶음**):
  - 1(중간). 직접 수령을 골라도 세 단계의 첫 줄이 "… a written quote with freight and dates"로 남아 "no freight / 0 kr"와 어긋남 → 36차: 수령이면 "with the collection week".
  - 2(중간). 기본 보기(사업자, 부가세 별도)에서는 굵은 줄이 "Subtotal, excl. VAT"이고 "before freight" 줄은 보통 글씨: 굵은 값이 최종 금액으로 읽히는 문제가 절반만 풀림 → 36차: 굵은 줄의 이름에도 "before freight".
  - 3(낮음). 개인 고객 초안에 낼 금액이 두 번(표의 합계 줄과 `#to-pay`).
  - 4(낮음). 띠와 같은 문장이 날짜 묶음 아래에 한 번 더.
  - 5(낮음). 더 이른 날짜를 넣거나 "Faster if possible"을 골라도 띠의 날짜는 그대로(아래의 경고만 뜸).
  - 6(낮음). 단추에서 뺀 "loading dock"("lastkaj")이 아래 설명과 보낸 뒤 화면에는 남음(설명에 남긴 것은 판단, 보낸 뒤 화면은 36차가 맞춤).
  - 7(외관). 1280 폭에서 합계 표(420 px, 오른쪽)와 띠(687 px)의 왼쪽 선이 어긋남.
  - 8(전부터). 새로고침하면 청구 칸은 남지만 이름·메일·배송 주소는 남지 않음.
- 보지 않은 것(검수): 배포 주소의 실제 화면, Netlify의 실제 양식 접수, 인쇄, 화면 낭독기·키보드만으로, 다른 브라우저, 실제 휴대폰, 600 ~ 900 px 폭.

막힌 것(오류 문구)
- 리서치 열람 실패(잠재 고객·벤치마크 7건): orebrokonstskola.se 두 쪽 "ROBOTS_UNREACHABLE ... This site's rules for automated access (robots.txt) could not be read, so the page was not fetched.", vastsverige.com·gnesta.se·vk.se "Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved.", luminati.co.uk의 배송·반품 쪽과 약관 쪽 "PROVENANCE_REQUIRED ... The permission request for this URL was not answered in time. Do not retry.". 주소는 `docs/research/prospects-students-north-benchmark-35.md`의 끝.
- 리서치 열람 실패(운영): docs.peppol.eu의 코드 목록 두 쪽 "Not fetched: ... failed at its site (client_error)", statskontoret.se·digg.se·sfti.se(둘) "ROBOTS_UNREACHABLE", ambientedirect.com "REDIRECT DETECTED ... Status: 302 Found". 주소는 `docs/research/peppol-loadtest-rate-35.md`의 끝.
- 찾지 못함: 2027-01-01부터의 Riksbank 기준금리(공식 발표), Malmö stad의 Peppol ID, RISE의 가구 시험 서비스와 값, 새 학교 15곳의 2027 봄전 날짜와 좌대 보유 여부, 세 곳의 대표 경로, 벤치마크 두 곳의 맞춤품 취소 조건.

다음에 볼 것 (36차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(위 검수 결과). 다르면 보고 맨 위에.
- 사이트, 먼저 고칠 것(35차 검수의 결함 1 ~ 7): 수령일 때 세 단계의 첫 줄, 굵은 줄의 이름에 "before freight", 개인 초안의 겹친 금액, 띠와 겹치는 문장, 띠의 날짜가 급행·이른 날짜를 따르게(또는 그때는 띠를 경고로), 보낸 뒤 화면의 "loading dock", 1280 폭의 띠 너비.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(넷째 바퀴). 걸을 때 opus 비평. 후보: ① 주문 줄의 "Drawing (SVG)"·"Add your own mark"·무게를 휴대폰에서 "Details"로 접기(35차 비평) ② 합계 아래의 놓이는 넓이·가장 무거운 가구 줄 접기 ③ 첫 화면의 접힌 묶음 셋을 하나로, 머리글을 가게까지(비평 8위) ④ 청구 묶음을 "주문자와 같은 메일"로 줄이기(6위. 이번에 하지 않음: 다시 판단) ⑤ 학생 탭 여섯 줄·개인 고지 일곱 문단(34차부터).
- 자동 연계: 청구서 초안을 회계 프로그램이 읽는 꼴로(두 번 넘어옴: 36차의 첫 일), 개인 견적의 지급 일수를 숫자로 받을지.
- 잠재 고객: 졸업전을 여는 전시장(P-17, P-22, P-45)의 좌대 보유 여부, 스웨덴 남부의 1차 후보 한 표(둘 다 32차부터 넘어옴. **세 번 미룸**).
- 운영: 2027년 기준금리(1월 초), OPS 3번.
- 기록을 쓸 때: 검수용 스크립트의 틀은 이번 검수 목록의 순서와 같음(주문 화면 A 하나로 1 ~ 9). 내부 화면의 검수에는 `docs/research/fixtures-34/`와 `fixtures-35/`의 기록 파일. 시각은 `date -u`.

## 2026-12-24 06:52 UTC (34차)

출발점: 33차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 1d626e5에 머물러 있어 첫 `git push origin main`은 "Updates were rejected … its remote counterpart" 안내로 거절, fetch·ff 뒤 "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-24 02:25 UTC)은 저장소 data.json과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 4f953d9**(state ready, 배포 2026-12-24 02:20:07 UTC. 06:53 UTC에 Netlify에서 읽음): 저장소 main(18ec2d6)과 사이트 코드가 같음(그 뒤는 문서만). 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원격에 `survey` 브랜치가 새로 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(92 → 93개). 메일 0통.

먼저 한 것(33차가 넘긴 일): **25 ~ 32차의 검수 목록 86항목을 떠 있는 커밋 4f953d9에서 확인**. 따로 띄운 검수 에이전트(sonnet)가 그 커밋을 새 폴더에 빌드해 1280·390, 영어·스웨덴어로 봄: **있음 73 / 뒤 세션이 바꿈 13 / 없음 0 / 보지 않음 0**, 넘침 0, 화면 오류 0, 결함 없음(`docs/research/verify-backlog-34.md`). 가벼운 관찰 둘: 개인 고객의 Terms가 "the quote states how and when you pay"라 같은 화면의 은행 이체 문장과 어긋남(→ 이번에 고침), date 칸 안의 일부 Tab 정지점에 테두리가 없음(브라우저 기본 동작으로 보임, 두었음). 접수 양식은 Netlify 도구로 읽음: `order`(칸 41개, `cableOpening`·`cablePieces`·`adjustableFeet`·`receivingHours` 포함)와 `sample`(칸 9개)이 등록돼 있고 접수는 0건. 배포 주소를 여는 것은 실패: "curl: (56) CONNECT tunnel failed, response 403 / HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)". 로그인 화면도 보지 못함.

평가(33차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 떠 있는 커밋(33차의 사이트 코드)을 빌드해 주문 화면·내부 화면을 다시 봄: 케이블 단추 셋, 조절 발, `#not-binding`, paid 칸, 여러 기록의 표 있음, 오류 0. 감점: 검수 목록의 수치·주소가 세 세션째 틀림(390 폭 y, 9번의 주소), 고친 뒤의 확인을 스스로만 함, 새로 채운 조건 없음, 개인 고객의 Terms가 32차의 지급 문장과 어긋난 채 남음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **상업 갤러리 운영자**(넷째 바퀴. 직원 둘의 작은 주식회사, 조각전을 위해 포디움 300 × 300 × 1100 셋과 400 × 400 × 900 둘, 무마감. 회계는 외부 사무소가 보고 청구서는 PDF 메일이나 Peppol로 받음. 첫 화면 → 갤러리 탭 → 구성기 → 주문 화면 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어. 이번에는 opus 비평을 띄우지 않고 33차 비평의 남은 항목(5위)을 그대로 씀). 찾은 막힘과 고친 것:
1. **청구 방식이 드롭다운 안에 숨어 있고 무엇을 적어야 하는지 모름**(33차 비평 5위): "E-invoice (Peppol)"을 골라도 두 줄짜리 빈 칸뿐, Peppol ID의 꼴과 조직번호가 필요한지 알 수 없어 회계 사무소에 묻거나 메일로 물어야 함 → **단추 넷**(`#invoice-email`, `#invoice-peppol`, `#invoice-portal`, `#invoice-post`)과 방식마다 다른 칸·안내(`#invoice-hint`). Peppol이면 한 줄 칸(자리표시 `0007:5560000000`), 조직번호가 필수.
2. **개인으로 바꾸면 Terms의 지급 줄이 위의 문장과 어긋남**(백로그 검수의 관찰) → 은행 이체·카드와 Swish 없음·기한은 견적에서로 맞춤.
사이트로 풀 수 없는 막힘(그대로): 운임의 값, 납기의 확정, 선택 사양의 값, 판매자 정보. 후보로 남긴 것: 날짜 띠(33차 비평 6위), 390 폭의 반입 범위 단추, 학생 탭 여섯 줄, 개인 고지 일곱 문단, 첫 화면의 접힌 묶음 셋.

바꾼 것
- 사이트(가): 위 1·2. 접수 양식의 칸 이름은 그대로(`invoiceMethod`, `invoiceTo`, `orgNumber`)라 Netlify 양식은 바뀌지 않음.
- 자동 연계(다): 내부 화면의 "오늘"을 스웨덴 날짜로(`todayInSweden`, 32차 결함 9), 기한을 넘긴 invoiced 기록에 **독촉 문안 단추 둘**(영어·스웨덴어 .txt, 수수료·이자 숫자 없음), 여러 기록의 표를 600 px 이하에서 **카드**로(33차 검수 결함 7). AUTOMATION 19절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 서비스·품목(나): 새 선택지 없음(23 / 29, 6종). 케이블 구멍을 도면에 그리는 것은 판단으로 닫음. PLAN 9절 34차.
- 잠재 고객·광고(라): 255 → **270곳**(스코네 밖의 가게·진열 15: 예테보리 4, 스톡홀름 5, 우메오 2, 웁살라·칼스타드·린셰핑·외레브로 1씩. 요약 열람, 적합도·담당은 추정, 관광 안내 기준이 많아 영업 여부 미확인). MARKETING 34차 절.
- 운영(마): OPS 2번에 늦게 내는 청구서와 독촉(수수료 60 kr은 사전 합의, 이자 = 기준금리 + 8 %p, 450 kr, 공공 30일, 소비자. 요약 열람, 자문 아님).
- 벤치마크: Premier Woodshop(영국), TOSIZE(네덜란드). 둘 다 쪽만 읽음. BENCHMARK 34차 절.

내린 판단(DIRECTION 표에 6줄): 청구 방식은 단추 넷, Peppol이면 조직번호 필수, ID의 꼴은 검사하지 않음 / 첫 독촉은 수수료·이자 없이, 보내는 것은 사람 / 내부의 "오늘"은 스웨덴 날짜 / 케이블 구멍은 도면에 그리지 않음 / 스코네 밖의 가게는 운송 견적 전에는 접촉 후보로 올리지 않음 / 배포 주소를 여는 시도는 세션마다 검수에서 한 번만.

33차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(34차 작성)". 모두 유지, 하나 닫음(케이블을 도면에: 하지 않음).

보낸 메일: 없음.

가정·자리값으로 남긴 것: "스웨덴 Peppol ID는 보통 0007: + 조직번호"(Peppol의 스웨덴 조직번호 식별 체계가 0007이라는 일반 지식에서 쓴 안내. 이번 세션에 출처를 열어 확인하지 않음: **미확인**으로 두고 다음 세션이 SFTI·Peppol 쪽에서 확인), 자리표시 0007:5560000000은 꼴의 예이지 실제 번호가 아님, 새 15곳의 적합도와 구매 담당(추정), 독촉 문안의 글(세션의 문안이지 YJ가 정한 것이 아님).

보지 못한 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기로 새 단추를 듣는 것, Chromium 밖의 브라우저, 스웨덴어 원어민 검토(새 글: "Er ekonomiavdelning vet", "Betalningspåminnelse" 문안 포함), 리서치의 원문(모두 요약 열람), 개인 고객 기록의 청구서 초안(32차부터 넘어옴: 이번에도 걸어 보지 않음), opus 비평(이번에는 띄우지 않음).

### 검수 목록 (34차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`. 수치는 푸시 직전의 빌드에서 Chromium으로 잰 것)
1. `/?order&items=podium.300.300.1100.18.raw.domino*3~podium.400.400.900.18.raw.domino*2`: "Company or organisation"이 눌린 상태에서 제목 "How do you want the invoice?"("Hur vill ni ha fakturan?") 아래 단추 넷 `#invoice-email` "PDF by email", `#invoice-peppol` "E-invoice (Peppol)", `#invoice-portal` "Supplier portal", `#invoice-post` "Paper by post"("PDF via e-post", "E-faktura (Peppol)", "Leverantörsportal", "Papper per post"). 두 줄에 둘씩. 1280: 각 191 × 36, `#invoice-email`의 y 약 540. 390: 각 172 × 36, y 약 2,095. 처음에는 `#invoice-email`의 `aria-pressed`가 true. 드롭다운(select)은 없음.
2. 같은 화면, 처음 상태: 칸 `#invoice-to`가 한 줄 input(type email), 이름표 "Email address for invoices", 안내 `#invoice-hint` "A PDF invoice goes to this address after delivery. A shared address such as invoices@ or accounts@ works best."("En PDF-faktura skickas till adressen efter leverans. …").
3. `#invoice-peppol`을 누르면: 이름표 "Peppol ID or GLN"("Peppol-ID eller GLN"), `#invoice-to`가 한 줄 input(type text, placeholder `0007:5560000000`), 안내 "Swedish Peppol IDs are usually 0007: followed by the organisation number; a GLN has 13 digits. Your finance office knows it. The organisation number above is then required."("Svenska Peppol-ID är oftast 0007: följt av organisationsnumret; …"). 위의 "Organisation number" 칸(`#org-number`)에서 "optional" 글이 사라지고 `required`가 됨. 조직번호 없이 나머지를 채워 보내면 브라우저가 그 칸에서 막음(POST 없음).
4. `#invoice-portal`이나 `#invoice-post`를 누르면 `#invoice-to`가 두 줄 textarea, `#org-number`는 다시 optional. 안내는 "Write which portal it is and whether we must be registered as a supplier before the order. …" / "A paper invoice is posted here after delivery. …".
5. Peppol로 조직번호 `556000-0000`, ID `0007:5560000000`을 넣고 organisation·name·email·deliveryAddress를 채워 보내면(로컬 빌드에서는 POST를 가로채 200으로 답하게 함): POST에 `invoiceMethod=peppol`, `invoiceTo=0007:5560000000`, `orgNumber=556000-0000`. 보낸 뒤 화면에서 넘침 0.
6. `/?order&items=podium.300.300.1100.18.raw.domino*1`에서 "Private"("Privatperson")를 누르면: 청구 방식 단추가 없고, 접힌 "Terms: payment, tolerances, price, changes" 안의 첫 줄이 "Payment: by bank transfer against an invoice (bankgiro or account number on the invoice); card and Swish are not offered. The quote states when it is due. Nothing is charged before you approve it."("Betalning: banköverföring mot faktura (bankgiro eller kontonummer står på fakturan); kort och Swish erbjuds inte. …"). 옛 글 "the quote states how and when you pay"는 없음.
7. `/?order&internal&items=podium.300.300.1100.18.raw.domino*1`의 "Open an order record" 칸 `#record-paste`에 `docs/research/fixtures-34/SK-20261001-OVER.json`의 내용을 붙이면(기한 2026-12-04를 넘긴 invoiced 기록): `#overdue` "Due 2026-12-04: overdue. Send a reminder from the accounting program." 아래 `#reminder` 안에 단추 `#reminder-en` "Reminder text (English, .txt)"(235 × 34)와 `#reminder-sv` "Reminder text (Swedish, .txt)"(244 × 34), 곁에 "A first reminder without a fee: a reminder fee (at most 60 kr) may be charged only if it was agreed when the order was made, and the quote does not agree one.". 누르면 `sockel-reminder-SK-20261001-OVER-en.txt`(첫 줄 "Payment reminder: invoice 1001, order SK-20261001-OVER", 본문에 "Invoice 1001 dated 2026-11-04 fell due on 2026-12-04."와 "No reminder fee is charged for this reminder.")와 `…-sv.txt`(첫 줄 "Betalningspåminnelse: faktura 1001, order SK-20261001-OVER", "Ingen påminnelseavgift tas ut"). 파일에 "kr"·"%"가 든 금액·이율은 없음.
8. 같은 칸에 `SK-20261220-SOON.json`(기한 2027-01-19)을 붙이면: "Invoiced 2026-12-20 as 1001. Due 2027-01-19.", 독촉 단추 없음. `SK-20261002-PAID.json`이면 "Paid 2026-11-20 (invoice 1001). This order is closed: …", 독촉 단추 없음.
9. 같은 화면 아래 `#overview-files`에 fixtures-34의 `SK-20261001-OVER.json`, `SK-20261002-PAID.json`, `SK-20261003-HAND.json`, `SK-20261220-SOON.json`, `SK-20261001-OVER-quoted.json`을 올리면: `#overview-count` "4 orders · waiting for: invoiced 1, paid 2 · closed 1". **390 폭**: 표의 머리 줄이 보이지 않고 주문마다 테두리 있는 카드, 줄마다 "Last step: …", "Waits for: …", "kr ex VAT: 18 300 kr", "Due: 2026-12-04 overdue"(붉은 글씨), 표의 폭 350, `.overview-scroll`의 가로 넘침 0. **1280 폭**: 전과 같은 표(머리 "Order / Last step / Waits for / kr ex VAT / Due").
10. 1280·390 폭, 영어·스웨덴어: 첫 화면, 위 1의 주문 화면, 보낸 뒤 화면, 내부 화면(영어뿐)에서 가로 넘침 0, 화면 오류 0. 테스트 93개(`npm test`).
(내부 화면은 `&lang=sv`에서도 영어. 9의 "오늘"은 스웨덴 날짜라 기한 비교가 검수하는 날에 따라 달라짐: 2027-01-19 뒤에 보면 SOON도 overdue.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-34.md`)
- **판정: 반영됨.** 떠 있는 commit_ref **0dc768b**(올린 커밋과 같음), state ready, 배포 2026-12-24 07:21:13 UTC. Netlify를 한 번 읽어 일치. 이번 세션의 배포 횟수: 1.
- 떠 있는 커밋을 새 폴더에 빌드해(테스트 93개) 1280·390, 영어·스웨덴어로 본 검수 목록: **1 ~ 10 모두 있음**, 화면 오류 0, 가로 넘침 0. 내려받기 파일이 실제로 받아지고 목록의 글이 들어 있음. Netlify의 `order` 양식에 `invoiceMethod`·`invoiceTo`·`orgNumber`가 등록돼 있음(접수 0건).
- 배포 주소를 여는 것은 실패: WebFetch가 "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry." 로그인 화면은 보지 못함. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- 목록의 글·수치가 틀린 곳: 없음. 덧붙임: 9번의 18 300 kr은 운임 1 200 kr을 넣은 견적 합계이고 같은 파일의 기록 화면은 가구 값 17 100 kr을 보임(둘 다 맞는 값, 목록에 설명이 없었음).
- **검수가 찾은 결함**(심각 없음. YJ의 "묶어서" 지시에 따라 **이번에 다시 올리지 않고 35차의 사이트 푸시에 묶음**):
  - 1(낮음 ~ 보통). Peppol에서 `#invoice-to`와 `#org-number`에 공백만 넣어도 보내짐. portal의 textarea도 같음 → 35차: 공백만이면 막기.
  - 2(낮음). Peppol ID·GLN의 꼴·길이를 보지 않음 → 판단으로 둔 것(DIRECTION 표). 35차가 출처를 확인한 뒤 다시 봄.
  - 3(낮음). 청구 방식을 바꾸거나 Private에 갔다 오면 적어 둔 청구 주소가 지워짐 → 35차: 방식별로 값을 기억.
  - 4(참고). 새로고침하면 Peppol 선택이 email로 돌아감(다른 선택은 28·31차부터 남음) → 35차: 탭에 저장.
  - 5(외관). 390 폭에서 독촉 안내 글이 단추 옆에서 끊겨 줄이 바뀌고, 카드의 "kr ex VAT" 줄만 오른쪽 정렬 → 35차.
- 보지 않은 것(검수): 배포 주소의 실제 화면, 인쇄, 화면 낭독기, 다른 브라우저.

막힌 것(오류 문구)
- 배포 주소 열람(백로그 검수의 한 번): "curl: (56) CONNECT tunnel failed, response 403" / "HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)".
- 리서치 열람 실패 1건: konsumenternasbankochfinansbyra.se의 비용 안내 쪽 "PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry." 주소는 `docs/research/prospects-shops-benchmark-reminder-34.md`의 끝.
- 찾지 못함: 2027-01-01부터의 Riksbank 기준금리, 벤치마크 두 곳의 구성기 화면(검색 결과에 없는 주소라 열지 않음)과 PO·전자청구서 안내, 새 가게 15곳의 현재 영업 여부와 여덟 곳의 대표 메일.

다음에 볼 것 (35차)
- **먼저**: 떠 있는 커밋이 이 세션의 사이트 커밋과 같은지(아래 검수 결과). 다르면 보고 맨 위에.
- 사이트, 먼저 고칠 것(34차 검수의 결함 1·3·4·5): 공백만인 청구 칸 막기, 청구 방식별 값 기억과 새로고침 뒤 선택 유지, 390 폭의 독촉 안내 줄과 카드의 금액 줄 정렬.
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(넷째 바퀴). 후보: ① "오늘 승인하면 약 …"을 한 줄의 날짜 띠로(33차 비평 6위) ② 390 폭의 반입 범위 세 단추(68 px, 네 줄) ③ 학생 탭 여섯 줄 ④ 개인 고객 고지 일곱 문단 ⑤ 첫 화면의 접힌 묶음 셋. 걸을 때 opus 비평을 다시 띄울 것(이번에 건너뜀).
- 확인: "스웨덴 Peppol ID = 0007: + 조직번호"의 출처(SFTI·Peppol의 공개 쪽). 틀리면 안내와 자리표시를 고침.
- 자동 연계: 개인 고객 기록의 청구서 초안을 걸어 보고 테스트(32차부터 넘어옴. 세 번 미룸: 35차가 첫 일로), 청구서 초안을 회계 프로그램이 읽는 꼴로, 둘째 독촉(450 kr·이자)의 문안은 YJ가 수수료 조항을 정한 뒤.
- 잠재 고객: 졸업전을 여는 전시장(P-17, P-22, P-45)의 좌대 보유 여부, 스웨덴 남부의 1차 후보 한 표(둘 다 32차부터 넘어옴).
- 운영: OPS 7번의 남은 것(자체 정적 시험 값 후보의 근거). 2027년 기준금리(1월 초).
- 기록을 쓸 때: 검수 목록의 수치는 **마지막 CSS를 고친 뒤 다시 잰 값**으로(이번에 여백 14 px을 더한 뒤 다시 잼). 내부 화면의 검수에는 `docs/research/fixtures-34/`의 기록 파일을 쓰면 됨. 시각은 `date -u`.

## 2026-12-24 00:52 UTC (33차)

출발점: 32차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 1d626e5에 머물러 있어 첫 `git push origin main`은 "Updates were rejected … its remote counterpart" 안내로 거절, fetch·ff 뒤 다시 하니 "Everything up-to-date"). 프로젝트 문서의 갱신 시각은 저장소 data.json(12-23 19:30 UTC)과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC. 00:53 UTC에 읽음): 저장소 main(ebeb9ab)보다 여덟 세션 뒤처져 있음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(90 → 92개). 메일 0통.

평가(32차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. HEAD(ebeb9ab)를 빌드해 구성기·주문 화면을 1280·390에서 다시 봄: 접힌 줄 표시 단추, 개인 고객의 지급 문장(코드에서 확인), 오류 0. 감점: 검수 목록의 수치 둘이 또 틀림, 고친 뒤의 확인을 스스로만 함, invoiced에서 "회계 프로그램에서 본다"로 끝나 paid 칸이 없었음, 운영(마)을 건너뜀. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(넷째 바퀴. 3월 개막 전시에 포디움 400 × 400 × 1000 넷과 500 × 500 × 800 둘, 지자체 청구(Peppol·참조 코드), 하역장 배송, 바닥이 고르지 않은 오래된 건물, 둘에는 조명·태블릿용 전원, 전시장의 좌대는 보통 흰 칠. 첫 화면 → 구성기 → 주문 화면 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어). 캡처 여섯 장을 opus 비평에 줌(`docs/research/critique-33.md`). 찾은 막힘과 고친 것:
1. **전원 케이블을 적을 곳이 Notes뿐**(비평 1위) → "More choices"에 **Cable opening**: None / Notch at the floor / Notch at the floor and hole in the top, 고르면 "Which pieces get the opening?" 칸. 1280: 단추 y 약 2,472, 폭 125. 390: y 약 3,820, 폭 113.
2. **고르지 않은 바닥**(3위) → 체크 **Adjustable feet for an uneven floor**.
3. **흰 칠이 되는가를 구성기에서 알 수 없음**(2위. "White stain"이 불투명인지 모름, "무마감을 사서 칠하라"는 첫 화면에만) → 마감 단추 아래 한 문장(`#finish-note`, 1280 y 약 1,579, 390 y 약 1,858).
4. **보내면 사야 하는가**(8위) → 보내기 단추 위 `#not-binding`(390: 350 × 81).
5. **별도를 골라도 포함 합계가 큰 글씨**(7위의 절반) → 큰 줄이 보는 방식을 따름.
사이트로 풀 수 없는 막힘: 운임의 값이나 범위(운송 견적 전), "3월에 맞는가"의 확정(목공소 납기), 선택 사양의 값(목공소), 판매자 정보. 비평의 4위(줄마다 다른 선택 사양)·5위(청구 방식 단추와 Peppol 칸)·6위(날짜 띠)는 판단으로 두었거나 다음 세션 후보.

바꾼 것
- 사이트(가): 위 1 ~ 5. 두 선택은 주문 링크(`c=cable.top~feet.1`), 새로고침 뒤, 보낸 뒤 화면("Your choices", "The quote will answer"), 접수 양식(`cableOpening`, `adjustableFeet`), 인쇄 요약에 실림.
- 서비스·품목(나): 고를 수 있는 것 21 / 27 → **23 / 29**(케이블 구멍, 조절 발). 불투명 칠은 팔지 않는다고 적음. 품목 6종 그대로. PLAN 9절 33차.
- 자동 연계(다): 기록이 **paid**까지(지급 기한과 기한 넘김 표시), **기록 여럿의 단계별 표**, 케이블·발이 작업 지시서·인도 확인서·견적의 빈칸에 실림. 목공소 질문지 20번. AUTOMATION 18절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 잠재 고객·광고(라): 240 → **255곳**(전시를 설계·제작하는 회사 15: 스웨덴 11, 덴마크 4. 요약 열람 또는 검색 결과만, 적합도·담당은 추정). 자체 목공방이 있는 곳은 견줄 상대로 적음. MARKETING 33차 절.
- 운영(마): OPS 6번(납품)의 남은 것: 직접 수령의 인도·위험, 수리품 회수의 비용(köplagen·konsumentköplagen, 법문은 요약 열람, 자문 아님).
- 벤치마크: podierochmontrar.se(60 mm 케이블 구멍 178 SEK, 조절 발 402 SEK), galeriesockel.de(구성기의 숨김 케이블 배선). 둘 다 쪽만 읽음. BENCHMARK 33차 절.

내린 판단(DIRECTION 표에 10줄): 케이블 구멍을 선택지로, 치수는 사이트의 도면값 / 주문 전체에 하나의 선택 + "어느 가구" 칸(줄마다 다른 사양은 두지 않음) / 조절 발은 체크 하나, 범위는 적지 않음 / 불투명 칠은 팔지 않고 그렇게 적음 / "보내도 사야 하는 것은 아니다" / 합계의 큰 줄은 보는 방식을 따름 / 입금은 날짜만, 독촉은 회계 프로그램 / 여러 주문의 표는 저장하지 않음 / 자체 목공방이 있는 제작사는 적합도 낮게 / 직접 수령은 예약한 시간·서명한 때가 인도, 구조 결함의 회수 운임은 우리가, 하자 통지 기한은 법의 기본값(decisions의 "숨은 하자 통지 기한"을 닫음).

32차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(33차 작성)". 모두 유지, 하나 이어 씀(기록의 단계: paid).

보낸 메일: 없음.

가정·자리값으로 남긴 것: 케이블 홈 약 60 × 30 mm·구멍 약 60 mm(사이트의 도면값. 60 mm는 벤치마크의 지름과 같음, 홈의 크기는 근거 없는 세션의 값: 질문지 20번으로 물음), 조절 발의 방법과 범위(목공소), 새 15곳의 적합도와 구매 담당 역할(추정), "설계 중심 회사는 가구를 밖에서 산다"(추정), 수령·회수 규칙(세션의 판단이지 YJ가 정한 값이 아님).

보지 못한 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기로 새 단추·체크를 듣는 것, Chromium 밖의 브라우저, 스웨덴어 원어민 검토(새 글 포함: "kabelöppning", "urtag", "ställbara fötter"), 리서치의 원문(모두 요약 열람), 개인 고객 기록의 청구서 초안(32차에서 넘어옴, 이번에도 걸어 보지 않음), 접수 양식의 새 칸이 Netlify에 등록되는지(배포가 안 됨), 25 ~ 32차의 검수 목록.

### 검수 목록 (33차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`)
1. `/?p=podium&w=400&d=400&h=1000&t=18&f=birch`: 마감 단추 아래 `#finish-note` "Oil and stains let the grain show through. For a solid painted colour, such as exhibition white, choose unfinished and paint it yourselves: painting is not offered."("Olja och bets låter ådringen synas. Vill du ha en täckande målad färg, till exempel utställningsvitt, välj obehandlad och måla själv: målning erbjuds inte."). 1280: y 약 1,579(스웨덴어 1,544), 390: 약 1,858(1,840). `f=raw`이면 이 글 대신 전부터 있던 "Unfinished: sanded, …".
2. `/?order&items=podium.400.400.1000.18.birch.domino*4~podium.500.500.800.18.birch.domino*2*Lamp`: 접힌 묶음의 제목이 "More choices: packing, edges, cable opening, feet, load, matching, sample"("Fler val: paketering, kanter, kabelöppning, fötter, last, matchning, prov"). 390 폭에서는 접혀 있으니 눌러 폄.
3. 그 안: 제목 "Cable opening"("Kabelöppning")과 단추 셋 `#cable-none` "None (standard)", `#cable-base` "Notch at the floor", `#cable-top` "Notch at the floor and hole in the top"("Ingen (standard)", "Urtag vid golvet", "Urtag vid golvet och hål i toppen"). 1280: y 약 2,472, 폭 125, 높이 68(스웨덴어 52). 390: y 약 3,820, 폭 113. 아래 `#cable-note` "Standard: no opening. …". `#cable-top`을 누르면 글이 "The notch at the floor edge (about 60 × 30 mm, one side) and a round hole about 60 mm through the top, in the middle: a plug passes through. …"로 바뀌고 칸 `#cable-pieces` "Which pieces get the opening?"("Vilka möbler ska ha öppningen?")가 나옴(None일 때는 없음).
4. 같은 묶음: 체크 `#feet` "Adjustable feet for an uneven floor"("Ställbara fötter för ojämnt golv")와 안내 "Four screw feet under each piece, …". `#cable-top`과 `#feet`를 고르면 묶음 제목 곁의 글이 "2 changed from standard"("2 ändrat från standard").
5. 4의 상태에서 새로고침: `#cable-top`의 `aria-pressed`가 true, `#feet`가 체크된 채, 묶음이 열려 있음(390도). `/?order&items=podium.400.400.1000.18.birch.domino*4&c=cable.base~feet.1`을 열면 `#cable-base`가 눌려 있고 `#feet`가 체크됨.
6. 보내기 단추 바로 위 `#not-binding` "Sending the request does not bind you to buy. You get a written quote first and accept it only if it suits you."("Att skicka förfrågan förbinder dig inte att köpa. Du får först en skriftlig offert och accepterar den bara om den passar."). 1280: 388 × 61(스웨덴어 81), 390: 350 × 81.
7. 합계 표(`table.order-total`): "Show prices"가 "excl. VAT"이면 첫 줄 "Subtotal, excl. VAT"의 `tr`에 class `sum`(큰 글씨)이고 "Total, incl. VAT" 줄에는 없음. "incl. VAT"를 누르면 반대.
8. 3·4를 고르고 `#cable-pieces`에 "Lamp", 칸(organisation, invoiceTo, name, email, deliveryAddress)을 채워 보내면(로컬 빌드에서는 POST를 가로채 200으로 답하게 함): "Your choices"에 "Cable opening: notch at the floor and hole in the top, Lamp (price in the quote)"("Kabelöppning: urtag vid golvet och hål i toppen, Lamp (pris i offerten)")와 "Adjustable feet (price in the quote)"("Ställbara fötter (pris i offerten)"), "The quote will answer"에 "The price of the cable opening"("Priset för kabelöppningen")과 "The price of adjustable feet, and whether they suit your pieces".
9. `/?order&internal&items=podium.400.400.900.18.birch.domino*2*P-01`: 고객 화면에서 `#cable-top`과 `#feet`를 고른 뒤 내부 화면의 "Download job sheet (.txt)" → 파일에 "CABLE OPENING in EVERY piece: notch about 60 mm wide and 30 mm high at the floor edge, middle of one side (the back), AND a round hole about 60 mm through the top"와 "ADJUSTABLE FEET: four screw feet per piece".
10. 같은 주소의 "Open an order record"에 invoiced 기록을 붙이면(32차 목록 5 ~ 8의 순서로 만든 파일. 날짜는 오늘 이전): `#stage-done` "Invoiced <날짜> as 1001. Due <날짜>."(기한이 지났으면 굵게 "Due <날짜>: overdue. Send a reminder from the accounting program."), 제목 "Record the payment", 칸 `#p-date`, 상태 `#paid-status` "The payment date is missing."와 꺼진 단추 `#record-paid` "Download record marked as paid"(229 × 34). 청구일보다 앞선 날 → "The payment cannot be dated before the invoice (<날짜>).". 오늘 → "Ready to record. The amount stays in the accounting program." → `sockel-order-<ref>-paid.json`(`status` "paid", `dates.paid`). 그 파일을 붙이면 "Paid <날짜> (invoice 1001). This order is closed: keep the file with the year's accounts.", 단계 목록의 끝이 "paid: <날짜>".
11. 같은 화면 아래 `#record-overview` "Overview of several order records", 칸 `#overview-files`(여러 파일). 파일이 없을 때 "Choose the latest file of each order. …". 기록 다섯(같은 주문의 quoted·approved 둘 포함)과 기록이 아닌 JSON 하나를 올리면 `#overview-count` "4 orders · waiting for: ready 1, handedOver 1, paid 1 · closed 1" 꼴, 표의 머리 "Order / Last step / Waits for / kr ex VAT / Due", 같은 주문은 한 줄(더 나아간 쪽), 아래 "<파일 이름>: Not a Sockel order record (schema sockel-order/1).". 기한을 넘긴 줄은 "… overdue"(붉은 글씨).
12. 1280·390 폭, 영어·스웨덴어: 구성기, 위 2의 주문 화면(묶음을 편 채 390 폭의 쪽 높이 약 4,995), 보낸 뒤 화면, 내부 화면에서 가로 넘침 0, 화면 오류 0. 테스트 92개(`npm test`).
(25차 11항목, 26차 10항목, 27차 11항목, 28차 13항목, 29차 10항목, 30차 11항목, 31차 10항목, 32차 10항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-33.md`)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **f8a3349**(사이트 코드는 49cb960), 고친 뒤 **ab2b37f**. 01:15 ~ 01:22 UTC에 다섯 번 읽어 모두 같은 배포(둘째부터는 get-project만 읽었고 간격 일부는 2분에 못 미쳤다고 보고).
- **사유**(`netlify-open-deployments`): 최근 배포 다섯 건이 모두 skipped, 문구 **"Skipped due to account credit usage exceeded"**(맨 위가 f8a3349). 저장소 연결은 살아 있음.
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..f8a3349 -- src index.html public`): 커밋 18개(36c2df7 … 49cb960), 파일 15개. 모두 미배포.
- 떠 있는 판(6b46ca5를 빌드, 테스트 60개)에서: 33차 목록 1 ~ 8, 10, 11 **없음**, 9 **일부**(작업 지시서 단추만), 12 **일부**(넘침 0·오류 0, 테스트는 60개).
- 참고로 **올린 커밋 f8a3349를 따로 빌드**하면(배포된 것이 아님) 테스트 92개, 12항목 **모두 있음**(9는 아래 조건), 1280·390 × 영어·스웨덴어에서 정상 입력일 때 넘침 0·오류 0. 내려받기 파일이 실제로 받아지고 목록의 글이 들어 있음. 10·11은 이 세션이 저장소의 함수로 만든 시험 기록 파일을 씀.
- **목록의 글과 화면이 다른 곳**(목록이 부정확): 1번의 390 폭 y는 1,812(스웨덴어 1,794)이고 목록의 약 1,858(1,840)이 아님(세션이 잰 뒤 쪽 위쪽의 길이가 달라진 것으로 보임: 원인은 확인하지 않음) / 9번은 적힌 주소를 그대로 열면 앞서 고른 선택이 빠짐: 링크로 연 주문은 링크의 선택을 따르므로(28차의 규칙) `&c=cable.top~feet.1`을 붙이거나 내부 화면에서 다시 골라야 함 / 10·11번의 내부 화면은 `&lang=sv`에서도 영어(전부터 내부는 영어뿐).
- **검수가 찾은 결함**(심각 없음)과 처리:
  - 2(보통). "Which pieces get the opening?"의 값이 새로고침 뒤 사라져 빈 칸("모든 가구")이 됨 → **고침**(받는 시간처럼 탭에 저장, 보낸 뒤 지움).
  - 3(보통, 손으로 고친 파일에서만). 기록의 청구일이 "garbage"이거나 지급 일수가 1e8이면 쪽 전체가 빈 화면("Invalid time value"), 표에서는 파일 하나가 전체를 무너뜨림 → **고침**(기록을 읽을 때 거절: 날짜가 날이 아니거나 앞 단계보다 앞서면, 지급 일수가 0 ~ 365 밖이면).
  - 5(가벼움, 손으로 고친 파일에서만). `dates.paid`가 "hello"여도 "Paid hello"로 닫힘 → **고침**(같은 검사).
  - 4(가벼움). 띄어쓰기 없는 80자를 "어느 가구" 칸에 넣어 보내면 보낸 뒤 화면이 390에서 1,332, 1280에서 1,376까지 넘침 → **고침**(어디서든 줄바꿈).
  - 6(가벼움). `cablePieces`가 index.html의 정적 양식에 없음 → **고침**(칸을 더함. Netlify에서의 동작은 배포 전이라 확인 못 함).
  - 1(보통이라고 보고). 고객 화면에서 고른 뒤 `…&internal&items=…` 주소를 새로 열면 작업 지시서가 표준으로 나옴 → **두었음**: 결함이 아니라 28차의 규칙(링크가 선택을 실어 옴, `c=`가 없으면 표준). 목록 9번의 주소가 틀렸음.
  - 7(가벼움). 390 폭의 여러 기록 표는 옆으로 밀어야 "kr ex VAT"·"Due"가 보임 → **두었음**(34차 후보: 좁은 폭에서는 줄을 카드로).
  - 고친 것은 **이 세션이 테스트(92개. 깨진 날짜·일수의 거절을 기존 테스트에 더함)와 자기 빌드로만 다시 봄**(1280·390: 새로고침 뒤 칸의 80자, 보낸 뒤 넘침 0, 깨진 기록에 "The date for \"invoiced\" in the record is not a day.", 오류 0). 따로 띄운 둘째 검수는 하지 않음.
- 문제를 찾지 못한 것(검수): `<img onerror>`·`<b>` 입력은 꺾쇠가 지워진 글자로만 나옴, Tab 순서 cable-none → base → top → 칸 → feet, Enter·Space 작동, 언어를 바꿔도 선택 유지, 스웨덴어 고객 화면의 새 부분에 영어 없음, `#p-date`의 경계(청구 당일 허용, 내일 거절, 기한이 오늘이면 overdue 아님).
- 보지 않은 것: 배포 주소의 실제 화면, Netlify 양식 칸의 등록, 인쇄, 화면 낭독기, 다른 브라우저, 개인 고객 흐름, 25 ~ 32차의 검수 목록.
- 배포 주소를 직접 여는 것은 실패: "Not fetched: https://sockel-lab.netlify.app failed at its site (client_error), and nothing of the page was retrieved." 로그인 화면 자체는 보지 못함. 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25 ~ 32차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 풀고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25 ~ 33차가 함께 올라감. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

### 보고 뒤 YJ의 지시와 한 것 (12-24 02:20 UTC)
- YJ: Netlify 요금제를 올림(Personal). 사소한 업데이트는 묶어서 올릴 것, 지금은 24차에 머문 사이트에 33차까지를 실제로 반영할 것.
- 한 것: 지시를 `docs/DIRECTION.md`의 "배포는 묶어서"에 적고, 그 커밋 하나(**4f953d9**)를 올려 배포를 한 번 일으킴.
- **결과: 반영됨.** Netlify의 currentDeploy가 6b2c814c…로 바뀜: commit_ref **4f953d9**, state ready, 배포 2026-12-24 02:20:07 UTC(02:22 UTC에 읽음). 4f953d9의 사이트 코드는 ab2b37f(33차의 고친 판)와 같음(`git diff ab2b37f 4f953d9 -- src index.html public`이 비어 있음). 25 ~ 33차가 함께 올라감.
- 확인한 것과 아닌 것: 떠 있는 커밋이 저장소 main의 사이트 코드와 같다는 것은 Netlify에서 읽음. 화면 내용은 33차 검수가 f8a3349를 따로 빌드해 12항목을 봤고, 그 뒤의 고침(ab2b37f)은 세션이 스스로만 봄. **배포 주소의 실제 화면은 팀 로그인 뒤라 세션이 열어 보지 못함**: 25 ~ 32차의 검수 목록과 새 양식 칸(`cableOpening`, `cablePieces`, `adjustableFeet`, `receivingHours`, 양식 `sample`)의 Netlify 등록은 34차가 봄.
- 이번 세션의 배포 횟수: 1(이 커밋). 그 앞의 푸시 넷은 크레딧 한도로 건너뛰어졌음.

막힌 것(오류 문구)
- **배포**: 시작할 때 떠 있는 커밋이 6b46ca5(24차). 위 "검수 결과".
- 열람 실패(리서치 10건): hangmen.se·independentdekor.se·snickeribyrån.se "ROBOTS_UNREACHABLE: This site's rules for automated access (robots.txt) could not be read, so the page was not fetched.", hedeatelje.se·byggochkonsult.se·skr.se의 ALOS 05 본문 "failed at its site (client_error), and nothing of the page was retrieved.", kistone.se·utställningsformgivning.se "REDIRECT DETECTED … Status: 302 Found", hallakonsument.se 두 쪽 "failed at its site (client_error) … The URL redirects to https://www.konsumentverket.se/…". 주소와 전문은 `docs/research/prospects-builders-benchmark-pickup-33.md`의 끝.
- 리서치 담당이 스스로 적은 경계: kistone.se를 도구의 안내대로 한 번 더 불렀음(다시 302). 열람 결과에 섞여 나온 개인 이름·메일·휴대전화는 적지 않음. 외부 연락 없음. 이 세션이 덧붙인 조치: P-255의 연락 경로에서 전화번호를 빼고 대표 메일만, P-252는 연락 양식만 적음.
- 찾지 못함: 전시 제작사가 좌대를 어디서 언제 사는지 직접 말하는 자료, 케이블 구멍의 위치를 정해 둔 판매자, 수령 확인서의 공공 지침, 작은 제작자의 수령 시간대 관행, 사업자 간 반송 운임의 명문 규정.

다음에 볼 것 (34차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25 ~ 33차의 검수 목록을 배포된 판에서 확인(새 양식 칸 `cableOpening`, `adjustableFeet`, `receivingHours`와 양식 `sample`이 Netlify에 등록됐는지 포함). 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **상업 갤러리 운영자**(넷째 바퀴). 후보: ① 청구 방식을 단추로 보이고 Peppol을 고르면 Peppol ID·조직번호를 묻기(비평 5위. 먼저 걸어 볼 것) ② "3월에 맞는가"를 한 줄의 날짜 띠로(6위) ③ 390 폭의 반입 범위 세 단추(68 px, 네 줄) ④ 학생 탭 여섯 줄(32차에서 넘어옴) ⑤ 개인 고객 고지 일곱 문단(같음) ⑥ 첫 화면의 접힌 묶음 셋(30차에서 넘어옴).
- 서비스: 케이블 구멍의 위치를 그림으로(치수 도면 SVG에 홈·구멍을 그리기), 조절 발의 범위(목공소 답 뒤).
- 자동 연계: 개인 고객 기록의 청구서 초안을 걸어 보고 테스트(32차 결함 4), "오늘"을 스웨덴 날짜로(결함 9), 독촉 문안 견본, 청구서 초안을 회계 프로그램이 읽는 꼴로.
- 잠재 고객: 졸업전을 여는 전시장(P-17, P-22, P-45)의 좌대 보유 여부, 스웨덴 남부의 1차 후보 한 표(둘 다 32차에서 넘어옴: 이번에 전시 제작사를 먼저 함).
- 운영: OPS 7번의 남은 것(자체 정적 시험 값 후보의 근거).
- 기록을 쓸 때: 글은 파일로 쓴 스크립트로 넣을 것(이번에 스크립트가 중간에 멈춰 목록이 두 번 붙을 뻔함: 붙이는 단계는 다시 돌려도 되게 쓸 것). 시각은 `date -u`. 작업 폴더가 옛 커밋에 머물러 있으니 시작할 때 fetch·ff부터. `grep … | rev`처럼 긴 줄을 뒤집는 명령이 2분 제한에 걸린 일이 있음.

## 2026-12-23 18:52 UTC (32차)

출발점: 31차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 1d626e5에 머물러 있어 fetch·ff 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-23 13:30 UTC)은 저장소 data.json(13:30 UTC)과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC. 18:53 UTC에 읽음): 저장소 main(55d480f)보다 일곱 세션 뒤처져 있음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치는 보지 않음). `npm ci`·테스트·빌드 통과(88 → 90개). 메일 0통.

평가(31차, 합계 20): 근거 3 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. HEAD(55d480f)를 빌드해 표시 칸·링크·내려받기 묶음·학생 탭을 다시 봄: 있음, 오류 0. 감점: 검수 목록의 수치 넷이 틀림, 표시 칸이 모든 줄에 늘 보여 줄이 길어짐, quoted 기록에 견적 금액이 없음, 유령 줄을 검수가 찾음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(셋째 바퀴. 같은 반 셋이 포디움 300 × 300을 높이 둘로 넷 주문, 무마감, 자기 돈. 첫 화면 `#students` → 가장 싼 포디움 → 주문 화면 → "Private". 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. **쓸 일이 없는 칸이 줄마다 있음**(31차의 "Your mark for this line"과 세 줄짜리 안내. 390 폭에서 첫 줄 365 px, 다음 줄 295 px) → 줄마다 단추 "+ Add your own mark (position number, room or name)" 뒤로 접음. 표시가 있는 줄(링크로 온 것 포함)과 한 번 연 줄은 열린 채. 표시 없는 줄 **365 → 304 px**(390), 309 → 246 px(1280).
2. **"어떻게 내나"가 견적이 올 때까지 안 보임**("How you pay is stated in the quote") → "You pay by bank transfer against an invoice (bankgiro or account number on the invoice); card and Swish are not offered. The quote states when the payment is due." 학생 탭에도 한 문장.
3. **한 반이 함께 주문하는 길이 안 보임**(각자 주문하면 운임이 각자) → 학생 탭에 "Ordering as a class? …": 한 주문, 줄마다 이름(줄 표시), 주문 링크를 돌려 각자 자기 줄을 확인, 운임 한 줄. 새 코드 없이 31차의 줄 표시와 28차의 링크로 됨.
4. 31차 검수의 결함 4: 표시에서 `:`가 말없이 지워짐 → `, : +`를 받고, 안내에 "Up to 24 characters: letters, digits, spaces and . , : + _ / # -".
사이트로 풀 수 없는 막힘: 언제 내는지(제작 전 / 인도 뒤), 운임, 확정 값·날짜, 판매자 정보(등록 전). 전과 같음.

바꾼 것
- 사이트(가): 위 1 ~ 4. 내부 화면의 견적·승인·단계 단추가 브라우저 기본 모양이던 것을 사이트의 모양으로(테두리, 둥근 모서리 4 px, 높이 35 px).
- 서비스·품목(나): 고를 수 있는 것 21 / 27 그대로, 품목 6종 그대로. 지급 방법을 정해 적음(판단). 자동 두께·카드 결제·단체 할인은 두지 않음. PLAN 9절 32차.
- 자동 연계(다): 기록이 **ready → handedOver → invoiced**까지. 인도 확인서가 기록에서, **청구서 초안**(영어·스웨덴어)이 기록에서 나옴. 견적의 금액이 기록의 `quote`에 남음. 목공소 질문지 19번. AUTOMATION 17절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 잠재 고객·광고(라): 225 → **240곳**(스웨덴 남부의 상업·사설 갤러리 15: 스코네 3, 할란드 1, 스몰란드·칼마르 3, 외란드 7, 블레킹에 1. 모두 요약 열람, 적합도·담당은 추정). 지역 행사 달력(2027 날짜는 2026에서 추정). MARKETING 32차 절.
- 운영(마): 이번에는 다루지 않음(OPS 6번의 남은 것은 33차).
- 벤치마크: Puffin Plastics(맞춤 아크릴 좌대, 즉시 값), unfnshed(벤치 구성기). 둘 다 쪽만 읽음. BENCHMARK 32차 절.

내린 판단(DIRECTION 표에 9줄): 줄 표시 칸을 접음 / `, : +`를 받음 / 개인 고객은 청구서 + 은행 이체, 카드·Swish 없음 / 반 단위 주문은 새 기능 없이 안내, 단체 할인 없음 / 견적 금액을 기록에 남기고 이름·주소는 남기지 않음 / 청구서는 초안만, 번호와 발송은 회계 프로그램, 인도 전에는 만들지 않음 / 자동 두께·값 상자의 배송비·카드는 가져오지 않음 / 운영 형태 미확인 세 곳도 상업 갤러리로 넣음 / decisions의 "목공소 실제 공임과 납기"를 질문지 줄에 합침(14 → 13줄).

31차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(32차 작성)". 대부분 유지, 하나 수정(줄 표시 칸을 접음), 하나 이어 씀(기록의 단계).

보낸 메일: 없음.

가정·자리값으로 남긴 것: 새 15곳의 적합도와 구매 담당 역할(추정), 2027 지역 행사 날짜(추정), "사는 때는 개막 4 ~ 8주 전"(출처 없는 추정). "은행 이체로 낸다"는 세션의 판단이지 YJ가 정한 값이 아님(되돌리는 방법은 DIRECTION 표).

보지 못한 것: 배포 주소의 실제 화면, 청구서 초안·인도 확인서의 인쇄, 개인 고객 기록의 청구서 초안(테스트 없음: 기관 기록만 걸어 봄), 화면 낭독기로 접힌 표시 단추를 듣는 것, Chromium 밖의 브라우저, 스웨덴어 원어민 검토(새 글 포함), 리서치의 원문(모두 요약 열람), 25 ~ 31차의 검수 목록(배포가 안 됨).

### 검수 목록 (32차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`)
1. `/?order&items=podium.300.300.900.18.raw.domino*2~podium.300.300.1100.18.raw.domino*1*Anna%20K~podium.300.300.900.18.raw.domino*1`: 줄 셋. 첫째·셋째 줄에는 입력칸이 없고 단추 "+ Add your own mark"("+ Lägg till egen märkning", id `mark-add-1`, `mark-add-3`)와 곁의 글 "(position number, room or name)"("(positionsnummer, rum eller namn)"). 둘째 줄에는 칸 `mark-2`(값 "Anna K")가 열려 있고 안내 글은 없음. 390: 단추 y 약 434 / 1,201, 폭 143(스웨덴어 168), 높이 40. 1280: y 약 442 / 1,040. 사양 상자(`.order-spec`)의 높이 390에서 304 / 295 / 304, 1280에서 246 / 254 / 246(값까지 든 줄 전체는 388 / 379 / 388, 295 / 303 / 295: 검수가 잼).
2. 같은 화면: `mark-add-1`을 누르면 칸 `mark-1`이 나오고 초점이 그 칸에 있음. 그 아래 안내 "A mark is your own position number, room or name for a line. … Up to 24 characters: letters, digits, spaces and . , : + _ / # -"("En märkning är ert eget positionsnummer, rum eller namn … Högst 24 tecken: …"). `2:1 A+B, <x>`를 치면 값이 `2:1 A+B,x`. 첫 줄의 "Remove"를 누르면 줄 둘이 남고 "Anna K"가 `mark-1`, 단추는 `mark-add-2`.
3. 같은 화면: "Who is ordering?"에서 "Private"("Privatperson")을 누르면 그 아래 "… You pay by bank transfer against an invoice (bankgiro or account number on the invoice); card and Swish are not offered. The quote states when the payment is due."("… Du betalar med banköverföring mot faktura (bankgiro eller kontonummer på fakturan); kort och Swish erbjuds inte. I offerten står när betalningen förfaller."). "How you pay is stated in the quote"는 없음.
4. `/#students`: 탭 "Degree show, or a small budget"의 목록이 여섯 줄. 다섯째 줄에 "You pay by bank transfer against an invoice: no card and no account are needed."("Du betalar med banköverföring mot faktura: inget kort och inget konto behövs."), 여섯째 줄 "Ordering as a class? Put everyone's pieces in one order …"("Beställer ni som klass? …"). 묶음 높이 390 약 791(스웨덴어 840), 1280 약 459.
5. `/?order&internal&items=podium.400.400.900.18.birch.domino*2*P-01`: "Download order record (.json)"으로 받은 파일의 `ref`를 `SK-20261223-AB12`, `dates.received`를 `2026-12-23T08:00:00.000Z`로 고쳐 "Or paste the orderRecord field …"에 붙이고, 견적 칸을 채워(freight 1200, ready 2027-02-01, valid 2027-01-15, payment days 30, tolerance 2) "Download record marked as quoted" → 파일에 `"quote": {"extras":[{"reason":"freight","kr":1200}],"totalExVatKr":11400,"readyDate":"2027-02-01","paymentDays":30,"paymentText":""}`. 그 파일을 붙여 승인을 기록(31차 목록 7)해 받은 approved 파일을 붙이면: 작업 지시서 단추 아래에 "Record that the workshop reports the pieces ready", 칸 `#s-date`, 상태 글 "The day is missing.", 단추 "Download record marked as ready"(`#record-stage`, 꺼져 있음). 날짜를 오늘로 하면 "Ready to record. Next: the handover receipt."와 단추가 켜짐 → `sockel-order-SK-20261223-AB12-ready.json`(`status` "ready").
6. 5의 ready 파일을 붙이면: "Record the handover", 단추 "Download handover receipt SK-20261223-AB12"(`#record-receipt`) → `sockel-handover-receipt-SK-20261223-AB12.html`(약 3.2 kB, "Märkning / Mark: P-01"), 날짜를 적고 "Download record marked as handed over" → `…-handed-over.json`(`status` "handedOver").
7. 6의 handed-over 파일을 붙이면: "Handed over <날짜>: invoice draft", 칸 `#i-customer`, `#i-reference`, 단추 "Draft in English / Draft in Swedish", 상태 글 "Customer name and address are missing."와 꺼진 단추 "Download invoice draft SK-20261223-AB12"(`#invoice-draft`). 고객 칸을 채우면 "Ready. 11 400 kr ex VAT, as in quote SK-20261223-AB12-Q1." → `sockel-invoice-draft-SK-20261223-AB12.html`(약 2.5 kB): 맨 위 "DRAFT, not an invoice: … SPECIMEN: the seller is not registered yet.", "Invoice number: given by the accounting program", "Due: <오늘 + 30일>", "Quote: SK-20261223-AB12-Q1", 줄 "Freight to your address 1 200 kr", "Total ex VAT 11 400 kr", "VAT 25 % 2 850 kr", "To pay, incl. VAT 14 250 kr", "Your mark: P-01". 스웨덴어로 받으면 제목 "Fakturautkast …". 390 폭으로 열어 가로 넘침 0.
8. 같은 화면: `#i-number`에 "1001", `#i-date`에 오늘 → "Download record marked as invoiced"(`#record-invoiced`) → `…-invoiced.json`(`status` "invoiced", `invoiceNumber` "1001"). 그 파일을 붙이면 "Invoiced <날짜> as 1001. The payment is followed in the accounting program."이고 단계 목록의 끝이 "invoiced: <날짜>", "paid: next". handed-over 파일에서 `quote`를 지우고 붙이면 "This record holds no quote amounts …"와 꺼진 초안 단추.
9. 기록 화면("Open an order record")의 단추("Download record marked as …", "Download job sheet SK-…" 등)가 테두리 1 px·둥근 모서리 4 px·높이 약 35 px(전에는 브라우저 기본 모양).
10. 1280·390 폭, 영어·스웨덴어: `/#students`, 위 1의 주문 화면(단추를 누르기 전과 후), 내부 화면에서 가로 넘침 0, 화면 오류 0. 테스트 90개(`npm test`).
(25차 11항목, 26차 10항목, 27차 11항목, 28차 13항목, 29차 10항목, 30차 11항목, 31차 10항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-32.md`)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **ecf9dde**(사이트 코드는 0d2fc9d), 고친 뒤 **0f4674a**. 19:13 ~ 19:20 UTC에 다섯 번 읽어 모두 같은 배포(셋째·넷째는 2분 간격을 지키지 못했고 다섯째는 get-project만 읽었다고 보고).
- **원인을 이번에는 읽음**(`netlify-open-deployments`): 최근 배포 다섯 건이 모두 skipped, 문구는 **"Skipped due to account credit usage exceeded"**(ecf9dde 푸시분 포함). 저장소 연결은 살아 있고(푸시마다 배포가 생김) 크레딧 한도가 막고 있음.
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..ecf9dde -- src index.html public`): 25 ~ 31차의 커밋들(36c2df7 … ab8de18)과 0d2fc9d(32차). 그 뒤 0f4674a(32차 고침). 모두 미배포.
- 떠 있는 판(6b46ca5를 빌드, 테스트 60개)에서: 32차 목록 1 ~ 9 **없음**, 10 **일부**(넘침 0·오류 0, 테스트는 60개). 개인 고객의 지급 문구는 아직 "Card payment is being set up; until then we send a payment link."(뒤 세션들이 바꾼 글).
- 참고로 **올린 커밋 ecf9dde를 따로 빌드**하면(배포된 것이 아님) 테스트 90개, 10항목 **모두 있음**, 1280·390 × 영어·스웨덴어에서 넘침 0·오류 0. 내려받기 파일이 실제로 받아지고 목록의 글이 들어 있음.
- **목록의 글과 화면이 다른 곳**(목록이 부정확. 화면은 맞음): 1번의 줄 높이 304 / 295 / 304(390), 246 / 254 / 246(1280)은 사양 상자(`.order-spec`)의 높이이고, 값까지 든 줄 전체는 388 / 379 / 388, 295 / 303 / 295 / 9번의 4 px·35 px는 기록 화면("Open an order record")의 단추만이고, 그 위 작업 시트 쪽 단추는 6 px·39 px로 전과 같음.
- **검수가 찾은 결함**(심각 없음)과 처리:
  - 1(보통). 표시 칸을 연 뒤 줄을 "Remove"하면 초점이 다른 빈 표시 칸으로 튐 → **고침**(`autoFocus`를 빼고 단추를 누를 때 한 번만 초점).
  - 2(보통). 청구서 초안이 `#i-date`를 보지 않고 오늘 날짜로 청구일·지급일을 적음 → **고침**(칸의 날짜가 인도일 ~ 오늘 사이면 그 날짜, 아니면 오늘. 칸의 글에 적음).
  - 3(보통). 인도 확인서에 줄 표시가 없음 → **고침**("Märkning / Mark: …").
  - 5·6(가벼움). 확인서에 viewport가 없고, 띄어쓰기 없는 긴 고객 칸이 390 폭의 초안을 43 px 넘김 → **고침**(viewport, 어디서든 줄바꿈).
  - 7(가벼움). 손으로 고친 기록의 `"quote": {}`에 화면이 백지 → **고침**(기록을 읽을 때 거절: "The quote amounts in the record cannot be read.").
  - 8(가벼움). 승인 뒤에는 할 수 없는 "Make the quote again" 안내 → **고침**("Type the invoice from the quote that was sent.").
  - 10(가벼움). 청구서 번호 "..."이 통과 → **고침**(글자나 숫자가 하나는 있어야 함).
  - 4(가벼움). **두었음**(33차 후보): 개인 고객의 초안이 줄 단가를 부가세 제외로 적고 지급일이 "as stated in the quote"(판단: 회계 프로그램에 넣는 꼴. 걸어 보고 테스트할 것).
  - 9(가벼움). **두었음**: "오늘"이 UTC 날짜라 스웨덴 시각 00:00 ~ 01:00(여름 02:00)에는 그날 날짜가 "미래"로 거절됨(31차의 승인 기록도 같음).
  - 고친 것은 **이 세션이 테스트(90개)와 자기 빌드로만 다시 봄**(390 폭: 줄을 지운 뒤 초점·줄 수, 확인서 3.2 kB, 초안 2.5 kB, 오류 0). 따로 띄운 둘째 검수는 하지 않음.
- 보지 않은 것: 배포 주소의 실제 화면, 인쇄, 화면 낭독기, 다른 브라우저, `#record-file`로 파일 올리기, 25 ~ 31차의 검수 목록.
- 배포 주소를 직접 여는 것은 실패: "403 Forbidden (agent proxy: no rule or network setting allows this host)". 로그인 화면이 아니라 이 세션의 네트워크 설정이 막은 것. 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25 ~ 31차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 풀고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25 ~ 32차가 함께 올라감. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

막힌 것(오류 문구)
- **배포**: 시작할 때도 끝날 때도 떠 있는 커밋이 6b46ca5(24차). 최근 배포 다섯 건이 "Skipped due to account credit usage exceeded". 위 "검수 결과".
- 열람 실패(리서치 11건): riksdagen.se의 법령 쪽 "SERVER_ERROR: There was an error while fetching.", varberg.se 같은 문구, arstadskonsthall.se "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry.", skanekonst.se "ROBOTS_UNREACHABLE: …", galleriforss.se·gomagallery.se·en.oland.se "REDIRECT DETECTED … 302", osterlen.se·gallerihantverket.se·rentevent.se "failed at its site (client_error), and nothing of the page was retrieved." 주소와 전문은 `docs/research/prospects-south-galleries-benchmark-32.md`의 끝.
- 리서치 담당이 스스로 적은 경계: 검색 결과가 아닌 쪽 안의 링크 하나(arstadskonsthall.se)를 열려 했음(권한 요청 무응답으로 내용은 받지 못함). 외부 연락과 개인 연락처 기록은 없음. "원문 열람"은 모두 도구의 요약이라 저장소에서는 "요약 열람"으로 적음.
- 찾지 못함: 2027년 Konstrundan·외란드 행사의 공개 날짜, 옌셰핑 권역의 갤러리, 남부 갤러리가 받침을 사는 곳과 때를 직접 말하는 자료, 두 벤치마크의 맞춤품 취소 조건, 법령 원문의 문구(철회권 예외는 ARN 결정의 인용으로만 확인: 2 kap. 11 § 3).

다음에 볼 것 (33차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25 ~ 32차의 검수 목록을 배포된 판에서 확인(새 양식 `sample`, 새 칸 `receivingHours`가 Netlify에 등록됐는지 포함). 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(넷째 바퀴). 후보: ① 첫 화면의 접힌 묶음 셋을 하나로 합칠지(30차에서 넘어옴) ② 학생 탭이 여섯 줄로 길어짐(390 폭 791 px): 줄을 묶거나 접을지 ③ 개인 고객의 청구서 초안(줄은 부가세 제외)을 걸어 보고 테스트 ④ 주문 화면의 "Private" 고지가 일곱 문단: 꼭 보여야 하는 것과 접을 수 있는 것을 가르기(소비자 고지는 접으면 안 되는 것이 있음: 26차의 규정 정리 참조).
- 자동 연계: paid 날짜 칸, 기록 파일 여럿을 한 번에 열어 단계별 건수를 보는 내부 표, 청구서 초안을 회계 프로그램이 읽는 꼴로 낼 수 있는지.
- 잠재 고객: 졸업전을 여는 전시장(P-17, P-22, P-45)의 좌대 보유 여부, 스웨덴 남부의 1차 후보 한 표(2027년 2 ~ 3월에 승인해야 하는 곳).
- 운영: OPS 6번(납품)의 남은 것: 직접 수령 장소·시간대의 틀, 수리품 회수. 이번에 건너뜀.
- 기록을 쓸 때: 글은 파일로 쓴 스크립트로 넣을 것. 시각은 `date -u`. 작업 폴더가 옛 커밋에 머물러 있으니 시작할 때 fetch·ff. 긴 Bash 호출이 "Repeat the identical Bash call once now"로 한 번 되돌아오는 일이 있음: 같은 호출을 그대로 한 번 더 하면 됨.

## 2026-12-23 12:52 UTC (31차)

출발점: 30차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 1d626e5에 머물러 있어 첫 시험은 non-fast-forward 안내, fetch·ff 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-23 07:40 UTC)은 저장소 data.json(07:40 UTC)과 같음: 복구할 것 없음. **시작할 때 떠 있는 커밋은 6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC. 12:53 UTC에 읽음): 저장소 main(f25b1ef)보다 여섯 세션 뒤처져 있음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치가 보이나 main만 봄). `npm ci`·테스트·빌드 통과(83 → 87개). 메일 0통.

평가(30차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. HEAD(f25b1ef)를 빌드해 탭 넷, 받는 시간 칸, 접힌 묶음, 내부 화면의 견적 칸을 다시 봄: 목록대로. 감점: 개인 고객 견적서의 줄 단가가 부가세 제외, quoted 기록에 견적 번호가 남지 않음, P-203이 폐업한 가게, 둘째 검수를 따로 띄우지 않음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(셋째 바퀴. 작은 전시 공간의 설계를 맡아 모형 테이블 하나와 포디움 셋을 방마다 놓음. 자기 가구 목록의 번호가 M-01, P-01 … 이고, 주문은 고객이 함. 첫 화면 `#designers` → 테이블 1200 × 1000 × 450 → 포디움 → 주문 화면 → 주문 링크. 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. **"어느 조각이 어디에 놓이는지"를 적을 곳이 없음**(같은 포디움 셋은 한 줄 "3 ×"가 되고, 방·위치는 메모 칸에 글로 쓰거나 메일로 표를 보내야 함. 목공소 라벨에도 없어 설치하는 사람이 다시 물음) → 줄마다 "Your mark for this line"(선택, 24자). 주문 링크(`…*1*M-01`), 전체 도면 SVG·DXF의 줄 제목, 주문서, 접수 양식의 줄, 보낸 뒤 화면, 주문 기록(`lines[].mark`), 작업 지시("CUSTOMER'S MARK: …"), 견적서에 실림. 표시가 있는 줄에는 같은 설계를 더해도 합쳐지지 않음.
2. **배치 검토에 쓸 3D가 없음**(SVG·DXF는 2D) → 구성기의 "Drawings and specification sheet" 안에 "3D model (OBJ, in mm)". 판마다 상자 하나, 바닥이 Y = 0.
3. **첫 화면의 설계자 탭이 무엇을 받는지 말하지 않음**(문단 하나와 단추 둘) → "What you take with you, without writing to us:" 목록 넷과 견본 링크.
4. 30차 검수가 남긴 것: 받는 시간이 새로고침하면 지워짐 → 탭에 저장(링크에는 싣지 않음) / 언어를 바꾸면 주소가 `?order=&…`가 됨 → `?order&…` 그대로.
사이트로 풀 수 없는 막힘: 운임·확정 값·날짜(전과 같음), 3D 파일을 실제 프로그램에서 여는 것(이 환경에서 확인 못 함), 설계자 할인(판단으로 닫음).

바꾼 것
- 사이트(가): 위 1 ~ 4.
- 서비스·품목(나): 고를 수 있는 것 19 / 25 → **21 / 27**(줄 표시, 3D 모델). 품목 6종 그대로. 짧은 구성 코드·거래 할인·무료 견본은 두지 않음(판단). PLAN 9절 31차.
- 자동 연계(다): 내부 화면에서 **승인 기록**("Record the customer's approval": 날짜와 고객이 수락한 견적 번호. 유효한 견적의 번호여야 함) → approved 기록 → **작업 지시서와 재단표가 그 기록에서**(승인 전에는 안 나옴, 단가가 오늘 사이트와 다르면 안 나옴). **견적 수정판**(Q2, "Replaces quote …-Q1", 기록에 `quoteRevision`). **개인 고객의 견적서는 부가세 포함 금액**(외레까지, 줄의 합 = 합계). AUTOMATION 16절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 잠재 고객·광고(라): 212 → **225곳**(대학·학생 13: 스코네 밖 9, 스코네 4. 모두 요약 열람, 적합도·담당은 추정). 졸업전 날짜 표(2027 공개값은 SLU Alnarp 06-03 하나, 나머지는 2026 날짜에서 추정). P-222 보류, P-203 제외(폐업). MARKETING 31차 절.
- 운영(마): OPS 5번, **목공소의 공개 값·견적 방식·납기·거래 조건**. 목재 가공의 시간 단가를 공개한 곳은 한 곳(800 kr/h 포함 = 640 제외). 640 kr/h라면 벤치 예산 1,908 kr은 약 3.0시간. 견적 유효 14 / 30일, 선금 30 %의 예. 공개 자료 정리이며 자문 아님.
- 벤치마크: USM(설계자용 CAD·3D, 거래 계정), ManufakturX(스웨덴어 구성기, 즉시 값, 부가세 표기 없음).

내린 판단(DIRECTION 표에 11줄): 줄 표시를 받고 링크에 실음, 글자 제한 / 표시가 있는 줄은 합치지 않음 / 3D는 OBJ, 열어 보지 못한 프로그램 이름은 적지 않음 / 받는 시간은 탭에 저장, 링크에는 싣지 않음 / 개인 고객 견적서는 부가세 포함·외레 / 수정판은 Q2 …, 승인은 유효한 견적 번호를 적어야 / 작업 지시서는 승인된 기록에서만, 단가가 다르면 거절 / 거래 할인·무료 견본·짧은 코드는 가져오지 않음 / P-222 보류, P-203 제외, 가게 넷의 대표 경로는 더 찾지 않음 / 640 kr/h는 pricing.ts에 넣지 않음 / decisions의 룬드대·부업 두 줄을 한 줄로(15 → 14줄).

30차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(31차 작성)". 대부분 유지, 둘 보강(받는 시간 저장, 견적서), 하나 수정(스코네 16곳 가운데 P-203 제외).

보낸 메일: 없음.

가정·자리값으로 남긴 것: 새 13곳의 적합도와 구매 담당 역할(추정), 2027 졸업전 날짜(SLU 밖은 추정), "640 kr/h라면 3.0시간"(역산 예산이 부가세 별도라는 가정).

보지 못한 것: 배포 주소의 실제 화면, OBJ를 3D·CAD 프로그램에서 여는 것, DXF를 CAD에서 여는 것, **개인 고객의 견적서를 브라우저에서 받아 보는 것**(테스트로만 확인), 표시가 든 주문서의 인쇄, 화면 낭독기, Chromium 밖의 브라우저, 스웨덴어 원어민 검토(새 글 포함), 리서치의 원문(모두 요약 열람), 25 ~ 30차의 검수 목록(배포가 안 됨).

### 검수 목록 (31차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`)
1. `/?order&items=table.1200.1000.450.18.raw.domino*1*M-01~podium.400.400.900.18.oil.domino*2*Rum%202.14~podium.400.400.900.18.oil.domino*1`: 줄 셋. 줄마다 사양 표 아래, 수량 단추 위에 칸 "Your mark for this line optional"("Er märkning för raden valfritt"), 자리글 "e.g. P-03 or Room 2.14"("t.ex. P-03 eller Rum 2.14"). 입력칸 이름 `mark-1`(값 "M-01"), `mark-2`("Rum 2.14"), `mark-3`(빈칸). 첫 줄 아래에만 안내 "A mark is your own position number or room for a line. …"("En märkning är ert eget positionsnummer eller rum för en rad. …"). 390: 칸 y 약 476 / 908 / 1,270, 폭 224. 1280: y 약 467 / 825 / 1,128. 둘째·셋째 줄은 같은 포디움이지만 합쳐지지 않음. `<` `>` `*` `~` 같은 글자는 입력해도 남지 않고 24자에서 끊김.
2. 같은 화면: "Drawings, order sheet and link to this order"를 열고 "Download all drawings in one file (SVG)" → 파일(약 8.8 kB)에 "M-01"과 "Rum 2.14". "All drawings for CAD (DXF)"(약 10 kB)도 같음. "Download order sheet" → 파일에 "Mark: M-01"("Märkning: M-01"). "Copy link to this order" → 붙여 넣은 주소에 `*1*M-01`과 `*2*Rum%202.14`. 그 주소를 새 창에서 열면 표시가 든 채로 나옴.
3. 같은 화면: 셋째 줄의 칸에 "Entré vägg A"를 적고 "When is someone there to receive the delivery?"에 "Mon-Fri 8-16"을 적은 뒤 새로고침 → 둘 다 남아 있음(30차까지는 받는 시간이 지워졌음). 주문 링크에는 받는 시간이 없음.
4. `/?order&lang=en`에서 SV를 누르면 주소가 `?order&lang=sv`(전에는 `?order=&lang=sv`).
5. `/?p=table&w=1200&d=1000&h=450&t=18&f=raw`: "Drawings and specification sheet"를 열면 단추 "Download for CAD (DXF, 1:1 in mm)" 다음에 "3D model (OBJ, in mm)"("3D-modell (OBJ, i mm)"). 390: y 약 2,264, 폭 324. 1280: y 약 732, 폭 317. 누르면 `sockel-table-1200x1000x450.obj`(약 1.4 kB): 첫 줄 "# Sockel · Display table 1200 × 1000 × 450 mm", `o `로 시작하는 줄 6개, `v ` 48개, `f ` 36개. 단추에 마우스를 올리면 "One box per panel, in millimetres. …".
6. `/#designers`: 탭 "Architects and designers" 안, 문단 아래에 "What you take with you, without writing to us:"("Det här får du med dig, utan att skriva till oss:")와 목록 넷(첫 줄 "A dimension drawing of every piece as SVG, as DXF in millimetres for CAD, and a 3D model (OBJ)"), 링크 셋 "Start with a model table / Or a plinth / Ask for a finish sample"(→ `?sample`). 묶음 높이 390 약 504, 1280 약 331.
7. `/?order&internal&items=podium.400.400.900.18.oil.domino*2*P-01`: "Download order record (.json)"으로 받은 파일의 `ref`를 `SK-20261223-AB12`, `dates.received`를 `2026-12-23T08:00:00.000Z`로 고쳐 "Or paste the orderRecord field …"에 붙임 → 견적 칸을 채우고(30차 목록 10번) "Download record marked as quoted" → 파일에 `"quoteRevision": 1`. 그 파일을 붙여 넣으면: 제목 "Fill in the revised quote (Q2 replaces Q1)", 단추 "Download customer quote SK-20261223-AB12-Q2", 그 아래 "Record the customer's approval": 칸 "Day the customer accepted in writing"(#a-date), "Quote number in the customer's reply (the quote in force is SK-20261223-AB12-Q1)"(#a-quote), 단추 "Download record marked as approved"(#record-approved, 꺼져 있음), 상태 글 "The day of the approval is missing." 날짜를 오늘로, 번호를 `…-Q2`로 적으면 "The customer must have accepted SK-20261223-AB12-Q1, the quote in force."이고 `…-Q1`로 적으면 "Ready. The job sheet can be made from the approved record."와 단추가 켜짐 → `sockel-order-SK-20261223-AB12-approved.json`(`status` "approved", `approvedQuote` "SK-20261223-AB12-Q1").
8. 7의 approved 파일을 붙여 넣으면: 견적 칸(#quote-final)이 없고, "Approved <날짜>: documents for the workshop", 단추 "Download job sheet SK-20261223-AB12"(#record-jobsheet) → `sockel-job-sheet-SK-20261223-AB12.txt`(약 1.1 kB. 첫 줄 "APPROVED <날짜> (quote SK-20261223-AB12-Q1)", 둘째 줄 "SOCKEL JOB SHEET SK-20261223-AB12", "CUSTOMER'S MARK: P-01", "DELIVERY ADDRESS: not kept in the record"), 단추 "Download cutting list (CSV)"(#record-cutlist) → `sockel-cut-list-SK-20261223-AB12.csv`. 단계 목록은 "approved: <날짜>", "ready: next". approved 파일의 한 줄 `unitExVatKr`와 `lineExVatKr`, `totalExVatKr`를 서로 맞게 100 낮추면 단추 대신 "… the site now calculates … The price list changed after the request."
9. 개인 고객의 견적서(브라우저에서는 보지 않음, 테스트로 확인): 기록의 `choices.customer`가 "private"이면 열 이름 "Unit incl. VAT / Line incl. VAT"("À-pris inkl. moms / Rad inkl. moms"), 합계 "Total incl. VAT" 다음에 "of which VAT 25 %"("varav moms 25 %"), "ex VAT"라는 글이 없음. Q2 견적서에는 "Replaces quote …-Q1"("Ersätter offert …-Q1").
10. 1280·390 폭, 영어·스웨덴어: `/#designers`, 표시가 든 주문 화면, 구성기(내려받기 묶음을 연 채), 내부 화면에서 가로 넘침 0, 화면 오류 0. 테스트 87개(`npm test`).
(25차 11항목, 26차 10항목, 27차 11항목, 28차 13항목, 29차 10항목, 30차 11항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음. 전문은 `docs/research/verify-31.md`)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **ca15177**(사이트 코드는 0cc3d7e까지), 고친 뒤 **ab8de18**. 13:13:17, 13:15:39, 13:15:45, 13:17:31, 13:18:38 UTC에 다섯 번 읽어 모두 같은 배포(셋째·다섯째는 2분 간격을 지키지 못했다고 보고).
- 원인: 배포 목록을 읽을 도구가 없어 이번에도 **확인하지 못함**(25차에 읽은 문구는 "Skipped due to account credit usage exceeded").
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..ca15177 -- src index.html public`): 36c2df7(25차), dd45e7e(26차), 037e974·ac4c184(27차), 9e25014(28차), 1254366·9aef8a9(29차), 590861a·f9d3420(30차), cc08d4e·0cc3d7e(31차). 그 뒤 051a0b2·ab8de18(31차 고침). 모두 미배포.
- 떠 있는 판(6b46ca5를 빌드, 테스트 60개)에서: 31차 목록 1·3 ~ 9 **없음**, 2 **일부**(전체 도면 SVG와 링크 복사는 있으나 표시가 없음), 10 **일부**(넘침 0·오류 0, 테스트는 60개).
- 참고로 **올린 커밋 ca15177을 따로 빌드**하면(배포된 것이 아님) 테스트 87개, 10항목 **모두 있음**, 1280·390 × 영어·스웨덴어에서 넘침 0·오류 0. 표시 칸의 위치는 목록과 같음(390 y 476 / 908 / 1,270, 1280 y 467 / 825 / 1,128, 폭 224). OBJ 1,390 B(o 6 / v 48 / f 36), 작업 지시서 1,123 B, 재단표 339 B. **개인 고객의 견적서를 브라우저에서 처음 확인**: 열 "Unit incl. VAT / Line incl. VAT", 26 687,50 + 1 251,25 = 27 938,75, 그 가운데 부가세 5 587,75로 맞고 390 폭에서 넘침 0.
- **목록의 글과 화면이 다른 곳**(목록이 틀림. 화면은 맞음): 주소의 마감 `oil`은 없는 값이라 `birch`로 읽힘(주소는 `…18.birch.domino…`가 맞음) / 전체 도면의 크기는 줄 셋일 때 SVG 약 12.8 kB, DXF 약 15.1 kB(목록의 8.8·10 kB는 줄 둘일 때 잰 것) / 5번의 1280 폭 y는 732가 아니라 788(이 세션은 묶음을 연 직후에 쟀음) / 6번의 390 폭 묶음 높이는 504가 아니라 529.
- **검수가 찾은 결함**과 처리:
  - 1(심각). 같은 설계의 줄이 둘 이상일 때 "Remove"를 누르면 화면에 유령 줄이 남음(목록의 `key`가 설계만으로 만들어져 겹침. 전부터 있던 키지만 줄 표시 때문에 보통의 흐름에서 생김) → **고침**(줄 번호를 키에 넣음. 보낸 뒤 화면의 목록도 같음).
  - 2. 표시 없는 같은 설계의 줄이 둘일 때 하나를 담으면 두 줄이 다 늘어남 → **고침**(첫 줄만).
  - 3. 개인 고객 견적서에서 띄어쓰기 없는 24자 표시가 390 폭의 표를 넓힘 → **고침**(작은 글씨가 어디서든 줄바꿈).
  - 5. 손으로 고친 기록의 수량 −1이 작업 지시서에 그대로 나오고, 표시의 줄바꿈이 지시서에 새 줄을 만듦 → **고침**(기록을 읽을 때 수량은 1 ~ 99의 정수만, 표시는 다시 씻음. 줄바꿈은 빈칸이 됨).
  - 1은 **이 세션이 고친 판을 빌드해 390·1280에서 직접 다시 봄**(따로 띄운 검수 아님): 같은 포디움 세 줄에서 둘째 줄을 지우면 3줄, 표시를 지운 첫 줄을 지우면 2줄, 저장된 것 2줄, 새로고침 뒤 2줄, 화면 오류 0. 2·5는 테스트로만 확인(88개), 3은 다시 보지 않음.
  - 4. 두었음(32차 후보): 표시에서 허용 밖 글자가 말없이 지워짐("2:1" → "21"). 안내에 쓸 수 있는 글자를 적거나 `:`를 허용할지.
- 보지 않은 것: 배포 주소의 실제 화면, Netlify 양식의 등록, 요청 보내기와 보낸 뒤 화면, 인쇄, OBJ·DXF를 프로그램에서 여는 것, 화면 낭독기, 다른 브라우저, 25 ~ 30차의 검수 목록.
- 배포 주소를 직접 여는 것은 실패: `curl: (56) CONNECT tunnel failed, response 403`. 로그인 화면이 아니라 이 세션의 네트워크 설정이 막은 것. 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25 ~ 30차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 보고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25 ~ 31차가 함께 올라감. 저장소 연결도 Build & deploy → Continuous deployment에서 함께 확인. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

막힌 것(오류 문구)
- **배포**: 시작할 때 떠 있는 커밋이 6b46ca5(24차). 위 "검수 결과".
- 열람 실패(잠재 고객 리서치): Sörängens의 전시 쪽, Munka의 학교 쪽, Wallåkra의 문의 쪽, BTH의 EXIT 2025 쪽 등. 문구와 주소는 `docs/research/prospects-students-south-31.md`의 끝.
- 열람 실패(운영·벤치마크 리서치): snabbfrasning.se(302 리디렉션, 따라가지 않음) 등. 문구는 `docs/research/ops-workshop-rates-31.md`, `docs/research/benchmark-specifiers-31.md`의 끝.
- 리서치 담당이 스스로 적은 경계: 잠재 고객 담당이 대표 경로를 찾는 일(검색 결과만 쓰라고 한 일)에서 검색에 나온 쪽 6개를 열었고, Sörängens는 전시 쪽이 열리지 않은 뒤 같은 기관의 다른 쪽(검색 결과의 URL)을 열었음. 외부 연락과 개인 연락처 기록은 없음. 운영·벤치마크 담당은 위반 없음이라고 보고. 두 담당의 "원문 열람"은 도구의 요약으로 읽은 것이라 저장소에서는 모두 "요약 열람"으로 적음.
- 찾지 못함: 목재 CNC의 기계 시간 단가, 목공소의 착수비·최소 청구액·성탄 휴업, 2027 졸업전 날짜(SLU 밖), 가게 넷의 대표 메일, SARA의 대표 경로.

다음에 볼 것 (32차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25 ~ 31차의 검수 목록을 배포된 판에서 확인(새 양식 `sample`, 새 칸 `receivingHours`가 Netlify에 등록됐는지 포함). 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(셋째 바퀴). 후보: ① 주문 화면의 줄이 길어짐(줄마다 표시 칸): 390 폭에서 줄 하나의 높이를 재고, 표시 칸을 "표시 더하기" 단추 뒤로 접을지 ② 값 단추 곁에 "승인 전에는 만들지 않음" 한 줄(벤치마크) ③ 개인 고객의 견적서를 브라우저에서 받아 390 폭으로 보기(외레가 든 금액의 줄바꿈) ④ 내부 화면의 견적·승인 단추가 브라우저 기본 모양 ⑤ 첫 화면의 접힌 묶음 셋을 하나로 합칠지(30차에서 넘어옴).
- 자동 연계: 기록의 다음 단계 ready·handedOver(22차의 수령·인도 확인서를 기록에서), invoiced(청구서 초안을 approved 기록에서). 목공소 질문지에 착수비·최소 청구액·견적 유효일·선금·인도 조건·연말 휴업을 더하는 개정.
- 잠재 고객: 상업 갤러리를 스웨덴 남부에서 좁히기, 졸업전을 여는 전시장(P-17, P-22, P-45)의 좌대 보유 여부.
- 운영: OPS 6번(납품)의 남은 것.
- 줄 표시에서 허용 밖 글자가 말없이 지워지는 것(검수 결함 4).
- 기록을 쓸 때: 글은 파일로 쓴 스크립트로 넣을 것(이번에 그렇게 함). 시각은 `date -u`로 읽을 것(이 컴퓨터의 테스트 출력 시각은 UTC가 아님). 작업 폴더가 옛 커밋에 머물러 있으니 시작할 때 fetch·ff.

## 2026-12-23 06:52 UTC (30차)

**사이트에 반영 안 됨**: 떠 있는 것은 여전히 24차의 **6b46ca5**(2026-12-21 19:10:29 UTC 배포, state ready, 배포 id 6b29798e…). 시작할 때(06:53 UTC쯤) 읽었고, 검수 에이전트가 07:02 ~ 07:13 UTC에 다섯 번 더 읽어 같음. 저장소 main은 시작할 때 e908a1b(29차)였고 25 ~ 29차가 배포된 적이 없음. 30차 푸시는 **590861a**, 고친 뒤 **f9d3420**. 결과는 아래 "검수 결과".

출발점: 29차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더가 1d626e5에 머물러 있어 첫 시험은 non-fast-forward 안내가 나왔고, fetch·ff 뒤 `git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-23 01:25 UTC)은 저장소 data.json(01:35 UTC)보다 새롭지 않음: 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 브랜치가 보이나 main만 봄). `npm ci`·테스트·빌드 통과(80 → 83개). 메일 0통. (지시문의 "7:52am"은 현지 시각이고 이 컴퓨터의 시계로는 06:52 UTC.)

평가(29차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 5 / 인계 4. HEAD(e908a1b)를 빌드해 `?sample`, `#galleries`, 내부 화면의 "Open an order record"를 다시 봄: 목록대로. 감점: 리서치가 모두 요약 열람, 첫 푸시에 금지 문구 한 곳이 남아 검수 목록 8번이 틀렸음, "다음에 볼 것" ④("모든 화면의 제목이 Sockel")는 틀림(구성기와 주문 화면은 이미 제목이 따로였고 첫 화면과 견본 쪽만 "Sockel"), 내부 화면의 단계 목록 글자가 겹치는 것을 보지 못함. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(셋째 바퀴. 도자·공예 가게, 카운터에 작은 물건을 두 단으로 올리고 싶음. 같은 받침 넷. 가게는 화 ~ 토 11 ~ 17시에만 열려 있음. 첫 화면 → 진열 받침 600 × 300 × 150 → 수량 4 → 주문 화면. 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. **첫 화면에 가게에게 하는 말이 없음**(머리줄은 "shops"를 부르는데 묶음은 학생·갤러리·설계자뿐. 묶음을 하나 더 쌓으면 390 폭이 5,200 px를 넘음) → 대상별 묶음 넷을 **탭 하나**(`#for`: Galleries / Shops / Architects and designers / Students)로 묶고 가게 묶음을 새로 씀. 첫 화면 390 폭 4,855 → **4,071 px**, 1280 폭 4,941 → 4,344 px.
2. **가게는 열려 있을 때만 받을 수 있는데 적을 칸이 없음**(메모 칸에 쓰거나, 운송사가 닫힌 문 앞에 선 뒤 메일) → 배송일 때 "When is someone there to receive the delivery?" 칸(선택). 접수 양식·보낸 뒤 화면·주문 기록·목공소 작업 지시("RECEIVING HOURS …")·고객용 견적서에 실림.
3. **주문 화면이 길다**(390 폭 3,868 px. 받침 하나를 사는 사람에게 내려받기 단추와 설명 세 문단, 날짜 칸 셋이 다 펼쳐져 있음) → 내려받기 넷과 설명을 "Drawings, order sheet and link to this order"로 접고, 최종 수령일·정확한 날은 "Latest delivery day, or delivery on an exact day"로 접음(390에서만 닫힘, 900 이상은 열림). 새 칸을 더하고도 3,868 → **3,456 px**(스웨덴어 3,421).
4. 29차 검수가 남긴 것 셋: 언어 단추를 눌러도 주소의 `lang`이 남아 새로고침하면 돌아감 → 주소를 함께 바꿈 / 초점 테두리의 대비 2.4:1 → 잉크색(rgb 17,17,17) / 견본 쪽에서 마감을 안 골랐을 때 초점이 가지 않음 → 첫 체크 칸으로.
5. 탭·북마크에서 첫 화면과 견본 쪽이 둘 다 "Sockel" → 쪽마다 제목.
사이트로 풀 수 없는 막힘: 같은 것 넷의 수량 할인(목공소 단가표가 없어 근거 없음: 판단으로 닫음), 운임·확정 값·날짜(전과 같음), 받침의 하중(시험 전에는 수치 없음. 화면이 그렇게 말함).

바꾼 것
- 사이트(가): 위 1 ~ 5.
- 서비스·품목(나): 고를 수 있는 것 18 / 24 → **19 / 25**(새 줄 "받는 시간": 있음, 값 없음). 품목 6종 그대로. 수량 할인표는 만들지 않음(판단). PLAN 9절 30차.
- 자동 연계(다): 내부 화면의 "Fill in the quote": 견적 초안의 빈칸을 칸으로 채워 **고객용 견적서**(영어·스웨덴어, `quoteHtml`)와 **quoted 날짜가 찬 기록**(`markQuoted`)을 내려받음. 빈칸이 하나라도 있으면 단추가 꺼지고 남은 빈칸을 나열(`quoteMissing`), 기본값 없음, 지난 날짜 거절, 판매자 미등록이면 "SPECIMEN" 표시. AUTOMATION 15절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 잠재 고객·광고(라): 196 → **212곳**(스코네: 가게·진열 9, 미술·디자인·건축 업종 7. 모두 미접촉, 요약 열람, 적합도·담당은 추정. 대표 경로를 더 확인해야 하는 곳 5). 달력: Formex 2027-01-19 ~ 21과 08-24 ~ 26, Konstrundan 2027-03-26 ~ 04-04, Malmö Design Days 2027-05-19 ~ 22. MARKETING 30차 절.
- 운영(마): OPS 4번, **자작 합판 BB/BB의 공개 소매 값**(2500 × 1250, 18 mm: Holgers 1,839 kr 포함 = 1,471 제외 / Calexico 2,275 포함 / Baltic Plywood 1,640 부가세 미확인 / Hornbach BB/WG 1,899 포함). 13차의 "소매는 급할 때 대체 수단이 못 된다"를 고침. 공개 자료 정리이며 자문 아님.
- 벤치마크: DisplayStore(스웨덴, 아크릴 큐브 기성품), Just Plinths(영국, 좌대 치수 선택).

내린 판단(DIRECTION 표에 10줄): 대상별 묶음을 탭 하나로, 기본은 갤러리 / 받는 시간 칸을 더하되 주문 링크에는 싣지 않음 / 주문 화면의 내려받기와 날짜 세부를 접음 / 고객용 견적서는 빈칸이 있으면 만들지 않고 기본값을 두지 않음, 미등록이면 SPECIMEN / 초점 테두리는 잉크색 / 수량 할인표는 만들지 않음 / 범위 밖 요청의 답변 시간은 적지 않음 / 판재의 "급할 때 후보"에 Holgers를 올리고 pricing.ts의 WBP 단가는 그대로 / 스코네 16곳은 미접촉으로 넣고 대표 경로 미확인 5곳은 확인부터 / decisions의 B2Brouter 줄을 "무료 경로 하나를 실제로 열어 보기"로 넓힘(15줄 그대로).

29차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(30차 작성)". 모두 유지, 하나 수정(갤러리 묶음의 자리: 따로 선 묶음 → 탭의 첫 칸).

보낸 메일: 없음(고객용 견적서는 판매자·값이 없어 견본을 보낼 만한 내용이 아님).

가정·자리값으로 남긴 것: 스코네 16곳의 적합도와 구매 담당 역할(추정), 견적서의 모든 값(칸에 사람이 넣음, 사이트에는 값 없음).

보지 못한 것: 배포 주소의 실제 화면, Netlify가 새 칸 `receivingHours`를 받는지(가짜 200으로만 봄), 화면 낭독기, Chromium 밖의 브라우저, 견적서의 인쇄, 스웨덴어 원어민 검토(새 글 포함), 벤치마크·판재상·잠재 고객의 원문(모두 요약 열람), 25 ~ 29차의 검수 목록(배포가 안 됨).

이 세션의 실수 하나: 기록을 쓰던 셸 명령에서 따옴표를 빠뜨려, 글 속의 역따옴표 안 낱말이 명령으로 실행됨. 실제로 돈 것은 `npm ci`, `npm test`, `git push origin main`("Everything up-to-date"), `git log` 넷뿐이고 나머지는 "command not found". 저장소·원격에 바뀐 것 없음(문서 네 개는 되돌리고 다시 씀).

### 검수 목록 (30차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`)
1. `/`(첫 화면): "Making, handover and buying" 접힘 다음, "What is settled, and what is not yet" 앞에 묶음 `#for`, 제목 "Who is it for?"("Vem är det för?"), 탭 넷 "Galleries / Shops / Architects and designers / Students"("Gallerier / Butiker / Arkitekter och formgivare / Studenter"), 처음에는 Galleries가 골라져 있고 묶음 하나만 보임. 1280: y 약 2,924, 높이 약 388. 390: y 약 2,840, 높이 약 525. 쪽 높이 1280 약 4,344 px(전 4,941), 390 약 4,071 px(전 4,855. 스웨덴어 약 4,001).
2. 탭 "Shops"를 누르면: 제목 "Display for the counter, the shelf and the window"("Skyltning för disken, hyllan och fönstret"), 한 문단("A riser lifts small goods to a second level …"), 단추 "Design a riser"("Rita en brygga") → `?p=riser&w=400&d=250&h=150&t=18&f=raw`, 링크 "Or a cube"("Eller en kub") → `?p=cube`, 링크 "Ask for a finish sample first" → `?sample`. 주소 끝이 `#shops`가 됨. 탭에 초점을 두고 → ← Home End 키로 탭이 바뀜(role=tablist/tab/tabpanel, aria-selected). `/#shops`, `/#galleries`, `/#designers`, `/#students`로 열면 그 탭이 열린 채로 나옴.
3. 쪽 제목(document.title): 첫 화면 "Sockel | Plywood display furniture to measure"("Sockel | Displaymöbler i plywood efter mått"), `/?sample` "See the finish before you order | Sockel"("Se ytan innan du beställer | Sockel").
4. `/?order&items=riser.600.300.150.18.raw.domino*4`: "Delivery or collection"에서 "Deliver to us"일 때 "How far should the carrier bring the pieces?" 단추 셋과 그 설명 아래에 칸 "When is someone there to receive the delivery? optional"("När finns någon på plats och tar emot leveransen? valfritt")와 안내 "For example your opening hours, or "weekdays 10–18, not Mondays". We give it to the carrier when the delivery is booked." "We collect"를 고르면 칸이 사라짐. 390: y 약 2,497. 칸에 적고 보내면(접수 응답을 가짜 200으로 돌려야 보임) POST 본문에 `receivingHours=<적은 글>`(비우면 `not given`), 보낸 뒤 화면의 고른 것 목록에 "Someone receives the delivery: …"("Någon tar emot leveransen: …"). `index.html`의 숨은 양식 `order`에 `<input name="receivingHours" />`.
5. 같은 화면: 합계·무게 줄 아래 "Print or save as PDF" 단추 다음에 접힌 묶음 "Drawings, order sheet and link to this order"("Ritningar, beställningsblad och länk till beställningen"). 처음에는 닫혀 있고(1280·390 모두), 열면 단추 넷(Download all drawings in one file (SVG) / All drawings for CAD (DXF) / Copy link to this order / Download order sheet)과 안내 세 문단. 
6. 같은 화면 "Deadline": "Exhibition opening or date needed" 칸 아래에 접힌 묶음 "Latest delivery day, or delivery on an exact day"("Sista leveransdag, eller leverans en exakt dag"). 390에서는 닫힘, 1280(창 폭 900 이상)에서는 열림. 안에 "Latest day you can receive the pieces" 칸과 "The delivery must arrive on exactly that day" 체크 칸. 쪽 높이 390에서 약 3,456 px(전 3,868. 스웨덴어 약 3,421), 1280에서 약 3,104.
7. 언어 단추: `/?lang=en`에서 SV를 누르면 주소가 `?lang=sv`로 바뀌고 새로고침해도 스웨덴어. `/?order&lang=en&items=…`에서도 같음. 주소에 `lang`이 없으면 주소는 바뀌지 않음.
8. 초점 테두리: 단추·입력칸·링크·summary에 Tab으로 초점을 두면 outline 2px, 색 rgb(17, 17, 17)(전 rgb(196, 160, 106), 대비 2.4:1).
9. `/?sample`: 이름·메일·주소를 채우고 마감을 하나도 고르지 않은 채 보내면 "Tick at least one finish."가 나오고 초점이 첫 체크 칸(input type=checkbox)으로 감. POST는 나가지 않음.
10. `/?order&internal&items=riser.600.300.150.18.raw.domino*4`: "Open an order record" 묶음. 같은 화면의 "Download order record (.json)"으로 받은 파일의 `ref`를 `SK-20261223-AB12`로, `dates.received`를 `2026-12-23T08:00:00.000Z`로 고쳐 붙여 넣으면 견적 초안 단추 아래에 "Fill in the quote": 칸 "Customer name and address (from the request)"(#q-customer), 열린 질문마다 한 칸("freight: kr ex VAT (0 = included)", #q-amount-freight), "Ready date"(#q-ready), "Quote valid until"(#q-valid), "Payment days net"(#q-paydays), "Permitted deviation on outer sizes, ± mm"(#q-tolerance), 단추 "Quote in English" / "Quote in Swedish". 아무것도 안 채우면 "Still blank (6): Customer name and address · Freight to the delivery address (carrier quote) · Ready date · Valid until · Payment days · Permitted deviation (mm)"이고 단추 "Download customer quote SK-20261223-AB12-Q1"(#quote-final)과 "Download record marked as quoted"(#record-quoted)가 꺼져 있음. 채우면(운임 1200) "Nothing blank. Total 9 000 kr ex VAT. The seller is not registered, so the file is marked as a specimen."이고 두 단추가 켜짐 → `sockel-quote-SK-20261223-AB12-Q1.html`(약 2.4 kB. 영어 "Quote SK-…-Q1"·"SPECIMEN: the seller is not registered yet, so this is not an offer." / 스웨덴어 "Offert SK-…-Q1"·"PROV: …", 줄 "Freight to your address 1 200 kr", 합계 9 000 kr · 2 250 kr · 11 250 kr, `<script`와 `src=` 없음, "____" 없음, 390 폭에서 가로 넘침 0)과 `sockel-order-SK-20261223-AB12-quoted.json`(`status` "quoted", `dates.quoted` 오늘 날짜. 이 파일을 다시 붙여 넣으면 단계가 "quoted: <날짜>", "approved: next"). `ref`를 고치지 않은 파일(보낸 적 없는 기록)은 "The record was never sent (no SK- reference) …"가 빈칸 목록 맨 앞에 나오고 단추가 꺼진 채로 있음.
11. 1280·390 폭, 영어·스웨덴어: 첫 화면(탭 넷 각각), `/?sample`, `/?order`(담은 것 있음), 내부 화면에서 가로 넘침 0, 화면 오류 0. 테스트 83개(`npm test`).
(25차 11항목, 26차 10항목, 27차 11항목, 28차 13항목, 29차 10항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **590861a**, 고친 뒤 **f9d3420**. 07:02:01, 07:04:24, 07:06:30, 약 07:10:38, 약 07:13:36 UTC에 다섯 번 읽어 모두 같은 배포 id.
- 원인: 배포 목록을 읽을 도구가 없어 이번에도 **확인하지 못함**(25차에 읽은 문구는 "Skipped due to account credit usage exceeded").
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..590861a -- src index.html public`): 36c2df7(25차), dd45e7e(26차), 037e974·ac4c184(27차), 9e25014·1d626e5(28차), 1254366·9aef8a9·e908a1b(29차), 590861a(30차). 그 뒤 f9d3420(30차 고침). 모두 미배포.
- 떠 있는 판(6b46ca5를 빌드, 테스트 60개)에서: 30차 목록 1 ~ 10 **없음**(`#for`와 탭 0개, 제목은 모두 "Sockel", 받는 시간 칸 없음, 접힌 묶음 없음, SV를 눌러도 `lang=en`이 남음, `?sample`은 첫 화면이 나옴, 기록 묶음 없음). 11은 **일부**(연 화면에서 넘침 0·오류 0, 테스트는 60개). 떠 있는 판의 쪽 높이: 첫 화면 1280 4,366 / 390 6,449, 주문 화면 390 4,081.
- 참고로 **올린 커밋 590861a를 따로 빌드**하면(배포된 것이 아님) 테스트 83개, 11항목 **모두 있음**. 수치는 목록과 같음(`#for` 1280 en 2,924 / 388, sv 2,923 / 388, 390 en 2,840 / 525, sv 2,785 / 505. 받는 시간 칸 y 390 en 2,497, sv 2,447). SVG(약 3.6 kB)·DXF(약 3.5 kB)·주문서(약 7.2 kB)·견적서(en 2,366 B, sv 2,409 B)·quoted 기록을 실제로 받아 확인. 대비 4.5:1 미만인 글자와 라벨 없는 입력칸은 찾지 못함.
- **검수가 찾은 결함**과 처리:
  - 1. 고객용 견적서에 고객이 적은 날짜(개막일, 최종 수령일, 정확한 날)가 없음 → **고침**(견적서에 "Opening or date you need the pieces", "Latest day you can receive" 또는 "Delivery booked for exactly").
  - 2. 지난 날짜(2020-01-01)로도 견적서가 나옴 → **고침**(오늘보다 앞이면 빈칸으로 침: "Ready date (not in the past)").
  - 3. 스웨덴어 견적서의 표가 390에서 451 px라 금액이 가려짐 → **고침**(좁은 화면에서 머리줄을 줄바꿈: 표 366 px, 넘침 0).
  - 4. 내부 화면의 단계 목록이 겹침("received: 2026-12-232. quoted". 29차부터 있던 것) → **고침**(항목 사이 22 px).
  - 6. "Company or organisation / Private", "Deliver to us / We collect" 단추에 `aria-pressed`가 없음(전부터) → **고침**.
  - 1 ~ 4·6은 **이 세션이 f9d3420을 빌드해 390 폭에서 직접 다시 봄**(따로 띄운 검수 아님): 지난 날짜에서 단추가 꺼짐, 스웨덴어 견적서에 두 날짜 줄, 표 366 / 366 px, 단계 항목의 좌우가 겹치지 않음, `aria-pressed` 넷, 테스트 83개, 화면 오류 0. 1280 폭과 영어 견적서는 다시 보지 않음.
  - 5. 받는 시간이 새로고침하면 지워지고 주문 링크·주문서에 실리지 않음 → **두었음**(주소·연락처와 같은 성질이라 링크에는 싣지 않는다는 판단. 새로고침 뒤 유지는 31차 후보).
  - 7. 두었음(31차 후보): 견본 요청을 마우스로 보냈을 때 초점 테두리가 보이지 않음 / 개인 고객의 견적서도 줄 단가가 부가세 제외(아래에 포함 합계는 있음) / 내부 화면의 견적 단추가 브라우저 기본 모양 / 언어를 바꾸면 주소의 `?order&`가 `?order=&`로 바뀜(동작은 같음).
- 목록의 글과 화면이 다른 곳: 590861a에서는 없음. 다만 목록의 "전" 쪽 높이(4,941 / 4,855 / 3,868)는 30차 직전 판(e908a1b)을 이 세션이 잰 값이고, 떠 있는 판(24차)의 값이 아님.
- 보지 않은 것: 배포 주소의 실제 화면, Netlify Forms의 실제 접수, Chromium 밖의 브라우저·실제 휴대전화·화면 낭독기, DXF를 CAD에서 여는 것, 인쇄·PDF, 초점 테두리의 스웨덴어 화면, 25 ~ 29차의 검수 목록.
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`, `curl: (56) CONNECT tunnel failed, response 403`. 로그인 화면이 아니라 이 세션의 네트워크 설정이 막은 것. 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25 ~ 29차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 보고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25 ~ 30차가 함께 올라감. 저장소 연결도 Build & deploy → Continuous deployment에서 함께 확인. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

막힌 것(오류 문구)
- **배포**: 위 "검수 결과".
- 열람 실패(잠재 고객 리서치 11건): 권한 요청 시간 초과 7, robots.txt 2, 사이트 오류 2. 목록은 `docs/research/prospects-skane-shops-30.md`.
- 열람 실패(벤치마크·판재 리서치): displaystore의 구매 조건·견적 쪽(권한 요청 무응답), kistamasservice(302, 따라가지 않음), Beijer(앞부분에 값 없음).
- 리서치 담당이 규칙 밖으로 한 것: **잠재 고객 담당**이 검색 결과가 아니라 열어 본 쪽 안의 링크 9개를 열었고(2개만 열림: P-202·P-203의 출처), 실패한 사이트의 다른 주소(검색 결과의 URL)를 한 번 더 열었음. **벤치마크 담당**이 쪽 안의 링크 2개를 열려 함(둘 다 열리지 않음). 외부 연락은 둘 다 없음.
- 찾지 못함: 가게가 진열 집기를 언제·어디서 사는지를 직접 말하는 자료, 스코네의 전시 설계 회사·독립 안경점, WBP 단가의 공개 쪽, 판재상의 도매 값, Just Plinths 값의 부가세 포함 여부, DisplayStore의 수량 단계.

다음에 볼 것 (31차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25 ~ 30차의 검수 목록을 배포된 판에서 확인(새 양식 `sample`과 새 칸 `receivingHours`가 Netlify에 등록됐는지 포함). 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(셋째 바퀴). 후보: ① 받는 시간이 새로고침 뒤에도 남게(저장은 하되 링크에는 싣지 않음) ② 구성기 390 폭 2,597 px(치수 바로가기와 세트 설명 줄이기) ③ 개인 고객의 견적서 줄 단가를 부가세 포함으로 ④ 내부 화면의 견적 칸 모양과 "?order=&" ⑤ 첫 화면의 접힌 묶음 셋("How ordering works", "Making, handover and buying", "What is settled")을 하나로 합칠지.
- 자동 연계: 견적서 다음 단계: 고객이 승인하면(approved) 도면 승인 기록과 목공소 작업 지시가 같은 기록에서 나오게, 견적서의 수정판(Q2).
- 잠재 고객: 대학·학생(스코네 밖 스웨덴 남부: Växjö, Kalmar, Halmstad의 디자인·건축 과정과 졸업전 날짜), 대표 경로 미확인 5곳의 확인.
- 운영: OPS 5번(제작)의 남은 것, 이어서 6번.
- decisions(15줄)에서 더 볼 것: "룬드대 소속 기관 판매 여부"와 "재직 중 부업 신고"를 한 줄로 합칠지.
- 기록을 쓸 때: 글을 셸의 따옴표 없는 heredoc에 넣지 말 것(파일로 쓴 스크립트를 돌릴 것).

## 2026-12-23 00:52 UTC (29차)

**사이트에 반영 안 됨(시작할 때)**: 떠 있는 것은 여전히 24차의 **6b46ca5**(2026-12-21 19:10:29 UTC 배포, state ready, 배포 id 6b29798e…. 00:54 UTC쯤 Netlify 도구로 읽음). 저장소 main은 1d626e5(28차)라 25 ~ 28차가 배포된 적이 없음. 29차 푸시의 결과는 아래 "검수 결과".

출발점: 28차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-22 19:45 UTC)과 저장소 data.json(19:45 UTC)이 같음: 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(75 → 80개). 메일 0통.

평가(28차, 합계 21): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 5 / 인계 5. HEAD를 빌드해 `#designers`·접힌 내려받기·"Included" 줄을 다시 봄: 목록대로. 감점: 같은 파일의 근거 없는 글 일곱 곳, 재지 않은 주문 화면 390 길이(3,886 px), 포개지는 세트 안내의 틀린 이유. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **상업 갤러리 운영자**(셋째 바퀴. 봄 전시에 조각 셋을 올릴 좌대를 찾음. 벽 색과 맞는지 먼저 보고 싶음. 첫 화면 → 포디움 400 × 400 × 1000 → 마감 고르기 → 주문 화면 → 빈 주문 화면. 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. **색을 먼저 보려면 주문을 해야 함**: 견본은 주문 양식의 선택 칸 하나뿐이라, 아무것도 담지 않은 사람은 "Nothing here yet"만 보고 메일을 써야 함 → 견본만 요청하는 쪽 `?sample`(마감 다섯, 이름·메일·우편 주소). 구성기의 마감 단추 아래, 빈 주문 화면, 주문 양식의 견본 안내, 첫 화면에서 들어감.
2. **첫 화면에 갤러리에게 하는 말이 없음**(학생·설계자 묶음만) → `#galleries` 묶음: 10 mm 단위와 값, 무마감을 벽 색으로 칠하기, 포개지는 셋, 페어의 설치일 배송.
3. **근거 없는 글**: "built in a contracted workshop"(계약 없음), "Usually about 5 weeks"(만든 적 없음, 5주는 자리값), "Card payment is being set up; until then we send a payment link"(어느 문서에도 계획 없음) → 각각 "a joinery workshop", "Planned production time: about 5 weeks", "How you pay is stated in the quote".
4. **서로 어긋난 글**: 첫 화면은 "철회권이 없다"고 단정하고 주문 화면은 "제안 치수 그대로면 견적이 밝힌다"(26차 판단) / 첫 화면은 청구 시점이 "견적에 적힘", 주문 화면은 "인도 뒤, 선금 없음"(23차 판단) / 한 곳은 결이 "부품의 길이를 따라", FAQ는 "옆면은 세로, 윗면은 앞뒤" / 스웨덴어 조건이 없는 칸 "Övrigt"를 가리킴(칸 이름은 "Meddelande") → 모두 뒤쪽에 맞춤.
5. **포개지는 세트가 안 되는 이유를 틀리게 말함**: 500 × 500 × 300은 바닥 치수 조건을 채우는데도 세트가 없고 안내는 바닥 치수만 말함(실제 이유는 높이) → 안내에 최소 높이(18 mm에서 360 mm)를 넣고 계산 함수와 테스트로 묶음.
6. 주문 화면 390 폭의 길이(28차가 재지 않음): **3,886 px**(영어, 포디움 1줄·수량 3), 스웨덴어 3,820. 1280은 2,902. 이번에는 줄이지 않음(다음 차례).
사이트로 풀 수 없는 막힘: 견본의 값과 우편료(YJ의 값), 확정 값·운임·날짜·하중(전과 같음), 첫 화면 사진의 출처.

바꾼 것
- 사이트(가): 견본만 요청하는 쪽과 링크 넷, 첫 화면 갤러리 묶음, 글 일곱 곳, 포개지는 세트의 높이 안내. 첫 화면 390 폭 4,459 → 4,830 px(갤러리 묶음 371 px), 구성기 390 폭 2,596 → 2,623 px(견본 링크 한 줄).
- 서비스·품목(나): 고를 수 있는 것 18 / 24, 품목 6종 그대로. 견본을 주문 없이 요청할 수 있음. 구성 둘 견주기는 만들지 않음(판단). PLAN 9절 29차.
- 자동 연계(다): 주문 기록 읽기(`readOrderRecord`), 단계 보기(`recordProgress`), 견적 번호(`quoteNumber`: `SK-…-Q1`), 견적 초안(`quoteDraftHtml`), 내부 화면의 "Open an order record" 묶음. AUTOMATION 14절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 잠재 고객·광고(라): 180 → **196곳**(덴마크 16: 상업 갤러리 7, 가게·진열 4, 공공 전시장 4, 대학 1. 모두 보류). 코펜하겐 달력(3daysofdesign, Enter, CHART). 갤러리용 검색 쪽 시안(opus, `docs/outreach/gallery-page-29.md`). MARKETING 29차 절 둘.
- 운영(마): OPS 3번, **전자청구서의 요금제와 무료 경로**(Malmö stad 포털 연 100건, Region Skåne·InExchange 연 12건, B2Brouter 연 24건, Spiris 199부터, Bokio Premium 359 + 건당 3, Fortnox 368 + Access + 건당 3). 공개 자료 정리이며 자문 아님.
- 벤치마크: Made in Ply(영국: 견본 낱개 £5·팩 £20, 뒤의 주문에서 차감), Custom Creations(영국 추정: "Pin to compare").

글을 고친 줄(`src/i18n.tsx`, 영어 / 스웨덴어 짝): 청구("Organisations are invoiced after delivery, with no advance payment…"), 제작("built in a joinery workshop", "made to order in a joinery workshop"), 철회권("Pieces made to your own measurements have no 14-day right of withdrawal. If every piece is one of the suggested sizes…"), 결("the grain runs vertically on the sides and front to back on the top"), 납기 둘("Planned production time…"), 결제("How you pay is stated in the quote."), 스웨덴어 "skriv det under Meddelande", 포개지는 세트 안내.

내린 판단(DIRECTION 표에 8줄): 견본만 요청하는 길을 열고 값은 "답장에서", 값이 생기면 뒤의 주문에서 뺌 / 글 일곱 곳을 사실에 맞춤 / 갤러리용은 첫 화면의 한 묶음만, 온전한 쪽은 사진 뒤, noindex·구호는 그대로 / 견적 번호는 주문 번호 + -Q + 판 번호, 모르는 값은 빈칸 / 구성 둘 견주기는 만들지 않음 / 덴마크 16곳은 보류 / 전자청구서는 포털 → 무료 서비스 → 회계 프로그램 / decisions에서 견본 값을 빈칸 값에 합치고 사진의 출처를 올림(15줄 그대로).

28차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(29차 작성)". 모두 유지.

보낸 메일: 없음(견본 요청의 답장은 값이 없어 문안을 쓸 수 없음. 접수 알림은 Netlify 양식의 것).

가정·자리값으로 남긴 것: 덴마크 16곳의 적합도와 구매 담당 역할(추정), CHART 2027 날짜(추정), 견본의 값(빈칸), 견적 초안의 모든 빈칸.

보지 못한 것: 실제 Netlify가 새 양식 `sample`을 받는지(가짜 200으로만 봄. 배포가 돼야 양식이 등록됨), 견적 초안의 인쇄, 화면 낭독기, 1280·390 밖의 폭, 스웨덴어 원어민 검토(새 글 포함), 벤치마크 두 곳의 실제 화면(요약 열람), 덴마크 16곳의 자체 사이트 일부.

### 검수 목록 (29차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`)
1. `/?sample`: 제목 "See the finish before you order"("Se ytan innan du beställer"), 묶음 "Which finishes?"("Vilka ytbehandlingar?")에 체크 칸 다섯(Birch, clear oil / white stain / grey stain / black stain / unfinished (sanded)), 칸 "Name", "Gallery, company or school optional", "Email", "Postal address for the samples", "Anything else optional", 단추 "Request samples"("Be om ytprover"). 쪽 높이 1280에서 약 1,516 px, 390에서 약 1,388 px, 가로 넘침 0. 머리의 링크 "Back to the pieces"("Tillbaka till möblerna").
2. `/?sample=white`: "Birch, white stain"만 체크된 채 열림.
3. 같은 쪽에서 마감을 하나도 고르지 않고 보내면 "Tick at least one finish."("Kryssa i minst en ytbehandling.")가 나오고 POST가 나가지 않음. 고르고 보내면(접수 응답을 가짜로 돌려야 보임) POST 본문에 `form-name=sample`, `sampleRef=SP-YYYYMMDD-XXXX`, `finishes`(영어 이름을 `; `로 이음), `postalAddress`. 화면은 "Sample request sent"("Förfrågan om ytprov skickad"), "Your reference is SP-…", "You asked for:"와 고른 마감, 단추 "Download a copy of this request"("Ladda ner en kopia av förfrågan") → `sockel-SP-….txt`(안에 값 숫자 없음, "Price and postage: stated in our reply."), "Continue designing".
4. `index.html`에 숨은 양식 `<form name="sample" data-netlify="true" …>`와 칸 `name`, `organisation`, `email`, `postalAddress`, `notes`, `finishes`, `sampleRef`, `language`.
5. `/?p=podium&w=500&d=500&h=300&t=18&f=white`: 마감 단추 다섯 아래에 링크 "Not sure about the finish? Ask for a sample"("Osäker på ytan? Be om ett ytprov") → `?sample=white`. 1280: x 28. 390: x 20, y 약 1,823. 같은 화면의 세트 안내가 "A nesting set of three needs the largest plinth to be at least 420 × 420 mm and 360 mm high, and at most 900 mm wide and deep (larger plinths have an internal rib)."("… minst 420 × 420 mm och 360 mm högt, och högst 900 mm brett och djupt …").
6. `/?order`(담은 것이 없을 때): "Choose a piece" 단추 아래에 링크 "Only want to see a finish first? Ask for a sample"("Vill du bara se en yta först? Be om ett ytprov") → `?sample`. 담은 것이 있을 때는 "More choices" 묶음의 견본 안내 끝에 같은 링크.
7. `/#galleries`: 학생 묶음 다음, 설계자 묶음(`#designers`) 앞에 제목 "Plinths sized to the work"("Podier efter verket"), 한 문단("Set width, depth and height in 10 mm steps and see the price before you contact us. …"), 단추 "Design a plinth"("Rita ett podium") → `?p=podium&w=400&d=400&h=1000&t=18&f=raw`, 링크 "Three that nest"("Tre i varandra") → `?p=podium&w=500&d=500&h=900&t=18&f=raw`, 링크 "Ask for a finish sample first"("Be om ett ytprov först") → `?sample`. 1280: y 약 3,377, 높이 286(창 높이 800). 390: y 약 3,496, 높이 371, 폭 390.
8. 글: 첫 화면·구성기·주문 화면 어디에도 "contracted"("anlitad"), "Card payment"("Kortbetalning"), "Usually about"("Vanligtvis cirka")가 없음. 구성기와 주문 화면에 "Planned production time"("Planerad produktionstid"). 첫 화면 "How an institution orders" 묶음의 Invoice 줄이 "… Organisations are invoiced after delivery, with no advance payment. The number of days is stated in the quote." 주문 화면에서 "Private"를 고르면 그 아래 글이 "… How you pay is stated in the quote."로 끝남. 스웨덴어 주문 화면의 조건 묶음(회사·기관)에 "skriv det under Meddelande".
9. `/?order&internal&items=podium.400.400.1000.18.raw.domino*3`: 작업 지시 묶음 아래에 "Internal view · order record", 제목 "Open an order record", 파일 칸 "Record file (.json)"과 붙여 넣는 칸. 같은 화면의 "Download order record (.json)"으로 받은 파일을 그대로 넣으면 "… 3 pieces on 1 lines · 13 950 kr ex VAT · open questions: freight", 단계 일곱 줄(received: next …), 단추 "Download quote draft (no number: record never sent)". 그 파일의 `ref`를 `SK-20261223-AB12`로, `dates.received`를 날짜로 고쳐 넣으면 "received: 2026-12-23", "quoted: next", 단추 "Download quote draft SK-20261223-AB12-Q1" → `sockel-quote-draft-SK-20261223-AB12-Q1.html`(약 3 kB, "DRAFT, not sent", "Quote SK-20261223-AB12-Q1", 빈칸 `class="blank"` 9개, `<script`와 `src=` 없음, 가로 넘침 0). `{"schema":"x"}`를 붙여 넣으면 "Not a Sockel order record (schema sockel-order/1).". `totalExVatKr`를 고친 파일은 "The lines add up to …"로 거절. `/?order&internal`(담은 것 없음)에서도 같은 묶음이 보임. `?internal`이 없으면 보이지 않음.
10. 1280·390 폭, 영어·스웨덴어: 첫 화면, 구성기, `/?sample`, 보낸 뒤 화면, `/?order`에서 가로 넘침 0, 화면 오류 0. 테스트 80개.
(25차 11항목, 26차 10항목, 27차 11항목, 28차 13항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트 둘, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC, 배포 id 6b29798e…). 푸시한 커밋은 **1254366**, 고친 뒤 **9aef8a9**. 첫 검수가 01:10 ~ 01:18 UTC에 다섯 번, 둘째 검수가 01:20 ~ 01:24 UTC에 세 번 읽어 모두 같은 배포(일부 간격은 2분보다 짧았음).
- 원인: 배포 목록을 읽지 못해 이번에도 **확인하지 못함**(25차에 읽은 문구는 "Skipped due to account credit usage exceeded").
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..1254366 -- src index.html public`): 36c2df7(25차), dd45e7e(26차), 037e974·ac4c184(27차), 9e25014·1d626e5(28차), 1254366(29차). 그 뒤 9aef8a9(29차 고침). 모두 미배포.
- 떠 있는 판(6b46ca5를 빌드, 테스트 60개)에서: 29차 목록 1 ~ 9 **없음**(`?sample`은 첫 화면이 나옴, 숨은 양식 없음, 갤러리 묶음 없음, "contracted"·"Usually about"·"Card payment"가 그대로, 기록 묶음 없음). 10은 있는 화면에서 넘침 0·오류 0.
- 참고로 **올린 커밋 1254366을 따로 빌드**하면(배포된 것이 아님) 테스트 80개, 1 ~ 7·9·10 **있음**, 8은 **일부**: 첫 화면 학생 묶음에 "usually about 5 weeks"("vanligtvis cirka")가 남아 있었음. 수치는 목록과 같음(스웨덴어 390: 견본 쪽 1,396 px, 갤러리 묶음 y 3,467·높이 351, 견본 링크 y 1,805). 견본 사본(.txt), 기록(.json), 견적 초안(2,966자, 빈칸 9, script·src 없음)을 실제로 받아 확인. `?sample`의 입력칸은 모두 label과 이어져 있고 Tab 순서·Space·초점 표시가 됨, 오류 글의 대비 7.9:1, 서버 500이면 실패 문구가 뜨고 입력이 남음.
- **검수가 찾은 결함**과 처리:
  - A. 8번: 학생 묶음의 "usually about" → **고침**("the planned production time is about …" / "planerad produktionstid är cirka …").
  - B. 기록의 `lines`를 `[null]`로 고쳐 넣으면 안내 없이 오류 → **고침**("A line in the record is empty.", 테스트에 한 줄).
  - C. 견본 요청이 이름·주소가 공백뿐이어도 나감 → **고침**(공백뿐이면 보내지 않고 그 칸으로 초점).
  - D. 내부 화면의 "1 lines" → **고침**("1 line").
  - A ~ D는 **둘째 검수 에이전트가 9aef8a9를 따로 빌드해 확인**: 1280·390, 영어·스웨덴어, 세 화면에서 금지 문구 0건, 공백뿐이면 POST 0·정상 값이면 1, "A line in the record is empty."와 오류 0, "1 line", 넘침 0, 테스트 80개.
  - E. 둘째 검수가 찾음: 같은 줄이 "1 pieces" → "pcs"로 고침(내부 화면의 한 낱말. 타입 검사·빌드만 하고 화면으로 다시 보지 않음).
  - F. 두었음(30차 후보): 언어 단추로 바꿔도 주소의 `lang=sv`가 남아 새로고침하면 돌아감(전부터 있던 것, `?order`도 같음) / 초점 테두리색 rgb(196,160,106)의 대비 2.4:1(전부터) / 마감 오류가 떠도 초점이 그리로 가지 않음 / 390 스웨덴어에서 "valfritt"가 아래 줄로 / 견본 메일 `a@b` 통과(브라우저의 기본 검사).
  - G. 기록의 거절은 산술만 봄: 단가·줄 합계·총액을 함께 고친 파일은 받아들임 → 두었음(기록만으로는 알 수 없음. 견적 초안이 "사이트가 계산한 값, 단가표와 견줄 것"이라고 적음. 기록을 둘 곳이 생기면 서명·다시 계산으로).
- 목록의 글과 화면이 다른 곳: 8번의 "어디에도 Usually about이 없음"은 1254366에서 틀렸고 9aef8a9에서 맞음.
- 보지 않은 것: 배포 주소의 실제 화면, Netlify의 `sample` 양식 등록과 실제 접수, 화면 낭독기, Chromium 밖의 브라우저, 견적 초안의 인쇄, 스웨덴어 원어민 검토, 25 ~ 28차의 검수 목록.
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25 ~ 28차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 보고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25 ~ 29차가 함께 올라감. 저장소 연결도 Build & deploy → Continuous deployment에서 함께 확인. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

막힌 것(오류 문구)
- **배포**: 시작할 때 떠 있는 커밋 6b46ca5. 결과는 "검수 결과".
- 열람 실패(운영 리서치 2건, InExchange 쪽): 권한 요청이 시간 초과(`PROVENANCE_REQUIRED`), 다시 시도하지 않음.
- 리서치 담당이 규칙 밖으로 한 것: **1건**(운영 리서치가 검색 결과가 아닌 redirect 주소 둘을 열려 함: 위의 실패한 두 건. 열리지 않았음). 덴마크·벤치마크 담당과 opus 담당은 없음(각자의 보고).
- 찾지 못함: CHART 2027 날짜, 3daysofdesign 2027의 주최 쪽 날짜, 코펜하겐 "Gallery Weekend", Spiris의 전자청구서 건당 값, 값들의 부가세 포함 여부, B2Brouter 무료의 Peppol 포함 여부, 견본의 배송 기간(벤치마크).
- 리서치의 열람은 모두 요약 응답(원문 전체를 직접 읽지 않음).

다음에 볼 것 (30차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25 ~ 29차의 검수 목록을 배포된 판에서 확인(새 양식 `sample`이 Netlify에 등록됐는지 포함). 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(셋째 바퀴). 후보: ① 주문 화면 390 폭 3,886 px 줄이기(조건 묶음·외관 묶음을 접기, 청구 칸을 고른 방식에 맞춰 줄이기) ② 첫 화면 390 폭 4,830 px(묶음 셋을 한 줄 탭이나 접기로) ③ 견본 쪽에 "견본의 크기"를 적을지(값이 온 뒤) ④ 모든 화면의 제목이 "Sockel"인 것(탭·북마크에서 구분 안 됨) ⑤ 검수가 남긴 것: 언어 단추와 주소의 `lang`, 초점 테두리의 대비, 오류 때의 초점.
- 자동 연계: 견적 초안의 빈칸을 내부 화면에서 채워 고객용 견적서(스웨덴어·영어)로 내보내기, 그때 `dates.quoted`가 찬 새 기록 파일.
- 잠재 고객: 스웨덴 남부로 돌아가 1차 후보 좁히기(2027 봄 일정이 공개된 스코네의 전시장·갤러리), 학교의 전시·작업장 담당 창구.
- 운영: OPS 4번(판재상의 공개 값 재확인), 이어서 5번.
- decisions(15줄)에서 더 볼 것: "B2Brouter 무료에 가입해 확인"을 "전자청구서 무료 경로 하나를 실제로 열어 보기(InExchange 또는 B2Brouter)"로 넓힐지.

## 2026-12-22 18:52 UTC (28차)

**사이트에 반영 안 됨(시작할 때)**: 떠 있는 것은 여전히 24차의 **6b46ca5**(2026-12-21 19:10:29 UTC 배포, state ready, 배포 id 6b29798e…. 18:55 UTC쯤 Netlify 도구로 읽음). 저장소 main은 52f1ddd(27차)라 25·26·27차가 배포된 적이 없음. 28차 푸시의 결과는 아래 "검수 결과".

출발점: 27차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date"). 프로젝트 문서의 갱신 시각(12-22 13:21 UTC)과 저장소 data.json(13:24 UTC)이 같은 세션의 것: 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(70 → 75개). 메일 0통.

평가(27차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. HEAD를 빌드해 수량·주문서·보낸 뒤 화면을 다시 봄: 목록대로. 감점: "to the millimetre"라는 틀린 말을 대조하지 않음, 주문서의 링크가 선택을 싣지 않음, 긴 주문서의 인쇄. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(둘째 바퀴. 첫 화면 → 포디움 구성 → 높이가 다른 포디움 12줄(24점) → 주문 화면에서 직접 수령·납작 포장·개막일 → 링크를 구매 담당에게 넘김 → 구매 담당이 열어 보냄 → 보낸 뒤 화면. 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. **넘긴 링크가 품목과 수량만 실음**: 기술자가 고른 수령 방식·포장·개막일이 구매 담당의 화면에서는 모두 처음 값으로 돌아가 "무엇을 골랐는지" 메일로 다시 알려야 함 → 링크에 선택을 실음(`&c=handover.collect~packing.flat~deadline.2027-03-12`). 연락처·주소·메모는 싣지 않음.
2. **12줄짜리 주문서를 인쇄하면** 도면 한 장이 A4보다 길어 잘림(27차가 "보지 못한 것"으로 남김) → 네 줄부터는 도면을 줄마다 따로, 표의 줄과 도면이 쪽 사이에서 쪼개지지 않게. 12줄이 A4 8쪽.
3. **치수가 안쪽인지 바깥인지, 무엇을 재야 하는지**가 구성기에 없음(FAQ에만) → 치수 아래 한 문장.
4. **값에 무엇이 들었는지**가 값 옆에 없음(운임이 밖이라는 것은 작은 글로만) → 값 아래 한 줄.
5. **"to the millimetre"는 틀린 말**: 모든 치수가 10 mm 단위로 맞춰짐(403을 넣으면 400). 첫 화면과 구성기 두 곳씩(영어·스웨덴어) → "in 10 mm steps". 설계자용 시안을 쓰던 opus 담당이 코드에서 찾음.
6. 구성기 390 폭이 세션마다 길어짐 → 내려받기 셋을 한 줄로 접고 마감 단추를 두 줄로.
사이트로 풀 수 없는 막힘: 값이 스웨덴 안의 시판 값의 1.6 ~ 2.0배(목공소 단가표), 운임의 값, 확정 날짜, 하중.

바꾼 것
- 사이트(가): 주문 링크의 선택, 긴 주문서의 쪽 넘김, 재는 법 한 문장, 값에 든 것 한 줄, 문구 정정, 내려받기 접기, 첫 화면의 설계자 묶음(`#designers`), 보낸 뒤 화면의 단계 이름 여섯.
- 서비스·품목(나): 고를 수 있는 것 18 / 24, 품목 6종 그대로. 스웨덴 안의 견줄 값 둘을 처음 찾아 사이트 값과 나란히 둠(PLAN 9절 28차): 포디움 500 × 500 × 1000이 3,108 SEK 대 5,100 kr(무마감)·6,200 kr(흰색), 낮은 받침이 1,140 SEK 대 1,950 kr.
- 자동 연계(다): 주문 기록에 `status`·`dates`, 접수 양식에 주문 기록(`orderRecord`)이 함께 감, 단계 이름을 화면에 맞춤. AUTOMATION 13절. 조건 5 / 12, 개입 측정값 26회 그대로.
- 잠재 고객·광고(라): 165 → **180곳**(가게·진열 15: 박물관 숍 9, 공예가 공동 운영 숍 4, 그 밖 2. 스웨덴 전역, 3차 후보). Formex 2027-01-19 ~ 21·08-24 ~ 26, 부스 값. 설계자용 한 쪽 시안(opus, `docs/outreach/designer-page-28.md`). MARKETING 28차 절 둘.
- 운영(마): OPS 2번, **부가세**(한도 120,000 kr과 직전 2년 조건, 등록 최대 6주, 신고 주기와 기한, 소비자 가격 표시, 덴마크 B2B·B2C·조립, bokslutsmetoden). 공개 자료 정리이며 자문 아님.
- 벤치마크: Cut To Size Acrylic(호주: 안쪽/바깥 치수 고르기), Luminati(영국: 견적형, 맞춤 최소 £250), 보조 둘(Granary Woodshop, Bespoke MDF).

내린 판단(DIRECTION 표에 9줄): 치수 단위는 10 mm 그대로 두고 문구를 고친다 / 링크에 선택을 싣고 연락처·주소·메모는 싣지 않는다 / 내려받기 셋은 접고 "든 것"과 "재는 법"은 편다 / 주문서는 네 줄부터 도면을 줄마다 / 접수에 주문 기록을 함께 보내고 연락처는 넣지 않는다 / 설계자용은 한 묶음만, 온전한 쪽은 사진 뒤 / 가게·진열 15곳은 3차 후보, 페어 출품과 새 품목은 없음 / 부가세는 등록 + bokslutsmetoden + 분기 신고를 전제로, 덴마크는 B2B·배송만 / decisions의 "수리품 운반"을 내림(16 → 15줄).

27차 판단의 판정: `docs/SESSIONS.md`의 "최고점 세션과 비교(28차 작성)". 모두 유지, 주문서는 수정(도면·링크).

보낸 메일: 없음(새로 생긴 자동 문안이 없음. 접수 알림에 `orderRecord` 칸이 하나 더 실릴 뿐).

가정·자리값으로 남긴 것: 새 15곳의 적합도와 구매 담당 역할(추정), 부가세의 "현재 최선"(등록 신청은 YJ), 페어 뒤 입고 철이 구매 시점이라는 것(추정).

보지 못한 것: 실제 프린터의 출력(Chromium의 PDF로만 봄: A4, 12줄 8쪽), 1280·390 밖의 폭, 화면 낭독기, 접수 서버의 실제 응답(가짜 200)과 Netlify가 약 11 kB의 `orderRecord` 칸을 그대로 받는지, 스웨덴어 문안의 원어민 검토, 벤치마크 두 곳의 실제 화면(요약 열람), 주문 화면 390 폭의 길이(이번에 재지 않음).

### 검수 목록 (28차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임. 스웨덴어는 `&lang=sv`)
1. `/`: 첫 화면의 단계 01 글이 "Pick a piece and set width, depth and height in 10 mm steps. The price updates as you go."("Välj en möbel och ange bredd, djup och höjd i steg om 10 mm. Priset uppdateras direkt."). 쪽 어디에도 "to the millimetre"("på millimetern")가 없음.
2. `/#designers`: 학생 묶음 다음, "Settled / not settled" 묶음 앞에 제목 "You design. Your client orders."("Du ritar. Kunden beställer."), 한 문단("Set the sizes, see the price and download drawings for CAD. Then send your client one link …"), 단추 "Start with a model table"("Börja med ett modellbord") → `?p=table&w=1200&d=1000&h=450&t=18&f=raw`, 링크 "Or a plinth"("Eller ett podium"). 1280: y 약 3,355, 높이 246. 390: y 약 3,496, 폭 390.
3. `/?p=podium&w=500&d=500&h=900&t=18&f=raw`: 높이 슬라이더 아래에 "Outer sizes of the finished piece, in 10 mm steps. Measure the place it will stand in, and the doors and lift on the way."("Yttermått på den färdiga möbeln, i steg om 10 mm. Mät platsen där den ska stå, och dörrarna och hissen på vägen."). 1280: x 28, y 약 746, 폭 343. 390: x 20, 폭 350. "Common sizes" 아래 글은 "A starting point: every size stays adjustable."
4. 같은 화면의 값 아래(무게 줄 위): "Included: plywood, cutting, joints, the finish you chose, assembly, packaging. Not included: delivery (collecting near Malmö is free) and options priced in the quote."("Ingår: plywood, sågning, fogar, vald ytbehandling, montering, emballage. Ingår inte: frakt (att hämta nära Malmö kostar inget) och tillval som prissätts i offerten."). 1280: x 28, 폭 343, 높이 56.
5. 같은 화면의 "Add to order" 아래: 접힌 한 줄 "Drawings and specification sheet"("Ritningar och specifikationsblad"), 높이 약 42. 닫혀 있을 때 "Download for CAD (DXF, 1:1 in mm)" 단추는 보이지 않음. 줄을 누르거나 키보드로 초점을 두고 Enter를 누르면 단추 셋(SVG, DXF, 사양서)이 나오고, DXF를 누르면 `sockel-podium-500x500x900.dxf`가 받아짐. "Copy link to this design"은 접힌 줄 밖에 그대로.
6. 390 폭에서 마감 단추 다섯이 두 줄씩(한 줄에 둘). 같은 화면의 쪽 높이 약 2,721 px(스웨덴어 약 2,702), 가로 넘침 0.
7. `/?order&items=podium.500.500.900.18.raw.domino*2&c=handover.collect~packing.flat~deadline.2027-03-12`: 품목 아래 알림 "This order was opened from a link. Check the pieces before you send it. The choices below (delivery or collection, packing, dates) came with the link too."("… Valen nedan (leverans eller hämtning, emballage, datum) följde också med länken."). 양식에서 "We collect"가 눌려 있고, 개막일 칸이 2027-03-12, "More choices" 묶음이 열려 있고 "Flat-packed"("Platt paket")가 눌려 있음. 주소 표시줄에서는 `items`와 `c`가 사라짐.
8. `/?order`(물건 담고 "We collect"·"Flat-packed"를 고른 뒤) "Copy link to this order"를 누르면 복사된 링크 끝에 `&c=handover.collect~packing.flat`. 아무것도 바꾸지 않았으면 `&c=`가 없음. 그 아래 안내 글이 "The link opens this order on another computer with the same pieces and quantities, and with the choices made below (…). Contact details, the address and the notes are not in the link."
9. 주문서("Download order sheet". 검수 뒤 "(one page)"를 뗌): 네 줄 이상인 주문이면 받은 파일 안의 `<svg`가 줄 수만큼(12줄이면 12개, 약 55 kB), 세 줄 이하면 한 개. 파일의 링크가 `…?order&items=…&c=…`(선택을 바꿨을 때). 파일 안에 `thead{display:table-header-group}`. 12줄 주문서를 A4로 인쇄(PDF)하면 8쪽이고 표의 줄과 도면이 쪽 사이에서 잘리지 않음. `<script`와 `src=` 없음.
10. 보낸 뒤 화면(접수 응답을 가짜로 돌려야 보임) "What happens next": 여섯 줄, 각각 "Received:", "Quoted:", "Approved:", "In production:", "Ready:", "Handed over:"로 시작("Mottagen:", "Offert:", "Godkänd:", "I produktion:", "Klar:", "Överlämnad:").
11. 보낼 때의 POST 본문에 `orderRecord` 칸: JSON, `"status": "received"`, `dates.received`가 보낸 시각, `dates.opening`이 개막일, `lines`가 줄 수만큼. 기록 안에 이름·메일·기관명이 없음. `index.html`의 숨은 양식에 `<input name="orderRecord" />`.
12. `/?order&internal&items=riser.400.250.150.18.raw.domino*6`의 "Download order record (.json)": `"status": "draft"`, `dates.received`가 null.
13. 1280·390 폭, 영어·스웨덴어: 첫 화면, 구성기, `/?order`, 보낸 뒤 화면, 내려받은 주문서에서 가로 넘침 0, 화면 오류 0. 테스트 75개.
(25차 11항목, 26차 10항목, 27차 11항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC, 배포 id 6b29798e…). 푸시한 커밋은 **9e25014**(그 뒤 고침 한 건은 아래). 검수 에이전트가 19:11 ~ 19:32 UTC에 여섯 번 읽어 모두 같은 배포(commit_ref를 직접 읽은 것은 첫 번, 간격은 2분보다 짧거나 긴 때가 있었음).
- 원인: 배포 목록을 읽지 못해 이번에도 **확인하지 못함**. 25차에 읽은 문구는 "Skipped due to account credit usage exceeded"였고 그 뒤 YJ의 조치가 기록된 것이 없음.
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..9e25014 -- src index.html public`): 9e25014(28차), ac4c184·037e974(27차), dd45e7e(26차), 36c2df7(25차). 다섯 커밋 모두 미배포.
- 떠 있는 판(6b46ca5를 빌드, 테스트 60개)에서: 28차 목록 1 ~ 12 **없음**("to the millimetre"가 그대로 있음, `#designers` 없음, 링크의 선택 없음, 주문서 단추 없음, 다음 단계는 다섯 줄, `orderRecord` 없음). 13은 넘침 0·오류 0, 구성기 390 높이 2,675 px.
- 참고로 **올린 커밋 9e25014를 따로 빌드**하면(배포된 것이 아님) 13항목 **모두 있음**: 1280·390, 영어·스웨덴어, 테스트 75개. DXF(4,642 B)·SVG·사양서, 12줄 주문서(54,853 B, `<svg` 12개, A4 8쪽, 줄과 도면이 잘리지 않음), 보낸 뒤의 사본·주문서, 기록(.json)을 실제로 받아 확인. 접힌 줄은 누르기·Enter·Space로 여닫히고 초점 테두리가 보임. POST의 `orderRecord`는 4줄 주문에서 6,793자, 가짜 이름·메일·기관명이 기록에 없음. 화면 오류 0, 넘침 0.
- 목록의 글과 화면이 다른 곳: 2번의 y 3,355는 창 높이 800일 때(900이면 3,453). 6번의 마감 단추는 한 줄에 둘이고 다섯째는 혼자 셋째 줄. 9번의 "세 줄 이하면 `<svg` 한 개"는 바깥 도면이 하나라는 뜻이고 글자 수로는 줄 수 + 1(안에 겹쳐 든 것).
- **검수가 목록 밖에서 찾은 결함**과 처리:
  - A. 링크로 온 선택이 **새로고침하거나 3D 화면에 다녀오면 사라짐**(주소에서 `c=`를 지우고 저장하지 않았음. 구매 담당이 모르고 다른 조건으로 보낼 수 있음) → **고침**: 선택을 그 탭에 저장(`saveChoices()`·`loadChoices()`, 보내면 지움). 세션이 직접 확인(검수 에이전트를 다시 띄우지 않음): 1280·390에서 링크로 열고 새로고침·구성기에 다녀온 뒤에도 "We collect"·2027-03-12·"Flat-packed" 그대로, 새 탭에는 넘어가지 않음, 화면 오류 0.
  - B. 단추의 **"(one page)"/"(en sida)"가 틀림**: 주문서는 한 줄짜리도 A4 2쪽, 사양서도 2쪽 → **고침**: 단추를 "Download order sheet"·"Download specification sheet"("Ladda ner beställningsblad"·"Ladda ner specifikation")로, 안내 글의 "One page with"를 "One file with"("En fil med")로. 26·27차 검수 목록의 단추 이름은 이 이름으로 읽을 것.
  - C. 4줄 주문서의 쪽 아래가 크게 비고 마지막 쪽은 조건과 링크뿐 → 두었음(잘리지 않는 쪽을 골랐음. 29차 후보: 도면을 두 단으로).
  - D. 주문서 조건의 "in millimetres"는 단위를 말하는 것이라 두었음(10 mm 단위 안내와 어긋나지 않음).
- 보지 않은 것: 배포 주소의 실제 화면, 배포 목록과 크레딧 상태, 실제 프린터, 1280·390 밖의 폭, 화면 낭독기, Netlify의 실제 접수, 스웨덴어 원어민 검토, 25 ~ 27차의 검수 목록.
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25 ~ 27차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 보고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25 ~ 28차가 함께 올라감. 저장소 연결이 끊겼는지도 Build & deploy → Continuous deployment에서 함께 확인. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

막힌 것(오류 문구)
- **배포**: 시작할 때 떠 있는 커밋 6b46ca5. 결과는 "검수 결과".
- 열람 실패(운영 리서치 2건): www4.skatteverket.se/rattsligvagledning/edition/2026.14/411638.html·394192.html ("Request Rejected", support ID 9072184154524843648·9072184154524925724).
- 열람 실패(잠재 고객·벤치마크 리서치 1건): `Not fetched: https://www.luminati.co.uk/mtm-vol/ failed at its site (client_error), and nothing of the page was retrieved.`
- 리서치 담당이 규칙 밖으로 한 것: 없음(두 담당의 보고). 참고: 두 담당이 중복 확인용으로 프로젝트 문서를 읽음(쓰지 않음). opus 담당은 조사 없이 쓰라는 지시였으나 저장소의 코드를 읽어(읽기만) 틀린 말 둘을 찾음.
- 찾지 못함: 2027년 부가세 면제 한도의 변경 여부, 연 신고가 소득신고와 별도라는 문장, 공공기관 판매에 부가세를 붙인다는 직접 문장, Österlen·Umeå·Lund의 공예 조합 숍, 업계 매체의 광고 값, 가게가 진열 가구를 사는 곳과 때, 값 옆의 포함·제외와 재는 법을 함께 갖춘 맞춤 목재 플린스 판매점.
- 리서치의 열람은 모두 요약 응답(원문 전체를 직접 읽지 않음), 일부는 저장본.

다음에 볼 것 (29차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25 ~ 28차의 검수 목록을 배포된 판에서 확인. 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **상업 갤러리 운영자**(셋째 바퀴). 후보: ① 주문 화면 390 폭의 길이 다시 재기 ② 견본 요청만 따로 보내는 길 ③ 구성 둘을 나란히 견주기 ④ 주문 링크에 메모를 실을지 다시 보기.
- 자동 연계: 접수된 `orderRecord`에서 견적서 초안을 만드는 함수와 견적 번호의 꼴, 기록 파일을 끌어다 놓으면 단계가 보이는 내부 화면.
- 잠재 고객: **덴마크**(코펜하겐의 상업 갤러리·디자인 숍·전시장), 갤러리용 검색 쪽 시안(스웨덴어).
- 운영: OPS 3번의 남은 것(Fortnox·Spiris의 Peppol 요금제), 이어서 4번(판재상의 공개 값 재확인).
- decisions(15줄)에서 더 볼 것: "마감 견본의 값과 우편료"를 "견적·확인서의 빈칸 값"에 합칠지.

## 2026-12-22 12:52 UTC (27차)

**사이트에 반영 안 됨(시작할 때)**: 떠 있는 것은 여전히 24차의 **6b46ca5**(2026-12-21 19:10:29 UTC 배포, state ready. 12:53 UTC에 Netlify 도구로 읽음). 25·26차는 배포된 적이 없음. 27차 푸시의 결과는 아래 "검수 결과".

출발점: 26차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date". 작업 폴더가 여러 커밋 뒤처져 있어 첫 시도는 non-fast-forward 안내가 나왔고, `git fetch` · `git merge --ff-only origin/main` 뒤 통과). 프로젝트 문서와 저장소의 갱신 시각 같음(12-22 11:06 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. `survey` 브랜치는 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(66 → 70개). 메일 0통.

평가(26차, 합계 20): 근거 4 / 사업 진전 3 / 사이트·자료 4 / 자기 교정 4 / 인계 5. HEAD를 빌드해 사양서 단추, 390 폭 첫 화면 4,226 px, 개인 구매자의 조건 묶음을 다시 봄: 모두 목록대로. 감점: 조건 5 / 12 그대로이고 배포된 것이 0건, 사양서가 한 점짜리뿐이라 여러 점을 사는 고객에게는 닿지 않음, 구성기 390 폭이 사양서 단추로 더 길어진 것(2,621 → 2,699 px)을 후보로만 남김. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(둘째 바퀴. 첫 화면 → 진열 받침 400 × 250 × 150 무마감 → 여섯 개 → 진열 큐브 하나 → 주문 화면 → 개인·직접 수령으로 보냄. 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. 구성기에 **수량이 없음**: 같은 받침 여섯 개를 담으려면 주문 화면까지 가서 "+"를 다섯 번 눌러야 하고, 여섯 개의 값은 그 뒤에야 보임 → 구성기에 수량과 "6 × 1 850 kr = 11 100 kr".
2. 주문 전체를 **남에게 보여 줄 한 장이 없음**(26차의 사양서는 한 점짜리, "Print or save as PDF"는 화면 인쇄) → 주문서 한 장 내려받기(주문 화면, 보낸 뒤 화면).
3. 고객 유형의 **"Organisation"** 이 가게 주인에게는 자기 일로 읽히지 않음(작은 가게는 "Private"을 누를 수 있고 그러면 부가세 포함·소비자 고지로 감) → "Company or organisation".
4. 개인으로 살 때 **누구에게서 사는지**가 화면 어디에도 없음(26차가 사이트로 풀 수 없는 막힘으로 남긴 것) → 값은 여전히 없으나 자리를 만들고 "견적에서 알려 줌, 아직 등록 전"을 적음.
사이트로 풀 수 없는 막힘: 수량 할인의 값(목공소 단가표), 판매자 정보의 값(YJ), 가게에는 값 자체가 높음(받침 1,850 kr 대 시판 £6.20 ~ 35.30).

바꾼 것
- 사이트(가): 구성기의 **수량**, **주문서 한 장**(.html, 인쇄하면 PDF), 고객 유형 단추 이름, **판매자 정보의 자리**(`site.ts`의 `seller`).
- 서비스·품목(나): 벽 선반·계단형 받침·포개지는 진열 탁자의 ROI를 새 시판 값 8건으로 다시 봄: **셋 다 두지 않음 유지**(PLAN 9절 27차). 고를 수 있는 것 18 / 24, 품목 6종 그대로.
- 자동 연계(다): 내부 화면의 **주문 기록 한 파일**(.json, `sockel-order/1`), 상태 단계 이름 여덟과 옆길 셋, 승인 단추의 문구, 목공소 질문지 **18번**(보험 증서·추적 정보·등급 증명·결함 분담). AUTOMATION 12절.
- 잠재 고객·광고(라): 150 → **165곳**(공공 전시장 15: 스웨덴 북부·중부의 주립 박물관과 쿤스트할). 재개관·신축 세 곳(Örebro läns museum, Gotlands 새 미술관, Norrbottens museum). MARKETING 27차 절.
- 운영(마): OPS 7번, **외주로 만들고 자기 이름으로 팔 때의 제품 책임과 보험**. 자기 이름으로 파는 쪽이 책임 주체, 새 Produktansvarslag(2026:1969)이 2027-01-01 시행, 읽은 보험 4곳은 제품책임을 포함하되 납품품 자체·회수 비용·시험하지 않은 제품을 뺌.
- 벤치마크: Mestra Shelving(영국, 자작 합판 맞춤 선반: 부가세·배송 포함 값, 60일 반품), AJ Products UK(자작 진열 선반 £45 / £59 별도, 계정 안에서 견적·승인·주문 조회).

내린 판단(DIRECTION 표에 8줄): 구성기에서 수량을 받고 할인은 넣지 않는다 / 주문서 한 장을 고객에게 연다 / 판매자 정보는 다섯 값이 모두 올 때까지 "견적에서"라고 적는다 / "Company or organisation" / 벽 선반·계단형 받침·포개지는 탁자는 두지 않는다(닫음) / 주문 기록에 주소를 넣지 않는다 / 북부·중부 15곳은 3차 후보 / 책임보험은 첫 납품 전에, 목공소에는 18번으로 묻고, decisions의 "고객 지급 조건"을 "견적·확인서의 빈칸 값"에 합침(17 → 16줄).

26차 판단의 판정: 사양서 공개 **유지**(같은 원칙으로 주문서를 더함) / 첫 화면 접기 **유지** / 철회권을 단정하지 않는 문장 **유지** / 보낸 뒤 화면과 사본의 소비자 조건 **유지**(판매자 줄을 더함) / 바퀴·덮개 두지 않음 **유지** / 학생 광고비 0 **유지** / 졸업전 날짜는 예년으로 추정(YJ 지시) **유지**.

보낸 메일: 없음(이번에 새로 생긴 자동 문안이 없음).

가정·자리값으로 남긴 것: `seller`의 다섯 값(null), 주문서의 납기·지급·공차(기존 자리값 그대로), 환율 1 £ = 13 ~ 14 kr(ROI 비교에만 쓴 가정), 새 15곳의 적합도와 구매 담당 역할(추정).

보지 못한 것: 주문서를 인쇄한 종이와 10줄이 넘는 주문의 쪽 넘김, 1280·390 밖의 폭, 화면 낭독기, 접수 서버의 실제 응답(가짜 200), 벤치마크 두 곳의 실제 화면(요약 열람), 디자인 비평(opus)은 이번에 맡기지 않음.

### 검수 목록 (27차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/?p=riser&w=400&d=250&h=150&t=18&f=raw`: "Add to order" 단추 바로 위에 "Quantity"("Antal")와 "−", 숫자 칸(1), "+". 1280: x 28, 폭 343, 높이 36. 390: x 20, 폭 350.
2. 같은 화면에서 "+"를 누르거나 숫자 칸에 6을 넣으면: 옆에 "6 × 1 850 kr = 11 100 kr", 단추가 "Add 6 to order"("Lägg till 6 i beställningen"). 390 폭의 아래 고정 막대의 단추도 같은 글. 수량 1에서 "−"는 눌리지 않음.
3. 그 단추를 누르면 `/?order`로 가고 첫 줄의 수량이 6.
4. `/?order`(물건 담은 뒤): "Copy link to this order" 다음에 단추 "Download order sheet (one page)"("Ladda ner beställningsblad (en sida)"), 그 아래 작은 글 "One page with every line, the quantities, the total with and without VAT, the drawings and the terms. …". 1280: 폭 260(스웨덴어 278), 높이 39. 390: x 20.
5. 그 단추를 누르면 `sockel-order-sheet.html`(받침 6개 한 줄이면 약 7.0 kB)이 받아짐. 열면 제목 "Sockel · Order sheet"("Sockel · Beställningsblad"), "6 pieces"("6 möbler"), 표(Piece / Qty / Unit price (excl. VAT) / Line price: 6, 1 850 kr, 11 100 kr), 합계 넉 줄(Subtotal excl. VAT **11 100 kr**, VAT 25% **2 775 kr**, Total incl. VAT **13 875 kr**, Calculated weight about 12 kg), "It is not a quote and not an order", 전체 도면(SVG가 쪽 안에), "Terms"("Villkor") 다섯 줄, "Seller"("Säljare") 한 줄, 링크 `…/?order&items=riser.400.250.150.18.raw.domino*6`, "Made on the site on …". 파일 안에 `<script`와 `src=`가 없음.
6. `/?order` 양식의 첫 단추: "Company or organisation"("Företag eller organisation"), 둘째는 "Private"("Privatperson").
7. "Private"을 누르면 "Buying as a private person" 아래 **여섯 줄**, 여섯째가 "The seller's name, organisation number, address, phone and e-mail are given in the quote, before you approve anything. The business is not registered yet, so they are not on this page."("Säljarens namn, organisationsnummer, adress, telefon och e-post anges i offerten, innan du godkänner något. Företaget är inte registrerat än, så uppgifterna finns inte på den här sidan."). 1280: x 887, 폭 340. 390: x 53, 폭 302.
8. 개인으로 보낸 뒤 화면(접수 응답을 가짜로 돌려야 보임): 접힌 묶음 "Buying as a private person"을 열면 **일곱 줄**(판매자 줄이 여섯째, "You ticked: …"가 마지막). "Download a copy (.txt)" 옆에 "Download order sheet (one page)": 1280에서 x 64·폭 632·높이 43, 390에서 x 20·폭 350. 받으면 `sockel-order-SK-…-sheet.html`, 둘째 제목이 "6 pieces · SK-…", 묶음 "Terms", "Buying as a private person", "Seller".
9. 같은 화면의 "Download a copy (.txt)": 개인이면 "BUYING AS A PRIVATE PERSON" 아래에 판매자 줄이 있음.
10. `/?order&internal&items=riser.400.250.150.18.raw.domino*6`: 내부 묶음에 "Download cutting list (.csv)" 다음 단추 "Download order record (.json)". 받으면 `sockel-draft-record.json`: `"schema": "sockel-order/1"`, `lines` 1줄(qty 6), `totalExVatKr` 11100, `openQuestions` ["freight"], `workshop.sheets` 1개. 파일에 주소가 없음.
11. 1280·390 폭: `/?p=riser…`, `/?order`, 보낸 뒤 화면에서 가로 넘침 0, 화면 오류 0. 구성기 390 폭의 쪽 높이 약 2,783 px(26차 2,699).
(25차 11항목과 26차 10항목은 배포된 판에서 확인된 적이 없음: 배포가 풀리면 함께 봄.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **037e974**(그 뒤 고침 한 건 **ac4c184**, origin/main과 같음). 검수 에이전트가 다섯 번 읽었고(commit_ref를 직접 읽은 것은 첫 번, 나머지는 currentDeploy id가 같은지. 간격이 매번 2분은 아니었고 전체 약 6분), 세션이 ac4c184를 올린 뒤 13:21 UTC에 한 번 더 읽어도 같은 배포(6b29798e…).
- 원인: 배포 목록을 읽지 못해 이번에도 **확인하지 못함**. 25차에 읽은 문구는 "Skipped due to account credit usage exceeded"였고 그 뒤 YJ의 조치가 기록된 것이 없음.
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..037e974 -- src index.html public`): `037e974 Session 27: …`, `dd45e7e Session 26: …`, `36c2df7 Session 25: …` 세 건(+ ac4c184).
- 떠 있는 판(6b46ca5를 빌드)에서: 27차 목록 1 ~ 10 **없음**(11은 넘침 0·오류 0, 구성기 390 높이 2,545 px).
- 참고로 **올린 커밋 037e974를 따로 빌드**하면(배포된 것이 아님) 11항목 **모두 있음**: 1280·390, 영어·스웨덴어. 주문서(EN 6,977 B, SV 7,051 B)·보낸 뒤 주문서·.txt·.json(1,835 B)을 실제로 받아 내용을 확인. 화면 오류 0, 넘침 0.
- 목록의 글과 화면이 다른 곳: 2번의 합계 "6 × 1 850 kr = 11 100 kr"은 수량 칸의 "옆"이 아니라 **아래 줄**(1280에서 y 821 대 775). 4번의 주문서 단추 x는 영어 464, 스웨덴어 64(앞 단추의 폭에 따라 줄이 바뀜). 11번의 구성기 390 높이는 수량 1에서 2,778, 수량 6에서 2,803(목록의 2,783은 6을 넣고 합계 줄이 나오기 전의 값으로 보임).
- **검수가 목록 밖에서 찾은 결함 1건**: 내려받은 주문서를 390 폭에서 열면 가로로 넘침(영어 146 px, 스웨덴어 94 px: 합계 표와 품목 표의 줄바꿈 금지). → 세션이 고쳐 **ac4c184**로 다시 푸시(표 머리와 합계 칸의 줄바꿈을 풀고 좁은 화면에서 여백을 줄임). 이 고침은 세션이 직접 확인함(검수 에이전트를 다시 띄우지 않음): 두 줄짜리 주문의 주문서를 390·820 폭, 영어·스웨덴어로 열어 넘침 0, 테스트 70개 통과.
- 보지 않은 것: 배포 주소의 실제 화면, 배포 목록과 크레딧 상태, 접수 서버의 실제 응답, 인쇄·PDF와 10줄이 넘는 주문, 실제 휴대폰과 Chromium 밖의 브라우저, 25·26차의 검수 목록(이번 검수에는 넣지 않음).
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25·26차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 보고, https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25·26·27차가 함께 올라감. 저장소 연결 자체가 끊겼는지도 Build & deploy → Continuous deployment에서 함께 확인. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.

막힌 것(오류 문구)
- **배포**: 시작할 때 떠 있는 커밋 6b46ca5. 결과는 "검수 결과".
- 열람 실패(운영 리서치 4건): Länsförsäkringar 약관 PDF (`{"error_type":"ROBOTS_UNREACHABLE","source":"target","message":"This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. …"}`), riksdagen.se `/_he01cu4/` (`{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}`), webgate.ec.europa.eu의 GPSR 발표 PDF와 nymek.se/inkopsvillkor.pdf (`REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically.`, 따라가지 않음).
- 열람 실패(잠재 고객 리서치 1건): sundsvall.se의 konst-25 쪽이 404 쪽을 돌려줌(열람 도구의 요약 문구뿐, 원문 오류 문자열 없음).
- 리서치 담당이 규칙 밖으로 한 것 2건(숨기지 않고 적음): Mestra 구성기 쪽을 검색 결과가 아니라 열어 본 쪽의 링크로 엶 / riksdagen의 CU4 보고서를 첫 주소가 실패한 뒤 나중 검색에 나온 다른 주소로 엶. 둘 다 그 쪽에서 온 내용은 "요약 열람"으로만 씀.
- 찾지 못함: 외주 제작품을 명시한 보험 약관 문구, 실제 보험료, 자작·합판 계단형 받침과 포개지는 진열 탁자의 공개 값, 북유럽·독일의 새 맞춤 구성기, 공공 전시장의 좌대 구매 시점·예산 주기, Västmanlands läns museum의 대표 경로.
- 리서치의 열람은 모두 요약 응답(원문 전체를 직접 읽지 않음), 일부는 저장본.

다음에 볼 것 (28차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25·26·27차의 검수 목록을 배포된 판에서 확인. 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**(둘째 바퀴). 후보: ① 구성기 390 폭 줄이기(2,783 px: 마감 다섯 단추를 두 줄로, 내려받기 셋을 한 묶음으로) ② 값 옆에 "이 값에 든 것 / 안 든 것" 한 줄 ③ 치수 재는 법 한 문장 ④ 10줄이 넘는 주문의 주문서 쪽 넘김.
- 자동 연계: 주문 기록에 `status`와 날짜 칸, 접수 양식에 주문 기록을 숨은 칸으로 함께 보내기, 보낸 뒤 화면의 단계 이름을 12절의 이름에 맞추기.
- 잠재 고객: 가게·진열을 스웨덴 전역으로(박물관 숍·공예 조합 숍), 설계자용 한 쪽 시안(opus. 세 번 미룸: 첫 일로).
- 운영: OPS 3번의 남은 것(Fortnox·Spiris의 Peppol 요금제) 또는 2번(부가세).
- decisions(16줄)에서 더 볼 것: "수리품 운반"과 "견적·확인서의 빈칸 값"의 수령 장소·시간대를 하나로 묶을지.

## 2026-12-22 06:52 UTC (26차)

**사이트에 반영 안 됨(시작할 때)**: 떠 있는 것은 여전히 24차의 **6b46ca5**(2026-12-21 19:10:29 UTC 배포, state ready. Netlify 도구로 읽음). 25차의 36c2df7은 배포된 적이 없음. **26차 푸시(dd45e7e)도 반영 안 됨**: 아래 "검수 결과".

출발점: 25차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date". 작업 폴더가 한 커밋 뒤처져 있어 먼저 `git merge --ff-only origin/main`). 프로젝트 문서와 저장소의 갱신 시각 같음(12-22 01:25 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 브랜치가 새로 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(64 → 66개). 메일 1통([SIM], 아래).

평가(25차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 올린 커밋을 빌드해 DXF 단추·"Terms" 묶음·접는 묶음(390 폭 양식 2,309 px)을 다시 봄: 모두 목록대로. 감점: 개인 구매자의 요청 사본에 동의한 소비자 조건이 빠져 있는 것(21차부터)을 못 봄, 첫 화면 길이(390에서 6,449 px)를 재고도 후보로만 남김, 배포가 건너뛰어진 것은 세션의 잘못이 아니나 사이트에 반영된 것이 0건. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(둘째 바퀴. 첫 화면의 학생 묶음 → 가장 싼 포디움 300 × 300 × 900 무마감 → 개인, 직접 수령으로 보냄. 1280·390, 영어·스웨덴어). 찾은 막힘과 고친 것:
1. 구성한 것을 **다른 사람(지도 교수, 학교 사무실)에게 보여 줄 한 장**이 없음: 링크와 도면뿐이고 값·무게·재료가 한 쪽에 없음 → 사양서 내려받기.
2. 390 폭의 첫 화면이 **6,449 px**: 학생 묶음이 4,449 px 아래에 있음 → 참고 묶음 셋을 접음(4,226 px, 학생 묶음은 약 2,460 px).
3. 개인으로 보낸 뒤의 화면과 내려받는 사본에 **동의한 소비자 조건이 없음**(법은 계약 뒤 지속 가능한 매체의 확인을 요구: Lag 2005:59 2 kap. 4 §, 요약 열람) → 보낸 뒤 화면과 사본에 넣음.
4. "모든 가구는 당신의 치수로 만들어지므로 철회권이 없다"는 문장이, **사이트가 제안한 치수를 그대로 고른 주문**에는 맞지 않을 수 있음(Konsumentverket Q&A: 표준 선택지만 고른 경우는 철회권을 주장할 수 있을 것) → 문장을 고침(단정하지 않고 견적이 밝힘).
5. "누가 재고, 어떻게 들여오나"를 답하는 문항이 FAQ에 없음(25차 후보 ②) → 한 문항.
사이트로 풀 수 없는 막힘: 사업자 정보(이름·조직번호·주소·전화)가 주문 전 화면에 없음(YJ의 값), 학생에게는 값 자체(5,313 kr)가 높음.

바꾼 것
- 사이트(가): 구성기의 **사양서 한 장 내려받기**(.html, 인쇄하면 PDF), 첫 화면의 참고 묶음 셋을 **좁은 화면에서 접음**(6,449 → 4,226 px), FAQ 한 문항(치수 책임과 반입), 개인 구매자 고지의 문장 하나 수정과 분쟁 해결(ARN) 한 줄, 보낸 뒤 화면과 요청 사본에 **소비자 조건 묶음**.
- 서비스·품목(나): 바퀴와 아크릴 덮개의 값을 네 번째 시도에 찾음(바퀴 추가 GBP 46 ~ 57 / 벌, 스웨덴 소매 4개 70 ~ 284 kr, 덮개 400³ EUR 180 · SEK 2,100). ROI를 보고 **둘 다 두지 않음**(PLAN 9절 26차). 고를 수 있는 것 18 / 24 그대로, 품목 6종 그대로.
- 자동 연계(다): 자동 접수 확인 메일의 견본 1통([SIM], 본문 = 사이트의 요청 사본 그대로). 사양서가 "구성한 것을 메일로 설명하는 일"을 대신함. AUTOMATION 11절.
- 잠재 고객·광고(라): 138 → **150곳**(대학·학생 12: 예비 미술학교·folkhögskola·지방 대학). 2027 졸업전 날짜(Konstfack 5월 12 ~ 23일, HDK-Valand 4월 22일 ~ 6월 6일), 학생이 좌대를 마련하는 방식(직접 제작이 관행), 학생회 광고 값. MARKETING 26차 절.
- 운영(마): 이번에는 조사하지 않음(다음 차례: OPS 7번). 소비자 판매 규정의 정리는 MARKETING의 소비자 절에 더함.
- 벤치마크: Puffin Plastics(영국, 맞춤 아크릴: 공차 ±1 mm·치수 확인 책임을 약관에 명시), Galeriesockel(독일, 좌대 구성기: 부가세 포함·배송 별도, 7 ~ 10영업일). 둘 다 구성 저장·공유·PDF가 보이지 않음.

내린 판단(DIRECTION 표에 7줄): 사양서 한 장을 고객에게 연다(견적이 아니라고 적음) / 첫 화면의 참고 묶음 셋은 좁은 화면에서 접고 학생 묶음·질문은 펴 둔다 / 제안 치수 그대로인 개인 주문에는 철회권이 없다고 단정하지 않는다 / 개인 구매자의 조건을 보낸 뒤 화면과 사본에 남기고 ARN을 알린다 / 바퀴·아크릴 덮개는 두지 않는다(닫음) / 학생에게는 광고비를 쓰지 않고 구매자를 학교의 전시 담당으로 본다 / decisions에서 "손실 상한"과 "WBP에 확인"을 닫음(18 → 17줄).

보낸 메일(1통): `[SIM] Sockel: we have received your request SK-20261222-FW9T (자동 접수 확인 메일 견본, 26차)` → yjlih.inter@gmail.com. 첫 줄 "시뮬레이션: 실제 수신 대상은 졸업 전시를 앞둔 대학생(개인 구매자, 직접 수령)". 본문은 사이트의 "Download a copy (.txt)"가 만든 글 그대로.

가정·자리값으로 남긴 것: 사양서의 납기 줄은 `leadTimeWeeks` 5(자리값) 그대로. 새 12곳의 적합도와 구매 담당 역할(추정). "학교의 전시 담당이 구매자"는 추론(Konstfack 2016-17 안내서와 KHiO 한 곳).

보지 못한 것: 사양서를 실제로 인쇄한 종이(화면 800 폭으로만 봄), 1280·390 밖의 폭, 화면 낭독기, 접수 서버의 실제 응답(가짜 200), 벤치마크 두 곳의 실제 화면(요약 열람).

### 검수 목록 (26차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/?p=podium&w=300&d=300&h=900&t=18&f=raw&vat=inc`: "Download for CAD (DXF, 1:1 in mm)" 단추 다음에 단추 "Download specification sheet (one page)"("Ladda ner specifikation (en sida)"), 그 아래 작은 글 "One page with the sizes, material, weight, price with and without VAT and the drawing. …"("En sida med mått, material, vikt, pris med och utan moms och ritningen. …"). 1280: x 약 28, 폭 343, 높이 43. 390: x 20, 폭 350.
2. 그 단추를 누르면 `sockel-podium-300x300x900-spec.html`(약 6.0 kB)이 받아짐. 열면 제목 "Sockel · Specification"("Sockel · Specifikation"), 표 일곱 줄(Outer sizes, Material, Finish, Calculated weight, Estimated price excl. VAT **4 250 kr**, Estimated price incl. 25% VAT **5 313 kr**, Production time), 세 면 도면(SVG가 쪽 안에), "It is not a quote and not an order.", "The pieces are not load tested yet, so no load figure is given.", 링크 `…/?p=podium&w=300&d=300&h=900&t=18&f=raw`, "Made on the site on …". 파일 안에 `<script`와 바깥 주소의 `src=`가 없음.
3. `/`(390 폭): 접힌 묶음 셋 "How ordering works for institutions", "Making, handover and buying", "What is settled, and what is not yet"("Så beställer institutioner", "Tillverkning, överlämning och inköp", "Vad som är klart, och vad som inte är det än"), 머리 오른쪽에 "Show +"("Visa +"). x 20, 폭 350, 높이 53 또는 74. 쪽 높이 약 4,226 px(스웨덴어 4,178. 25차에는 6,449). 머리에 초점을 두고 Enter를 누르면 열리고 "−"로 바뀜. "Degree show, or a small budget" 묶음과 "Questions"는 펼쳐진 채.
4. `/#service`(390 폭): 둘째 묶음만 열린 채로 시작.
5. `/`(1280 폭): 세 묶음이 접히지 않고 예전처럼 보임("Show +" 없음). 쪽 높이 약 4,411 px.
6. `/`의 "Questions" 마지막 문항: "Who measures, and how do the pieces get into the room?"("Vem mäter, och hur kommer möblerna in i rummet?").
7. `/?order`(물건 담은 뒤) 양식에서 "Private"("Privatperson"): "Buying as a private person" 아래 **다섯 줄**. 둘째 줄 끝이 "If every piece in your request is one of the sizes suggested on the site, unchanged, the quote states whether the right of withdrawal applies to it."("Om varje möbel i din förfrågan är ett av måtten som föreslås på sajten, oförändrat, anger offerten om ångerrätten gäller för den."), 다섯째 줄 "If we cannot agree about a complaint, you can turn to Allmänna reklamationsnämnden (ARN), arn.se, …".
8. 개인으로 보낸 뒤 화면(접수 응답을 가짜로 돌려야 보임): "What happens next" 목록 아래 접힌 묶음 "Buying as a private person"("Köp som privatperson"). 1280: x 64, 폭 632, 높이 40. 390: x 20, 폭 350. 열면 여섯 줄, 마지막이 "You ticked: "I understand that …""("Du kryssade i: …"). 기관으로 보내면 이 묶음이 없음.
9. 같은 화면의 "Download a copy (.txt)": 개인이면 파일 끝쪽에 "BUYING AS A PRIVATE PERSON"과 여섯 줄. 기관이면 없음.
10. 1280·390 폭: `/`, `/?p=podium…`, `/?order`에서 가로 넘침 0, 화면 오류 0.
(25차의 11항목도 이번 검수에 함께 넣음: 배포된 판에서 확인된 적이 없음.)

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **dd45e7e**(origin/main과 같음). 07:09 ~ 07:21 UTC에 여섯 번 읽었고 모두 같음(첫 두 번 사이는 2분보다 짧았음).
- 원인: 이번에는 배포 목록을 읽지 못해 dd45e7e의 배포 state와 오류 문구를 **확인하지 못함**. 25차에 읽은 문구는 "Skipped due to account credit usage exceeded"였고 그 뒤로 YJ의 조치가 기록된 것이 없으므로 같은 원인일 가능성이 크나, 이번에 본 것은 아님.
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..dd45e7e -- src index.html public`): `dd45e7e Session 26: specification sheet …`, `36c2df7 Session 25: drawings as DXF for CAD …` 두 건.
- 떠 있는 판(6b46ca5를 빌드)에서: 26차 목록 1·2·3·4·6·7·8·9 **없음**(5는 원래 접힘이 없어 예전 모습 그대로, 10은 넘침 0·오류 0). 25차 목록 1 ~ 11 **모두 없음**(390 폭 양식 높이 영어 2,853 / 스웨덴어 2,778 px).
- 참고로 **올린 커밋 dd45e7e를 따로 빌드**하면(배포된 것이 아님) 26차 10항목과 25차 11항목 **모두 있음**: 1280·390, 영어·스웨덴어. 사양서·DXF·.txt 파일을 실제로 받아 내용을 확인. 화면 오류 0, 넘침 0.
- 목록의 글과 화면이 다른 곳: 26차 5번의 쪽 높이 "약 4,411 px"은 창 높이 800에서의 값(900에서는 4,509, 스웨덴어 4,485). 25차 5번의 "높이 44"는 머리의 높이(묶음 전체는 56). 25차 3번의 스웨덴어 DXF는 `Rad 1`. 25차 11번은 2,309 / 2,261 px.
- 보지 않은 것: 배포 주소의 실제 화면, 배포 목록, 실제 CAD 프로그램과 DXF 파서 검사(검수 환경에 ezdxf 없음), 접수 서버의 실제 응답, 인쇄, 화면 낭독기, 1280·390 밖의 폭. 눈으로 본 캡처는 사양서 한 장.
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)` / `curl: (56) CONNECT tunnel failed, response 403`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**(25차와 같음): Netlify 팀의 Billing·Usage에서 크레딧 한도를 보고 충전하거나 요금제를 바꾸거나 다시 채워지는 날을 기다린 뒤 https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 한 번이면 25·26차가 함께 올라감. 세션은 셸에서 직접 올릴 수 없고 고칠 수 있는 버그가 아님.
- 이 검수 결과를 적은 커밋은 문서만 바꾸므로 빌드를 돌리지 않고(netlify.toml의 ignore) 다시 검수하지 않음.

### 보고 뒤 YJ의 지시와 고친 것 (12-22)
- YJ: 졸업전은 예년과 비슷하므로 2027 일정을 찾기보다 작년·재작년 날짜로 추정하는 편이 낫다.
- 고친 것: MARKETING에 "26차 보강" 절(16줄의 2027 추정 달력: 같은 날짜에 가장 가까운 같은 요일, 승인 기한과 접촉 시기), prospects.csv의 13곳 비고에 추정 날짜, DIRECTION에 지시를 옮김. "찾지 못함: 2027 졸업전 날짜"와 "다음에 볼 것"의 날짜 재확인은 더 하지 않음. 사이트 코드는 바뀌지 않음(빌드·검수 없음).
- 한계: 근거가 대부분 2026년 한 해뿐. Konstfack 한 건으로만 방법을 확인(추정 = 공개값). 첫 판(6c1fca1)은 주 번호로 옮겨 6 ~ 7일 늦게 적었고 같은 날 고침.

막힌 것(오류 문구)
- **배포**: 시작할 때 떠 있는 커밋 6b46ca5. 25차의 36c2df7은 "Skipped due to account credit usage exceeded"(25차 기록). 26차 결과는 "검수 결과".
- 열람 실패(대학·학생 리서치 8건): lidingo.se 행사 쪽 2건·lidingosidan.se·dalastudent.se·karenkonstfack.com (`Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved.`), kulturkoll.se·orebrostudentkar.se·konstforumnorrkoping.konstforeningar.se (`ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched.`).
- 열람 실패(벤치마크 리서치 1건): `Not fetched: https://hallakonsument.se/lagar/e-handelslagen failed at its site (client_error), and nothing of the page was retrieved.`
- 리서치 담당이 KKH 연례보고서를 검색 결과의 `kkh.se` 주소에 `www.`를 붙여 열었다고 보고함(검색 결과에 없던 형태). 그 쪽에서 온 숫자(졸업전 총비용)는 문서에 쓰지 않음.
- 찾지 못함: 2027 졸업전 날짜(Konstfack·HDK-Valand 밖 전부), 스웨덴 학교의 좌대 대여 규정과 학생 1인당 전시 예산, 미술·디자인 학교 학생회의 광고 값, Mecenat·Studentkortet의 파트너 조건, 독일어권 좌대의 바퀴 추가 값, 부가세 여부가 밝혀진 스웨덴의 덮개 값, 벤치마크 두 곳의 모바일 화면 구조.
- 벤치마크·리서치의 열람은 모두 요약 응답(원문 전체를 직접 읽지 않음), 일부는 저장본.

다음에 볼 것 (27차)
- **먼저**: 떠 있는 커밋. 바뀌었으면 25·26차의 검수 목록을 배포된 판에서 확인. 그대로면 보고 맨 위에 다시.
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**(둘째 바퀴). 후보: ① 주문 화면에서 "Private"을 골랐을 때 사업자 정보 줄의 자리(값이 오면 한 줄로 나오게), ② 사양서를 주문 전체에도(여러 점 한 장), ③ 구성기 390 폭의 길이(2,621 px), ④ 견적서 PDF의 틀(견적 번호·조건 묶음).
- 품목·서비스: 벽 선반·계단형 좌대의 ROI를 다시 볼지(19 ~ 22차 판단 뒤 바뀐 근거가 있는지).
- 자동 연계: 승인 단계의 문구("지급 의무가 드러나는 단추": 2 kap. 9 §)를 승인 링크 설계에 넣기, 상태 쪽 설계의 코드 수준 정리.
- 잠재 고객: 가게·진열 밖의 세그먼트 가운데 덴마크 전 단계(스웨덴 북부·중부 공공 전시장), 설계자용 한 쪽 시안(opus. 두 번 미룸).
- 운영: OPS 7번(외주 제작품의 제품 책임 보험 조건. 한 번 미룸).
- decisions(17줄)에서 더 볼 것: "B2Brouter 가입 확인"(실제 행동이라 남김), "고객 지급 조건"과 "견적·확인서의 빈칸 값"을 하나로 합칠지.

## 2026-12-22 00:52 UTC (25차)

**사이트에 반영 안 됨**: 25차 커밋 36c2df7은 저장소에 올라갔으나 Netlify가 빌드를 건너뜀("Skipped due to account credit usage exceeded"). 떠 있는 것은 24차의 6b46ca5(12-21 19:10 UTC). 아래 "검수 결과"에 YJ가 할 일.

출발점: 24차 항목의 "다음에 볼 것". **푸시 권한 통과**(`git push origin main` → "Everything up-to-date"). 프로젝트 문서와 저장소의 갱신 시각 같음(12-21 19:21 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(60 → 64개). 메일은 보내지 않음(0통).

**시작할 때 떠 있던 판**: 커밋 **6b46ca5**, 2026-12-21 19:10:29 UTC 배포, state ready(Netlify 도구로 읽음). 저장소 main은 5504a1f였으나 그 사이의 커밋은 문서만 바뀜(`git diff 6b46ca5 HEAD -- src index.html public`이 빔): 사이트 내용은 main과 같음.

평가(24차, 합계 20): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 3 / 인계 5. 빌드에서 구역 안내·"오늘 승인하면 약 …"·급행 단추를 다시 봄. 감점: 선택이 18가지로 늘면서 390 폭의 양식 길이(2,853 px)를 재지 않았고, "SVG를 CAD에 넣어 보지 않음"을 23차에 이어 또 남기기만 했고, 앞 세션의 틀린 점을 찾아 고친 것이 없음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(둘째 바퀴. 모형 테이블 1800 × 1000 × 900 무마감 + 포디움 400 × 400 × 1000 무마감 둘, 기관, 예테보리로 배송. 1280·390, 영어·스웨덴어 네 조합). 찾은 막힘 넷과 고친 것은 `docs/BENCHMARK.md` 25차 구현. 사이트로 풀 수 없는 막힘: 지급 일수·공차·값의 유효기간의 숫자(YJ와 목공소의 값).

바꾼 것
- 사이트(가): 구성기의 **CAD용 도면(DXF, 1:1 mm)**, 주문 화면과 보낸 뒤 화면의 **주문 전체 DXF**, 요약 아래 **"Terms" 묶음**(지급·공차·값·변경·기관 약관. 인쇄 요약에도), 양식의 선택 사양 다섯을 **접는 묶음**으로(390 폭 2,853 → 2,309 px).
- 서비스·품목(나): 도면 형식이 둘(SVG·DXF), 조건을 보내기 전에 글로. 고를 수 있는 것은 **18 / 24 그대로**. 운반용 덮개의 ROI(두지 않음), 포개지는 세트의 수량 할인(두지 않음). 품목 6종 그대로. PLAN 9절 25차.
- 자동 연계(다): 조건 값의 자리 둘(`site.ts`의 `paymentDays`·`toleranceMm`), 목공소 질문지 17번(지급 조건, 보내지 않음), **주문 기록을 둘 곳 비교표**(AUTOMATION 10절: Netlify Forms / Blobs + Function / Database / Sheets / Airtable / Baserow / Notion / 회계 프로그램의 견적). 조건 5 / 12 그대로.
- 잠재 고객·광고(라): 123 → **138곳**(전시 설계·제작 스튜디오와 모형 제작소 9, 지역 공공 전시장 6). 2027 달력 보강(Stockholm Art Week 4월 20 ~ 25일, Malmö Design Days 5월 19 ~ 22일, Möbelmässan 9월 13 ~ 15일, Malmö Gallerihelg 9월 24 ~ 26일). 건축 매체의 광고 값. MARKETING 25차 절.
- 운영(마): OPS 1번에 등기에 공개되는 개인 정보와 enskild firma → aktiebolag 전환(두 번 미룬 것).
- 벤치마크: Bänkskivor Online(스웨덴 구성기), Expresszuschnitt(공차표, 견적 PDF의 14일 고정), zehntelgenau(±0.4 mm, DXF 주문).

내린 판단(DIRECTION 표에 7줄): 도면을 DXF로도 연다(바깥 치수뿐, 재단표는 여전히 내부) / "Terms" 묶음을 두되 숫자는 비우고 "견적에 적힘" / 선택 사양 다섯은 좁은 화면에서 접힌 채로 / 운반용 덮개와 세트 수량 할인은 두지 않음 / 주문 기록은 첫 주문 전에는 만들지 않고, 만들 때는 Netlify Blobs + Function(EU 지역, 추측할 수 없는 열쇠), 견적 승인은 회계 프로그램에 맡기지 않음 / 선지출은 목공소 30일 지급을 질문지로 요청하는 것을 기본으로, 공차·빈칸 값 항목은 하나로 합침(decisions 18 → 17: 둘을 빼고 "Netlify 크레딧 한도" 하나를 더함) / SPARK는 보류, 페어용 한 쪽과 "다시 쓰기 쉬운 구성" 묶음은 페어가 좌대를 주는지 확인될 때까지 미룸.

가정·자리값으로 남긴 것: `paymentDays`·`toleranceMm`·`quoteValidDays`는 모두 null(화면은 "견적에 적힘"). 덮개 ROI의 "점당 수십 kr"(가정). 새 15곳의 적합도(추정).

보지 못한 것: 실제 CAD 프로그램에서 DXF를 여는 것(파서 ezdxf로 대신: 오류 0), 스웨덴어 글자의 `\U+` 표기가 CAD에서 어떻게 보이는지, 접수 서버의 실제 응답(가짜 200으로 대신), 1280·390 밖의 폭, 화면 낭독기로 접는 묶음을 듣는 것(키보드 Enter로 여닫히는 것만 봄).

### 검수 목록 (25차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/?p=table&w=1800&d=1000&h=900&t=18&f=raw`: "Download dimension drawing (SVG)" 단추 바로 아래에 단추 "Download for CAD (DXF, 1:1 in mm)"("Ladda ner för CAD (DXF, 1:1 i mm)"). 1280: x 약 28, 폭 343, 높이 43. 390: x 20, 폭 350.
2. 그 단추를 누르면 `sockel-table-1800x1000x900.dxf`(약 5.4 kB)가 받아짐. 글 파일이고 첫 줄들이 `0 / SECTION / 2 / HEADER`, 안에 `SOCKEL-OUTLINE`·`SOCKEL-DIM`·`SOCKEL-TEXT`, 치수 글자 `1800`·`900`·`1000`, 끝이 `0 / EOF`. ASCII만(스웨덴어는 `Framifr\U+00E5n`처럼).
3. `/?order&items=table.1800.1000.900.18.raw.domino*1~podium.400.400.1000.18.raw.domino*2`: "Download all drawings in one file (SVG)" 다음에 단추 "All drawings for CAD (DXF)"("Alla ritningar för CAD (DXF)"). 누르면 `sockel-drawings.dxf`(약 10 kB), 안에 `Line 1 \U+00B7 1 x Display table 1800 x 1000 x 900 mm`와 `Line 2 \U+00B7 2 x Podium 400 x 400 x 1000 mm`, `0 / EOF`는 한 번. 1280: x 약 64, 폭 217, 높이 39. 390: x 20.
4. 같은 화면, 단추들 아래 안내 "SVG opens in a browser and prints. DXF opens in CAD programs at full size, 1 unit = 1 mm, with the outlines and the dimensions on separate layers."("SVG öppnas i webbläsaren och går att skriva ut. DXF öppnas i CAD-program i full storlek, …").
5. 같은 화면, 주문 링크 안내 아래: 접힌 묶음 "Terms: payment, tolerances, price, changes"("Villkor: betalning, toleranser, pris, ändringar"). 누르면 다섯 줄: "Payment: invoice after delivery, no advance payment. The number of days is stated in the quote." / "Sizes: … The permitted deviation (tolerance) is stated in the quote; it is not agreed with the workshop yet." / "Price: … The quote states its price and how long it holds." / "Changes: … there is no change fee." / "Your own terms: … (for example ALOS 05) …"(스웨덴어 "Betalning: faktura efter leverans, inget förskott. Antalet dagar anges i offerten." …). 1280: x 약 64, 폭 687, 높이 44. 390: x 20, 폭 350.
6. 오른쪽 양식에서 "Private"("Privatperson")을 누르면 5번의 줄이 넷이 되고 첫 줄이 "Payment: the quote states how and when you pay. Nothing is charged before you approve it."("Betalning: offerten anger hur och när du betalar. …").
7. 인쇄 보기(print): 요약 끝에 소제목 "Terms"("Villkor")와 5번의 줄이 펼쳐진 채로 보임(접힌 묶음은 인쇄에서 숨음).
8. 양식의 "Production time" 묶음 다음: 접는 묶음 "More choices: packing, edges, load, matching, sample"("Fler val: paketering, kanter, last, matchning, prov"), 그 아래 작은 글 "All optional. The standard is already selected."("Allt är valfritt. Standard är redan valt."). **1280에서는 펼쳐진 채**(x 약 854, 폭 388), **390에서는 접힌 채**(x 20, 폭 350)로 시작. 안에 "Assembled or flat-packed", "Edges and corners", "Heaviest object …", "Match colour and grain …", "Send me a finish sample …". 머리에 초점을 두고 Enter를 누르면 여닫힘.
9. 8번 안에서 "Flat-packed"를 누르면 머리의 작은 글이 "1 changed from standard"("1 ändrat från standard")로 바뀜. 묶음을 다시 접고 보내도 보낸 내용에 `packing=flat`.
10. 보낸 뒤 화면(접수 응답을 가짜로 돌려야 보임): "Download all drawings in one file (SVG)" 다음에 "All drawings for CAD (DXF)", 파일 이름 `sockel-drawings-SK-….dxf`. 390: x 20, 폭 350.
11. 390 폭: `/?order`(물건 담은 뒤)의 양식 높이가 약 2,310 px(24차에는 약 2,850), `/?order`와 `/?p=table`에서 가로 넘침 0.

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영 안 됨.** 떠 있는 커밋은 여전히 **6b46ca5**(24차, state ready, 배포 2026-12-21 19:10:29 UTC). 푸시한 커밋은 **36c2df7**(01:07:44 UTC). 01:08 ~ 01:17 UTC에 여섯 번 읽었고 모두 같음.
- **원인**(총괄이 Netlify의 배포 목록을 읽음): 36c2df7의 배포가 state **skipped**, 오류 문구 **"Skipped due to account credit usage exceeded"**. 24차의 검수 결과 커밋(5504a1f, 12-21 19:21 UTC)도 같은 문구로 건너뛰어졌음: 계정의 크레딧 한도가 12-21 19:10과 19:21 사이에 찼음. 빌드 오류가 아님(같은 커밋을 새로 복제해 `npm ci`·테스트 64개·빌드 통과).
- 그 사이에 사이트에서 바뀐 것(`git log --oneline 6b46ca5..36c2df7 -- src index.html public`): `36c2df7 Session 25: drawings as DXF for CAD, terms block on the order page, optional choices fold away on a phone, …` 한 건.
- 떠 있는 판(6b46ca5를 빌드)에서 목록 1 ~ 11: **모두 없음**(DXF 글자 없음, Terms 묶음 없음, 접는 묶음 없음, 390 폭 양식 높이 영어 2,853 / 스웨덴어 2,778 px).
- 참고로 **올린 커밋 36c2df7을 따로 빌드**하면(배포된 것이 아님) 목록 1 ~ 11 **모두 있음**: 1280·390, 영어·스웨덴어. DXF 단추 1280에서 x 28, 폭 343, 390에서 x 20, 폭 350. 전체 DXF 단추 x 64, 폭 217(스웨덴어 219). Terms 묶음 x 64, 폭 687, 390에서 x 20, 폭 350. 접는 묶음 1280에서 펼침(x 854, 폭 388), 390에서 접힘(x 20, 폭 350). 받은 파일 `sockel-table-1800x1000x900.dxf` 5,425 B(스웨덴어 5,494 B), `sockel-drawings.dxf` 9,977 B(10,104 B), `sockel-drawings-SK-….dxf`. ezdxf로 12개 파일을 열어 오류 0(LINE 84·TEXT 9 / LINE 156·TEXT 18). 접은 채 보낸 내용에 `packing=flat`. 390 양식 높이 2,309 / 2,261 px. 넘침 0, 화면 오류 0.
- 목록의 글과 화면이 다른 곳: 3번의 스웨덴어 파일에는 `Line 1`이 아니라 `Rad 1 \U+00B7 …`(목록에 영어만 적었음).
- 보지 않은 것: 실제 배포 주소의 화면, 실제 CAD 프로그램, 접수 서버의 실제 응답, 1280·390 밖의 폭, 화면 낭독기. 눈으로 본 화면 캡처는 한 장이고 나머지는 DOM과 측정값.
- 배포 주소를 직접 여는 것은 실패: `curl: (56) CONNECT tunnel failed, response 403` / `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- **YJ가 할 일**: Netlify 팀 "YJ Lih's team"의 Billing(또는 Usage)에서 크레딧 한도를 보고 충전하거나, 요금제를 바꾸거나, 한도가 다시 채워지는 날을 기다린 뒤 https://app.netlify.com/projects/sockel-lab 의 Deploys에서 **Trigger deploy**. 세션은 셸에서 직접 올릴 수 없고(네트워크가 막음), 고칠 수 있는 버그가 아님.
- 세션이 한 것(판단): `netlify.toml`에 `ignore` 줄을 넣어 **문서만 바뀐 푸시는 빌드하지 않게** 함. 지금까지는 세션마다 두세 번의 푸시(작업, 검수 결과, 대시보드 시각)가 각각 빌드를 돌렸음: 공개 요율로 배포 한 번에 15 크레딧, 무료 요금제의 한도는 월 300(AUTOMATION 10절의 리서치. 이 계정의 요금제가 그것인지는 미확인).
- 이 검수 결과를 적은 커밋은 사이트 코드를 바꾸지 않으므로 다시 검수하지 않음.

막힌 것(오류 문구)
- **배포**: Netlify 배포 목록의 36c2df7 줄: state skipped, "Skipped due to account credit usage exceeded".
- 열람 실패(운영 리서치): Bolagsverket의 쪽과 PDF 9건이 오류 문구 대신 봇 확인 화면("What code is in the image?")으로 옴: 풀지 않았고 다시 열지 않음. allabolag.se/info/om-informationen/ (`Not fetched: https://www.allabolag.se/info/om-informationen/ failed at its site (client_error), and nothing of the page was retrieved.`), aktiebolags.lagen.nu와 docs.topograph.co (`REDIRECT DETECTED … Status: 302 Found`, 따라가지 않음).
- 열람 실패(잠재 고객 리서치): konkretstudio.se와 pressrum.formdesigncenter.com (`failed at its site (client_error)`), arkitekten.se 기사 (`failed at its site (robots_disallowed)`), editochbjörnen.se·independentdekor.se·studiogoteborg.se (`ROBOTS_UNREACHABLE … This site's rules for automated access (robots.txt) could not be read, so the page was not fetched.`), ictus.se/produktion (`REDIRECT DETECTED … Status: 302 Found`).
- 찾지 못함: Bolagsverket 2026 요금표 원문, 이사 주소의 공개 범위, CHART·Göteborg Design Festival 2027 날짜, 페어가 좌대를 주는지를 밝힌 문장, 우메오·웁살라의 전시 설계 스튜디오, DXF·DWG를 내려받게 하는 좌대 사이트, 좌대 크기의 맞춤 덮개 값, Netlify Forms의 보존 기간과 저장 지역.
- 벤치마크·리서치의 열람은 모두 요약 응답(원문 전체를 직접 읽지 않음).

다음에 볼 것 (26차)
- **먼저**: 떠 있는 커밋이 36c2df7 이후로 바뀌었는지. 바뀌었으면 25차의 검수 목록 11항목을 26차의 검수에 함께 넣음(25차 것은 배포된 판에서 확인된 적이 없음). 그대로면 보고 맨 위에 다시 적음.
- 사이트: 가상 고객은 **졸업 전시를 앞둔 대학생**(둘째 바퀴). 구현 후보는 BENCHMARK "다음 차례" ①(구성 저장·사양서 내려받기) ②(FAQ의 운반·치수 책임 한 줄) ⑤(첫 화면이 390에서 6,449 px: 묶음 접기).
- 품목·서비스: 견적서 PDF에 조건 묶음과 견적 번호. 바퀴·아크릴 덮개의 값(세 번 못 찾음: 한 번 더 찾고 없으면 닫기).
- 자동 연계: 상태 쪽을 Blobs + Function으로 만드는 설계를 코드 수준으로(가입 없이 가능한 부분), 자동 접수 확인 메일의 문안 견본.
- 잠재 고객: 대학·학생(스웨덴 전역), 설계자용 한 쪽 시안(opus).
- 운영: OPS 7번(외주 제작품의 제품 책임 보험 조건) 또는 3번의 남은 것.
- decisions 목록(17항목)에서 더 볼 것: "수리품 운반·손실 상한"(운반은 YJ의 사실, 상한은 22차 판단과 겹침: 나누기), "WBP에 확인"(판을 목공소가 대는 것이 기본이 됐으므로 닫을 수 있는지).

## 2026-12-21 18:52 UTC (24차)

출발점: 23차 항목의 "다음에 볼 것". **푸시 권한 통과**(첫 시도는 로컬 main이 뒤처져 `hint: ... use 'git pull' before pushing again.`, `git merge --ff-only origin/main` 뒤 "Everything up-to-date"). 프로젝트 문서와 저장소의 갱신 시각 같음(12-21 13:35 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(55 → 60개). 메일은 보내지 않음(0통).

**시작할 때 떠 있던 판**: 커밋 **160d5e2**, 2026-12-21 13:34:18 UTC 배포, state ready, 저장소 main과 같음(Netlify 도구로 읽음).

평가(23차, 합계 22: 지금까지 최고점): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 5 / 인계 5. 빌드에서 주문 링크·전체 도면·반입·받침 세트를 다시 봄. 감점: 반입 값의 공개 목록가를 찾지 않았고, 주소 칸에서 구역을 읽지 못했고, "5주"가 날짜가 아니었음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **아트페어 부스를 준비하는 상업 갤러리 운영자**(포개지는 포디움 + 받침 둘, 흰색, 기관, 스톡홀름 Frihamnen으로 배송, 설치일 2027-04-21. 1280·390, 영어·스웨덴어 네 조합). 찾은 막힘 일곱과 고친 것은 `docs/BENCHMARK.md` 24차 구현. 사이트로 풀 수 없는 막힘: 운임·급행·정해진 날의 값(운송사·목공소의 것), 페어가 좌대를 주는지(공개 자료에 없음).

바꾼 것
- 사이트(가): 배송 주소의 우편번호에서 **운송 구역**을 읽어 보임(칸을 더하지 않음), "오늘 승인하면 약 …" 날짜 줄(주문 화면·구성기), 보낸 뒤 화면에 새 선택 두 줄.
- 서비스·품목(나): **급행**("Faster if possible")과 **정해진 날 배송**("The delivery must arrive on exactly that day"), 둘 다 값은 견적에서: 고를 수 있는 것 16 → **18 / 24**. 대여·회수의 ROI(두지 않음). 품목은 6종 그대로. PLAN 9절 24차.
- 자동 연계(다): 내부 화면에 구역과 해당 운임 줄 표시·운송사 추가 서비스의 목록가, 작업 지시서에 DELIVERY POSTCODE·FIXED DAY·RUSH 줄, 접수 기록에 `deliveryZone`·`speed`·`exactDeliveryDay` 칸(`index.html`의 숨은 양식에도 추가), 사람이 물어야 하는 이유 10 → 12가지, 목공소 질문지 16번(급행. 보내지 않음). 조건은 5 / 12 그대로.
- 잠재 고객·광고(라): 108 → **123곳**(예테보리 15: 상업 갤러리 11, 작가 운영·협회 4는 "기타"). 2027 아트페어 달력(Market Art Fair·SUPERMARKET 4월 22 ~ 25일, GIBCA 9월 4일 ~ 11월 21일). MARKETING 24차 절.
- 운영(마): OPS 6번에 DHL 구역표 전체와 추가 서비스의 목록가(2026-11-01 목록). 다음 차례였던 1번(등기의 개인 정보)은 하지 않고 6번을 함: 이번 사이트 변경이 구역표에 기대기 때문.
- 벤치마크: Event Prop Hire(대여 값, 포함·별도 병기), Market Stall Co(대여 조건과 손질 수수료, 출고일을 날로).

내린 판단(DIRECTION 표에 7줄): 급행은 선택지로만, 값·기간 숫자는 내지 않음 / 우편번호 칸을 더하지 않고 주소에서 읽음, 구역 번호만 고객에게 / 정해진 날 배송을 받음, 값은 견적에서 / 대여·회수·되사기는 두지 않음 / 상태 쪽은 주문 기록을 둘 곳이 생긴 뒤에 / 작가 운영·협회 갤러리는 "기타" / 판은 목공소가 대는 것을 기본으로, 가상 주문의 판 4장 항목은 닫음, 판재 도매 값은 질문지의 답으로 대신(decisions 21 → 18).

가정·자리값으로 남긴 것: "오늘 승인하면 약 …"은 주 수의 단순 합(휴업·견적 기간 제외, 화면에 그렇게 적음). 대여 ROI의 대여 값 700 kr과 환율(가정). 운송사 목록가는 비계약 한 건에 적용되는지 미확인.

보지 못한 것: 브라우저의 주소 자동 완성, 스웨덴 밖 주소의 실제 흐름(안내문만 확인), 1280·390 밖의 폭, 접수 서버의 실제 응답(가짜 200으로 대신).

### 검수 목록 (24차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/?order&items=podium.500.500.900.18.white.domino*1~riser.400.250.150.18.white.domino*2`: 오른쪽 양식의 "Delivery address" 칸 바로 아래 안내 "Include the five-digit postcode. The site then shows the carrier zone, and freight can be quoted without another question."("Ta med postnumret (fem siffror). Då visar sidan transportörens zon, och frakten kan offereras utan fler frågor."). 1280: x 약 854, 폭 388. 390: x 20.
2. 같은 칸에 "Frihamnsgatan 66, 115 56 Stockholm"을 쓰면 안내가 "Postcode 115 56: carrier zone 1 of 12, counted from Malmö in zone 2. The freight price for this zone is a separate line in the quote."("Postnummer 115 56: transportörens zon 1 av 12, räknat från Malmö i zon 2. …")로 바뀜. "411 05 Göteborg"은 zone 3, "903 26 Umeå"는 zone 12. "Storgatan 1, Lund"처럼 우편번호가 없으면 "No Swedish postcode found yet (five digits, for example 411 05). …"("Inget svenskt postnummer hittat än …").
3. 같은 양식의 "Deadline" 묶음, "Latest day you can receive the pieces" 안내문 아래: 체크 칸 "The delivery must arrive on exactly that day"("Leveransen måste komma exakt den dagen")와 안내 "For example the build-up day of a fair, …"("Till exempel byggdagen på en mässa, …"). 날짜 없이 체크하면 안내가 "Fill in the day under "Latest day you can receive the pieces" above."로 바뀜. "We collect"를 누르면 체크 칸이 사라짐.
4. 그 아래: "If the drawings were approved today, the pieces would be ready about <오늘 + 35일의 날짜>. The quote and the drawings come first, so count a few days more."("Om ritningarna godkändes i dag skulle möblerna vara klara omkring …").
5. 그 아래 소제목 "Production time"("Produktionstid")과 단추 "Usual time (about 5 weeks)" / "Faster if possible"("Vanlig tid (cirka 5 veckor)" / "Snabbare om det går"). 둘째를 누르면 아래 글이 "We ask the workshop whether your pieces can be made sooner. …"("Vi frågar snickeriet om möblerna kan göras snabbare. …"). 1280: 둘째 단추 x 약 1051, 폭 191. 390: x 198, 폭 172.
6. `/?p=podium`: 값 아래 납기 줄이 "Usually about 5 weeks from approved drawings. The quote confirms the time for your order. Approved today, that would be about <날짜>."("… Godkänt i dag skulle det bli omkring <날짜>.").
7. 보낸 뒤 화면(접수 응답을 가짜로 돌려야 보임. 2·3·5번을 고르고 받는 날 2027-04-21로 보냄): "Your choices"에 "Delivery on exactly 21 April 2027 (price of the booked day in the quote)"와 "Faster than the usual time, if possible (date and price in the quote)", "The quote will answer"에 "Whether the pieces can be made sooner, the date and the price"와 "The price of a delivery booked for one exact day". 보낸 내용에 `deliveryZone=postcode 115 56, DHL zone 1`, `speed=faster than usual requested…`, `exactDeliveryDay=yes, 2027-04-21`, `manualReasons=freight, rush, fixedDay`.
8. `/?order&internal&items=…`(1번과 같은 품목, 2번의 주소): "Freight" 아래 "Delivery postcode 115 56: DHL price zone 1 of 12 (Malmö is zone 2). The matching row below is marked.", 표의 첫 줄이 "→ Zon 1–6, 8 …"로 굵게. 그 아래 소제목 "Carrier extras the customer can ask for (public list prices, not a quote)"와 다섯 줄(내부 화면이라 스웨덴어에서도 영어).
9. 같은 화면의 "Download job sheet (.txt)"로 받은 `sockel-job-sheet.txt`에 "DELIVERY POSTCODE 115 56: DHL price zone 1 of 12", (3·5번을 골랐으면) "FIXED DAY requested: the delivery must arrive on 2027-04-21 exactly", "RUSH requested". 주소가 비어 있으면 "DELIVERY POSTCODE not found in the address".
10. 390 폭: `/?order`(물건 담은 뒤)와 `/?p=podium`에서 가로 넘침 0.

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영됨.** 떠 있는 커밋 **6b46ca5**(푸시한 커밋과 같음), state ready, 배포 2026-12-21 19:10:29 UTC(Netlify 도구로 읽음. 첫 조회는 160d5e2, 2분 뒤 두 번째 조회에서 일치).
- 같은 커밋을 새로 복제해 빌드하고 1280·390 폭, 영어·스웨덴어 네 조합에서 목록 1 ~ 10을 하나씩 열어 봄: **모두 있음**, 눌림, `sockel-job-sheet.txt`가 실제로 받아짐(1,495 B, DELIVERY POSTCODE·FIXED DAY·RUSH 줄, 주소가 비면 "not found" 줄). 보낸 내용의 `deliveryZone`·`speed`·`exactDeliveryDay`·`manualReasons` 값이 목록과 같음. 가로 넘침 0, 화면 오류 0. 테스트 60개 통과.
- 위치: 구역 안내 1280에서 x 854, 폭 388, 390에서 x 20, 폭 350. 급행 단추 1280에서 x 1051, 폭 191, 390에서 x 198, 폭 172. 목록의 글과 화면이 다른 곳은 없음.
- 보지 않은 것: 실제 배포 주소(아래), 8번 추가 서비스 목록의 줄 수(내용은 읽었으나 세지 않음), 스웨덴어 3·5번은 눈이 아니라 코드로 대조, 390 폭 내부 화면의 좌표, 접수 서버의 실제 응답(가짜 200으로 대신), 1280·390 밖의 폭.
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- 이 검수 결과를 적은 커밋은 문서만 바뀌므로 다시 검수하지 않음(사이트 코드는 6b46ca5와 같음).

막힌 것(오류 문구)
- 열람 실패(잠재 고객 리서치): gallerips.se, englesongallerier.com, mivafineart.com/sv, 3vaningen.se, gallerimajnabbe.se, galleriuddenberg.se (`PROVENANCE_REQUIRED`: "The user did not answer an earlier permission request in time ... Do not retry."), goteborg.com/en/near/galleri-ps와 cantonfair.net의 Stockholm Art Week 쪽(`Not fetched: ... failed at its site (robots_disallowed)`), nevvengallery.com/about(`REDIRECT DETECTED ... 302`, 따라가지 않음).
- 찾지 못함: 북유럽의 좌대 대여 업체, 같은 물건의 대여 값과 판매 값, 바퀴·아크릴 덮개·운반 가방·보관의 값, 페어가 좌대를 주는지, CHART·Enter·Stockholm Art Week 2027 날짜, 예테보리 갤러리 주말, 전시 설계 스튜디오(스톡홀름 밖), 예테보리 9곳의 대표 경로, 급행을 둔 좌대 제작사.

다음에 볼 것 (25차)
- 사이트: 가상 고객은 **건축·디자인 사무소 직원**(둘째 바퀴). 구현 후보는 BENCHMARK "다음 차례" ①("다시 쓰기 쉬운 구성" 묶음) ②(공차·지급 조건 문구 자리) ⑤(주문 화면의 묶음 접고 펴기: 선택이 18가지가 되어 390 폭에서 길어짐).
- 품목·서비스: 운반용 덮개의 값과 외주처, 포개지는 세트의 수량 할인 여부.
- 자동 연계: 주문 기록을 둘 곳의 선택지 비교(상태 쪽의 전제), 회계 프로그램의 견적 승인 기능.
- 잠재 고객: 전시 설계 스튜디오(스톡홀름 밖), 페어용 한 쪽 시안.
- 운영: OPS 1번(등기에 공개되는 개인 정보): 두 번 미룸.
- decisions 목록(18항목)에서 더 볼 것: "선지출을 어떻게 감당할지"(목공소 30일 지급을 질문지에 넣고 세션 판단으로), "치수 공차 값"과 "견적·확인서의 빈칸 값"(겹침: 합치기).

## 2026-12-21 12:52 UTC (23차)

출발점: 22차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더의 로컬 main이 뒤처져 첫 시도는 `hint: ... use 'git pull' before pushing again.`, `git merge --ff-only origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-21 07:35 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음. 원본에 `survey` 브랜치가 새로 보이나 main이 아니라 옮기지 않음). `npm ci`·테스트·빌드 통과(49 → 55개). 메일은 보내지 않음(0통).

**시작할 때 떠 있던 판**: 커밋 **c7393f9**, 2026-12-21 07:14:37 UTC 배포, state ready, 저장소 main과 같음(Netlify 도구로 읽음).

평가(22차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 빌드에서 타일·"From" 값·받침·도면 단추를 다시 봄. 감점: 도면 단추를 올리면서 도면 파일을 열어 보지 않아 아래 줄 잘림(20차부터)을 두었고, 받침에 세트가 없었음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **시립 전시장의 전시 기술자**(포디움 400 × 400 × 1000 흰색 4점 + 600 × 600 × 800 2점 + 벤치 1점, 기관, 배송, 8월 개막. 1280·390, 영어·스웨덴어 네 조합). 찾은 막힘 다섯과 고친 것은 `docs/BENCHMARK.md` 23차 구현. 사이트로 풀 수 없는 막힘: 운임·반입 값과 실제 휴업 주(운송사·목공소의 값).

바꾼 것
- 사이트(가): 주문 화면의 "모든 도면을 한 파일로"(같은 축척, 줄 번호·수량), "주문 링크 복사"(품목·수량만 실림), 여름 휴업에 걸리는 날짜의 알림, 좁은 포디움 도면의 아래 줄 잘림 수정.
- 서비스·품목(나): 배송의 **반입 범위**(하역장·출입문까지 / 실내 1층 / 계단·승강기, 값은 견적에서): 고를 수 있는 것 15 → 16 / 23. 받침 세 높이 세트(100 / 150 / 200, 낱개의 합). 품목은 6종 그대로. ROI는 PLAN 9절 23차.
- 자동 연계(다): 휴업 달력의 자리(`productionPauses`, 값은 가정), 작업 지시서에 반입 줄, 사람이 물어야 하는 이유 8 → 10가지, 목공소 질문지 15번(2027 휴업 주. 보내지 않음). 조건은 5 / 12 그대로.
- 잠재 고객·광고(라): 108곳(미술·디자인·건축 12곳: 스톡홀름 10, 예테보리 2). Stockholm Design Week 2027은 2월 8 ~ 14일. MARKETING 23차 절.
- 운영(마): OPS 5번에 여름·연말 휴업의 관행과 2027 달력.
- 벤치마크: atta45.se(전시 카운터, 인쇄 틀 내려받기), no-ga.com(맞춤 포디움, 가장 이른 출고일을 날짜로).

내린 판단(DIRECTION 표에 6줄): 주문 링크에는 품목·수량만 / 배송 표준은 하역장·출입문까지, 실내 반입은 견적에서 / 휴업은 알리되 납기 숫자에 더하지 않음(자리값 28 ~ 31주) / 받침 세 높이 세트, 할인 없음 / 기관 약관이 있으면 따르고 DDP는 운임 실비 줄을 넣은 총액으로 응함 / 청구는 인도 뒤·선금 없음, F-skatt·부가세 등록 전제, 목공소에는 질문지 그대로, 첫 접촉은 목공소 답 뒤. 대시보드의 "YJ가 해야 하는 것"에서 8항목을 빼거나 합침: 29 → 21.

가정·자리값으로 남긴 것: 휴업 2027-07-12 ~ 08-08(언론 기사 수준의 관행. 목공소 확인 전), 받침 세트의 높이 셋, 받침 세트의 수요(근거 없음).

보지 못한 것: 보낸 뒤 화면은 접수 응답을 가짜로 돌려(로컬에는 접수 서버가 없음) 390 폭 영어에서만 봄. 주문 링크를 실제로 다른 컴퓨터에서 여는 것은 같은 브라우저의 새 창으로 대신함. SVG를 CAD 프로그램에 넣어 보지 않음.

### 검수 목록 (23차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/?order&items=podium.400.400.1000.18.white.domino*4~podium.600.600.800.18.white.domino*2~bench.1500.400.450.24.birch.domino*1`: 주문 화면에 줄 셋(포디움 4, 포디움 2, 벤치 1), 요약 머리에 "This order was opened from a link. Check the pieces before you send it."("Beställningen öppnades från en länk. Kontrollera möblerna innan du skickar."), 열린 뒤 주소가 `/?order`로 바뀜.
2. 같은 화면, "Print or save as PDF" 아래: 단추 "Download all drawings in one file (SVG)"("Ladda ner alla ritningar i en fil (SVG)"). 누르면 `sockel-drawings.svg`가 받아지고 안에 "Line 1 · 4 × Podium 400 × 400 × 1000 mm", "Line 3 · 1 × Bench 1500 × 400 × 450 mm", 안쪽 `<svg` 셋. 1280: x 약 235, 폭 299, 높이 39. 390: x 20.
3. 그 옆(1280: x 약 534. 390에서는 다음 줄, x 20): 단추 "Copy link to this order"("Kopiera länk till beställningen"), 누르면 "Link copied"("Länken är kopierad"), 복사된 글이 `…/?order&items=podium.400.400.1000.18.white.domino*4~…`. 아래 안내 "The link opens this order with the same pieces and quantities on another computer…".
4. 같은 화면 오른쪽 양식, "Deliver to us"를 고른 상태의 주소 칸 아래: 소제목 "How far should the carrier bring the pieces?"("Hur långt ska transportören bära in?"), 단추 "To the loading dock or street door (standard)" / "Carried indoors, ground floor" / "Carried indoors, stairs or lift"("Till lastkaj eller port (standard)" / "Inburet, markplan" / "Inburet, trappa eller hiss"). "We collect"를 누르면 사라짐.
5. 같은 양식의 "Exhibition opening or date needed"에 2027-08-20: 아래에 경고 "Between today and your date lies 12 July 2027 to 8 August 2027, when many Swedish workshops and suppliers close for the summer…"("Mellan i dag och ditt datum ligger 12 juli 2027 till 8 augusti 2027…"). 2027-06-18로 바꾸면 없어짐.
6. `/?p=riser`: 치수 아래 "Sets"("Set") 묶음에 단추 "Three levels: 400 × 250 × 100 / 150 / 200"와 "5 800 kr"("Tre nivåer: 400 × 250 × 100 / 150 / 200"). 누르면 주문 화면으로 가고 받침 줄 셋. `/?p=podium`의 세트는 그대로 셋(세 높이, 같은 것 셋, 포개지는 셋 또는 안내문).
7. `/?p=podium&w=300&d=300&h=1200`에서 "Drawing (SVG)"로 받은 `sockel-podium-300x300x1200.svg`: 맨 아래 줄 "Outer sizes in mm. 18 mm birch plywood BB/BB, … not a workshop drawing."이 오른쪽에서 잘리지 않음(viewBox 폭이 약 2000 이상. 전에는 약 1050).
8. 보낸 뒤 화면(접수 응답을 가짜로 돌려야 보임): "Your request" 목록 아래 단추 "Download all drawings in one file (SVG)", 파일 이름 `sockel-drawings-SK-….svg`. 반입을 고르고 8월 날짜를 넣어 보냈으면 "Your choices"에 "Carried indoors, ground floor (price in the quote)", "The quote will answer"에 "The price of carrying the pieces indoors"와 "Whether the summer closure affects your dates".
9. `/?order&internal`(물건을 담고 반입을 "Carried indoors, ground floor"로): "Download job sheet (.txt)"로 받은 `sockel-job-sheet.txt`에 "CARRY-IN requested: indoors on the ground floor".
10. 390 폭: `/?order`(물건 담은 뒤), `/?p=riser`에서 가로 넘침 0.

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영됨.** 떠 있는 커밋 **461329e**(푸시한 커밋과 같음), state ready, 배포 2026-12-21 13:14:33 UTC(Netlify 도구로 읽음. 첫 조회는 c7393f9, 2분 뒤 두 번째 조회에서 일치).
- 같은 커밋을 새로 복제해 빌드하고 1280·390 폭, 영어·스웨덴어 네 조합에서 목록 1 ~ 10을 하나씩 열어 봄: **모두 있음**, 눌림, 파일이 실제로 받아짐(`sockel-drawings.svg` 12,681 B, `sockel-podium-300x300x1200.svg` viewBox 폭 2130·글 오른쪽 끝 1806, 보낸 뒤 `sockel-drawings-SK-….svg` 12,721 B, `sockel-job-sheet.txt` 1,704 B에 CARRY-IN 줄). 가로 넘침 0, 화면 오류 0. 테스트 55개 통과.
- 위치: 전체 도면 단추 1280에서 x 235, 폭 299(스웨덴어 x 289, 폭 276), 390에서 x 20. 주문 링크 단추 1280에서 x 534, 폭 183, 390에서 x 20. 휴업 경고 1280에서 x 854, 폭 388, 높이 114, 390에서 x 20, 폭 350, 높이 133. 보낸 뒤 화면의 도면 단추 1280에서 x 64, 폭 632, 390에서 x 20, 폭 350.
- 목록의 글과 화면이 달랐던 곳(목록을 고침): 9번의 단추 글은 "Download job sheet (.txt)"(내부 화면이라 스웨덴어에서도 영어). 8번의 스웨덴어 줄은 "Priset för inbärning".
- 보지 않은 것: 실제 배포 주소(아래), 접수 서버의 실제 응답(가짜 200으로 대신), 1280·390 밖의 폭, SVG를 CAD에 넣기.
- 배포 주소를 직접 여는 것은 실패: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.
- 이 검수 결과를 적은 커밋은 문서만 바뀌므로 다시 검수하지 않음(사이트 코드는 461329e와 같음).

막힌 것(오류 문구)
- 열람 실패(잠재 고객 리서치) 2건: wingardhs.se (`{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. …"}`), archello.com (`Not fetched: … failed at its site (client_error), and nothing of the page was retrieved.`).
- 열람 실패(운영 리서치) 2건: holmen.com의 2025 여름 안내 쪽(`failed at its site (client_error)`), svt.se 기사(`failed at its site (robots_disallowed)`).
- 찾지 못함: 업계 단체·단체협약에 "28 ~ 31주"가 적힌 문구, 스웨덴 목공소·합판 공급사의 휴업 공지, 정부의 2027 공휴일 쪽, Southern Sweden Design Days·예테보리 디자인 행사·Stockholm Craft Week 2027 날짜, 웁살라·우메오·린셰핑의 후보, 새 12곳 가운데 6곳의 대표 경로.

다음에 볼 것 (24차)
- 사이트: 가상 고객은 **상업 갤러리 운영자**(아트페어 부스: 운반·재사용·포개지는 세트). 구현 후보는 BENCHMARK "다음 차례" ①(우편번호와 구역) ②(상태 쪽의 틀) ③(가장 이른 인도일을 날짜로).
- 품목·서비스: 급행(질문지 항목부터), 회수·재사용의 ROI.
- 자동 연계: 상태 쪽의 틀, 회계 프로그램의 견적 승인 기능.
- 잠재 고객: 예테보리 상업 갤러리, 스톡홀름 밖의 전시 설계 스튜디오.
- 운영: OPS 1번(등기에 공개되는 개인 정보).
- decisions 목록(21항목)에서 더 볼 것: "판을 누가 대는지"와 "판 4장을 목공소에 넣는 방법"(가상 주문의 것이면 닫기), "판재 도매 값"(질문지로 합치기).

## 2026-12-21 06:52 UTC (22차)

출발점: 21차 항목의 "다음에 볼 것". **푸시 권한 통과**(작업 폴더의 로컬 main이 뒤처져 첫 시도는 `hint: ... use 'git pull' before pushing again.`, `git merge --ff-only origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-21 01:30 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(옮길 변경 없음). `npm ci`·테스트·빌드 통과(44 → 49개). 메일은 보내지 않음(0통).

**시작할 때 떠 있던 판**: 커밋 **5221cc2**, 2026-12-21 01:26:00 UTC 배포, state ready, 저장소 main과 같음(Netlify 도구로 읽음).

평가(21차, 합계 21): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 4 / 인계 5. 검수 목록 7항목을 빌드에서 다시 보지는 않고(21차의 검수 에이전트가 봄) 코드와 화면 캡처로 확인. 감점: "가장 싼 포디움 4,250 kr"은 높이 900의 값이고 최저가는 3,400 kr. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **진열대가 필요한 가게 주인**(카운터 위 도자 소품을 두 높이로, 사업자, 예산 작음. 1280·390, 영어·스웨덴어 네 조합). 찾은 막힘 넷과 고친 것은 `docs/BENCHMARK.md` 22차 구현. 사이트로 풀 수 없는 막힘: 값(시판 아크릴 받침의 5배 이상)과 납기 5주.

바꾼 것
- 사이트(가): 첫 화면 품목마다 "From … kr"(부가세 보기를 따름), 품목 격자 3열 두 줄, 3D 화면 치수 옆의 도면 단추.
- 서비스·품목(나): **진열 받침**(Display riser / Displaybrygga, `?p=riser`): 상판과 양 끝판, 200~900 × 150~400 × 80~300 mm, 1,800 kr부터. 품목 5 → 6종. ROI와 "가게에 값이 맞는 품목은 없다"는 답은 PLAN 9절 22차.
- 자동 연계(다): 수령·인도 확인서를 주문에서 채워 내려받기(내부 화면, 스웨덴어·영어 한 장), 운임 자리값 표(내부 화면), 승인 링크·상태 쪽의 설계(AUTOMATION 7절, 구현 전). 조건은 5 / 12 그대로.
- 잠재 고객·광고(라): 96곳(스톡홀름 상업 갤러리 11곳 추가). Market Art Fair 2027 날짜. 가게 세그먼트는 값으로 다투지 않기로 함.
- 운영(마): OPS 6번에 말뫼 출발 팔레트의 공개 목록가·규격·책임 한도. 9차의 "말뫼 출발에는 쓸 수 없다"를 정정(출발 구역 행이 Zon 1~6·8 공통).

내린 판단(DIRECTION 표에 9줄): 진열 받침을 팖 / 가게 세그먼트는 값으로 다투지 않고 광고 쪽을 만들지 않음 / 운임 목록가는 내부 화면에만 / 확인서는 내부 화면에서, 하자 통지 기한은 "견적에 적힌 기간" / 첫 화면에 "From" 값 / 값 인하 기준 10 %·상한 25 %를 규정으로 / 우리 쪽 사유의 원가 상승은 고객가를 지킴, 할인은 파일럿 10 % 이하만 / 색·결 맞춤은 주문마다 계산, 판 1장 여유는 넣지 않음 / 부가세 별도 기준, 전자청구서 순서, 납작 포장 받음, 늦게 온 판 항목 닫음. 대시보드의 "YJ가 해야 하는 것"에서 9항목(3·9·10·15·16·24·31·33·39번)을 뺌: 39 → 30.

가정·자리값으로 남긴 것: 운임 자리값(DHL 2024-11 목록가), 받침의 치수 범위(구조 근거 없이 정한 범위. 목공소 확인 전), 갤러리가 페어 좌대를 3월에 마련한다는 것(추정).

### 검수 목록 (22차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/` 첫 화면 "Choose a piece"("Välj möbel"): 품목 타일 **여섯**, 1280 폭에서 3열 두 줄(390 폭 2열). 여섯째가 "Display riser"("Displaybrygga").
2. 같은 곳: 타일마다 설명 아래에 "From 3 400 kr excl. VAT"(포디움), "From 2 750 kr excl. VAT"(벤치), "From 1 800 kr excl. VAT"(받침). 스웨덴어 "Från 3 400 kr exkl. moms". 구성기에서 "incl. VAT"를 고른 뒤 첫 화면으로 돌아오면 "From 4 250 kr incl. VAT"("Från 4 250 kr inkl. moms").
3. `/?p=riser`: 제목 "Display riser"("Displaybrygga"), 품목 단추 여섯째, 흔한 치수 넷(300 × 200 × 100 … 900 × 300 × 150), 큰 값 "1 950 kr", 치수 범위 200–900 / 150–400 / 80–300, 패널 아래쪽 안내 "For small objects on a counter, a shelf or a table. Not a step or a seat…"("För små föremål på disk, hylla eller bord. Inte ett trappsteg eller en sittplats…"). 3D 화면에 다리 둘 달린 낮은 받침.
4. `/?p=riser&w=200&d=150&h=80&f=raw`: 큰 값 "1 800 kr".
5. 구성기 아무 품목(예: `/?p=podium`): 3D 화면 오른쪽 위 치수("500 × 500 × 900 mm") 옆에 단추 "Drawing (SVG)"("Ritning (SVG)"). 1280 폭에서 x 약 1132, y 24. 390 폭에서는 3D 화면 아래쪽 오른편. 누르면 `sockel-podium-500x500x900.svg`가 받아짐.
6. `/?order&internal`(물건을 하나 담은 뒤): 내부 묶음에 단추 "Download handover receipt (.html)"(영어뿐, 내부 화면). 누르면 `sockel-draft-receipt.html`이 받아지고 안에 "Leveranskvitto / Delivery receipt"(직접 수령을 고르면 "Hämtkvitto"), 주문 줄, "Köpare, namn och underskrift".
7. 같은 화면: "Freight" 목록 아래에 표 "Destination from Malmö (placeholder, not a quote)", 다섯 줄, 첫 줄 "780 kr" / "429 kr", 마지막 줄 "Zon 12 (Umeå 90x)" "1 320 kr". `?order`(internal 없이)에는 이 표와 단추가 **없어야** 함.
8. 390 폭: `/`, `/?p=riser`, `/?order`, `/?order&internal`에서 가로 넘침 0.

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영됨.** 떠 있는 커밋 **f406600**(푸시한 커밋과 같음), state ready, 배포 2026-12-21 07:09:20 UTC(Netlify 도구로 읽음. 첫 조회에서 일치).
- 같은 커밋을 새로 복제해 빌드하고 1280·390 폭, 영어·스웨덴어 네 조합에서 목록 1 ~ 8을 하나씩 열어 봄: **모두 있음**, 눌림, 도면(`sockel-podium-500x500x900.svg`)과 확인서(`sockel-draft-receipt.html`, 2,879 B) 파일이 실제로 받아짐, `internal` 없는 주문 화면에는 운임 표와 확인서 단추가 없음(정상), 가로 넘침 0, 화면 오류 0. 테스트 49개 통과.
- 위치: 타일 1280 폭 3열(x 65 / 449 / 832), 390 폭 2열(x 21 / 196). 도면 단추 1280에서 x 1132, y 24, 390에서 x 254, y 374(3D 화면 아래쪽, 치수 옆).
- 보지 않은 것: 직접 수령을 골랐을 때 확인서 제목이 "Hämtkvitto"로 바뀌는지는 화면에서 누르지 않음(단위 테스트에는 있음). 내부 화면의 단추와 표 제목은 스웨덴어에서도 영어(내부용이라 의도한 것).
- 배포 주소를 직접 여는 것은 실패: `CONNECT tunnel failed, response 403`, `sockel-lab.netlify.app:443 — connect_rejected, HTTP 403 (this session's network settings don't allow this host)`. "떠 있는 커밋을 빌드해 확인함"이 확인의 전부임.
- 이 검수 결과를 적은 커밋은 문서만 바뀌므로 다시 검수하지 않음(떠 있는 커밋 해시는 그 문서 커밋으로 바뀜. 사이트 코드는 f406600과 같음).

막힌 것(오류 문구)
- 열람 실패(갤러리·소매 리서치) 3건: goteborg.com/platser/galleri-linden/ (`PROVENANCE_REQUIRED … The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry.`), gallerips.se (`PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry.`), cantonfair.net (`Not fetched: ... failed at its site (robots_disallowed), and nothing of the page was retrieved.`).
- 열람 실패(운임 리서치) 2건: docs.dsv.com의 S parcel 가격 PDF(`PROVENANCE_REQUIRED … Do not retry.`), dbschenker.com PDF(`REDIRECT DETECTED ... 302 Found`, 따라가지 않음). DHL 일반 조건은 196,712자 중 앞 100,000자만 읽음.
- 찾지 못함: 계약 없는 한 건 팔레트 발송 가능 여부, 현재 유가 할증, 팔레트 + 반 팔레트 조합가, PostNord·Schenker·Sendify·Fraktjakt 팔레트 공개가, 20 ~ 35 kg 밖의 소포 값, Svenska Galleriförbundet 회원 목록, 예테보리 상업 갤러리의 대표 경로, Stockholm Art Week·Malmö Gallerihelg 2027 날짜, 합판·목재 진열 가구의 소재·규격이 적힌 제품 쪽.

다음에 볼 것 (23차)
- 사이트: 가상 고객은 **시립 전시장의 전시 기술자**. 구현 후보는 BENCHMARK "다음 차례" ①(주문 전체 도면 한 파일) ②(받침 세 높이 세트) ③(우편번호와 구역) ④(상태 쪽의 틀).
- 품목: 받침 세트, 그 밖에는 목공소 단가표가 오기 전에는 값이 내려가지 않음(PLAN 9절 22차).
- 자동 연계: 상태 쪽의 틀을 화면으로(값 없이), 회계 프로그램의 견적 승인 기능 확인.
- 잠재 고객: 미술·디자인·건축 업종(스웨덴 전역), 이어서 예테보리 상업 갤러리.
- 운영: OPS "다음 차례"의 5번(여름 휴업 관행) 또는 1번(등기에 공개되는 개인 정보).
- decisions 목록(30항목)에서 더 옮길 후보: 12(기관 약관을 따른다고 쓸지), 14(수리품 운반), 26(DDP 요구), 28(첫 접촉 시기), 35·8(하중 시험을 할지는 실제 행동이므로 한 항목으로 합치기).

## 2026-12-21 00:52 UTC (21차)

출발점: 20차 항목의 "다음에 볼 것"과 00:20·00:50 항목. **푸시 권한 통과**(시작할 때 `git push origin main`: "Everything up-to-date"). 프로젝트 문서와 저장소 갱신 시각 같음(12-20 23:40 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(40 → 44개). 메일은 보내지 않음(0통).

**시작할 때 떠 있던 판**: 커밋 **3b95790**, 2026-12-21 00:46:46 UTC 배포, state ready, 저장소 main과 같음(Netlify 도구로 읽음). 즉 8 ~ 20차 변경이 사이트에 있었음.

평가(20차, 합계 19): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 3 / 인계 4. 도면·무마감·테이블 범위는 빌드에서 모두 확인됨. 감점은 배포를 확인하지 않은 보고와 390 폭 넘침 두 곳. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **졸업 전시를 앞둔 대학생**(포디움 300 × 300 × 1000 무마감 → 포개지는 세트 → 개인, 직접 수령, 둥근 모서리, 개막 2027-05-20. 1280·390, 영어·스웨덴어 네 조합). 찾은 막힘 다섯과 고친 것은 `docs/BENCHMARK.md` 21차 구현. 사이트로 풀 수 없는 막힘 하나: 가장 싼 포디움이 부가세 포함 5,313 kr.

바꾼 것
- 사이트(가): 구성기의 부가세 보기(한 번 고르면 사이트 전체), "이 치수의 가장 싼 구성" 한 번 누르기, 첫 화면 학생 묶음(`/#students`), 보낸 뒤 요청의 사본(.txt) 내려받기. 390 폭 넘침 두 곳 수정(영어 주문 화면 3 px, 내부 보기 8 px).
- 서비스·품목(나): 포개지는 세트(셋, 할인 없음, 여유 10 mm 자리값), 모서리 선택지(표준 / 둥글림 / 모따기, 값은 견적에서). 고를 수 있는 것 15 / 22. ROI는 PLAN 9절 21차.
- 자동 연계(다): 요청의 사본이 곧 자동 접수 확인 메일의 본문 견본(`requestCopyText`). 사람이 물어야 하는 이유에 `edges`. 목공소 질문지에 13번(모서리 값)·14번(포개지는 여유) 추가(보내지 않음). 조건은 5 / 12 그대로.
- 잠재 고객·광고(라): 85곳(대학·학생 10곳 추가: 스웨덴 전역). MARKETING에 21차 절: 2027 달력, 학생 예산의 유일한 공개 근거, Mecenat, 소비자 규정 보강.
- 운영(마): OPS 7번에 "공공 구매자가 좌석의 성적서를 요구하는가"(국가 가구 계약은 EN 16139 nivå 1 이상과 공인 시험·Möbelfakta를 요구. 직접 구매 한도 700,000 kr).

내린 판단(DIRECTION 표에 8줄): 포개지는 세트를 팖 / 모서리를 받되 값은 견적에서 / 부가세 보기는 한 번 고르면 기억 / 학생에게 할인·플랫폼 없음, 첫 화면 묶음만 / 사본은 "주문 확인서"라 부르지 않음 / 개인에게 팖 / 직접 수령 받음·포장비 포함·변경 처리비 없음 / 재단·외관 기본, 운임 규정, 기본 치수, 주문 기록 양식, 사진 허락. 대시보드의 "YJ가 해야 하는 것"에서 9항목을 빼고 1항목(소비자에게 보일 사업자 정보의 값)을 더함: 47 → 39.

가정·자리값으로 남긴 것: 포개지는 여유 10 mm, 둥글림 약 3 mm·모따기 약 2 mm(목공소가 쓰는 공구에 따라 달라질 수 있음). 학생 예산은 한 학교의 공개 값뿐.

### 검수 목록 (21차가 사이트에서 바꾼 것. 주소는 https://sockel-lab.netlify.app 뒤에 붙임)
1. `/?p=podium&w=500&d=500&h=900&t=18&f=birch`: 값 묶음(왼쪽 패널 아래쪽, 휴대폰은 쪽 아래쪽) 맨 위에 "Show prices" 와 단추 "excl. VAT" / "incl. VAT" (스웨덴어 "Visa priser", "exkl. moms" / "inkl. moms"). "incl. VAT"를 누르면 큰 값이 5 700 kr → 7 125 kr, 라벨이 "Estimated price, incl. 25% VAT"("Uppskattat pris, inkl. 25 % moms").
2. 같은 주소: 값 아래에 단추 "Lowest price for this size: unfinished, 18 mm, 4 950 kr"("Lägsta pris för det här måttet: obehandlad, 18 mm, …"). 누르면 주소가 `f=raw`로 바뀌고 단추가 사라짐.
3. 같은 주소: "Sets"("Set") 아래 세 번째 단추 "Nesting three: 500 × 500 × 900 / 440 × 440 × 870 / 380 × 380 × 840"("Tre i varandra: …"). 누르면 주문 화면에 포디움 세 줄. `/?p=podium&w=300&d=300&h=900`에서는 단추 대신 "A nesting set of three needs the largest plinth to be at least 420 × 420 mm …" 한 줄.
4. `/?order`(물건을 하나 담은 뒤): 오른쪽 양식(휴대폰은 아래)에 "Edges and corners"("Kanter och hörn")와 단추 셋 "Eased (standard)" / "Rounded, about 3 mm" / "Chamfered, about 2 mm"("Brutna (standard)" / "Rundade, cirka 3 mm" / "Fasade, cirka 2 mm"). "Assembled or flat-packed" 바로 아래.
5. 주문을 보낸 뒤 화면: 단추 "Download a copy (.txt)"("Ladda ner en kopia (.txt)"), "Print or save as PDF" 옆. 누르면 `sockel-SK-….txt`가 받아지고 첫 줄이 "Sockel: copy of your request SK-…". 둥글림을 골랐으면 화면과 파일에 "Edges rounded, about 3 mm (price in the quote)".
6. `/#students`: 첫 화면 아래쪽 "Degree show, or a small budget"("Examensutställning, eller liten budget"), 다섯 줄, 단추 "Start from the lowest-priced plinth"("Börja med podiet med lägst pris")와 링크 "Design a nesting set"("Designa ett set i varandra"). 첫 줄에 "5 313 kr incl. VAT". 단추를 누르면 구성기가 부가세 포함 보기로 열림.
7. 390 폭: `/?order`(영어)와 `/?p=bench&internal`에서 가로 넘침 0.

### 검수 결과 (따로 띄운 검수 에이전트, sonnet. 이 세션의 작업을 보지 않음)
- **판정: 반영됨.** 떠 있는 커밋 **a453174**(푸시한 커밋과 같음), state ready, 배포 2026-12-21 01:20:11 UTC(Netlify 도구로 읽음. 첫 조회에서 일치).
- 같은 커밋을 새로 복제해 빌드하고 1280·390 폭, 영어·스웨덴어 네 조합에서 목록 1 ~ 7을 하나씩 열어 봄: **모두 있음**, 눌림, 사본 파일 4개가 실제로 받아짐(첫 줄과 모서리 문구 확인), 가로 넘침 0, 화면 오류 0. 20차의 도면 단추와 무마감도 있음.
- 배포 주소를 직접 여는 것은 실패: `net::ERR_TUNNEL_CONNECTION_FAILED`, `sockel-lab.netlify.app:443 — connect_rejected, HTTP 403 (this session's network settings don't allow this host)`. 로그인 화면까지도 가지 못했으므로 "떠 있는 커밋을 빌드해 확인함"이 확인의 전부임.
- 이 검수 결과를 적은 커밋은 문서만 바뀌므로 다시 검수하지 않음(푸시하면 떠 있는 커밋 해시는 그 문서 커밋으로 바뀜. 사이트 코드는 a453174와 같음).

막힌 것(오류 문구)
- 열람 실패 3건(학생 리서치): liu.se/artikel/varutstallning-malmsten 과 liu.se/artikel/ledande-designutbildningar-skapar-ny-plattform-for-ung-svensk-form ("Not fetched: … failed at its site (client_error), and nothing of the page was retrieved."), Kungl. Konsthögskolan의 졸업전 지침 PDF ("PROVENANCE_REQUIRED … The permission request for this URL was not answered in time. Do not retry."). 벤치마크·운영 리서치는 열람 실패 0건(큰 계약 문서 2건은 앞쪽 200,000자만 읽음).
- 찾지 못함: 2027 졸업전 날짜(Konstfack, Beckmans, Umeå, Chalmers, KTH, Malmstens, KKH)와 Malmö Gallerihelg 2027, 학교의 좌대 대여 여부, 학생회·게시판 광고 조건, Mecenat 값, 포개지는 세트·아크릴 덮개·바퀴·둥글림 추가금의 공개 값, 좌대 대여 업체, Adda/Kommentus 계약 본문, SFS 2026:245 본문.

다음에 볼 것 (22차)
- 사이트: 가상 고객은 **진열대가 필요한 가게 주인**. 구현 후보는 BENCHMARK "다음 차례" ①(수령 확인서를 주문에서 채워 인쇄) ②(도면 단추를 3D 화면 옆에, 주문 전체 도면 한 파일) ③(우편번호와 구역) ④(치수 칸 옆에 범위 늘 보이기).
- 품목: 가게에 값이 맞는 품목이 있는지 한 번 더 셈(PLAN 9절 21차 "다음 차례").
- 자동 연계: 승인 링크의 설계, 상태 쪽의 틀(AUTOMATION 6절 끝).
- 잠재 고객: 상업 갤러리(스웨덴 전역). MARKETING "다음 차례".
- 운영: OPS "다음 차례"의 6번(구역별 운임표의 값).
- decisions 목록(39항목)에서 세션이 판단할 수 있는 것을 더 옮김(8, 10, 13, 16, 17, 27, 30, 38번 후보).

## 2026-12-21 00:50 UTC (바로 아래 항목의 정정)

**저장소는 이미 연결돼 있었다**(YJ가 Netlify 화면으로 확인: "Current repository: github.com/banahdang/sockel-lab"). 아래 항목의 "연결이 없음"은 deploy_source 값만 보고 한 잘못된 추정이었다. 다시 읽으니 떠 있는 판은 **커밋 b282baf, 2026-12-21 00:16:46 UTC 배포, state ready**: 00:16의 푸시 직후 자동 배포됨. 즉 지금은 8~20차 변경이 모두 사이트에 있다. 23:45 UTC쯤 읽었을 때 12월 16일 판(50a8ab9)이 현재 배포로 나온 이유는 **미확인**(Netlify 도구로는 배포 이력을 볼 수 없음. 그 사이 푸시들이 빌드되지 않았는지, 실패했는지 모름). YJ가 할 일은 없음. 예약 작업 지시문 7번의 "연결이 없어 … YJ가 연결하기로 했다"는 문장은 이 정정을 따른다: 연결은 있고, 매 세션 8번 검수로 떠 있는 커밋을 확인한다.

## 2026-12-21 00:20 UTC (20차 뒤, 배포가 멈춰 있던 것을 확인)

YJ가 사이트에서 도면 내려받기를 찾지 못함. Netlify를 읽어 보니 https://sockel-lab.netlify.app 에 떠 있는 것은 **2026-12-16 14:54 UTC, 커밋 50a8ab9(7차)**였고 그 뒤 배포가 없었음(deploy_source "api": 저장소 연결이 아니라 한 번 올린 것). 8~20차의 사이트 변경은 저장소에만 있음. "푸시하면 자동 배포"라는 지시문의 전제와 20차 보고의 링크가 틀렸음.
- YJ 승인을 받아 배포를 시도했으나 실패: `Error: Failed to deploy site: TypeError: fetch failed`, `netlify-mcp.netlify.app:443 — connect_rejected, HTTP 403 (this session's network settings don't allow this host)`. Netlify 도구에는 저장소를 연결하는 기능이 없음(연결은 YJ의 GitHub 승인이 필요).
- YJ가 할 일: Netlify 프로젝트 sockel-lab → Project configuration → Build & deploy → Continuous deployment 에서 GitHub `banahdang/sockel-lab`, 브랜치 main 연결(빌드 설정은 저장소의 netlify.toml: `npm run build`, `dist`). 연결하면 main 의 현재 상태가 한 번에 올라가 8~20차 변경이 모두 반영됨.
- 예약 작업 지시문을 고침: 보고 전에 검수 에이전트가 떠 있는 커밋과 화면 항목을 확인(8번), 반영이 확인되지 않으면 "반영 안 됨"을 맨 위에.
- 21차가 볼 것: 떠 있는 커밋이 main 과 같아졌는지. 같아졌으면 20차의 검수 목록(도면 단추: 구성기 값 묶음의 "Download dimension drawing (SVG)" / "Ladda ner måttritning (SVG)", 주문 줄의 "Drawing (SVG)" / "Ritning (SVG)"; 마감의 "Birch, unfinished (sanded)"; 테이블 높이 400·깊이 1200과 가운데 레일 안내; `?order&internal`의 Workshop ceiling 표)을 확인.

## 2026-12-20 23:40 UTC (20차 뒤, YJ 지시)

YJ: "판단도 알아서 할 것. 매번 보고마다 업데이트된 사이트 링크 함께 제공할 것." 예약 작업의 지시문을 고침(판단은 세션이, 보고 맨 위에 사이트 링크와 커밋 해시). `docs/DIRECTION.md`에 "세션이 내린 판단" 표를 만들고 첫 8건을 적음(무마감을 팖, 깊은 테이블을 받음, 큐브는 갤러리용으로만 둠, 값 없는 선택지는 "견적에서"로 열어 둠, 도면만 고객에게, 최소 주문·세트 할인 없음, 파일럿 할인 10 % 이하, 덴마크·룬드대 보류 유지). 대시보드의 "YJ의 결정" 목록에서 그 항목들을 뺌. 21차는 남은 목록에서 세션이 판단할 수 있는 것을 더 옮긴다.

## 2026-12-20 18:52 UTC (20차)

출발점: 아래 19차 항목의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout main` + `git merge --ff-only origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-20 13:10 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(36 → 40개). 메일은 보내지 않음(0통).

평가(19차, 합계 20): 근거 4 / 사업 진전 4 / 사이트·자료 4 / 자기 교정 3 / 인계 5. 고객이 고를 수 있게 된 것이 다섯이고 조건을 처음 셌음. 내부 보기 + 스웨덴어 + 390 폭의 넘침 9 px가 남아 있었음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **건축·디자인 사무소 직원**(전시 테이블을 모형 받침으로: 1200 × 1000 × 450, 무마감, 1280 영어·390 스웨덴어). 찾은 막힘 3가지(모형 받침 높이로 못 내림, 자기 도면에 얹을 도면이 없음, 직접 칠하려 해도 마감 값을 냄)와 고친 것은 `docs/BENCHMARK.md` 20차 구현.

바꾼 것
- 사이트(가): 치수 도면 SVG 내려받기(정면·측면·평면, 구성기와 주문 화면·보낸 뒤 화면의 줄마다. `src/core/drawing.ts`) / 테이블 소개 문구 / 390 폭 주문 화면 넘침 9 px 수정. 영어·스웨덴어, 가로 넘침 0, 화면 오류 0.
- 서비스·품목(나): 무마감(연마만) 선택지(마감 줄 0. 벤치 3,150, 포디움 4,950 kr) / 전시 테이블 높이 400 ~ 1000·깊이 500 ~ 1200, 깊이 900 초과는 가운데 레일, 자주 쓰는 치수 3개. ROI는 PLAN 9절 20차. 고를 수 있는 것 14 / 22.
- 자동 연계(다): 조건 10(도면) 채움 → **5 / 12**. 내부 화면에 주문별 "목공소에 줄 수 있는 합계의 상한" 표(`workshopCeilings()`). 운임표의 틀(AUTOMATION 5절, 값 빈칸). 목공소에 한 번에 물을 질문지 스웨덴어 12문항(`docs/outreach/workshop-standing-terms-sv.md`, 보내지 않음).
- 잠재 고객·광고(라): 75곳(가게·진열 7, 미술·디자인·건축 업종 7 추가. P-53 Galleri Final 대표 메일 확인). MARKETING에 2027 달력(Malmö Design Days 05-19~22, Formex 08-24~26, 예테보리대 졸업전)과 두 세그먼트에서 읽은 것.
- 운영(마): OPS 3번에 회계 프로그램의 Peppol 발송(Bokio는 "PEPPOL BIS Billing 3" 명시·건당 3 kr·Basic 불가, Fortnox는 건당 3 kr이나 Peppol 명시 없음).

가정·판단으로 남긴 것: 무마감에서 연마가 목공소의 재단·조립 값에 든다는 것(질문지 1번에 넣음). 깊은 상판의 가운데 레일은 처짐을 줄이려는 설계 판단이고 시험 전. 운임표의 구역 이름은 제안.

막힌 것(오류 문구)
- 이번 세션의 열람 오류는 0건(리서치 담당 두 명 모두 "열람 실패 없음"으로 보고. 열람은 요약 응답). 검색 결과에 URL이 나오지 않아 열지 않은 곳: formargruppen.se, absmaland.com, slvrbrgs.com, stadstudio.se, forstbergling.com, bellevilleark.se, keramisktcenter.se/hoganasgruppen/, formex.se, fojab.se의 Contact 쪽.
- 찾지 못함: 스웨덴·북유럽의 맞춤 구성기 판매자(세 번째), 소매 진열 업체의 주문 흐름(이번에 열지 못함), Malmö Gallerihelg·Konstfack·Malmö universitet의 2027 날짜, Fortnox·Spiris의 Peppol 명시와 요금제별 값, Wint·Björn Lundén 공식 쪽, 2026년에 유효한 팔레트 운임과 말뫼의 구역, 전시 디자인·제작 업체와 룬드 쪽 후보, 새 후보 9곳의 대표 경로.

다음에 볼 것 (21차)
- 사이트: 가상 고객은 **가게 주인 또는 졸업 전시를 앞둔 대학생**. 구현 후보는 BENCHMARK "다음 차례" ①(주문 확인서·수령 확인서 인쇄) ②(도면 단추를 3D 화면 옆에, 주문 전체 도면 한 파일) ③(우편번호 칸과 구역 표시)부터.
- 품목: 포개지는 세트(치수 조합만으로 가능한지, 여유 간격은 자리값), 모서리 선택지(값은 견적에서).
- 자동 연계: 접수 확인 메일의 문안 견본(자동 발송 설계와 함께), 수령 확인서를 주문에서 채우기.
- 잠재 고객: 대학·학생(스웨덴 전역의 졸업전 공개 창구) 또는 상업 갤러리(스웨덴 전역). MARKETING "다음 차례".
- 운영: OPS "다음 차례" 맨 위(7번 보험·하중: 공공 구매자가 벤치 성적서를 실제로 요구하는지).
- 벤치마크: 소매 진열 업체 한 곳의 주문 흐름(20차에 못 엶).

## 2026-12-20 12:52 UTC (19차)

출발점: 바로 아래 10:50 항목(YJ 방향 전환)의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD이고 로컬 `main`이 뒤처져 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout main` + `git merge --ff-only origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-20 10:50 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(29 → 36개). 메일은 보내지 않음(0통).

평가(18차, 합계 18): 근거 4 / 사업 진전 3 / 사이트·자료 3 / 자기 교정 4 / 인계 4. 새 기준으로 보면 메일 2통이 늘고 사이트로 옮겨진 일은 첫 화면 묶음 하나였음. 상세는 `docs/SESSIONS.md`.

걸어 본 가상 고객: **상업 갤러리 운영자**(포디움 400 × 400 × 1000 한 점, 1280·390 폭), 이어서 **개인 구매자**(진열 큐브, 스웨덴어 390 폭). 찾은 막힘 7가지와 고친 것은 `docs/BENCHMARK.md` 19차 구현.

바꾼 것
- 사이트(가): 보낸 뒤 화면에 줄별 요약·고른 것·"견적이 답할 것"·다음 순서·인쇄 / 청구 방식 선택 / 조립·납작 포장 선택 / 견본 체크 칸 / 무게를 적으면 놓이는 방식 선택 / 부가세 별도·포함 전환 / 개인에게 고지 네 줄과 필수 동의 칸 / 첫 화면 대상 문구와 "작은 사업체·개인으로 살 때" 묶음. 영어·스웨덴어, 라벨 없는 입력 0, 가로 넘침 0(내부 표의 390 폭 넘침 18 px 수정).
- 품목(나): 진열 큐브 추가(`src/products/cube.ts`). ROI는 PLAN 9절 19차: 우리 값 3,550 ~ 4,400 kr 대 공개 값 AUD 126. 값이 맞지 않는 이유는 점당 고정 작업비 2,044 kr. 고를 수 있는 것의 표(있음 13 / 22).
- 자동 연계(다): `docs/AUTOMATION.md` 첫 판. S-01의 관리자 메일 26통(사건 빼고 19), 목표 2. 메일 없이 끝나는 주문의 조건 4 / 12. `src/core/documents.ts`: 작업 지시서, 재단표 CSV, 사람이 물어야 하는 이유. 요청서에 작업 지시서 전문과 이유가 함께 실림.
- 잠재 고객·광고(라): `prospects.csv`에 세그먼트 열, 61곳(상업 갤러리 7, 대학·학생 3 추가. LTH는 보류). `docs/MARKETING.md` 첫 판(세그먼트 표, 2027 달력, 출처 있는 비용, 소비자 규정).
- 운영(마): OPS 1번에 회계 프로그램·대행의 공개 값과 연차보고서를 스스로 낼 수 있는지.

가정·판단으로 남긴 것: 납작 포장이 나사 결합으로 바뀐다는 문구는 `pricing.ts`의 결합 선택지에서 온 것이고 목공소 확인 전. 소비자 고지 문안은 공개 법조문 요약에 근거한 것으로 법률 검토 전.

막힌 것(오류 문구)
- `Not fetched: https://businesswith.se/tjanst/wint/ failed at its site (client_error), and nothing of the page was retrieved.`
- `Not fetched: https://hurbra.se/?p=28242 failed at its site (client_error), and nothing of the page was retrieved.`
- `REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically. ... https://blogg.mau.se/k3/?p=1279 ... Status: 302 Found`(따라가지 않음)
- 찾지 못함: 스웨덴어권 구성기 판매자, 헬싱보리의 사설 상업 갤러리, 2027 졸업전·Malmö Gallerihelg 날짜, 스웨덴의 클릭당 광고 값, 아크릴 덮개만의 값, 포개지는 세트의 값, 결산·신고 대행 금액. 갤러리 여러 곳은 자체 사이트를 열지 못해 대표 경로 미확인.

다음에 볼 것 (20차)
- 사이트: 가상 고객은 **가게 주인 또는 건축·디자인 사무소 직원**. 구현 후보는 BENCHMARK "다음 차례" ①(치수 도면 SVG 내려받기) ②(주문 확인서·수령 확인서 인쇄)부터.
- 품목: 전시 테이블의 범위를 넓혀 모형 받침·작업 테이블로 쓸 수 있는지(구조는 그대로). 무마감 선택지의 값(마감 줄을 빼면 얼마인지 사이트 계산으로).
- 자동 연계: AUTOMATION "다음 차례"(운임표의 틀, 목공소에 한 번에 물을 질문지 스웨덴어, 내부 화면의 상한 표).
- 잠재 고객: 가게·진열 또는 미술·디자인·건축 업종(말뫼, 사업체 대표 경로만). MARKETING "다음 차례".
- 운영: OPS "다음 차례" 맨 위 한 항목(Peppol이 든 회계 프로그램 요금제).
- YJ가 정하면 바로 화면에 넣을 수 있는 값: 견본 값, 납작 포장을 받을지, 큐브를 둘지.

## 2026-12-20 10:50 UTC (18차 뒤, YJ 지시)

YJ가 방향을 바꿈: 메일 대응 연습에서 **사이트 UX/UI·서비스 폭·목공소 자동 연계·관리자 개입 최소화**로. 잠재 고객은 상업 갤러리·가게·미술/디자인/건축 업종·대학생까지 넓히고 광고 방법을 검토. 전문은 `docs/DIRECTION.md`, 영역은 `docs/ORG.md`. 사업체 이름·법인 여부의 첫 검토는 `docs/OPS.md` 1번. 예약 작업의 지시문도 같은 내용으로 바꿈.

다음에 볼 것 (19차, 아래 18차 항목의 "다음에 볼 것"보다 이것이 앞섬)
- 18차의 SIM (가)(목공소 답 가정 → 운송 견적 → 견적 초안)는 **잇지 않는다.** S-02는 "메일 없이 사이트만으로 이 주문이 끝나려면 무엇이 빠졌는가"의 사례로만 쓴다(치수 제안, 전시물이 놓이는 방식, 운임, 납기, 하중, 지급 조건이 메일로 넘어갔음).
- 사이트: 가상 고객 한 명(상업 갤러리 또는 대학생)으로 첫 화면 → 구성 → 주문 요청까지 걸어 보고 막히는 곳을 적은 뒤 위에서부터 고침.
- 자동 연계: 주문 한 건에서 사람이 손대는 단계를 S-01 기록에서 세어 `docs/AUTOMATION.md`를 처음 씀(목공소와 한 번 맞춰 둘 단가표·납기 규칙의 틀).
- 품목: 후보 목록과 ROI 추정의 틀을 `docs/PLAN.md` 9절에.
- 잠재 고객: `prospects.csv`에 세그먼트 열을 더하고 상업 갤러리부터. 광고 검토는 `docs/MARKETING.md`를 처음 씀. 대학생은 소비자라 원격 판매 철회권(맞춤 제작품의 예외 여부)을 확인.

## 2026-12-20 06:52 UTC (18차)

출발점: 17차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD이고 로컬 `main`이 뒤처져 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart. If you want to integrate the remote changes, use 'git pull' before pushing again.`, `git checkout main` + `git merge --ff-only origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-20 01:15 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(28 → 29개). 테스트 주소의 [SIM] 메일에 YJ 답장 없음(최근 14개 묶음 모두 메시지 1개).

평가 (직전 17차: 20점, 근거는 `docs/SESSIONS.md`)
- 값 인하 10 %를 가정으로 채워 닫음 **유지** / 청구서는 줄별 단가 + 값 인하 줄 **유지**(추론 부분은 미확인 그대로) / 첫 주문 할인 10 % **유지** / 견적 전에 받는 것 **유지**(두 가지 더함) / 맞춤 체크 칸 **유지** / "3월에 첫 주문 인도" 문장 **폐기**.
- 17차 숫자 검산: 청구서 줄, 손익, 할인 10 %의 경우 모두 일치.
- 17차가 물은 세 가지에 대한 답: 값 인하 10 %는 A8 가정으로 표시돼 규칙 안. "신용 청구서 없이 줄로"는 이번에도 확인하지 못함(추론 그대로). 맞춤 체크 칸은 값이 없어도 쓸모 있음(S-02에서 판 6 → 8장 차이를 바로 냄).
- 17차 산출물에서 찾은 것 2건: (1) 인계의 가정에 포디움 치수가 없어 값·판 수를 낼 수 없었음. (2) 벤치는 좌석인데 하중 질문을 전시물 60 kg으로만 봄.

역할 분담
- 리서치(sonnet) 1건: 좌대 전문 벤치마크·정적 하중 시험·잠재 고객 → `docs/research/benchmark-loadtest-prospects-18.md`.
- 마케팅·영업(opus): 목공소 견적 요청, 고객 중간 회신(초안·채점·과잉 약속 점검), 운송 요청 초안 → `docs/outreach/s02-workshop-rfq-and-customer-holding.md`. 총괄이 고친 문장 없이 발송.
- 점검(haiku): 위임하지 않음. 주문 값·판 수·무게는 코드로 계산하고 테스트로 고정.

바꾼 것
- 시뮬레이션: S-02가 "10월 2일 개막, 벤치 4개와 포디움 6개, 60 kg, 9월 20일까지 수령, 배송"이라고 답했다고 가정. **고객 견적을 내지 않고** 목공소 견적 요청(11문항)과 고객 중간 회신(총액·날짜·kg 수치 없음)을 먼저 보냄. 주문 내용: 정가 **46,850 kr**, 할인 10 % 뒤 **42,165 kr**, 10점·176 kg·**판 6장**(맞춤이면 8장). 견적 전 한계값: 목공소 합계 상한 27,407(35 %) / 33,732(20 %) / 42,165(0 %) kr. S-01 단가 그대로면 13.5 %(목공소 조달 판) / 20.8 %(우리 판). 회신 1 → 2.
- 사이트: 첫 화면에 **"정해진 것 / 아직 아닌 것" 묶음**(영어·스웨덴어, 수치·기관 이름 없음). S-02 주문 테스트 1개 → 29개. 1280·390 폭에서 위치 확인, 가로 넘침 0.
- 벤치마크: 좌대 전문 2곳(Artplinths: 고정 규격·부가세 병기·두께별 하중 25 / 50 / 100 kg·급행 할증, Coker Expo: 전화 견적·150 kg 사례).
- 운영: OPS 5번에 견적 요청 양식의 스웨덴어 문안(두 번 밀린 일)과 견적 전 한계값, 7번에 좌석 강도의 공개 수치(EN 16139 초안: 좌면 1,600 / 2,000 N, 10회)와 **자체 정적 하중 시험 절차 초안 7단계**(값은 대괄호).
- 계획: PLAN 7절 18차 결정 3건, 9절 18차 표(견적 전의 순서, 한계값, 하중 표시의 틀, 급행 할증, 덮개·대여, 신뢰 요소).
- 잠재 고객: 49 → **51곳**(P-50 Helsingborgs konsthall: P-21과 같은 건물의 별도 전시장으로 나눔, P-51 Skånes konstförening). Kiviks Konsthall은 운영 주체 미확인이고 공개 경로가 휴대전화 번호뿐이라 넣지 않음.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 30통)
- [SIM] Bänkar och podier till öppningen 2 oktober: några frågor före offert (고객용)
- [SIM] Offertförfrågan: 4 bänkar och 6 podier i björkplywood, ritning rev. A (목공소용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`(분리된 HEAD). 해결됨.
- 리서치 열람 실패 1건: https://www.eurofins.com/en/consumer-product-testing/softlines-hardlines/news-articles/ensuring-furniture-durability-strength-and-load-bearing-tests-explained/ → `Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved.`
- 찾지 못함(오류 아님): 독일어권 좌대 전문 제작사(두 번째), Artplinths의 배송 조건과 하중 수치의 시험 근거, 인증 없이 "시험 하중"을 표기하는 것에 대한 공개 안내, EN 12520과 벤치·좌대 전용 하중 수치, EN 16139 최종판의 값, RISE 가구 시험의 값, Ängelholm·Eslöv·Hässleholm·Svedala의 공공 전시장, 새 후보 2곳의 2027년 일정, 첫 청구서 전의 값 인하 처리(17차 추론).

알려진 한계
- 포디움 치수(400 × 400 × 1000, 500 × 500 × 900 각 3개)는 총괄의 제안값이고 고객 확인 전이다. 정가·판 수·무게가 모두 이 치수에 달려 있다.
- 한계값 표의 "S-01 단가 그대로면"은 가정값(공임 개당 3,160 kr, 조달 판 1,650 kr, 벤치 공임 1,908 kr 역산)을 겹쳐 쓴 계산이다. 운임·포장·시험용 벤치는 들어 있지 않다.
- 하중 수치는 리서치 담당의 요약 열람이고, EN 16139 값은 2022년 초안 표본에서 왔다. 시험 절차 초안은 총괄이 쓴 것이며 인증이 아니다.
- 스웨덴어 새 문안(화면 11줄, 메일 2통)은 원어민 검토 전. 확신하지 못한 표현은 outreach 파일 (d).
- "인도한 프로젝트는 아직 없음" 줄은 랩 복사본에만 있다(원본 사이트는 건드리지 않음).

다음에 볼 것 (19차)
- 18차를 채점. 특히 한계값 표가 가정을 세 겹으로 쓴 것이 근거 점수에 맞는지, "정해진 것 / 아직 아닌 것" 묶음이 실제로 신뢰를 올리는 문안인지(디자인 비평을 opus에), 고객 중간 회신이 230단어로 너무 긴지.
- 시작할 때 `git checkout main && git merge --ff-only origin/main`(분리된 HEAD).
- SIM: **(가)를 가정**: 목공소가 "공임 [가정값을 20 % 선 위·아래 두 경우로], 판은 8월 초 조달 가능, 29~32주차 휴업, 34주차 완성, 벤치는 가로대를 높이거나 21 mm 권함, 시험용 벤치 가능"이라고 답하고 고객은 치수 확인·주소·참조 코드·표준 외관으로 답함 → 운송 견적 요청 발송(초안은 outreach (e)), 한계값 표와 대조, 견적 초안(총액 한 번).
- 사이트: BENCHMARK "다음 차례" ①(전시물이 놓이는 방식 선택) 또는 ⑥(내부 화면의 한계값 표).
- 벤치마크: 합판 가구 사이트 1곳의 첫 화면, Artplinths의 배송·대여 조건(검색 결과 URL로).
- OPS: 고객 지급 조건의 견적서 문구(17차에서 넘어옴), 가구 입찰 문서 1건에서 성적서 요구 여부.
- 잠재 고객: P-50·P-51의 2027년 일정, 그 뒤 스웨덴 전역(예테보리 권역의 중소 쿤스트할).

## 2026-12-20 00:52 UTC (17차)

출발점: 16차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 분리된 HEAD이고 원격보다 뒤처져 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart. If you want to integrate the remote changes, use 'git pull' before pushing again.`, `git pull --rebase` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-19 19:15 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(27 → 28개). 테스트 주소의 [SIM] 메일에 YJ 답장 없음(최근 16개 묶음 모두 메시지 1개).

평가 (직전 16차: 19점, 근거는 `docs/SESSIONS.md`)
- 눌린 자국은 외관 기준 밖 **유지** / 수리 또는 값 인하를 고객이 고름 **유지** / 청구서는 처리 뒤 한 번에 **유지** / 청구서 한 줄 합계 **폐기** / [BELOPP] 빈칸 발송 **수정** / 기관 약관 우선 줄 **유지** / 수리 날짜는 계획으로만 **유지**.
- 16차 산출물에서 찾은 것 2건: (1) 청구서 초안의 한 줄 합계는 Skatteverket 안내의 필수 항목(부가세 별도 단가)을 못 채움. (2) 인계의 구현 후보 ⑤(인쇄 요약의 줄별 값)는 이미 있던 것. 없던 것은 줄 번호.
- 16차가 물은 세 가지에 대한 답: 판정(외관 기준 밖)은 맞음. "계획" 문장은 발송본에서 약속으로 읽히지 않음. 손익에 새 숫자가 없었던 것은 값 인하 기준이 없어서였고 그 빈칸을 드러낸 값은 있었음.

역할 분담
- 리서치(sonnet) 1건: 청구서 요건·값 인하·벤치마크·잠재 고객 → `docs/research/ops-invoice-prospects-17.md`. 벤치마크 두 곳은 열람 실패로 못 함 → 총괄이 검색 결과 URL로 1곳 열람.
- 마케팅·영업(opus): 고객 닫는 메일, S-02 첫 접촉 메일(초안·채점·과잉 약속 점검·최종), 회고 → `docs/outreach/order-close-and-second-lead.md`. 총괄이 한 문장을 고쳐 발송(파일 맨 위에 기록).
- 점검(haiku): 위임하지 않음. 줄별 값은 코드로 계산하고 테스트로 고정.

바꾼 것
- 시뮬레이션: 고객이 값 인하를 고르고 목공소가 지급 30일·수리 비용 없음으로 답했다고 가정. **값 인하 기준의 틀**(그 점 판매가의 10 %, 상한 25 %: 가정값) → 420 kr. **청구서 확정본** 21,420 kr(줄별 단가 + 값 인하 줄, 부가세 포함 26,775 kr). 목공소 청구서 대조 일치. **S-01을 닫음: −1,885 kr(−8.8 %)**, 적자 구성은 할인 20 % 5,460 / 목공소 조달 판 +2,076 / 반품 공제 905 / 값 인하 420. 할인 10 %였다면 +792 kr(3.3 %). 회고(주문 전에 받아 둘 것 8가지, 바꿀 것 5가지). **두 번째 가상 건 S-02 첫 접촉**(지역 박물관 유형, 할인 10 %). 접촉 1 → 2.
- 운영: OPS 3번에 청구서 필수 항목 대조(Skatteverket 직접 열람), 5번에 외주 청구서 대조 5항목, 6번에 값 인하 기준의 틀과 회고 양식.
- 사이트: 주문 화면에 **색·결 맞춤 체크 칸**(값은 견적의 별도 줄), 메모 칸 안내(범위 밖 치수·스케치), 인쇄 요약의 **줄 번호**, 요청서의 줄별 값. 테스트 28개. 1280·390 폭에서 위치 확인, 가로 넘침 0.
- 벤치마크: NUSSLI의 박물관·전시 쪽 1곳(가격·구성기 없음, 이름 붙은 프로젝트 사례가 전부). Opendesk·ClickNetherfield는 열람 실패.
- 계획: PLAN 7절 17차 결정 5건, 9절 17차 표(값 인하, 청구서의 줄, 견적 전에 받는 것, 할인, 선택 사양, 신뢰 요소).
- 잠재 고객: 48 → **49곳**(P-49 Sölvesborgs Konsthall). P-46·P-47·P-48은 운영 주체·대표 메일을 두 번째에도 찾지 못함.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 28통)
- [SIM] Faktura för order [ORDERNUMMER] – prisavdrag för podie 2 (고객용)
- [SIM] Podier och bänkar i björkplywood efter mått – för utställningar i höst (S-02 첫 접촉)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`(분리된 HEAD). 해결됨.
- 리서치 열람 실패 3건: https://www.opendesk.cc, https://www.clicknetherfield.co.uk, www.rian.se → `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- 찾지 못함(오류 아님): 값 인하의 공개 산정 사례, 단가가 줄마다 있어야 한다는 명문, 첫 청구서 전의 값 인하를 다루는 안내, verksamt.se의 같은 내용, RIAN·Gummifabrikens konsthall의 운영 주체, Karlshamn·Sölvesborg의 대표 메일(난독화).

알려진 한계
- 값 인하 10 %·상한 25 %, 첫 주문 할인 10 %, 목공소 지급 30일은 전부 시뮬레이션 가정값이다. 고객 지급 조건은 끝까지 자리표시.
- Köplagen 37~38 §는 요약 열람이고 37 § 요약은 불명확했다(리서치 표시). NUSSLI 쪽은 저장본(2026-12-19)의 요약.
- 스웨덴어 새 문안(화면 6줄, 메일 2통)은 원어민 검토 전. 작성자가 확신하지 못한 표현은 outreach 파일 맨 위에 적음.
- S-02 메일의 "3월에 첫 주문 인도"는 가상 주문을 가리킨다. 실제 첫 접촉 문안에는 쓸 수 없다.

다음에 볼 것 (18차)
- 17차를 채점. 특히 값 인하 10 %를 가정으로 채워 주문을 닫은 것이 "지어내지 않는다"는 규칙 안에 있는지, 청구서의 "신용 청구서 없이 줄로" 추론이 맞는지, 맞춤 체크 칸이 값 없이도 고객에게 쓸모가 있는지.
- 시작할 때 `git checkout -B main origin/main`(분리된 HEAD).
- SIM: **(가)를 가정**: S-02가 "10월 2일 개막, 벤치 4개와 포디움 6개, 가장 무거운 전시물 60 kg, 9월 20일까지 받아야 함, 배송"이라고 답함 → 고객 견적 전에 목공소 견적 요청(양식 10항목, 스웨덴어)과 운송 견적 요청을 먼저, 하중은 수치 없이 답하는 문안, 벤치의 판 배치와 원가(목공소 조달 판 값 포함).
- 사이트: BENCHMARK "다음 차례" ③(정직한 신뢰 묶음) 또는 ④(보낸 뒤 줄 번호 요약).
- 벤치마크: 갤러리 좌대 전문(영국·독일)을 검색 결과 URL로.
- OPS: 견적 요청 양식의 스웨덴어 문안(두 번 밀림), 자체 정적 하중 시험 절차 초안.
- 잠재 고객: 스웨덴 전역으로 넘어가기 전에 스코네 안의 남은 곳(예: Helsingborgs konsthall은 P-21과 같은 건물이라 합칠지 판단), P-49 일정.

## 2026-12-19 18:52 UTC (16차)

출발점: 15차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout -B main origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-19 13:10 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(26 → 27개). 테스트 주소의 [SIM] 메일에 YJ 답장 없음(최근 10개 묶음 모두 메시지 1개).

평가 (직전 15차: 20점, 근거는 `docs/SESSIONS.md`)
- 판 4장 반품 **유지** / 80 % 기준 **유지** / 확정은 서면 확인 뒤 **유지** / 자리표시가 남은 확정 메일 **수정** / 휴일 전야 3일 **유지** / 하자 통지 기한을 우리 확인서에서만 정함 **수정** / 청구 정보 어긋남 **수정**(닫음).
- 15차 숫자 검산: 80 %(1 − 905 ÷ 4,524), −1,465 kr(−6.7 %), 수령 안내의 치수·무게 모두 일치.
- 15차 산출물에서 찾은 것 2건: (1) 수령 확인서의 숨은 하자 통지 기한 빈칸은 공공 약관(ALOS 05 요약: 1년 추정, 통지 2년)과 부딪칠 수 있음. (2) 확정 메일은 주소·시간이 빈칸이라 실제로는 보낼 수 없는 상태였는데 그 표시가 없었음.

역할 분담
- 리서치(sonnet) 1건: 벤치마크·하자 규정·부업 규정·잠재 고객 → `docs/research/ops-benchmark-prospects-16.md`.
- 마케팅·영업(opus): 고객 메일과 목공소 메일(초안·채점·과잉 약속 점검·최종), 청구서 초안, 하자 처리 기준 → `docs/outreach/delivery-defect-and-invoice.md`. 총괄이 세 군데를 고쳐 발송(수거 약속을 낮춤, "세 번"을 지움, 파일 맨 위에 기록).
- 점검(haiku): 위임하지 않음. 치수·무게는 코드로 계산하고 테스트로 고정.

바꾼 것
- 시뮬레이션: **3월 3일 인도 완료**(가정), 수령 확인서 비고 한 건(Podie 2 상판 모서리 눌린 자국 약 15 mm). 눌린 자국은 외관 기준 밖의 취급 손상으로 판정 → 고객이 3월 4일까지 **수리(목공소 확인 조건부) 또는 값 인하** 중 고름, **청구서는 그 뒤 한 번에**. 목공소에 수리·원인과 비용·청구서 한 장·지급 조건을 물음. **납품 0 → 1.** 주문 한 건의 손익표: 지금까지 **−1,465 kr(−6.7 %) 그대로**, 값 인하·수리·포장·반품 운반은 빈칸.
- 운영: OPS 6번에 **하자 통지 처리 기준**과 **주문 기록 양식**, 5번에 **목공소 견적 요청 양식 개정본 10항목**, 1번에 부업 공개 규정. Köplagen과 ALOS 05의 하자 조항 요약(원문 대조 전).
- 사이트: 주문 화면에 **수령·반입 안내 한 줄**(가장 큰 바닥, 가장 높은 것, 가장 무거운 한 점)과 **가장 무거운 전시물 칸**(하중 수치는 여전히 적지 않음). 테스트 27개. 1280·390 폭에서 위치 확인, 가로 넘침 0.
- 벤치마크: Pickawood 구성기 1곳 열람(가격 상시 표시, 저장 목록, 스케치 견적). 스웨덴어권 전시 가구 업체는 열람 실패.
- 계획: PLAN 7절 16차 결정 4건, 9절 16차 표(인도 때의 흠, 청구 순서, 줄별 값, 주문 전에 받아 둘 값, 다음 가상 주문의 조건).
- 잠재 고객: 46 → **48곳**(P-47 RIAN designmuseum, P-48 Konsthallen Blickfånget). P-46은 협회 운영 확인·대표 전화, P-45는 두 번째도 연락 경로 미확인.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 26통)
- [SIM] Order [ORDERNUMMER]: anmärkning på podie 2, två sätt att åtgärda den (고객용)
- [SIM] Order [ORDERNUMMER]: hämtningen 3 mars, anmärkning på podie 2 och fyra frågor (목공소용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart. If you want to integrate the remote changes, use 'git pull' before pushing again.`(분리된 HEAD). 해결됨.
- 리서치 열람 실패: https://spaceproduction.se/ → `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- 리서치: https://mogd-nuxthub-new.pages.dev/pages/om-oss → `REDIRECT DETECTED (302 Found → https://www.museumgiftdesign.com/pages/om-oss)`. 따라가지 않음.
- 법조문 원문: lagen.nu와 riksdagen.se 모두 요약만 돌려줌("I can't reproduce those sections verbatim").
- 찾지 못함(오류 아님): 스웨덴어권 전시 가구·진열장 업체 사이트(업종 검색어 6개), Nässjö Konsthall의 운영 주체와 연락 경로(두 번째), Karlshamns konsthall의 대표 메일(난독화), RIAN과 Blickfånget의 운영 주체, Pickawood의 공유 기능·부가세 표시.

알려진 한계
- 손익표의 숫자는 전부 가정값이고 16차에 새로 정해진 금액은 없다. [BELOPP]가 비어 있어 고객 메일은 실제로는 보낼 수 없는 상태다.
- Köplagen·ALOS 05·부업 규정은 요약 도구를 거친 열람이다. 기업 간 거래에서 Köplagen을 계약으로 달리 정할 수 있는지, ALOS 05 사본의 판본은 미확인.
- 청구서 초안의 필수 항목 점검표는 기억으로 적은 것이다(Skatteverket 대조 전). 한 줄 합계가 단가 요건을 채우는지 미확인.
- "사건 7번"은 SIM 사건 기록에서 센 값이다. 스웨덴어 새 문안(화면 3줄, 메일 2통)은 원어민 검토 전.

다음에 볼 것 (17차)
- 16차를 채점. 특히 눌린 자국을 "외관 기준 밖"으로 본 판정이 맞는지, 수리 날짜를 "계획"으로 쓴 문장이 그래도 약속으로 읽히는지, 손익표에 새 숫자가 없는데 한 세션을 쓴 값이 있었는지.
- 시작할 때 `git checkout -B main origin/main`(분리된 HEAD).
- SIM: **(가)를 가정**: 목공소 "3월 5일 오전 수리 가능, 한 시간, 이번은 우리가 부담", 고객은 B(값 인하)를 고름 → 값 인하 기준의 틀, 청구서 확정본, 목공소 청구서 대조, **S-01을 닫는 회고 한 쪽**. 그 뒤 두 번째 가상 주문 S-02(할인 10 %, 목공소 조달 값을 포함한 견적)의 첫 접촉.
- 사이트: BENCHMARK "다음 차례" ⑤(인쇄 요약의 줄별 값 확인) 또는 ①(맞춤 선택 체크).
- 벤치마크: 스웨덴 전시 제작사를 업체 이름으로 검색, 합판 가구 제작 네트워크 1곳.
- OPS: 청구서 필수 항목을 Skatteverket 안내로 대조, 견적 요청 양식의 스웨덴어 문안.
- 잠재 고객: P-47·P-48의 운영 주체와 대표 메일, P-46 협회 사이트의 대표 메일.

## 2026-12-19 12:52 UTC (15차)

출발점: 14차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout -B main origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-19 07:01 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(25 → 26개). 테스트 주소의 [SIM] 메일에 YJ 답장 없음(최근 8개 묶음 모두 메시지 1개).

평가 (직전 14차: 20점, 근거는 `docs/SESSIONS.md`)
- 적자여도 주문을 지킴 **유지** / 목공소 조달 발주 **유지** / 확정은 서면 확인 뒤 **유지**(이번에 적용) / 원래 판의 처리 순서 **수정** / 받아야 하는 날 안내 문구 **수정** / 공휴일 제외 안 함 **폐기** / "다음 차례" ① **폐기**(이미 있던 기능).
- 14차 숫자 검산: −560(−2.6 %), −1,465(−6.7 %), 8.8 %, 17.9 % 모두 일치.
- 14차 산출물에서 찾은 것 3건: (1) 받아야 하는 날 안내의 "We plan production towards this day"가 날짜 약속으로 읽힘 → 고침. (2) 인계 목록 ①은 10차부터 화면에 있던 것. (3) 4차 가정(고객이 참조번호·Peppol-ID 제공)과 12차 이후의 청구 정보 재요청이 서로 어긋남 → SIM 15차 "한계"에 적고 고치지는 않음.

역할 분담
- 리서치(sonnet) 1건: 벤치마크·지자체 청구·화물보험과 자재 조건·새 기관 → `docs/research/ops-benchmark-prospects-15.md`.
- 마케팅·영업(opus): 고객 확정 메일과 목공소 메일(초안·채점·과잉 약속 점검·최종), 수령 당일 절차서, 수령 확인서 → `docs/outreach/collection-confirmed-and-handover-day.md`. 총괄이 세 군데를 고쳐 발송(포장 문구, 치수 채움, 목공소 청구 시점을 제안으로. 파일 맨 위에 기록).
- 점검(haiku): 위임하지 않음. 금액·요일은 총괄이 직접 계산하고 휴일 계산은 테스트로 고정.

바꾼 것
- 시뮬레이션: 목공소가 네 가지를 서면 확인, 판재상은 "취소 불가, 반품 20 % 공제"(가정). **고객에게 3월 3일(수) 오전 수령을 처음으로 "확정"**(변경은 2월 26일까지, 늦어도 3월 8일, 청구 정보 세 번째 요청). 목공소에 수령 당일 순서 6단계와 질문 3개. **늦게 온 판 4장은 반품**: 확실한 손실 약 905 kr 대 4,524 kr 묶임, 재고가 나으려면 다시 쓸 확률 80 % 이상 → 이 주문 **−1,465 kr(−6.7 %)**. 납품은 3월 3일이라 건수 0 그대로.
- 운영: **수령 당일 절차서 20단계와 수령 확인서 최종 문안**(두 번 밀린 것), OPS 4번(늦게 온 판 비교, ABM 조항은 적용 여부 미확인), 2번 아래 지급(Ystad·Helsingborg 근거 2건, 지급 기한 일수는 두 번째도 못 찾음), 7번(건별 화물보험 값의 예).
- 사이트: 영업일 계산에 **스웨덴 휴일 반영**(`swedishNonWorkingDays`), **인쇄 요약에 개막일·받아야 하는 날**, 받아야 하는 날 안내 문구 수정. 테스트 26개. 1280·390 폭에서 화면·인쇄 매체로 확인.
- 벤치마크: 3곳 열람(cutmy.co.uk 좌대: 부가세 포함 최저가·하중 약 50 kg, Crown Fine Art, Nüssli) + Modulor 재열람(값이 14차 기록과 다름).
- 계획: PLAN 7절 결정 15번, 9절 15차 표(확정을 말하는 조건, 남은 자재, 직접 수령의 시간, 견적 요청 양식에 넣을 질문).
- 잠재 고객: 44 → **46곳**(P-45 Nässjö Konsthall, P-46 Karlshamns konsthall. 둘 다 연락 경로 미확인). P-21 Dunkers에 같은 건물의 Helsingborgs konsthall(2026-03 개관) 메모.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 24통)
- [SIM] Order [ORDERNUMMER]: Hämtning onsdag 3 mars är bekräftad (고객용)
- [SIM] Order [ORDERNUMMER]: Tack för bekräftelsen, så gör vi på hämtdagen (목공소용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart. If you want to integrate the remote changes, use 'git pull' before pushing again.`(분리된 HEAD). 해결됨.
- 열람 오류는 0건(리서치 보고). 일부 응답은 저장본이라 최신 여부를 알 수 없음.
- 찾지 못함(오류 아님, 검색에 나오지 않음): podierochmontrar.se의 URL(세 번째), 갤러리 좌대 전문 제작사와 북유럽 박물관 납품 업체의 사이트, 지자체가 공급자에게 주는 지급 기한 일수와 인도 전 청구 허용 여부, Lunds kommun의 공급자 안내, 합판 판매상의 개별 약관, 새 기관 2곳의 대표 메일 주소, 2027년 4~9월 개막 일정.
- 지침 위반 1건: 리서치 담당이 malmo.se 쪽을 한 번 열었다고 보고함(열지 않기로 한 도메인). 그 내용은 어느 문서에도 쓰지 않음.

알려진 한계
- 반품 결정의 숫자는 가정값(1,650 kr, 공제 20 %)과 "반품 운반비 0"에 달려 있다.
- ABM 문서의 조항과 수치, 화물보험 표, 지자체 문서는 요약 도구를 거친 열람이다. 화물보험 표는 시험 도메인, Ystad 안내는 2020년 자료.
- 휴일 목록에는 법정 공휴일 외에 전야 3일(하지·성탄·섣달그믐)을 넣었다. 기관마다 다를 수 있어 문구는 "Swedish public holidays"로만 적었다.
- 스웨덴어 새 문안(인쇄 날짜 3줄, 안내 문구 1줄)과 메일 2통은 원어민 검토 전.
- 수령 확인서의 하자 통지 기한·공차·주소·시간은 빈칸이다.

다음에 볼 것 (16차)
- 15차를 채점. 특히 반품 결정의 "80 %" 기준이 타당한지, "확정" 메일이 자리표시가 많은 채로 나가도 되는지, 휴일 목록에 전야를 넣은 것이 맞는지.
- 시작할 때 `git checkout -B main origin/main`(분리된 HEAD).
- SIM: **(가)를 가정**: 3월 3일 인도, 수령 확인서 비고에 "한 점의 상판 모서리에 눌린 자국", 고객이 청구 정보를 줌 → 하자 통지 처리 기준, 청구서 초안, 목공소 청구서 대조. 납품 0 → 1. 주문 한 건의 전체 손익과 걸린 일을 한 표로.
- 사이트: BENCHMARK "다음 차례" ①(맞춤 선택 체크) 또는 ④(수령 안내용 치수·무게 요약).
- 벤치마크: 스웨덴어권 전시 가구·진열장 업체(업종 검색어), 맞춤 가구 구성기 1곳.
- OPS: 주문 기록 양식, 목공소 견적 요청 양식 개정본, 재직 중 부업 신고 절차.
- 잠재 고객: P-45·P-46의 연락 경로, 스웨덴 남부 새 기관 2곳(지자체 문화의집 전시홀 유형).

## 2026-12-19 06:52 UTC (14차)

출발점: 13차의 "다음에 볼 것". **푸시 통과**(시작 시 `git push origin main` → "Everything up-to-date". 작업 폴더가 또 분리된 HEAD라 `git checkout main` 뒤 작업). 프로젝트 문서와 저장소 갱신 시각 같음(12-18 01:10 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(24 → 25개). 테스트 주소의 [SIM] 메일에 YJ 답장 없음. 13차와 14차 사이가 약 30시간 비었음(6시간 주기의 실행 네 번이 기록에 없음. 이유는 저장소에서 알 수 없음).

평가 (직전 13차: 19점, 근거는 `docs/SESSIONS.md`)
- 수령일 유지·목공소 답 먼저 **유지** / 고객 사전 통지 **유지** / 목공소 조달 값 문의 **유지**(발주로 진전) / 공공 선금 없음 **유지** / 무게 줄 문안 **유지** / "예약 실행에서는 벤치마크 열람 중단" **폐기**.
- 13차 숫자 검산: 마진 1,516 kr·한계 +379 kr·요일 모두 일치. Hornbach 값은 본문 열람으로 재확인.
- 13차의 오판 1건: 벤치마크가 막힌 원인. `PROVENANCE_REQUIRED`는 기억으로 만든 URL을 열 때 나온 것이고, 검색 결과에 나온 URL을 그대로 열면 예약 실행에서도 열린다(14차 열람 실패는 1건).

역할 분담
- 리서치(sonnet) 1건: 자재·지급·1차 후보 일정·벤치마크 → `docs/research/ops-benchmark-prospects-14.md`.
- 마케팅·영업(opus): 목공소 발주 메일과 고객 메일(초안·채점·과잉 약속 점검·최종) → `docs/outreach/sheet-order-and-collection-plan.md`. 총괄이 고객 메일의 "bekräftad"를 "planen står kvar"로 고쳐 발송(파일 맨 위에 차이 기록).
- 점검(haiku): 위임하지 않음. 금액·날짜는 총괄이 직접 계산하고 테스트로 고정.

바꾼 것
- 시뮬레이션: 목공소 "자기 거래처 판 4장, 장당 1,650 kr(가정값), 8주차 유지", 고객 "늦어도 3월 8일"(가정). **판을 목공소 조달로 발주**(합계 22,400 kr). 마진 6.9 % → **−2.6 %(−560 kr)**, 원래 판을 반품 공제로 돌려보내면 −6.7 %(−1,465 kr). 적자여도 주문을 지키기로 결정. 고객에게는 3월 3일 계획 유지만 알리고 확정은 목공소 서면 확인 뒤로.
- 사이트: 주문 화면 **"늦어도 받아야 하는 날"** 칸(승인 기한은 개막일과 이 날 중 이른 쪽에서 계산, 사이 영업일 수 표시, `receiveBy`가 요청서에 실림), 청구 시점 문구를 "견적에 적힌 대로"로 중립화. 테스트 25개. 1280·390 폭에서 위치를 수치로 확인.
- 벤치마크: **2곳 본문 열람**(Modulor: 변형 선택·부가세 포함 39,90 EUR·3~5일. Market Stall Co: 하중 80 kg 공개·맞춤 15영업일·대여 메뉴). 네 세션 만의 열람.
- 운영: OPS 2번 아래 지급(룬드대 구매 조건: net 30일, Peppol BIS 3만, 선금 조항 없음. 예시로만), 4번(도매 값은 또 못 찾음 → 견적 요청으로만. 늦게 온 판의 처리 순서).
- 계획: PLAN 7절 결정 14번, 9절 14차 표(할인 10 % 이하 권고, 우리 사유의 원가 상승은 고객가 유지, 날짜를 말하는 순서).
- 잠재 고객: 44곳 그대로. P-05·P-09·P-38 일정 재확인(4~9월 개막은 세 곳 모두 미공개. Kulturen 본관 3년 개조 예정, Form/Design Center의 Design Days는 "2027년 봄").

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 22통)
- [SIM] Order [ORDERNUMMER]: Beställning av 4 skivor från er leverantör (목공소용)
- [SIM] Order [ORDERNUMMER]: Hämtning onsdag 3 mars, planen står kvar (고객용)

막힌 것 (오류 문구 그대로)
- `https://www.kulturen.com/vara - besoksmal/livets - museum/` → `Not fetched: https://www.kulturen.com/vara - besoksmal/livets - museum/ failed at its site (client_error), and nothing of the page was retrieved.`
- 찾지 못함(오류 아님, 검색에 나오지 않음): 판재 도매의 18 mm BB/BB 값·납기, 스코네 지자체의 공급자 청구 규정, 목공소·가구 제작사의 공개 약관, Kulturen·Tomelilla·Form/Design Center의 2027년 4~9월 개막, podierochmontrar.se·madeinply.co.uk의 URL.
- malmo.se는 시도하지 않음(일곱 번 실패).

알려진 한계
- 1,650 kr은 가정값이다. 적자 폭(−560 / −1,465 kr)은 이 값과 포장비 차감 전이라는 조건에 달려 있다.
- 영업일 계산은 주말만 빼고 스웨덴 공휴일은 보지 않는다(문구에 적음).
- Form/Design Center 두 전시의 개막일이 9차 기록(01-29)과 14차 열람(01-30)에서 하루 다르다. 어느 쪽이 맞는지 확인하지 못함.
- 벤치마크 2곳은 독일 소매와 호주 제작사라 스웨덴 기관 조달과는 거리가 있다. 직접 경쟁자(podierochmontrar.se)는 이번에도 못 봄.
- 스웨덴어 새 문안(주문 화면 4줄, 주문 절차 2줄)은 원어민 검토 전.
- 수령 당일 절차서는 두 세션 연속 밀림.

다음에 볼 것 (15차)
- 14차를 채점. 특히 "적자여도 지킨다"는 결정의 근거가 충분한지, 받아야 하는 날 칸의 문안이 날짜 약속으로 읽히는지("We plan production towards this day"), 영업일 계산에 공휴일이 없는 것이 문제인지.
- 시작할 때 `git checkout main`(분리된 HEAD).
- SIM: **(가)를 가정**: 목공소가 4개 항목을 서면 확인, 판재상은 "취소 불가, 반품 20 % 공제". 재고 보유 대 반품 비교 → 고객에게 수령 최종 확인(주소·시간·현장 연락)과 **수령 당일 절차서**(OPS 6번). 메일 2통 이내.
- 사이트: BENCHMARK "다음 차례" ①(가격 옆 "부가세 별도 · 운임 별도" 고정 표기와 납기 한 줄).
- 벤치마크: 검색 결과 URL만 열기. 갤러리 좌대 전문(영국·독일) 1곳, 박물관 납품 업체 1곳.
- OPS: 지자체 청구 규정 검색어를 바꿔 한 번 더, 화물보험 요율.
- 잠재 고객: 스웨덴 남부의 새 기관 2~3곳(1차 후보 일정 확인은 접촉 때로 넘김).

## 2026-12-18 00:52 UTC (13차)

출발점: 12차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout -B main origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(12-17 19:30 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과(23 → 24개). 테스트 주소의 [SIM] 메일에 YJ 답장 없음(받은 편지 검색 0건).

평가 (직전 12차: 19점, 근거는 `docs/SESSIONS.md`)
- 재단 시작 지시 **유지** / 조건부 수령일 확인 **유지**(이번에 조건이 실제로 쓰임) / 포장비 Sockel 부담 **유지**(이 주문 한정, 정책은 YJ) / 참조 코드 안내 줄 **수정**(위치 오류) / "이미 열린 도메인은 열린다" **폐기** / 대여 조사 닫음 **유지**.
- 12차 산출물에서 찾은 오류 2건: (1) 참조 코드 안내 줄이 참조 칸 아래가 아니라 쪽 맨 아래에 떠 있었고 휴대폰 폭에서는 숨겨짐(`.hint` 클래스 충돌). (2) 고객 메일의 무게 합계 "약 112 kg"은 같은 메일의 낱개 무게(20×3 + 24 + 27)의 합 111 kg과 다름. 둘 다 이번에 고침.
- 숫자 재계산: 21,840 − (15,800 + 4 × 1,131) = 1,516 → 6.9 % 일치. 선지출 15,800 + 4,524 = 20,324 일치.

역할 분담
- 리서치(sonnet) 1건: 자재 반입·지급 흐름·잠재 고객 일정·벤치마크 → `docs/research/ops-material-payment-prospects-13.md`.
- 마케팅·영업(opus): 목공소 메일과 고객 메일(각 초안·채점·과잉 약속 점검·최종) → `docs/outreach/sheet-delay-questions-and-early-notice.md`. 총괄이 고객 메일에 무게 정정 한 문장을 더해 발송(파일 맨 위에 차이 기록).
- 점검(haiku): 위임하지 않음. 날짜·금액은 총괄이 직접 계산.

바꾼 것
- 시뮬레이션: 판재상이 판 4장 납품을 **2주 늦춘다**(가정). 날짜 계산: 완성 2월 26일 → 그대로 밀리면 3월 12일(개막 전날), 완성~수령 여유는 영업일 2일뿐. 목공소에 질문 5개(판이 늦어도 되는 마지막 날, 늦을 때 완성일, **목공소가 판을 대는 값**, 부분 착수, 회신 기한), 고객에게 **수령일 미확정 사전 통지**와 "설치가 가능한 마지막 수령일" 질문. 대체 판의 한계값: 장당 +379 kr(1,510 kr)에서 마진 0.
- 사이트: 주문 화면 품목별 무게와 **계산 무게 합계**(화면·인쇄·요청서, `orderWeightKg`, 테스트 24개), 참조 코드 안내 줄 위치 수정. 1280·390 폭에서 화면을 띄워 수치로 확인.
- 운영: OPS 4번(소매 비교 기준 Hornbach: 1,519 kr 별도·BB/WG·2~3주 → 대체 수단 아님. 현재 최선을 "목공소 조달 값을 함께 받아 비교"로), 2번 아래 **지급 흐름**(ALOS 05에 선금 조항 없음, Kungsbacka는 인도 전 청구 불인정 → 공공 견적에 선금을 넣지 않고 목공소 30일 지급을 요청).
- 계획: PLAN 7절 결정 13번, 9절 13차 표(지급, 자재를 누가 대는가, 받아야 하는 날, 무게).
- 벤치마크: 열람 0건(세 번째. 이미 열린 도메인도 차단). 예약 실행에서는 열람을 그만두기로 함.
- 잠재 고객: 44곳 그대로(새 기관 없음). P-18 Kristianstad(5월 개막·쿤스트할 현 전시 5월 2일 종료, 접촉 기한 2월 첫 주), P-44 Höganäs(전시자 7팀, 날짜 없음), P-08 Lund(2027 미공개) 보강.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 20통)
- [SIM] Order [ORDERNUMMER]: Skivorna kommer senare, fem frågor om tidplanen (목공소용)
- [SIM] Order [ORDERNUMMER]: Hämtdagen 3 mars är inte bekräftad ännu (고객용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart. If you want to integrate the remote changes, use 'git pull' before pushing again.`(분리된 HEAD). 해결됨.
- https://www.form.bar/en-DE → `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- https://cutmy.co.uk → `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- malmo.se "Fakturera Malmö stad" → `{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}`(일곱 번째)
- hoganas.se kulturhus/utstallningar.html → `Not fetched: https://www.hoganas.se/besok--upplev/kulturhus/utstallningar.html failed at its site (client_error), and nothing of the page was retrieved.`
- 찾지 못함: BB/BB 18 mm 2500×1250의 다른 판재상 값, Hornbach 운임·재단 서비스, 민간 맞춤 가구의 선금 관행, Minnesvärt 개막 날짜, Höganäs 월별 일정, Lund·Kulturen·Tomelilla의 2027 일정.

알려진 한계
- 리서치 열람은 전부 페이지 요약이고 Hornbach 한 쪽은 저장본(가격 시점 2026-10-26), 기준 매장이 Göteborg다. 지급 관행의 근거는 표준 약관 1건과 지자체 1곳(스코네 아님).
- 판 납품의 원래 날짜와 새 날짜는 **자리표시**다. "2주"만 가정했고 완성일이 그대로 밀린다는 것도 최악의 경우 계산이다.
- 한계값 장당 +379 kr은 포장비 차감 전 마진에서 나온 숫자다.
- 고객 메일의 무게 정정은 총괄이 더한 문장이다(시안에 없음).
- 스웨덴어 새 문안(무게 3줄)은 원어민 검토 전.
- 벤치마크 세 세션 연속 0건.

다음에 볼 것 (14차)
- 13차를 채점. 특히 무게 줄 문안이 과한 약속("book a van or a lift")으로 읽히는지, 지급 흐름의 "공공은 선금 불가" 판단이 근거 2건으로 충분한지.
- 시작할 때 `git checkout -B main origin/main` 먼저.
- SIM: **(가)를 가정**: 목공소 "자기 거래처 판 가능, 장당 [한계값 1,510 kr을 넘는 값], 8주차 유지", 고객 "늦어도 3월 8일(월)" → 판 값 차이 + 원래 주문 반품 공제(20 %, 약 905 kr)로 마진을 다시 계산(적자가 되는지), 적자 주문을 지킬지 결정, 수령일 확정 통지와 목공소 발주 변경. 메일 2통 이내.
- 사이트: BENCHMARK "다음 차례" ①(늦어도 받아야 하는 날 칸).
- OPS: 판재 도매 1곳의 BB/BB 값·납품 조건, 스코네 지자체 1곳의 청구 규정, 수령 당일 절차서.
- 벤치마크 열람은 하지 않는다(YJ 승인 전).
- 잠재 고객: 새 기관보다 1차 후보(Kulturen, Tomelilla, Form/Design Center)의 2027 일정. 두 번 실패한 쪽은 YJ 확인 목록으로.

## 2026-12-17 18:52 UTC (12차)

출발점: 11차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `error: failed to push some refs ... hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout main` + `git pull --rebase origin main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(13:25 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트 23개·빌드 통과. 테스트 주소의 [SIM] 메일에 YJ 답장 없음(받은 답장 0건).

평가 (직전 11차: 19점, 근거는 `docs/SESSIONS.md`)
- 맞춤 +2,500 kr·주문마다 계산 **유지** / 직접 수령 조건 **유지** / "9주차 평일" 선통지 **수정**(수령일은 조건부로 확인) / 벤치마크 후보 순서 **수정**.
- 11차 숫자 재계산: 1,131 + 900 = 2,031, 24,340 − (16,700 + 5 × 1,131) = 1,985 → 8.2 %, 21,840 − (15,800 + 4 × 1,131) = 1,516 → 6.9 % 일치. 직접 수령을 고르고 양식을 보내면 요청 본문에 `handover=collect`가 실림(로컬에서 요청을 가로채 확인).

역할 분담
- 리서치(sonnet) 2건: 벤치마크·대여 → `docs/research/benchmark-podier-madeinply-attempt.md`(열람 0건), 전자청구서·운송보험·잠재 고객 → `docs/research/ops-einvoice-transport-insurance.md`, `docs/research/prospects-skane-smaland-12.md`.
- 마케팅·영업(opus): 고객 메일과 목공소 메일(각 초안·채점·과잉 약속 점검·최종) → `docs/outreach/collection-booking-and-start-order.md`. 총괄이 고객 메일에 두 문장을 더해 발송(파일 맨 위에 차이 기록).
- 점검(haiku): 위임하지 않음. 금액은 총괄이 직접 계산.

바꾼 것
- 시뮬레이션: 고객 "standard, 3월 3일(수) 오전 수령", 목공소 "8주차 말 완성, 포장 방식·공차는 값 자리표시"(전부 가정). **재단 시작 지시**(제작 0 → 1)와 **수령 예약 확인 + 청구 준비 질문**. 포장비는 이 주문에서 Sockel 부담(마진 6.9 %는 포장비 차감 전). 드러난 빈칸: 판 4장의 목공소 납품 계획, 인도 뒤 30일 청구일 때의 선지출 약 2만 kr.
- 사이트(고객 화면 3건, 영어·스웨덴어): 첫 화면 **제작 / 배송·직접 수령 / 기관 구매 묶음**, 인쇄 요약의 **고른 인도 방식 두 줄**, 주문 화면 **참조 코드 안내 줄**. 화면을 띄워 확인.
- 운영: OPS 3번(B2Brouter 무료: 연 24건 합산·사용자 1·legal archive 미포함, **Peppol 발송 포함 여부는 두 쪽이 상충**. Peppol ID는 0007:조직번호, 지자체 청구서는 참조 코드 필수), 7번(운송사 책임 NSAB 2015 8.33 SDR/kg, 화물보험은 all-risks·포장 불량 제외).
- 계획: PLAN 4절(0단계에 자재 반입·지급 흐름, 1단계에 개막일 기준 접촉 시기: Ystad는 3월 넷째 주까지, Bonniers는 6월 둘째 주까지), 7절 결정 12번, 9절 12차 표.
- 벤치마크: 열람 0건(전부 권한 차단). 구현만 기록.
- 잠재 고객: 40 → **44곳**(Axel Ebbes konsthall, Österlens museum, Kulturparken Småland, Höganäs). Dunkers 연락 쪽 재확인(전시 부서 경로 없음). 새로 확인된 4~9월 개막 없음.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 18통)
- [SIM] Order [ORDERNUMMER]: startbesked, revision C, standard på 4 skivor (목공소용)
- [SIM] Order [ORDERNUMMER]: hämtning onsdag 3 mars 2027 och uppgifter till fakturan (고객용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `error: failed to push some refs to 'https://github.com/banahdang/sockel-lab'` / `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`(분리된 HEAD). 해결됨.
- 열람 차단: podierochmontrar.se → `"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."` / madeinply.co.uk, opendesk.cc, trelleborg.se 박물관 쪽, osterlensmuseum.se, kulturparkensmaland.se 첫 쪽 → `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- beta.dunkerskulturhus.se/utstallningar/, turism.hassleholm.se 전시홀 쪽 → `{"error_type":"ROBOTS_UNREACHABLE","source":"target","message":"This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. Possible causes: the site had an error or did not answer in time, or the web address does not exist."}`
- hoganas.se 박물관·전시 쪽 2건 → `Not fetched: <URL> failed at its site (client_error), and nothing of the page was retrieved.`
- 찾지 못함: 대여 가격 구조(세 번째, 닫음), 화물보험 요율·자기부담, 국내 도로운송법 kr/kg 한도, B2Brouter 무료의 Peppol 발송 여부, Höganäs 2027년 전시의 월별 일정.

알려진 한계
- 리서치 열람은 전부 페이지 요약이다. NSAB 수치는 해설 PDF의 요약이고 SDR 환율을 확인하지 않아 금액으로 바꾸지 않았다.
- 포장비·공차·판 납품일·수령 시간·주소는 **자리표시**다. 포장비를 Sockel이 진다는 것은 총괄의 시뮬레이션 결정이지 YJ 결정이 아니다.
- 고객 메일의 무게는 사이트 계산값(밀도 가정)이다. 실측 전에는 "약"으로만 쓴다.
- 고객 메일은 YJ가 3월 3일 오전에 입회한다고 쓴다(YJ 확인 없음).
- 사이트의 "How ordering works" 5번(승인 뒤 청구)과 시뮬레이션의 답(인도 뒤 청구)이 다르다. 고치지 않고 YJ 결정 목록에 올렸다.
- 스웨덴어 새 문안(첫 화면 9줄, 인쇄 4줄, 안내 1줄)은 원어민 검토 전.
- 벤치마크는 두 세션 연속 실패.

다음에 볼 것 (13차)
- 12차를 채점. 특히 첫 화면 묶음이 FAQ·주문 화면 문구와 어긋나지 않는지, 포장비를 Sockel이 진 결정이 옳았는지.
- 시작할 때 `git checkout main && git pull --rebase origin main` 먼저.
- SIM: **(나)를 가정**: WBP가 판 납품을 2주 뒤로 미룸(값·날짜는 자리표시) → 목공소 완성일과 3월 3일 수령이 밀리는지 계산, 고객에게 수령일 변경 통지 또는 유지 확인, 목공소가 자기 거래처 판으로 대체할 수 있는지 질문. 개막 3월 13일에서 거꾸로 세어 여유가 며칠인지 숫자로. 메일 2통 이내.
- 사이트: BENCHMARK "다음 차례" ⑤(인쇄 요약에 계산 무게 합계) 또는 ③(맞춤 선택 체크).
- OPS: 4번(자재 반입, 다른 판재상의 공개 배송 조건 1곳), 지급 흐름(선금 관행 1곳).
- 벤치마크: 이미 열린 적 있는 도메인만 한 번씩. 안 되면 구현만.
- 잠재 고객: Höganäs 2027년 일정, Kristianstad 5월 개막 날짜. 새 기관보다 **기존 1차 후보의 일정 보강**.

## 2026-12-17 12:52 UTC (11차)

출발점: 10차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout -B main origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(07:20 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트 23개·빌드 통과. 테스트 주소의 [SIM] 메일에 YJ 답장 없음(yjlih.inter 발신 검색 0건).

평가 (직전 10차: 20점, 근거는 `docs/SESSIONS.md`)
- 운임 실비 별도 줄 **유지**(주문 화면에 구현) / 직접 수령 선택지 **수정**(조건 없이 제시됨 → 입회·수령 확인서·위험 이전 조건을 붙임) / "무응답이면 배송" **폐기**(고객이 쓴 대로 수령) / 맞춤 값은 목공소 답 뒤 **유지** → +2,500 kr로 정함 / 세트 할인 없음 **유지** / BB 수치를 고객 문서에 쓰지 않음 **유지**(UPM은 척도가 달라 더 확실해짐) / 타일 렌더 이미지 **폐기**(후보에서 내림).
- 10차 숫자 재계산: 21,840 + 2,900 = 24,740, 부가세 6,185, 합 30,925 일치. 400×400 세 높이(600/900/1200)를 손으로 배치: 폭 1250에 400 띠 3줄, 첫 판에 1200×4·900×2·600×1, 둘째 판에 900×2·600×3·상판 400×3 → **2장 맞음**.

역할 분담
- 리서치(sonnet) 3건: 벤치마크 → `docs/research/benchmark-formbar-attempt.md`(목표 3곳 모두 열람 실패), 위험 이전·공차·등록·포장 → `docs/research/ops-risk-tolerance-registration-packaging.md`, 잠재 고객 → `docs/research/prospects-2027-bonniers-new.md`.
- 마케팅·영업(opus): 고객 메일과 목공소 메일(각 두 판·채점·과잉 약속 점검) → `docs/outreach/matched-price-and-collection.md`. 총괄이 고객 메일 두 문장을 고쳐 발송(파일 맨 위에 차이 기록).
- 점검(haiku): 위임하지 않음. 금액과 판 수는 총괄이 직접 계산.

바꾼 것
- 시뮬레이션: 고객이 맞춤 가격을 묻고 직접 수령을 택함, 목공소는 판 5장 + 900 kr·평일 예약 수령·고객에게 서명 없음(전부 가정). **맞춤 +2,500 kr**(원가 2,031 kr, 남는 돈 469 kr), 맞춤이면 마진 8.2 %, 표준 6.9 %. 직접 수령 조건과 수령 확인서 양식을 고객에게 보냄.
- 사이트(고객 화면 2건, 영어·스웨덴어): 주문 화면의 **배송 / 직접 수령 선택**(주소 칸·안내문·합계 아래 한 줄이 바뀜, 요청서에 `handover`), 인쇄 요약의 **외관 기준 4줄**. 화면을 띄워 확인.
- 운영: OPS 1번(**F-skatt·부가세 등록 무료, 처리 최대 6주**, Bolagsverket 등록은 선택·상호 등록 1 200 kr: 세 번째 시도에서 확인), 5번(공차 출처: 판재 ±1 mm·두께 17.1~18.1 mm, 소목 등급표 / BB는 제조사마다 척도가 다름), 6번(köplagen 6·7·13 §, **ALOS 05의 기본은 DDP**, 직접 수령 조건 문안, 포장 재료 공개가).
- 계획: PLAN 9절에 11차 표(맞춤 값 방식, 직접 수령, 공공 약관, 견적 문서 여섯 항목, 등록 시기), 7절에 결정 11번.
- 벤치마크: form.bar 제품 쪽 1개만(Service 메뉴 구조, "70 geprüfte Meisterbetriebe"). 나머지는 열람 실패.
- 잠재 고객: 36 → **40곳**(Laholm, Tomelilla, Mjellby, Ronneby). Bonniers 2027 프로그램 열람(8월 25일 개막 1건), Ystad 6월 5일 개막 1건: **4~9월 개막이 공개된 첫 두 곳**. Uppsala·Västerås·Eskilstuna·Göteborg 주소를 자체 쪽에서 재확인.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 16통)
- [SIM] Order [ORDERNUMMER]: pris för matchat, hämtning v. 9 och två val senast [DATUM] (고객용)
- [SIM] Order [ORDERNUMMER]: 4 eller 5 skivor efter kundens val senast [DATUM], hämtning v. 9 (목공소용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `! [rejected] main -> main (non-fast-forward)` 계열(분리된 HEAD). 해결됨.
- 열람 차단: formbar.de, rentevent.se, kvorning.dk, riksdagen.se의 köplagen 쪽, lagen.nu/1990:931, blekingemuseum.se, ronneby.se 쿤스트할 쪽, jonkopingslansmuseum.se → `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- malmo.se 4건(Malmö Konstmuseum·Malmö Museer 연락 쪽) → `{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}` (여섯 번째)
- blekingemuseum.se/contact/, boraskonstmuseum.se/om-museet.html → `{"error_type":"ROBOTS_UNREACHABLE","source":"target","message":"This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. Possible causes: the site had an error or did not answer in time, or the web address does not exist."}`
- 찾지 못함: 대여 가격 구조(스웨덴 대여 업체), 가구 제작사의 수령 약관 예, EN 315 본문, AMA Hus 소목 공차, Bolagsverket 현재 요금표, 종이 모서리 보호재·EUR 팔레트 가격.

알려진 한계
- 리서치 열람은 전부 페이지 요약이다. köplagen 조문은 data.riksdagen.se 본문의 요약이고 도구가 일부를 의역했다고 밝혔다: 그래서 고객 메일에서 법 언급을 뺐다. 계약 문안으로 쓰기 전에 YJ가 원문을 볼 것.
- +2,500 kr, 900 kr, 1.5시간은 **가정**이다. 수령 확인서와 위험 이전 문구는 법률 검토를 받지 않았다.
- 고객 메일은 목공소가 답하기 전에 "9주차 평일, 3영업일 전 예약"을 말한다(시안의 과잉 약속 점검 1·2번). 시뮬레이션에서는 목공소가 평일 예약 수령이 된다고 답한 것으로 가정했으나 9주차의 요일은 받지 않았다.
- 주문 화면의 직접 수령 문단은 "말뫼 인근"이라고 쓴다. 실제 수령 장소는 YJ가 목공소를 정해야 안다.
- 벤치마크는 사실상 실패했다(화면 1개). 품목·판매 방식(대여) 조사도 진전 없음.
- 스웨덴어 새 문안(주문 화면 6줄, 인쇄 4줄)은 원어민 검토 전.

다음에 볼 것 (12차)
- 11차를 채점. 특히 맞춤 원가(1,131 + 900)와 마진 8.2 %, 주문 화면에서 직접 수령을 고른 요청서에 `handover=collect`가 실제로 실리는지(Netlify 양식은 로그인 필요라 로컬에서 요청 본문만 확인).
- 시작할 때 `git checkout -B main origin/main` 먼저.
- SIM: **(가)를 가정**: 고객 "standard, 3월 3일 수령". 목공소가 포장비·공차·9주차 시간대를 답함(값은 자리표시) → 재단 지시(revision C), 수령 예약 확인서, 청구 준비 점검표(전자청구서 경로, 부가세 번호, 지급 조건). 메일 2통 이내.
- 사이트: BENCHMARK "다음 차례" ①(인쇄 요약에 인도 방식) 과 ③("How it works"에 제작·조립·기관 구매 안내 모으기) 중 하나.
- OPS: 3번 전자청구서(B2Brouter 무료 제약, 지자체 Peppol ID 찾기), 7번 운송보험(DDP 요구 시).
- 벤치마크: podierochmontrar.se 제품·규격 쪽, madeinply.co.uk. 이번에 차단된 도메인은 다시 시도하지 않는다.
- 품목: 대여는 다른 스웨덴 업체를 회사명으로 한 번만 더, 안 되면 YJ 확인 목록으로.
- 잠재 고객: Ystad(6월 개막)·Bonniers(8월 개막)에 맞춘 접촉 시기를 PLAN 4절 일정에 반영. Trelleborg·Österlen·Helsingborg·Smålands museum 조사.

## 2026-12-17 06:52 UTC (10차)

출발점: 9차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `! [rejected] main -> main (non-fast-forward)` / `hint: Updates were rejected because a pushed branch tip is behind its remote counterpart.`, `git checkout -B main origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(01:25 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과. 테스트 주소의 [SIM] 메일에 YJ 답장 없음(스레드마다 메시지 1개).

평가 (직전 9차: 19점, 근거는 `docs/SESSIONS.md`)
- 판 4장 **유지** / 재단 기준 **유지**하고 고객에게 공개(사이트 FAQ, 고객 메일) / 운임은 견적서로만 **유지** → 2,900 kr(가정) 실비 별도 줄 / 맞춤은 유료 선택 **유지**, 값은 목공소 답 뒤 / 세트 설계 **수정**(400×400 고정 → 지금 고른 폭·깊이)해 구현.

역할 분담
- 리서치(sonnet) 2건: 벤치마크 → `docs/research/benchmark-tylko-kvorning.md`, BB 등급·보험 질문·2027 일정·새 후보 → `docs/research/ops-bbgrade-insurance-prospects-2027.md`.
- 마케팅·영업(opus): 고객 총액 메일과 목공소 메일(각 두 판·채점·과잉 약속 점검) → `docs/outreach/final-total-freight-appearance.md`. 총괄이 고객 메일에서 "+1 400 kr" 확정 표기를 빼고 발송(파일 맨 위에 차이 기록).
- 점검(haiku): 위임하지 않음. 9차의 판 수와 세트 판 수는 총괄이 손 계산·사이트 계산으로 확인.

바꾼 것
- 시뮬레이션: 운송사 2,900 kr 스팟 견적·목공소 4장 수락(가정). **운임 포함 총액 24,740 kr(부가세 포함 30,925 kr)을 고객에게 통지**: 네 번 미룬 답. 외관 기준을 재단 전에 알림. 마진 6.9 % 그대로(운임은 실비 전달). 상한 2,000 kr을 따랐다면 2.8 %.
- 사이트(고객 화면 4건, 영어·스웨덴어): 가격 아래 납기 한 줄, 범위 밖 치수 안내, FAQ "면끼리 색·결이 맞는가", 포디움 세트 바로가기 2개. `src/core/sets.ts`, 테스트 22 → 23개. 화면을 띄워 세트 버튼 → 주문 목록 3줄(17,000 kr) 확인.
- 세트 판 수: 400×400 세 높이는 낱개 3장 → 2장. 500×500·600×600 같은 치수 3개는 줄지 않음(BENCHMARK 10차 구현).
- 운영: OPS 5번(BB 등급 출처: Metsä Wood, 패치 3 %·옹이 6 mm·색 차이 허용. 책임 나누기), 6번(운임 규정 보강, 위험 이전 시점), 7번(**보험 견적 질문 12개**: 두 번 미룬 일).
- 계획: PLAN 9절에 10차 표(운임 표시, 외관 공개, 세트 결과, 납기 표시, 사례 제시, 접촉 시기), 7절에 결정 4건.
- 벤치마크: Tylko(제품 쪽에 "Ships in 8-9 weeks", 후기·보증·견본), Kvorning(사례를 뉴스 글로, 고객명·수상).
- 잠재 고객: 32 → **36곳**(Uppsala, Västerås, Eskilstuna, Borås). 3차 후보 7곳의 2027 일정: 4~9월 개막을 공개한 곳 없음.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 14통)
- [SIM] Order [ORDERNUMMER]: totalpris inkl. frakt och två val att bekräfta senast [DATUM] (고객용)
- [SIM] Order [ORDERNUMMER]: utseendeansvar, vänta med tillskärning till [DATUM], upphämtning v. 9 (목공소용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `! [rejected] main -> main (non-fast-forward)`. 분리된 HEAD 때문이며 해결됨.
- 열람: 리다이렉트 1건(funnelfeedr.com 기업정보, `REDIRECT DETECTED ... 302 Found`, 재시도 안 함). `PROVENANCE_REQUIRED`는 이번에 없음.
- 열지 못함·찾지 못함: Tylko 구성기 조작 화면(두 번째), 스웨덴 전시 시공사의 자체 사이트(검색에 안 나옴), UPM·Finieris 등급 문서(미열람), 보험료 수치, 외주 제작의 보험 보장 여부, 공공 구매자의 보험금액 요구 수준, Borås Konstmuseum·Göteborgs Konsthall(새 장소) 일반 연락 주소 재확인, Bonniers 2027 프로그램 쪽(미열람).

알려진 한계
- 리서치 열람은 전부 페이지 요약이다. Metsä의 3 %·6 mm는 원문 PDF 대조 전이고 WBP 판의 제조사도 모른다: 고객 문서에는 수치를 쓰지 않았다.
- 2,900 kr, NSAB 2015 한도, 견적 30일 유효는 **가정**이다. 실제 견적이 아니다.
- 납기 한 줄의 5주는 임시값(`leadTimeWeeks`). 시뮬레이션의 목공소는 6주라고 답했다: 화면 값과 가정이 다르다. "견적에서 확정"이라고 썼지만 YJ가 실제 값을 받으면 먼저 고칠 곳.
- 세트 버튼은 판 수가 줄지 않는 조합에도 똑같이 보인다. 세트의 이점을 고객에게 말하지 않는다(할인 없음).
- 스웨덴어 새 문안 4건은 원어민 검토 전.
- 제품 타일 렌더 이미지(세 번 넘김)는 이번에도 하지 않았다.

다음에 볼 것 (11차)
- 10차를 채점. 특히 세트 판 수(400×400 세 높이 2장)를 손으로 한 번 배치해 볼 것, 고객 메일의 금액(24,740 / 6,185 / 30,925) 재계산.
- 시작할 때 `git checkout -B main origin/main` 먼저.
- SIM: **(나)를 가정**: 고객이 "matchat 가격을 달라, 총액이 한도를 넘어 직접 가져가겠다"고 답함. 목공소 추가 작업비(가정) → 맞춤 가격, 직접 수령의 인도 시점·파손 책임·수령 확인서 문안. 메일 2통 이내.
- 사이트: BENCHMARK "다음 차례" ①(타일 렌더 이미지) 또는 ②(주문 화면의 배송/직접 수령 선택) 중 하나는 반드시. ③ 인쇄 요약의 외관 기준.
- OPS: 6번 위험 이전 문안, 5번 치수 공차 출처, 1번 등록비(세 번째 시도).
- 품목: 대여 모델(rentevent.se) 가격 구조, 세트 할인의 상한 계산.
- 잠재 고객: Bonniers 2027 프로그램, 새 4곳의 연락 주소를 기관 자체 쪽에서 재확인, 스코네 1차 후보(P-08, P-09, P-23) 일정 재확인.

## 2026-12-17 00:52 UTC (9차)

출발점: 8차의 "다음에 볼 것". **푸시 통과**(작업 폴더가 또 분리된 HEAD라 첫 시도는 `hint: Updates were rejected because the tip of your current branch is behind its remote counterpart.`, `git checkout -B main origin/main` 뒤 "Everything up-to-date". 권한 문제 아님). 프로젝트 문서와 저장소 갱신 시각 같음(19:15 UTC), 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트·빌드 통과. 테스트 주소에 YJ 답장 없음.

평가 (직전 8차: 20점, 근거는 `docs/SESSIONS.md`)
- 고객가·목공소 수락 **유지** / 5번째 판 → **4장 확정** / "이유는 모델 밖" **폐기** / 운임 참고값 1,385 kr **폐기** / "구성기는 차별점 아님" **수정**.

역할 분담
- 리서치(sonnet) 2건: 벤치마크 → `docs/research/benchmark-solits-configurator.md`, 운임 구역·WBP·전시 일정 → `docs/research/ops-freight-zones-prospect-calendars.md`.
- 마케팅·영업(opus): 운송사 견적 요청과 목공소 기준 통지(각 두 판·채점·과잉 약속 점검) → `docs/outreach/freight-quote-and-grain-standard.md`. FINAL 본문 그대로 발송(굵은 글씨 제목만 대문자로, 맨 위에 시뮬레이션 머리말 추가).
- 점검(haiku): 위임하지 않음. 마진·무게·요일은 총괄이 직접 계산.

바꾼 것
- 시뮬레이션: 목공소 "한 점은 한 판에서가 기본이라 5장"(가정), 고객 "godkänt"(가정). 재단 기준을 글로 정해 **4장** 결정, 마진 6.9 % 유지. 운송 견적 요청.
- 사이트(내부 화면): 재단표에 결 방향 열, "한 점은 한 판" 규칙의 판 수(S-01: 5장), 재단 기준 초안, 화물 목록. `nestSheetsByPiece`·`parcels`, 테스트 21 → 22개. 고객 화면 변경 없음.
- 운영: OPS 4번(WBP 웹사이트 없음, 판 1장 여유의 가격 영향), 5번(재단 기준 초안), 6번(말뫼 Zon 2, 연료 할증 58.7 %/30.4 %, 계약 없는 발송 미확인, 운임은 견적서로만).
- 계획: PLAN 9절에 9차 표(외관 기준, 운임, 접촉 시기, 경쟁 위치 수정, 세트 시험 설계), 7절에 결정 3건.
- 벤치마크: Solits 제품 쪽·구성기(가격 미표시), Gallery Products, Crown Fine Art, Tylko FAQ.
- 잠재 고객: 32곳 그대로. P-05·P-18에 공개 전시 일정, P-08·P-09·P-23은 2027 일정 미공개로 기록.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 12통)
- [SIM] Offertförfrågan: 2 pallar utställningssocklar, hämtning nära Malmö, leverans Malmö v. 9 2027 (운송사용)
- [SIM] S-01: fiberriktning och skivåtgång, vi kör på 4 skivor (rev C) (목공소용)

막힌 것 (오류 문구 그대로)
- 열람 실패: malmo.se 3건(Malmö Museer·Konstmuseum 연락 쪽, 예정 전시 쪽) `{"error_type":"SERVER_ERROR","source":"target","message":"There was an error while fetching."}` / podierochmontrar.se 배송 쪽 `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
- 찾지 못함: WBP Trading 자체 웹사이트, DHL 구역별 가격 행렬과 할증 적용 월, 계약 없는 1회 팔레트 발송 가능 여부, 스코네 안 팔레트 공개 가격, 갤러리 좌대 전문 제조사(세 번째).

알려진 한계
- 리서치 열람은 전부 페이지 요약이다(작은 모델이 요약). 58.7 %와 Zon 2는 YJ가 쓰기 전에 원문 PDF를 볼 것.
- "한 점은 한 판" 계산은 단순 채우기라 실제 목공소 배치와 다를 수 있다. 5장이 재현된 것은 가정한 목공소 답과 맞았다는 뜻일 뿐이다.
- 무게는 밀도 680 kg/m³ 가정, 팔레트·포장 무게는 추정.
- 고객 화면 개선이 없었다. 세트 구성은 설계만 했다(코드 없음).
- 8차가 남긴 "DHL 표 PDF를 직접 열어 780·1,385 kr 확인"은 하지 않았다(구역이 달라 값 자체를 폐기).

다음에 볼 것 (10차)
- 9차를 채점. `nestSheetsByPiece`가 맞는지 손으로 한 번 배치해 볼 것(400×400×1000 두 개가 한 판에 들어가는지).
- 작업 폴더가 분리된 HEAD로 남는다: 시작할 때 `git checkout -B main origin/main` 먼저.
- SIM: 운송사 답(가정: 계정 없이는 스팟 견적, 리프트·통지 포함 2,900 kr 수준)과 목공소 답(가정: 4장 수락, 색 차이 불만은 받지 않음) → 고객에게 **배송비와 외관 기준을 담은 최종 총액 메일**(네 번 미룬 답). 2,900 kr이면 가구 값의 13 %: Avropa식 상한(2,000 kr)과 비교.
- 사이트: BENCHMARK "다음 차례" ①②⑤ 중 고객 화면 하나는 반드시. 세트 바로가기 시험(PLAN 9절 9차 표) 구현.
- OPS: 7번 보험 문의 항목 목록(두 번 미룸), BB/BB 등급 정의의 출처.
- 잠재 고객: P-08·P-09·P-23은 일정이 공개되면 다시. 스웨덴 전역 3차 후보(P-25~P-31) 중 2곳의 2027년 봄·여름 전시 일정.

## 2026-12-16 18:52 UTC (8차)

출발점: 7차의 "다음에 볼 것". **푸시 통과**(시작 직후 `git push origin main`: "Everything up-to-date", 권한 오류 없음. 남아 있던 작업 폴더가 분리된 HEAD 상태라 처음 한 번은 non-fast-forward로 거부됐고 `git checkout -B main origin/main` 뒤 통과). 프로젝트 문서와 저장소의 갱신 시각이 같아(15:20 UTC) 복구할 것 없음. 원본 `plywood-configurator` main은 여전히 **f6ebb29**(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). `npm ci`·테스트 21개·빌드 통과. 테스트 주소의 [SIM] 메일 8통에 YJ 답장 없음.

평가 (직전 7차: 19점, 근거는 `docs/SESSIONS.md`)
- 고객가 21,840 kr: **유지.** / "판 4장" 주장: **수정**(계산은 맞으나 목공소 확인 전 고객에게 말하지 않음). / 변경 규정: **유지**하고 "변경 가격은 목공소 답 뒤에" 추가. / 배송 수치: 팔레트 값은 출처 확인, 밴 995 kr **폐기**. / 덴마크: **보류**로 변경.

역할 분담
- 리서치(sonnet) 2건: 벤치마크 → `docs/research/benchmark-solits-cutmy.md`, 운임·전자청구서·덴마크 → `docs/research/ops-freight-einvoice-denmark.md`.
- 마케팅·영업(opus): 고객 최종 확인과 목공소 메일(각 두 판·채점·과잉 약속 점검) → `docs/outreach/revision-b-final.md`. 총괄이 두 곳을 고쳐 발송(파일 맨 위에 적음).
- 점검(haiku): 위임하지 않음. 금액·판 수는 사이트 계산 코드로, PLAN 9절 출처 2건은 총괄이 직접 열어 확인.

바꾼 것
- 시뮬레이션: 목공소가 revision B에 +600 kr(15,800 kr)·판 5장이라고 답했다고 가정. 고객가 유지 → 마진 10.3 %(면적 기준) / 6.9 %(판 4장) / 1.8 %(판 5장). 5번째 판은 목공소 배치도를 본 뒤 결정.
- 사이트: 포디움 화면에 "전시물 높이(선택)" 입력과 가운데·윗끝 높이 계산(영어·스웨덴어), 변경 주문이 톱날 8 mm·가장자리 25 mm에서도 판 4장임을 고정하는 테스트. 테스트 19 → 21개.
- 운영: OPS 3번(전자청구서 법·무료 경로), 6번(DHL 팔레트 표로 출처 복구, 밴 수치 폐기), 8번 신설(덴마크).
- 계획: PLAN 9절에 8차 표(변경 가격, 판 수 위험, 할인, 전자청구서, 덴마크, 경쟁 위치), 7절에 결정 2건.
- 벤치마크: Solits(구성기 보유 확인, 제품 쪽은 미열람), cutmy 다른 쪽.
- 잠재 고객: 수는 32곳 그대로. 덴마크 4곳의 다음 행동을 "보류에 준함"으로.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 10통)
- [SIM] Order [ORDERNUMMER]: revision B bekräftad, 21 840 kr exkl. moms, klara för leverans till 5 mars (고객용)
- [SIM] Revision B: vi accepterar 15 800 kr, fråga om 4 eller 5 skivor (목공소용)

막힌 것 (오류 문구 그대로)
- 시작 시 푸시: `hint: Updates were rejected because the tip of your current branch is behind its remote counterpart.` 원인은 분리된 HEAD였고 해결됨. 권한 문제 아님.
- 열람 실패 2건: 잘못 친 Skatteverket 주소, inexchange.com/en/prices/customer-invoice: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. ..."}`
- 찾지 못함: 밴 대여 개인사업자 시세, 말뫼의 DHL Zon, 연료 할증률, 부가세 번호 없는 덴마크 기관 판매의 처리, Solits 제품 가격·하중, 갤러리 좌대 전문점(검색에 안 나옴).

알려진 한계
- 리서치 열람은 페이지 요약(일부는 저장본)이다. DHL 표와 B2Brouter 가격은 YJ가 실제로 쓰기 전에 원문을 다시 볼 것.
- 7차 고객 메일의 **발송본**에 "samma antal skivor" 문장이 있었는지는 대조하지 않았다(시안 파일에는 있음).
- "전시물 높이" 계산은 권고가 아니라 덧셈이다. 적정 높이 기준은 넣지 않았다(출처가 판매자 한 곳뿐).
- 세트 구성 시험(7차가 넘긴 일)은 이번에도 하지 않았다.

다음에 볼 것 (9차)
- 8차를 채점. 특히 마진 세 값(10.3 / 6.9 / 1.8 %)을 다시 계산하고, DHL 표 PDF를 직접 열어 780·1,385 kr 확인.
- SIM: (가) 목공소가 "포디움 둘레로 결을 잇는 것이 기본이라 5장"이라고 답했다고 가정 → 도면에 결 방향·품질 기준이 없는 문제, 5번째 판 구매와 자투리 처리. 고객 "godkänt" 수신을 가정하고 **운송사 견적 요청 메일**(팔레트 2개, 말뫼 시내, 하역장 평일 8–15시) 작성.
- 벤치마크: Solits 제품 쪽 1개와 "Egen design" 구성기(검색어 "podierochmontrar.se" 확장 검색), 제조사 낱말로 좌대 전문점 검색. 구현 후보는 BENCHMARK "다음 차례".
- OPS: DHL Zon 표, 4번 자재 반입, 목공소 배치 사양서 초안(5번).
- 품목: 세트 구성 바로가기 시험 설계(두 번 미룸).
- 잠재 고객: 스코네 1차 파일럿 후보(P-05, P-08, P-09, P-18, P-23)의 전시 일정 공개 여부 확인(개막일이 있어야 승인 기한을 계산해 제안할 수 있음).

## 2026-12-16 14:52 UTC (7차)

출발점: 6차 복구 지침. **푸시 통과**(시작 직후 복구 커밋 50a8ab9로 시험). 원본 `plywood-configurator` main은 여전히 f6ebb29(마지막으로 반영한 원본 커밋과 같음, 옮길 변경 없음). 테스트 19개 통과, 빌드 정상. 테스트 주소의 [SIM] 메일 6통에 YJ 답장 없음.

복구
- 프로젝트 문서 3개 기준으로 PLAN, prospects.csv(24곳), SIM(6차 절), OPS(배송 수치), SESSIONS, 대시보드 데이터를 6차 상태로 맞춤.
- 유실로 남긴 것: 6차가 본 업계 사이트 2곳의 이름과 화면 기록, 배송 수치의 출처 URL, 5차 채점의 세부 근거, 6차 메일 시안의 채점표.

평가 (직전 6차: 17점, 근거는 `docs/SESSIONS.md`)
- 승인 기한 1월 22일, 마진 12.0 %(판 통째 8.0 %): **유지.** 다시 계산해 일치.
- 배송비 별도 한 줄: **유지**, 근거 보강(공공 가구 기본계약 지침의 소액 주문 운임 규칙).
- 배송 기준 수치(밴 995 kr, 팔레트 780 kr): **수정.** 출처가 남지 않아 재확인 전에는 견적에 쓰지 않음.
- 치수 바로가기: **유지**, 다시 구현.

역할 분담
- 리서치(sonnet) 3건: 품목·판매 방식 → `docs/research/products-sales-models.md`. 보험·사업자 비용·잠재 고객 → `docs/research/ops-insurance-prospects.md`. 구성기 사이트 벤치마크는 5곳 모두 열람 실패(아래)라 총괄이 검색 결과 주소로 2곳을 직접 열어 기록.
- 마케팅·영업(opus): 변경 확인 메일과 목공소 revision B 메일(각 두 판과 채점) → `docs/outreach/change-confirmation.md`. 총괄이 "지연 없음" 문장을 목공소 확인 전이라 고쳐서 발송.
- 점검(haiku): 이번에는 위임하지 않음. 금액·면적·마진은 사이트 계산 코드로 직접 대조.

바꾼 것
- 사이트: 포디움·벤치 화면에 자주 쓰는 치수 바로가기 4개씩, 버튼에 가격 표시, 영어·스웨덴어 문구, 테스트 2개(`src/products/*.ts`의 `presets`, `src/components/Configurator.tsx`).
- 시뮬레이션: 고객이 포디움 1개 높이를 1000 → 1200으로 바꾼다고 가정. 새 합계 21,840 kr(+400), 판 4장 그대로, 마진 13.0 %(목공소가 15,200 kr 유지 시).
- 계획: PLAN 9절 신설(판매 방식 7항목의 현재 최선, 품목 확장 순서 6개).
- 운영: OPS 1번(AB 자본·수수료), 6번(운임 규칙), 7번(보험·제품안전·경쟁 하중 표기).
- 벤치마크: cutmy.co.uk, pickawood.com 화면 기록, displayexperten.se 덮개.
- 잠재 고객: 24 → 32곳. 기존 3곳 연락 경로 확인(Dunkers, Kalmar, Ystad).

보낸 메일 (2통, 모두 yjlih.inter@gmail.com, 누적 8통)
- [SIM] Order [ORDERNUMMER]: ett podie blir 1200 mm – ny summa 21 840 kr exkl. moms (고객용)
- [SIM] Revision B: ett podie 1000 → 1200 mm – bekräfta pris och leverans senast [DATUM] (목공소용)

막힌 것 (오류 문구 그대로)
- 주소를 직접 넣은 열람 5곳(pickawood.com, formbar.de, plykea.com, mykilos.com, opendesk.cc 첫 화면): `{"error_type":"PROVENANCE_REQUIRED","source":"target"}` "The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry." 검색 결과에 나온 주소는 열림.
- Malmö Konstmuseum, Malmö Museer 연락 페이지: `There was an error while fetching.` (SERVER_ERROR). Blekinge museum, SMK 연락 페이지: `ROBOTS_UNREACHABLE`.
- 보험료, enskild firma 등록비, F-skatt 처리 기간, 아크릴 덮개 400·500 mm 가격: 공개 자료에서 찾지 못함.

알려진 한계
- 바로가기의 치수 네 가지는 총괄이 고른 값이다(시뮬레이션 주문에 나온 치수와 기본 치수). 실제 수요 자료가 아니다.
- PLAN 9절의 "현재 최선"은 권고이고, 금액 기준은 전부 YJ 결정.
- 6차가 본 벤치마크 2곳을 모르므로 7차의 2곳과 겹칠 수 있다.

다음에 볼 것 (8차)
- 7차를 채점. 특히 PLAN 9절의 근거 링크가 실제 내용과 맞는지 한두 개 열어 볼 것.
- SIM: 목공소가 "+600 kr, 판 5장"으로 답했다고 가정(SIM의 (나)) → 마진 재계산, 고객에게 말한 +400 kr을 지킬지, 판 배치 계산의 가정값을 누가 책임지는지.
- 벤치마크: **먼저 검색하고 결과 주소를 열 것.** Solits 규격표·하중 표기, 갤러리 좌대 전문 1곳. 구현 후보는 BENCHMARK "다음 차례".
- OPS: 6번 운임을 출처와 함께 다시 확인, 3번 전자청구서.
- 품목: 세트 구성을 바로가기로 시험할지 설계(포개지는 치수 간격은 가정으로 표시).
- 잠재 고객: Malmö Konstmuseum·Malmö Museer·SMK·Blekinge 연락 경로는 네 번째 실패. YJ 확인 목록으로 넘김. 덴마크 판매 조건(국경 간 부가세) 조사.

## 2026-12-16 12:55 UTC (6차) — 저장소에 기록되지 못한 세션, 13:30 UTC에 총괄이 요약만 남김

6차는 정상적으로 일했으나 **푸시가 거부되어(403: 예약 실행은 만들어질 때 허용된 저장소만 쓸 수 있음) 저장소에 아무것도 남지 않았다.** 결과는 프로젝트 문서 3개(claude/sockel-dashboard.md, claude/sockel-success-plan.md, claude/sockel-prospects.md)와 대시보드 아티팩트에만 있다. 00:51, 06:51 UTC 세션이 결과 없이 끝난 것도 같은 원인으로 보인다. 13:30 UTC에 두 저장소가 붙은 대화에서 예약 작업을 새로 만들어 해결을 시도했다.

6차가 한 일(프로젝트 문서 기준)
- 가정: 목공소가 S-01에 15,200 kr·6주로 답함. 도면 승인 기한을 1월 29일 → 1월 22일로 당김. S-01 마진 18.5 % → 12.0 %(판을 통째로 사면 8.0 %). [SIM] 메일 2통 발송(승인 기한 변경 통보, 목공소 조건부 진행). 누적 6통.
- 사이트: 포디움·벤치에 자주 쓰는 치수 바로가기 4개씩, 테스트 19개. **이 코드는 유실됨.**
- 잠재 고객 24곳(스웨덴 남부 10곳 추가). 배송 기준 수치: 밴 하루 약 995 kr, 팔레트 1개 약 780 kr(적용 대상 미확인).
- 5차를 16점으로 채점.

다음에 볼 것 (7차)
- **먼저 복구:** 프로젝트 문서 3개를 읽어 저장소의 PLAN.md, prospects.csv, dashboard/data.json, SIM.md, SESSIONS.md, OPS.md, BENCHMARK.md 를 6차 상태로 맞춘다. 프로젝트 문서에 없는 세부는 지어내지 말고 "6차 유실"로 적는다.
- 유실된 치수 바로가기를 다시 구현한다.
- 그다음 6차를 채점하고 평소 순서대로 진행한다.

## 2026-12-16 00:30 UTC (5차, YJ 지시로 운영 범위 확장)

YJ 지시: 사이트 디자인·기능을 업계·경쟁사와 계속 비교해 메뉴·에셋까지 갱신, 판매 품목·방식 기획 구체화, 사업자 형태·자재 반입·납품 방식 최적화, 잠재 고객 목록 별도 정리, 대시보드, 세션 간 상호 평가.

바꾼 것
- `docs/SESSIONS.md`(채점 기준, 1~4차 채점), `docs/BENCHMARK.md`, `docs/OPS.md`, `docs/prospects.csv`(14곳), `docs/dashboard/`, `scripts/build-dashboard.mjs`, `docs/DASHBOARD.md`.
- 대시보드 아티팩트 게시. 6시간 작업 지침을 다섯 영역 순환으로 교체.
- 이번 세션은 체계만 만들었고 벤치마크·운영 조사·시뮬레이션 진전은 하지 않음.

다음에 볼 것
- 4차의 "다음에 볼 것" 전부 유효(W-01 목공소 회신 가정, 하중 시험 절차서, 자투리 활용 계산, 리서치 3건 우회).
- BENCHMARK 다음 차례: podierochmontrar.se, madeinply.co.uk 화면 기록과 메뉴 개선 1건.
- OPS 다음 차례: 자재 반입(WBP 배송·재단), 납품(팔레트 운임).
- 5차를 채점할 것. 특히 대시보드 숫자가 문서와 맞는지 대조.

## 2026-12-15 18:51 UTC (4차)

출발점: 3차의 "다음에 볼 것" 6건. `origin/main`에 새 커밋 없음(f6ebb29). 테스트 17개 통과(3개 추가), 빌드 정상. 테스트 주소의 [SIM] 메일 2통에 YJ 답장 없음.

평가 (유지 / 수정 / 폐기)
- 가격(벤치 1200 = 3,500 kr 부가세 별도): **유지.** 새 근거 없음. 공임은 여전히 역산값.
- 낱장 구매 마진: **수정.** 3차 표는 장수를 면적으로만 세어 낙관적이었음. 부품을 실제 판에 배치하면 기준 포디움은 판 1장에 1개(사용률 62 %)라 수량과 관계없이 마진 29.3 %, 벤치 3개는 2장이 필요해 23.9 %(3차 표는 34.7 %). 손실률 15 %는 포디움에 낮음. 가격은 바꾸지 않고 YJ 결정 사항으로 올림.
- 포지셔닝: **유지.** "하중은 아직 주장하지 않는다"는 맞지만 그 대가가 숫자로 나옴: 가정한 주문에서 견적의 18 %(할인 후 4,640 kr)를 잃음.
- 파일럿 조건: **유지.** 신규 접촉은 10 % 제안, S-01은 이미 말한 20 % 유지.
- 3차 견적 회신 메일: **수정(교훈).** "납기는 주문 확인서에서 확정"이라고 약속했으나 주문 확인 단계에서도 목공소 일정을 몰라 확정하지 못함. 문안 문제가 아니라 순서 문제: 목공소 견적이 고객 견적보다 먼저여야 함. PLAN 0단계에 반영.
- 사이트 백로그: **수정.** 3번 일부 완료, 3-2(권장 하중 표시), 3-3(손실률) 추가.
- 리서치 미확인 3건(Solits 부가세, Vårmöte 2027, 연락 경로): **대부분 여전히 미확인.** 이번에는 일부 사이트가 열렸으나(ri.se, sis.se 등) 해당 세 사이트는 다시 차단. Moderna Museet Malmö 연락 양식 주소만 새로 확인.

역할 분담 (이번에 실제로 위임함)
- 리서치(sonnet): 하중 시험 조사 + 미확인 3건 재시도 → `docs/research/load-testing.md`.
- 마케팅·영업(opus): 주문 확인 메일, 목공소 견적 요청 메일(각 두 판과 채점) → `docs/outreach/order-confirmation.md`.
- 점검(haiku): 최종판 숫자·날짜 대조. 1건 발견(3월 5일은 개막 8일 전인데 "일주일 전"이라고 씀) → 고침.
- 개발·판정: 총괄.

바꾼 것
- 사이트: 주문 화면 내부 보기 `?order&internal`(주문 전체 재단표, 실제 배치 기준 장수·사용률, 판을 통째로 살 때 원가·마진), 인쇄용 요약 머리말과 유효기간 설정 자리(`quoteValidDays`, 비워 둠), 부가세 면제 설정 시 주문 기록의 "ex VAT" 표기 수정(3차의 알려진 한계 해소).
- 문서: `docs/outreach/order-confirmation.md`, `docs/research/load-testing.md`, `docs/research/sheet-economics.md`(4차 보정), SIM, PLAN.

보낸 메일 (2통, 모두 yjlih.inter@gmail.com)
- [SIM] 주문 확인·도면 송부(고객용, 스웨덴어 + 영어). 포디움 5개, 21,440 kr 부가세 별도.
- [SIM] 목공소 견적 요청(스웨덴어 + 한국어 요약). 재단표 포함, 판매가·목표가 없음.

알려진 한계
- 판 배치는 단순한 줄 단위 방식이고 톱날 4 mm·가장자리 10 mm는 가정. 목공소가 실제로 몇 장을 쓰는지는 물어봐야 앎.
- 하중 조사에서 안전율·유지 시간 같은 수치는 출처를 찾지 못해 "제안"으로만 적음. B2B 전용 가구의 제품안전 규정 적용 범위도 미확인.
- 인쇄 머리말에 견적번호와 판매자 정보는 아직 없음(판매자 정보는 YJ 제공 필요).

다음에 볼 것
- W-01 진행: 목공소가 "작업 예산 초과 또는 6주 이상"으로 답했다고 가정 → 가격·할인·납기 조정안과 고객에게 보낼 일정 확정(또는 지연 통보) 메일. S-01의 작업 예산은 13,806 kr, 3,960 kr 넘으면 적자.
- 테스트 주소의 [SIM] 메일 4통에 YJ 답장이 있는지 확인.
- 자체 하중 시험 절차서 시안(`docs/design/` 또는 `docs/research/`): 시편, 하중 단계, 기록 양식. 수치 기준은 출처를 더 찾을 것(EN 16139·EN 16121의 시험 하중, 갤러리 좌대 제작사의 공개 하중표).
- 자투리 띠(판마다 폭 약 260 mm)를 벤치 가로대·작은 포디움에 쓰면 사용률이 얼마나 오르는지 `workorder`로 계산.
- 리서치 3건: 같은 사이트가 세 번 차단됨. 다음에는 다른 출처(뉴스·보도자료·행사 캘린더)로 우회 검색하고, 안 되면 YJ에게 직접 확인을 요청하는 목록으로 넘길 것.
- 백로그 7(쿠키 없는 분석)의 도구 후보 조사, 백로그 8(검색용 페이지) 초안: 외부 사실 없이 가능한 범위.

## 2026-12-15 13:50 UTC (3차)

출발점: 2차의 "다음에 볼 것" 6건. `origin/main`에 새 커밋 없음(f6ebb29). 테스트 14개 통과, 빌드 정상.

평가 (유지 / 수정 / 폐기)
- 가격(벤치 1200 = 3,500 kr 부가세 별도): **유지.** 근거가 바뀌지 않음. 공임은 여전히 역산값.
- 낱장 구매 마진 문제: **수정.** 수량별로 다시 계산하니 문제는 벤치 1개 주문에 한정(13 %). 벤치 2개 이상, 포디움 1개부터 29 % 이상. "모든 주문에 최소 수량"은 과함 → 최소 주문 금액 제안(`docs/research/sheet-economics.md`).
- 벤치 1200 → 1210 가격 급등(3,500 → 4,650): **유지.** 패널 2장과 접합이 실제로 늘어난 값. 기준을 옮기려면 하중 시험이 필요.
- 포지셔닝: **유지.** 단 "아직 주장하면 안 되는 것"에 하중이 있는데 고객은 첫 회신에서 바로 묻는다. 사이트에 "시험 전, 수치 없음"을 명시.
- 파일럿 조건(할인 20 %): **수정.** PLAN은 "할인 대신 사진 동의"라고 쓰고 메일은 20 % 할인을 써서 서로 달랐음. 20 %면 마진 18.5 %. 10 %로 낮출 것을 제안하고 PLAN을 맞춤. 이미 보낸 S-01은 20 % 유지.
- 2차 첫 접촉 메일: **유지.** 치수·가격을 제목에 넣은 판이 맞음. 답장 없음(테스트 주소).
- 메일 시안의 후속 메일(7일 후): **유지**, 아직 쓸 차례 아님.
- 사이트 백로그: **수정.** 3-1(배송비·결제·전자청구서 안내) 추가.
- 리서치 미확인 3건(Solits 부가세, Vårmöte 2027 날짜, 연락 경로 7곳): **여전히 미확인.** 이 작업 환경에서 해당 사이트 열람이 막혀 본문을 읽지 못함(`docs/research/recheck-2026-12-15.md`). 2차 LOG의 "연락 경로 4곳"은 실제로는 7곳.

바꾼 것
- 사이트: 첫 화면에 기관 주문 절차와 질문 8개, 제품 화면에 무게, 주문 화면에 도면 승인 기한 계산(`src/core/schedule.ts`, 테스트 추가), 부가세 표시 전환 설정 `vatMode`(기본값은 지금과 같은 등록).
- 문서: `docs/outreach/quote-reply.md`(가정한 고객 회신, 견적 회신 두 판과 채점, 최종판), `docs/research/sheet-economics.md`, `docs/research/recheck-2026-12-15.md`, SIM, PLAN.

보낸 메일 (1통)
- [SIM] 견적 회신 최종판 → yjlih.inter@gmail.com. 포디움 6개, 26,080 kr 부가세 별도, 배송비 자리 비움.

알려진 한계
- `vatMode`를 면제로 바꿔도 주문 기록(내부용 영문)에는 "ex VAT" 표기가 남는다.
- 점검 역할(haiku) 위임은 이번에 생략하고 숫자는 계산 스크립트로 직접 대조함.

다음에 볼 것
- S-01 진행: 고객이 브론즈용 1개를 빼고 5개만 주문한다고 가정 → 주문 확인·도면 송부 메일 작성, 목공소에 보낼 제작 의뢰서(재단표 포함) 시안.
- 테스트 주소의 [SIM] 메일 2통에 YJ 답장이 있는지 확인.
- 리서치 3건 재시도(사이트 열람이 되는지 먼저 확인).
- 최소 주문 금액을 사이트에 넣을지: YJ 결정 전이면 문서 제안으로만 둘 것.
- 견적서 인쇄 화면에 견적 번호·유효기간 자리 만들기(백로그 3).
- 하중 시험 방법 조사(가구 시험 규격, 시험 기관, 비용): 리서치 담당.

## 2026-12-15 13:00 (2차)

평가
- 가격: 수정. WBP 단가표로 자재비 교체, 벤치 1200 = 3,500 kr 역산. 단가표에는 공임이 없어 작업 단가는 역산값.
- 자재: 수정. BB/BB 자작 단일, 소나무 마감 제거.
- 판매 주체: 확정(개인). 부가세 면제 한도 120,000 kr 확인.
- 운영: 매일 1회 → 6시간 주기, 역할 분담(`docs/ORG.md`).

바꾼 것
- `src/config/pricing.ts`, 사이트 가격 문구, `docs/PRICING.md`, `docs/ORG.md`, `docs/SIM.md`.
- 마케팅 담당 산출물 4건을 `docs/outreach/`에 넣음(메일 시안과 자체 비평, 검색어, 랜딩 문안, 게시글).

보낸 메일
- [SIM] 쿤스트할 전시 기술자용 첫 접촉 메일 최종본 1통 → yjlih.inter@gmail.com.

추가(13:30): 리서치 담당 산출물 3건을 `docs/research/`에 넣고 PLAN 4-1에 반영. 룬드대 소속 기관은 파일럿에서 보류.

다음에 볼 것
- 리서치 미확인 항목 재확인: 포디움 가격 판단(Solits 부가세 여부), Vårmöte 2027 날짜, 연락 경로 4곳.
- 사이트 가격 표시를 부가세 면제/등록 두 경우로 전환 가능하게 만들 것.
- 테스트 주소의 [SIM] 메일에 답장이 있는지 확인.
- `docs/outreach/landing-copy.md`의 기관 주문 절차와 FAQ를 사이트에 넣을 것(자리표시자가 남는 항목은 제외).
- 벤치 1200 → 1210에서 가격이 1,350 kr 뛰는 구간 처리(중간 지지대 기준 재검토).
- 낱장 구매 대책을 가격 계산에 반영할지 검토.

## 2026-12-15 (첫 회)

확인
- 원본 `main` 최신 커밋 f6ebb29 (2026-12-01). 테스트 13개 통과, 빌드 정상.
- 화면 점검: 첫 화면, 포디움 구성 화면, 주문 화면을 데스크톱·휴대폰 크기로 확인. 콘솔 오류 없음.
- 기본 가격(부가세 별도): 포디움 4,450 / 벤치 2,700 / 캐비닛 7,500 / 테이블 4,750 kr. 전부 가정값.

바꾼 것 (`lab`)
- 3D 엔진 분리 로딩, 휴대폰 하단 가격·주문 바, 휴대폰 첫 화면 주문 링크.
- `docs/PLAN.md` 작성.

다음에 볼 것
- 원본 `main`에 새 커밋이 생겼는지, 생겼다면 `lab`에 합칠 것.
- Vårmöte 2027 일정·장소.
- 스웨덴 목공 시간당 단가 공개 자료로 가정 원가 검증.
- 파일럿 대상 기관의 전시 담당 직함과 공개 연락 경로 정리(`docs/outreach/`).
