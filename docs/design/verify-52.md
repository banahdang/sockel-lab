# 검수 52 (2026-12-28, 독립 검수, 읽기 전용)

## 판정
**반영됨**: 떠 있는 커밋 = 푸시한 커밋 eaaac52, 검수 목록 1 ~ 12 모두 있음. 다만 목록 밖에서 높음 결함 2건(V1, V2).

## Netlify에서 읽은 값 (get-project → get-deploy-for-site, 한 번에 일치)
- deploy id: 6b32b1dc7fb4190d3b3fae49
- commit_ref: eaaac526ffa00c2ebf045718137192ba51784ad4 (branch main)
- state: ready
- published_at: 2026-12-28T19:00:57.104Z
- 접근 보호: 팀 SSO 로그인 필요(requiresSSOTeamLogin: true)

## 방법
- 위 커밋을 새로 복제, `npm ci`, `npm test`(164/164 통과), `npm run build`(성공, 500 kB 초과 청크 경고), `vite preview` 4199(검수 뒤 내가 띄운 PID만 종료).
- Chromium, 1280·390 폭 × en·sv 네 조합, 320 폭. 모든 POST는 page.route로 가로챔(10번과 빈 화면 철회 실패 확인만 500). 실제 제출 없음.
- 배포 주소 직접 열람: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 실제 오류는 로그인 화면이 아니라 `page.goto: net::ERR_TUNNEL_CONNECTION_FAILED` (프록시: "connect_rejected, HTTP 403 (this session's network settings don't allow this host)").

## 항목별
| # | 결과 | 본 값 |
|---|---|---|
| 1 | 있음 | `1 200 mm` 칸 그대로, "Every piece has at least one side under 1200 mm. …" / "Varje möbel har minst en sida under 1200 mm. …". ` 1200 mm`, `800 millimeter`, `800 millimetres` 판정 나옴. `80 cm` → `#narrowest-range` + "Use 800 mm"/"Använd 800 mm", 누르면 800 |
| 2 | 있음 | 질문·두 이름이 en/sv 목록 그대로, 둘 다 켜짐. 1280: x882 360×104 (y en 3604, sv 3574), 390: x48 322×104. 둘 다 끄면 "No finish is ticked: the quote asks which one." / "Ingen ytbehandling är vald: offerten frågar vilken.". 마감 하나 주문에는 `#sample-finishes` 0개(1280 en만 확인) |
| 3 | 있음 | POST `sample=requested: Birch, clear oil. Price in the quote`, "Finish sample first: Birch, clear oil" / "Ytprov först: Björk, klar olja" |
| 4 | 있음 | 문안·단추 en/sv 일치. 1280: x64 y372 632×135. 390: x20 y308 350×141(en), y349 350×158(sv). `sockel-replaces-v1` = 그 번호 |
| 5 | 있음 | `#replaces-top` "You are changing SK-…" / "Ni ändrar SK-…", POST `replaces=SK-…: changed by the customer before the quote, drop that request` |
| 6 | 있음 | POST form-name=order, orderRef, language, replaces=…WITHDRAWN…, items=none: withdrawal of SK-…, jobSheet (메일 없음). `#empty-withdrawn` 문안, 초점 그 줄, `#empty-replaces` 0, 저장소 null. 두 번 눌러도 POST 1번 |
| 7 | 있음 | Enter → `#empty-kept` 문안 en/sv, 초점 그 줄, 저장소 null, POST 0 |
| 8 | 있음 | 문안·단추 en/sv 일치, `#replaces-top`·`#replaces-line` 0개. 1280: x64 687×91, y358(en) / **y335(sv)**. 390: x20 y308 350×135(en), y348 350×152(sv) |
| 9 | 있음(아래 V1·V2) | Yes: 물음 사라짐, 초점 `#replaces-top`, POST replaces=…changed…. No: `#replaces-kept` 초점, replaces=none, belongsWith=none, 체크 꺼짐. 답 없이 바로 보냄: replaces=none. 단 그때 belongsWith = "SK-옛: quote both together, one freight line" |
| 10 | 있음 | 500 응답을 1.5초 늦춤: 그동안 `#done-change-btn` disabled, 실패 뒤 초점 `done-withdraw-btn`, 단추 다시 눌림, 실패 문안 en/sv 나옴 |
| 11 | 있음 | 164개 통과, "session 52" describe에 테스트 3개 |
| 12 | 있음 | 가로 넘침 0: 1280·390 en·sv의 첫 화면·STU52·견본 펼침·빈 화면·링크 질문, 320 en·sv의 STU52·보낸 뒤·질문·빈 화면. 화면 오류: 1280·390의 목록 확인 중에는 내가 일부러 낸 500의 console error 한 줄뿐, 320은 0, pageerror 0 |

## 목록의 글에서 실제와 다른 곳
- 8번의 위치 "1280에서 y 358"은 영어 값. 스웨덴어는 y 335.
- 4·8번의 390 크기(350×158, 350×152)는 스웨덴어 값. 영어는 350×141, 350×135.
- 9번 "답하지 않고 보내면 `replaces=none`"은 화면을 떠나지 않고 바로 보낼 때만 맞음(V1). 그리고 그때도 옛 요청과 "함께 견적"이 감(V2).

## 목록 밖 결함

### V1 (높음) 답하지 않은 링크 질문이 새로고침·다른 화면을 거치면 "대체"로 바뀜
- 재현 A: STU52 보냄 → Change the request → 같은 탭에서 `?order&items=podium.500.500.900.18.birch.oil*2&buyer=private`(질문 나옴) → 새로고침 → 질문 없어지고 "You are changing SK-…" → 보내면 `replaces=SK-…: changed by the customer before the quote, drop that request`. 1280 en·390 sv 둘 다.
- 재현 B: 질문 화면에서 답하지 않고 `?p=cube` → Add to order → 같은 결과(질문 0개, 대체 띠).
- 재현 K: 질문 화면에서 줄을 모두 Remove → 빈 화면에 `#empty-replaces`도 질문도 없음(저장소에는 번호가 남음) → 큐브를 담으면 대체 띠가 나오고 보내면 replaces=SK-… .
- 영향: 링크의 다른 주문이 옛 요청을 버리게 함(검수 51의 D2가 이 길로 남음). 띠는 보이지만 고객은 고른 적이 없음.
- 위치: `src/components/Order.tsx` 921~922(`replaces`/`replaceAsk` 초기값이 `linked`에만 의존), 741~747 부근(주소에서 `items`를 지워 새로고침 뒤 linked가 아님).
- 제안: 답하지 않은 상태를 sessionStorage에 따로 두고, 답이 있을 때까지 `replaces`로 읽지 않음. 빈 화면에도 물음을 유지.

### V2 (높음) 답하지 않고 보내면 옛 요청과 "함께 견적, 운임 한 줄"이 감
- 재현: V1의 질문 화면에서 답 없이 이름·메일·수령·확인 후 보냄. `#belongs-with`가 켜져 있고("Hör ihop med SK-…" 캡처 verify52/ask-390-sv.png) POST `belongsWith=SK-…: quote both together, one freight line`. 네 조합 모두.
- 영향: 링크가 옛 주문의 고친 판이면 같은 가구가 두 번 견적·제작될 수 있음(51차 F1에서 막은 것과 같은 해).
- 위치: `Order.tsx` 937~939(`belongs` 기본 켜짐), `choicesFor`의 `belongsWith`와 submit의 `body.set('belongsWith', …)`(`lastRef !== replaces`만 봄, `replaceAsk`는 안 봄).
- 제안: `replaceAsk`가 남아 있는 동안 `lastRef === replaceAsk`면 체크 칸을 숨기거나 끄고 `belongsWith=none`.

### V3 (중간) 견본 마감의 체크를 끈 것이 사라짐
- 재현: STU52 → 견본 체크 → `#sample-finish-raw` 끔 → 새로고침(또는 `?p=cube`에 갔다 `?order`) → 다시 켜짐. 또는 그대로 보낸 뒤 Change the request → 손대지 않고 다시 보냄 → 첫 번째 `requested: Birch, clear oil`, 두 번째 `requested: Birch, unfinished (sanded); Birch, clear oil`.
- 위치: `Order.tsx` 927(`sampleSkip`이 메모리 state뿐), `changeSent`의 `saveChoices(...)`에 `sampleFinishes` 없음.
- 제안: 탭 저장소(선택값)에 함께 두고 changeSent에서 되돌림.

### V4 (낮음) 문 폭 칸 16자에 긴 표기가 잘려 읽히지 않음
- `1 200 millimetrar` → `1 200 millimetra`, ` 1 200 millimeter` → ` 1 200 millimete`: 둘 다 판정 대신 범위 안내. (`1 200 millimetres`는 `…metre`로 잘리지만 읽힘.)
- 위치: `Order.tsx` 2271 `slice(0, 16)`, `src/core/cart.ts` 331. 제안: 24자.

### V5 (낮음) 빈 화면에서 철회한 뒤 새로고침하면 철회 확인 줄이 사라짐
- 재현: 빈 화면 `#empty-withdraw` → 새로고침 → 번호도 "withdrawn"도 없는 "Nothing here yet.". 보낸 뒤 화면의 철회는 새로고침에도 남음(51차 설명, 이번에 다시 확인하지 않음).
- 위치: `Order.tsx`의 `emptyWithdrawn` state(메모리뿐). 제안: 탭 저장소에 보관.

## 옆길에서 문제없던 것
- 보내기·빈 화면 철회를 두 번 눌러도 POST 1번. 빈 화면 철회 실패(500) 시 문안, 초점 `#empty-withdraw`, 번호 유지. "Keep" 뒤 새로고침에도 물음이 돌아오지 않음. 질문 단추는 Tab으로 닿음.

## 보지 못한 것
- 배포 주소의 실제 화면(연결 거부), Netlify Forms에 실제 접수되는지(제출 안 함).
- 실제 휴대폰·Safari·낭독기, 스웨덴어 원어민 검토.
- 내부 화면(기록 표)이 빈 화면 철회(메일 없음)를 어떻게 다루는지, 인쇄, 사본 .txt 내려받기 내용.
