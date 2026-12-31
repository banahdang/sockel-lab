# 64차 독립 검수 결과 (커밋 667ad3e)

검수일 2026-12-31. `git clone` 뒤 `667ad3e10524d9cebe85fae49fb90aaa08d46003`을 빌드해 `http://localhost:4199/`에서 Chromium(Playwright)으로 확인. POST는 모두 가로챘고 localhost 밖으로 나가는 브라우저 요청은 0. 배포·push·메일·실서버 양식 전송 없음. 내가 띄운 미리보기 서버는 종료함.

## 1. 기본 확인
| 항목 | 결과 |
|---|---|
| 커밋 메시지에 `[skip netlify]` | 있음 (제목 끝) |
| `netlify.toml` ignore의 `-lt 20270201` | 있음: `[ $(date -u +%Y%m%d) -lt 20270201 ] \|\| git diff --quiet ...` |
| `npm ci` | 성공, 취약점 0 |
| `npm test` | **200 / 200 통과** (파일 1개). `session 64` 묶음 테스트 2개 통과 |
| `npm run build` | 성공 (500 kB 초과 청크 경고만) |

## 2. 검수 목록: 8 / 8 있음
1280(en), 390(sv)에서 확인. 320(en)도 함께 돌림.

**1. 반입 단추 넷: 있음**
- 질문 "How far should the carrier bring the pieces?" / "Var ska möblerna lämnas?" (단추 묶음의 aria-label도 같음)
- "To the street door (standard)"(눌림) / "To our loading dock (standard)" / "Carried indoors, ground floor" / "Carried indoors, stairs or lift"
- "Till porten (standard)"(눌림) / "Till vår lastkaj (standard)" / "Inbärning, markplan" / "Inbärning via trappa eller hiss"
- 자리(문서 좌표):

| 폭 | 목록 | 줄을 모두 펼친 상태(측정) | 처음 연 상태(측정) | 크기 |
|---|---|---|---|---|
| 1280 | (854, 1549) | (854, 1549) | (854, 1549) | 388 × 110, 두 줄 두 칸 |
| 390 | (20, 4215) | (20, 4215) | **(20, 3719)** | 350 × 162, 한 줄씩 |
| 320 | (20, 4838) | (20, 4838) | **(20, 4256)** | 280 × 162 |

- 차이: 390·320의 목록 y값은 `[id^=line-more-]`를 모두 펼친 뒤에만 나옴(`walk-64.cjs`로 일치). 목록에는 이 조건이 적혀 있지 않음. 크기와 x는 같음.

**2. 하역장 선택: 있음**
- 둘째 단추 aria-pressed true
- "Standard for pallet freight, no extra charge: the driver unloads at your loading dock, and the carrier is told there is one. You move the pieces in from there."
- "Standard för pallgods, utan tillägg: chauffören lossar vid er lastkaj, och transportören får veta att det finns en. Därifrån tar ni in möblerna själva."
- `#access-details`: 하역장에서는 없음, 셋째·넷째에서는 있음

**3. 보낸 뒤 화면과 POST: 있음**
- "Unloaded at your loading dock (standard)" / "Lossas vid er lastkaj (standard)"
- `deliveryAccess` = `loading dock (standard)`, 기록의 `choices.access` = `dock`

**4. `&c=access.dock`: 있음** (단추 상태 0,1,0,0)

**5. 맞춘 높이 안내: 있음** (`#height-hint-1`)

| 입력 | 1280 en (앞의 "300 to 1200 mm, in 10 mm steps." 뒤) | 390 sv ("300 till 1200 mm, i steg om 10 mm." 뒤) | `#height-do-1` |
|---|---|---|---|
| 605 | Adjusted to 610 mm, the nearest height we make: 4 400 kr each. | Justerat till 610 mm, närmaste höjd vi tillverkar: 4 400 kr per styck. | 켜짐 |
| 5 | Adjusted to 300 mm, ...: 3 750 kr each. | Justerat till 300 mm, ...: 3 750 kr per styck. | 켜짐 |
| 1104 | Adjusted to 1100 mm, the nearest height we make. That is the height this line already has. | Justerat till 1100 mm, närmaste höjd vi tillverkar. Den höjden har raden redan. | 꺼짐 |
| 600 | 600 mm high: 4 350 kr each. | 600 mm hög: 4 350 kr per styck. | 켜짐 |

추가로 9999 → 1200 안내, 1100 → "That is the height this line already has."(꺼짐), 빈 칸 → 범위만(꺼짐). 휴대폰 폭에서는 줄을 펼쳐야 `#height-add-1`이 보임.

**6. 날짜 묶음 머리말: 있음**
- "Day the installation starts (latest delivery day), or delivery on an exact day" / "Dag då installationen börjar (sista leveransdag), eller leverans en exakt dag"
- 참고: 390·320에서는 접혀 있고, 1280에서는 처음부터 펼쳐져 있음(코드상 폭 900 이상이면 열림). 잘림 없음.

**7. 테스트: 있음** (200개, `session 64` 2개)

**8. 화면 오류 0, 가로 넘침 0: 있음**
- 1280 en·390 sv·320 en의 첫 화면, 구성기, 칸을 채운 `GAL`, 보낸 뒤 화면 모두 `scrollWidth − clientWidth` = 0, pageerror 0, console error 0, 중복 id 0

## 3. 목록 밖 확인
| 확인 | 결과 |
|---|---|
| 키보드: Tab으로 네 단추를 차례로, Enter/Space | 정상(1280·390). aria-pressed가 하나만 true, 초점 테두리 2px |
| Delivery → Collection → Delivery | 수령에서는 묶음이 사라지고, 돌아오면 하역장 유지 |
| 하역장 고른 뒤 새로 고침 | 유지(링크로 연 주문, 저장된 주문 모두). 구성기를 다녀와도 유지 |
| 주문 링크 복사 / 메시지 복사 / 보낸 뒤 링크 | 모두 `c=access.dock` 포함. 새 창에서 열면 하역장 눌림. (메시지 본문에 "하역장"이라는 말은 없고 링크에만 있음) |
| 보낸 요청 고치기(`#done-change-btn`) | 하역장 유지 |
| 보낸 뒤 화면, 내려받은 사본 | "Unloaded at your loading dock (standard)" / "Lossas vid er lastkaj (standard)" 있음 |
| `?internal` 작업 지시서: 배송+하역장 | "- UNLOADING: the customer has a loading dock. Say so in the carrier booking." |
| 배송+문 앞(기본) | "- UNLOADING: at the street door (the customer did not choose a loading dock). Say so in the carrier booking." |
| 배송+1층 반입 | UNLOADING 없음, CARRY-IN 있음 |
| 수령 | UNLOADING 없음. 실제 전송에서도 `deliveryAccess` = "n/a (collection)", 보낸 뒤 화면에 반입 말 없음 |
| 기록(JSON) → 작업 지시서 | `dock`이 읽히고 UNLOADING 줄 유지(함수로 확인) |
| 스웨덴어 | 주문 화면에서 영어로 남은 줄을 찾지 못함. 새 문장에 뚜렷한 오류 없음(원어민 검토 아님) |

## 4. 결함
높음·중간 없음.

**낮음 1. 예전 기록의 `kerb`가 "하역장을 고르지 않음"으로 단정됨**
- 64차 전에는 `kerb`가 "문 앞 또는 하역장"이었고 고객이 구별해 고를 수 없었음. 이제 작업 지시서는 "at the street door (the customer did not choose a loading dock)"라고 씀.
- 재현: 기록의 `choices.access`를 `kerb`로 두고 승인일을 넣어 `jobSheetFromRecord` 실행. 떠 있는 옛 빌드에서 받은 요청이 있다면 해당.
- 같은 문장은 기본 선택을 손대지 않은 고객에게도 붙음.

**낮음 2. 주문 명세서(보낸 뒤 화면의 두 번째 내려받기)에 하역 방식이 글로 없음**
- 재현: 하역장 선택 → 전송 → `#done-sheet-top` → 파일에 "dock"은 링크의 `c=access.dock`에만 있음.
- 견적서 문구도 코드상 "Delivered to the address in your request"뿐이고 하역 방식은 없음(견적서는 생성해 보지 않음).
- 요청 사본(.txt)에는 있음.

## 5. 검수 목록 문서에 대한 참고 (사이트 결함 아님)
- 시험 링크 `GAL`의 마감 `oil`은 실제 id가 아님. 조용히 `birch`(Birch, clear oil)로 읽혀 결과는 의도와 같고, 복사되는 링크에는 `birch`로 나옴.
- 390·320 좌표는 줄을 모두 펼친 상태의 값(위 1번).
- 항목 6의 "접힌 묶음"은 1280에서는 펼쳐져 있음.

## 6. 확인하지 못한 것
- https://sockel-lab.netlify.app (로그인 뒤라 열지 않음), Netlify의 배포 상태
- 실제 휴대폰, Safari, Firefox, 화면 낭독기
- 스웨덴어 원어민 수준의 검토
- 내부 화면에서 기록을 붙여 넣어 견적·승인을 거치는 조작(함수 수준으로만 확인), 견적서 생성

## 작업 흔적
- 작업 폴더: `/tmp/claude-0/-home-claude/1b314539-c6eb-555a-bd03-53bd24eae5df/scratchpad/verify64/` (복제본, `walk.cjs`, `mine.cjs`, `two.cjs`, `three.cjs`, `out/`)
- 복제본 안에 임시 테스트 파일을 만들었다가 지움(`git status` 깨끗). `/home/claude/sockel-lab`은 건드리지 않음.
