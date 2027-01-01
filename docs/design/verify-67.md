# 검수 67: 커밋 9c9639d 독립 검수 (2027-01-01)

## 결론
- 검수 목록: **13 / 13 있음** (다름 0, 없음 0)
- `npm ci` 통과(취약점 0), `npm test` **212개 통과**, "session 67..." 묶음 5개 통과, `npm run build` 통과(500 kB 초과 청크 경고만).
- 커밋: `9c9639dc85e62e5e1f2b0b970fcfc311ba1e8fd2`, 메시지 끝에 `[skip netlify]` 있음.
- `netlify.toml`의 ignore 줄: `-lt 20270201` 그대로.
- 결함: high 0, medium 0, low 5(아래).
- 방법: `vite preview --port 4317`(끝난 뒤 그 프로세스만 종료), Chromium, 새 컨텍스트, 높이 844, GET 이외의 요청은 가로채 200으로 응답. 저장소 파일은 바꾸지 않음(`git status` 깨끗).

## 목록 항목별
1. **있음.** "Start with 300 × 300 × 900, unfinished" / "Börja med 300 × 300 × 900, obehandlad". 1280 (64, 4046.2) 327.6×49, 390 (20, 4315.9) 341.3×49, 320 (20, 4606) 280×68. 차이 1px 미만. `href`는 `...&buyer=private&hand=collect`.
2. **있음.** 영어(1280, 320), 스웨덴어(390)의 두 문장 모두 그대로.
3. **있음.** 눌림: "Private"/"Privatperson", "Collection near Malmö (no freight)"/"Hämtning nära Malmö (ingen frakt)". `textarea[name="deliveryAddress"]`, `#access-choices`, `#narrowest-mm`는 DOM에 없음. 필수 칸 `name`, `email`, `consumerAck`. 쪽 길이 2617 / 4180 / 4729 px(차이 0). 묶음 세트 단추("Design a nesting set")도 수령으로 시작(390 스웨덴어에서 확인).
4. **있음.** "Delivery"/"Leverans" 뒤 주소 칸, 단추 셋(적힌 문구 그대로), `#narrowest-mm` 다시 보임. 회사로 바꾸면 넷(하역장 포함). 세 폭 모두.
5. **있음.** `#handover-note` "Ingen fraktrad. Du hämtar nära Malmö på en tid vi bokar tillsammans; …", "Vilka dagar och tider kan du hämta?", `.skip-link` "Hoppa till dina uppgifter". ni/er/era/ert는 "Beställer ni tillsammans, till exempel som klass?" 한 번뿐(닫힌 묶음 포함 textContent로도 확인).
6. **있음.** POST `handover=collect`, `customerType=private`. "Du betalar mot faktura efter att du har fått möblerna", "Dina val", 묶음을 모두 열어도 ni/er/era/ert 0번.
7. **있음.** "Hoppa till era uppgifter", 주소 칸 있음(Leverans), 단추 넷.
8. **있음.** 13 kg(밴 문장 없음), `ARCH`는 96 kg + "Useful when you book a van or a lift." / "Bra att veta när ni bokar bil eller lyfthjälp."
9. **있음.** "as a PDF to your e-mail" / "som PDF till din e-post".
10. **있음.** `ARCH`를 연 탭: `""` → `""`. 빈 탭: `"handover.collect"`.
11. **있음.** "Nothing blank. Total 23 850 kr ex VAT. The seller is not registered, so the file is marked as a specimen.", 내려받은 파일 4377 B(영어) / 4406 B(스웨덴어 화면), 답 링크에 `pk=podium.3~table.1&pn=Kv%20Exempel%2C%20showroom`. 답 쪽 "Project: Kv Exempel, showroom", "4 pieces: 3 × Podium, 1 × Display table. Sizes and finishes as listed in the quote."(회사라 조직번호 칸에는 가짜 값 556000-0000을 넣음.)
12. **있음.** 212개, "session 67" 5개.
13. **있음.** 세 폭의 첫 화면(Students 탭), 주문 화면, 보낸 뒤 화면에서 pageerror·console error 0, 가로 넘침 0, 겹치는 id 0.

## 목록 밖에서 찾은 것

### D1 (low) 주문 화면을 한 번이라도 연 탭에서는 Students 단추가 배송으로 열림. 탭의 글은 수령이라고 약속함
- 재현: 새 탭에서 `?order&lang=sv`(빈 주문) 열기 → 첫 화면 Studenter 탭 → `#student-start` → "Lägg till i beställning". 또는 다른 품목을 먼저 주문에 담은 뒤 Students 단추를 누름(1280 영어에서도 재현).
- 본 것: 눌림 "Leverans" / "Delivery", 주소 칸 있음.
- 같은 탭의 글: "Knapparna nedan börjar beställningen med hämtning; ett tryck på beställningssidan ändrar till leverans." / "The buttons below start your order on collection; …"
- 목록 10번의 의도된 동작이지만 글은 조건 없이 말함. 한 번 눌러 바꿀 수 있음.

### D2 (low) 통로 폭 칸이 지우는 도중에 사라짐
- 재현: `ONE`(영어, 배송) → `#narrowest-mm`에 800 → "Collection near Malmö (no freight)"(칸은 남음) → 칸에서 Ctrl+A, Backspace → 900 입력.
- 본 것: Backspace 순간 칸과 라벨이 없어지고 초점이 BODY로 감. 900은 들어가지 않음. 다시 나타나게 하려면 "Delivery"로 바꿔야 함. 개인+수령에서만.

### D3 (low) 회사에서 하역장을 고른 뒤 개인으로 바꾸면 하역장이 선택된 채 남음
- 재현: `ARCH&lang=sv` → "Till vår lastkaj (standard)" → "Privatperson".
- 본 것: 단추 넷, "Till vår lastkaj (standard)" 눌림, 설명 "chauffören lossar vid din lastkaj, och transportören får veta att det finns en." 개인에게 "vår lastkaj"/"din lastkaj". 코드 조건 `|| access === 'dock'`에 따른 것.

### D4 (low) Students 단추의 "수령 + 개인"이 같은 탭의 다른 경로에도 따라감
- 재현: Students 단추를 누르기만 하고(담지 않음) → `#galleries` 탭의 주 단추 → "Add to order".
- 본 것: "Private", "Collection near Malmö (no freight)". 갤러리 쪽에서 온 사람은 배송을 기대할 수 있음. 눌린 단추와 "0 kr" 줄은 보임.

### D5 (low, 글) Students 탭의 반 주문 문장과 새 기본값
- 같은 탭에 "…one delivery, and one freight line to split." / "en leverans, och en fraktrad att dela på."가 남아 있는데, 아래 단추는 수령으로 시작함. "Delivery"를 눌러야 그 문장대로 됨. 코드와 화면 글을 읽고 한 판단.

## 문제 없던 것
- 개인·스웨덴어 주문 화면의 글을 모든 `<details>`를 열고 수령 / Leverans / "Osäker: offerera båda" / 날짜 셋(2027-01-10, 02-20, 04-01) 상태에서 읽음: du 변환 때문에 생긴 틀린 스웨덴어("din" 자리의 "dig", 여럿을 가리키는 "du", 낱말 속 훼손)는 **찾지 못함**. 원어민 검토는 아님.
- 개인↔회사를 오가면 글이 따라 바뀜(회사 화면에 du/din/dina/ditt/dig 0). EN↔SV 전환 정상. 영어 개인 화면에는 변환 흔적 없음.
- Students 단추로 들어온 개인이 "Leverans"로 바꾸면: 주소 없이는 POST 0번, 초점이 주소 칸으로 감. 주소를 넣으면 보내짐(`handover=deliver`, `customerType=private`). 보낸 뒤 화면 ni/er/era/ert 0.
- 보낸 뒤 "Ändra förfrågan", "Dra tillbaka förfrågan" 흐름에도 개인에게 회사 꼴 없음(남은 한 번은 반 주문 문장).
- 보낸 뒤 Students 단추로 새 주문을 시작하면 다시 수령.
- 일반 링크로 연 회사 주문은 수령으로 시작하지 않음.
- 키보드: 세 폭에서 Students 탭(화살표) → Tab → `#student-start`(outline 보임) → Enter. `#handover-deliver`, `#handover-collect`, `#handover-both` 모두 Tab으로 닿고 Space로 눌림.
- 보낸 뒤 내려받기(.txt 사본, 승인용 주문서 HTML, SVG, DXF) 생성됨, ni/er/era/ert 0. 반에 보내는 메시지 복사문도 정상.

## 기록(LOG.md)과 다른 점
- 67차의 "이 세션의 한계"는 "승인용 주문서·견적서·답 쪽의 스웨덴어는 개인에게도 아직 ni"라고 적었는데, **승인용 주문서("Beställningsblad för godkännande")는 개인에게 "du" 꼴로 나옴**("byggs … Du kan ändra eller avbeställa …", "dina mått"). 코드에서도 `orderSheet`가 변환된 `o`를 씀. 사이트 결함은 아니고 기록이 틀림.
- 답 쪽의 "ni"는 사전에 남아 있음(예: "Ni hämtar nära Malmö. Ingen frakt.", "Levereras till er adress."). 알려진 남은 일. 보낸 뒤 화면이 그 쪽으로 안내하므로 개인은 거기서 다시 "ni"를 만남.

## 확인하지 못한 것
- 배포된 사이트(보류 중이고 로그인 뒤라 열지 않음), 실제 휴대폰·Safari·Firefox·낭독기.
- 스웨덴어의 원어민 검토.
- "Skriv ut eller spara som PDF"의 인쇄 결과.
- 견적서와 답 쪽을 **개인** 주문으로 화면에서 걷는 것(회사로만 걸었고, 개인의 "ni"는 사전으로만 확인).
- 작업 폴더의 스크립트: `verify67/walk.js`, `ex.js`, `ex3.js`, `ex4.js`(화면은 `verify67/shots/`).
