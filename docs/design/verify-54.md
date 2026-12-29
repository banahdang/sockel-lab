**판정: 반영됨** (떠 있는 커밋 774923b, 검수 목록 14개 모두 있음. 단, 목록 밖에서 높음 결함 1건: 틀린 조직번호가 Peppol 상태로 전송됨, 이번 커밋의 회귀)

# 검수 54 (독립 확인)

## (a) 배포
- currentDeploy 6b335d0cbfb1dad4d54f5f2b, commit_ref 774923bb24bafb374bcdabea882eee2d79518700, state ready, published_at 2026-12-29T07:11:20.727Z (context production, branch main)
- 6a06bf2는 774923b 대비 src, index.html, public 변경 없음(문서만)
- https://sockel-lab.netlify.app : 프록시에서 거절됨. "connect_rejected, HTTP 403 (this session's network settings don't allow this host)". Netlify 설정상 requiresSSOTeamLogin도 켜져 있음. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.

## (b) 빌드와 목록
- 774923b: npm ci 통과, npm test 178/178 통과, npm run build 통과. vite preview(4199), Chromium, 1280/390/320 × en/sv. POST는 가로챔.
- 페이지 오류·콘솔 오류 0, 가로 넘침 0 (첫 화면, 구성기, GAL54 빈 것/채운 것, 보낸 뒤, 답 쪽, internal)

| # | 결과 | 본 것 |
|---|---|---|
| 1 | 있음 | "When do you need the quote?" / "När behövs offerten?", 라벨 "Quote wanted by optional" / "Offerten önskas senast valfritt", 안내문 일치. x854 388×43, x20 350×44, x20 280×44. 날짜 묶음(Production time) 뒤 |
| 2 | 있음 | 지난 날 경고, 03-01에 "That is after 29 January 2027, …" / "Det är efter den 29 januari 2027, …", 01-15는 두 줄 없음, 새로고침 뒤 유지 |
| 3 | 있음 | POST "2027-01-15 (the customer's wish, nothing was promised)", choices.quoteBy, "Quote wanted by 15 January 2027 (your wish, not a promised day)" / "Offerten önskas senast 15 januari 2027 (…)". 비우면 "no special day", 줄 없음. 다시 열면 날짜 복원 |
| 4 | 있음 | "Copy a link to these pieces" / "Kopiera en länk till möblerna", 1280 x64 632×62, 단추 204×40(sv 214×40), 390 350×84. 누르면 "Link copied" / "Länken är kopierad". 링크 ?order&items=…&c=deadline.2027-03-13~receiveBy.2027-03-05, 이름·메일·주소 없음. 새 컨텍스트에서 9점·개막일 같고 이름·메일·주소 칸 빔 |
| 5 | 있음 | 제목·세 단추 문안 일치, No 기본, travel-note 따라 바뀜, More choices 위, 큐브만 있는 주문에도 있음(벤치 물음 없음), 새로고침 뒤 유지. 388×68, 350×68, 280×84(en). 320 sv는 280×116(목록 수치는 en) |
| 6 | 있음 | POST "yes: quote reusable packaging and the pieces flat-packed too", manualReasons "freight, reuse", jobSheet "TRAVEL AGAIN", done-travel 문안과 "The quote will answer" 항목(en/sv), 안 고르면 "no", 다시 열면 복원 |
| 7 | 있음 | "This is your order, everything as quoted." / "Det här är er beställning, allt enligt offerten.". handover가 네 답 바로 다음 요소, 이름 칸 위. 1280 x64 512×151, 390 350×205, 320 280×245(en)/225(sv). collect 선택 후 전송됨 |
| 8 | 있음 (단 D1) | 네 표기 모두 peppol 눌림, valid true, POST invoiceMethod=peppol. 2120은 checkValidity false, 안내문 en/sv 일치. **그러나 보내기 단추를 누르면 그대로 전송됨** |
| 9 | 있음 | 다시 열면 Peppol + public-body-auto, 556000-0000으로 고치면 email 눌림, 안내 없어짐 |
| 10 | 있음 | +21일: receive-quick 없음, done-opening-tight 문안(en/sv), 1280 x64 632×58, done-approve-by 없음 |
| 11 | 있음 | 빈 칸 보임, 556000-0000 사라짐, 212000-1124 보임 |
| 12 | 있음 | "The customer asks for the quote by 2027-01-15 (a wish, nothing was promised)." (internal, lang=en·sv) |
| 13 | 있음 | 178개 통과, "session 54" 두 묶음 8개 통과(읽기, 보관·기록, quote-bench-use, W4/W5, 받는 날 하한, 두 언어, reuse·작업 지시서) |
| 14 | 있음 | 오류 0, 넘침 0 (목록보다 넓게 6개 조합) |

## (c) 목록 밖 결함 (고치지 않음)

### D1 높음: 틀린 조직번호가 Peppol 상태로 전송됨 (회귀)
- 재현: GAL54, 단체·이름·메일·주소 채움, E-invoice (Peppol) 누름, #org-number에 2120(또는 212.000-1124, 556, 21200), 보내기 단추 클릭 또는 Enter.
- 실제: POST가 나가고 "Request received" 화면. orgNumber=2120, invoiceMethod=peppol, invoiceTo="Peppol ID missing: ask for it in the quote". 경고문은 보이지 않음.
- 비교: 직전 f6fcffb를 같은 방법으로 빌드해 보니 POST 0건, 조직번호 칸에 포커스(막힘).
- 원인: src/components/Order.tsx. pattern 속성을 없애고 setCustomValidity(1005-1010행 useEffect)로 바꿨는데, 보내기 단추 onClick(2741행)이 모든 입력에 guardBlank(1012-1016행)를 돌려 사용자 오류를 ''로 지움(빈칸뿐인 값이 아니면). 그 뒤 다시 렌더되지 않아 브라우저 검사를 통과.
- 테스트 178개는 이 화면 동작을 잡지 못함. docs/LOG.md의 "잘못된 번호는 …로 막음"은 사실과 다름.

### D2 중간: 40줄이 넘는 주문의 복사 링크가 말없이 잘림
- 재현: 45줄 주문(localStorage showroom-order-v1에 넣음) 전송 → 링크 복사 → 새 브라우저에서 열기.
- 링크에는 45줄, 열면 40줄. 잘렸다는 말 없음. "Link copied"와 "Opens the same pieces" 안내 그대로.
- src/core/cart.ts 100행 LINK_MAX_LINES, 137행 slice; src/components/Order.tsx done-link 단추.

### D3 낮음: 줄 표시(mark)의 자유 글이 링크에 실림
- 표시 "For Anna Svensson"이 있는 줄 → 링크에 *For%20Anna%20Svensson. 안내는 "It carries no name or address". src/core/cart.ts orderToLink(126-129행).

### D4 낮음: 개막일 뒤의 "견적 받을 날"에 아무 말 없음
- 개막 2027-01-19(+21일, 제작 기간 안), quote-by 2027-03-20 → 경고 없음. 늦음 경고는 승인 기한이 있을 때만. Order.tsx 2557행.

### D5 낮음: 키보드로 연도를 치는 동안 "That day has already passed" 가 깜빡임
- quote-by에 01152027 입력: 0002, 0020, 0202 단계에서 경고(role=status라 낭독될 수 있음). 마감일 칸에는 yearTyping 보호가 있으나 여기는 없음. Order.tsx 1160, 2556행.

### 참고(결함으로 세지 않음)
- 복사 링크에는 travel·quoteBy가 실리지 않음("같은 가구"라는 설계대로).
- 시도했으나 문제 없었던 것: 보낸 요청 변경(travel No로 바꾸면 POST no, replaces 붙음), 보낸 뒤 새로고침 후 링크 복사, 새 주문에 앞 소원이 안 남음, 클립보드 거절 시 prompt, 텍스트 사본에 두 항목, 기존 주문 위에 링크 열 때 안내, collect 값 이상(0, abc, 음수)·만료된 견적, handover 미선택 전송 차단, 키보드 Tab/Space/Enter.

## 확인하지 못한 것
- 실제 사이트 직접 열람(프록시 403). 배포된 파일이 로컬 빌드와 바이트까지 같은지.
- 실제 Netlify 양식 접수(모두 가로챔).
- 실제 휴대폰, Safari, Firefox, 낭독기. 스웨덴어 문장의 원어민 검토.
- 고객용 견적서의 새 줄과 기록 표 W4/W5는 화면으로 걷지 않음(테스트만).
