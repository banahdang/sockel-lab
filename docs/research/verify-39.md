# Sockel 39차 독립 검수 (2026-12-25)

## 판정: 반영됨
떠 있는 커밋 = 98603ec11da0f69d3446ed24d5d187924ff18b77, 검수 목록 15항목 모두 있음.
목록 밖에서 결함을 찾음(아래 (d)). 판정 기준에는 넣지 않음.

## (a) 떠 있는 판
- Netlify get-project(978e4655-…) → currentDeploy 6b2e6cc034c555d6c670623a → get-deploy-for-site: commit_ref 98603ec11da0f69d3446ed24d5d187924ff18b77, state ready, published_at 2026-12-25T13:17:00.128Z, branch main, context production. 첫 조회에서 일치.
- WebFetch https://sockel-lab.netlify.app (한 번): 오류 PROVENANCE_REQUIRED, "The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings." 팀 로그인 화면은 받지 못함. 로그인 뒤라 직접 열람 불가(프로젝트 설정 requiresSSOTeamLogin=true), 떠 있는 커밋을 빌드해 확인함. 재시도·우회 없음.

## (b) 검수 목록 (98603ec 빌드, localhost:4190, Chromium, 1280·390, en·sv)
npm ci 취약점 0, npm test 112/112, build 성공(500 kB 초과 청크 경고). POST는 모두 가로채 200으로 응답, localhost 밖 요청은 차단.
위치는 x,y,w,h (순서: 1280en | 1280sv | 390en | 390sv).

1. **있음**. more-choices 4경우 모두 접힘. 제목 "More choices: packing, edges, cable opening, feet, load, matching, sample …" / "Fler val: montering, kanter, …". 높이: 단체 2954 | 2909 | 5321 | 5367, 개인 2653 | 2601 | 5060 | 5093 (목록과 정확히 일치). 넘침 0.
   위치 854,2302,388,63 | 854,2258,388,63 | 20,4574,350,63 | 20,4640,350,63
2. **있음**. #handoff = DETAILS 접힘, "Is someone else placing the order?" / "Är det någon annan som beställer?", 펴면 "Copy link to this order" / "Kopiera länk till beställningen". "Who is ordering?" 단추 아래에 조직 안내 없음. 보내기 아래 "We use these details only to handle this order." / "Vi använder uppgifterna enbart för att hantera den här beställningen."
   위치 64,1802,687,42 | 64,1819,687,42 | 20,2105,350,42 | 20,2123,350,42
3. **있음**. #exact-day-hint class="warn" "Fill in the day under \"Latest day you can receive the pieces\" above. The request cannot be sent with this box ticked and no day." / "… Förfrågan kan inte skickas med rutan ikryssad utan dag." #receive-by required, 보내기 누르면 POST 0, 초점이 receive-by로. (1280은 날짜 묶음이 처음부터 펴져 있고 390은 접혀 있음.) 결함 D1 참조.
   위치 867,2042,362,77 | 867,2014,362,77 | 33,4572,324,77 | 33,4653,324,77
4. **있음**. 2027-04-10: "That day is a weekend or a public holiday. The quote says whether the carrier can deliver then." / "Den dagen är en helg eller helgdag. Offerten anger om transportören kan leverera då." 04-09에는 없음. 추가 확인: 01-06, 05-06, 06-06, 12-24, 04-11(2027)에도 뜸.
   위치 867,2099,362,58 | 867,2071,362,58 | 33,4693,324,58 | 33,4755,324,58
5. **있음**. 2027-02-02(오늘+39): #approve-by class="warn", "… before 29 December 2026. … That is within a week, and the quote and the drawings have to reach you first. The quote says whether the date can be kept." / "… Det är inom en vecka, och offerten och ritningarna måste hinna fram först. …". 04-09: class="muted small"(5 March 2027). 경계: 오늘+42까지 경고, +43부터 회색.
   위치 854,2287,388,133 | 854,2243,388,114 | 20,4833,350,133 | 20,4914,350,133
6. **있음**. "Collection near Malmö (no freight)" + "Flat-packed"/"Platt paket": "… handed over as labelled parts, wrapped, …" / "… som märkta delar, inplastade, …". "assembled and wrapped" 없음.
   위치 854,1248,388,75 | 854,1239,388,75 | 20,3671,350,75 | 20,3737,350,75
7. **있음**. excl. VAT를 눌러도 "Total incl. VAT: 48 063 kr. Freight is added in the quote, before you approve anything." / "Totalt inkl. moms: 48 063 kr. …".
   위치 854,2309,388,40 | 854,2254,388,40 | 20,4698,350,40 | 20,4751,350,40
8. **있음**. sockel-order-sheet.html 내려받아 읽음: "For whom and for when / Ordered for: Galleri Exempel AB / Reference or PO number: PO-77 / Opening or date needed: 10 April 2027 / Latest day to receive: 9 April 2027", sv "För vem och till när / Beställs för: … / Referens eller inköpsordernummer: PO-77 / … 10 april 2027 / … 9 april 2027". 설명 "One file to print or save as PDF, with the prices, the drawings, the terms and the dates you filled in: …".
   단추 64,1868,306,39 | 64,1885,365,39 | 20,2171,306,39 | 20,2189,350,56
9. **있음**(단체·개인 모두). POST 1건(/). orderRecord.choices.heaviestOn="one 500 podium", accessDetails="Side door 90 cm, ground floor". jobSheet: "- Heavy objects stand on (customer's words): one 500 podium", "- WAY IN as described by the customer: Side door 90 cm, ground floor. Pass it to the carrier with the booking." 화면 "It stands on: …"/"Det ska stå på: …", "Where the pieces go and the way in: …"/"Var möblerna ska stå och vägen in: …". 사본 파일에도 두 줄.
   #done-heaviest-on 84,904,612,24 | 84,904,612,24 | 40,888,330,24 | 40,864,330,24
   #done-access-details 84,928,612,24 | 84,928,612,24 | 40,912,330,48 | 40,888,330,48
10. **있음**. "You approve the quote and the drawings by replying to the quote, or say no at no cost." / "Ni godkänner offert och ritningar genom att svara på offerten, eller tackar nej utan kostnad."
    #next-steps 869,2587,361,81 | 869,2523,361,81 | 35,5069,323,122 | 35,5135,323,142
11. **있음**. "Change in 3D"/"Ändra i 3D", href 끝 &line=1. #update-line "Save the change to line 1"/"Spara ändringen på rad 1", #add-instead "Add as a new line instead"/"Lägg till som ny rad i stället", 390 아래 줄 단추 보임(168,793,206,41), 같은 글. h=1000 주소에서 누르면 ?order, 2줄, 첫 줄 350×350×1000, G-1, 4. &line=9는 "Add to order", #update-line 없음.
    링크 324,564,86,16 | 324,564,67,16 | 222,561,86,16 | 222,561,67,16
    #update-line 28,2202,343,43 | 28,2181,343,43 | 20,2455,350,43 | 20,2437,350,43
12. **있음**. 탭 Galleries/Gallerier, #galleries a.cta href ?p=podium&w=400&d=400&h=1000&t=18&f=birch ("Design a plinth"/"Rita ett podium").
    위치 64,3293,157,49 | 64,3293,158,49 | 20,3218,157,49 | 20,3143,158,49
13. **있음**(단체). "Referensnummer: SK-20261225-GIRQ", h2 "Förfrågan", "Valen", …, 단계 글에 du·din·dig 없음. 개인의 보낸 뒤 화면은 소비자 고지에 du가 있음(D7).
14. **있음**. 112 통과, "states the delivery terms on a delivered quote and not on a collected one" 통과, documents.ts에 <li id="delivery-terms">. 내부 화면에서 견적서를 실제로 만들어 보지는 않음.
15. **있음**. 정상 흐름의 콘솔·페이지 오류 0. 가로 넘침 0: 첫 화면, 구성기, 주문, 보낸 뒤, 1280·390, en·sv 모두. 콘솔 오류는 D1 상황에서만: "An invalid form control with name='receiveBy' is not focusable."

## (d) 목록 밖 결함
### 중간
- **D1. 날짜 필수가 접힌 묶음 안에서 말없이 막음.** ?order에서 날짜 묶음을 펴고 정확한 날 체크, 날짜 비움, 필수 칸 채움 → "Latest delivery day, …" 제목을 눌러 접기 → 보내기. 1280·390: POST 0, 묶음은 접힌 채, 화면 이동·경고 없음, 콘솔에 not focusable. 고객은 단추가 고장 난 것으로 봄. (묶음을 일부러 접어야 생김. 링크 c=exactDay.1로 열면 펴져서 시작.)
- **D2. 줄을 고치는 중에 품목 탭을 바꾸면 다른 품목으로 덮어씀.** 1번 줄(포디움, G-1, 4) "Change in 3D" → Bench 탭 → 단추는 여전히 "Save the change to line 1" → 누르면 1번 줄이 bench 1200×350×450, G-1, 4개. 확인·품목명 표시 없음, 되돌리기 없음.
- **D3. 고치는 중의 세트 단추는 줄을 바꾸지 않고 더함.** 같은 화면에서 "Three alike: …" 또는 "Three heights: …" 누름 → 원래 1번 줄이 남고 새 줄이 붙음(Three heights: 3줄 추가, 총 5줄). 39차가 없애려던 중복 주문.
- **D4. "Add as a new line instead"가 새 줄을 만들지 않는 경우.** 표시 없는 2번 줄(riser ×3)을 열고 바로 누름 → 줄 수 그대로, 수량 3 → 6. 표시 있는 줄에서는 새 줄이 생기고 수량 4가 그대로 복사됨.
### 낮음
- **D5. 줄의 그림(.order-thumb)은 &line 없이 열림.** 그림 누름 → "Add to order"(수량 1) → 누르면 둘째 줄이 생김. 그림은 이번에 안 바뀌었지만 같은 "3D에서 고치기" 경로.
- **D6. 낡은 줄 번호.** 2번 줄을 3D에서 연 채 다른 탭에서 1번 줄 삭제 → 수량 7로 "Save the change to line 2" → ?order로 돌아가지만 저장 안 됨(수량 3 그대로), 알림 없음. 줄이 셋 이상이면 코드상 다른 줄을 덮어쓸 수 있음(시험 안 함, 추정).
- **D7. 스웨덴어 du/ni 혼용.** 단체 주문 화면: 대부분 ni, More choices의 "Vill du bara se en yta först? Be om ett ytprov". 단체의 사본 파일: "kopia av din förfrågan", "du får från oss" + "Leverans till er adress". 개인의 주문 화면·보낸 뒤·사본: 소비자 고지·지급 글은 du, 나머지는 "er adress", "ni". 첫 화면도 섞임(du 21곳, ni 15곳 안팎). 구성기·견본 쪽은 du만. 링크 글과 사본의 머리·끝 줄은 2b7076c에도 있던 것(LOG는 견본 이름 등은 남겼다고 적었으나 사본 파일의 du는 적지 않음).
- **D8. 개인의 승인용 주문서 제목.** 날짜를 적으면 "For whom and for when" 아래에 날짜만 있고 누구 것인지 없음(코드상 개인의 이름은 주문서에 넣지 않음). 날짜가 없으면 묶음 자체가 없음.

### 문제 없던 것
- 정확한 날 체크 뒤 수령 선택: 체크 칸·안내 사라짐, required 없음, POST exactDeliveryDay=no, handover=collect.
- 링크로 연 주문(buyer=private, 수령, 납작 포장, 개막일, sv)에서 "Change in 3D" → 저장: 선택·언어·G-1 유지.
- 보낸 필드 중 index.html 숨은 양식에 없는 것은 form-name뿐(정상). 청구 방식 4가지 + 개인, 케이블·발·무게·올려 둘 곳·반입 길을 켜고 확인.
- 고치는 화면에서 언어를 바꾸거나 새로고침해도 line=1 유지.

## 확인하지 않은 것
배포 주소의 실제 화면, Netlify에 등록된 양식 필드·실제 접수, 내부 화면(?internal)의 견적서·작업 지시서 화면, Firefox·Safari·실제 휴대폰, 3D 모델의 모양과 DXF·OBJ 내용, 인쇄/PDF 모양, 견본 쪽 보내기, 업무 문서(잠재 고객·OPS·벤치마크) 내용, 스웨덴어 문장의 자연스러움(du/ni만 봄), 접근성.

검수 스크립트와 내려받은 파일: /tmp/claude-0/-home-claude/dac833f5-effb-5e0a-a1a2-239d2adf7e4a/scratchpad/verify39/ . 미리보기 서버는 pid로 종료함.
