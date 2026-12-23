# 32차 검수 (독립 검수, 2026-12-23 UTC)

## 판정: 반영 안 됨

- 떠 있는 커밋: `6b46ca57b659b16c624ef5be6ed61f6cb5c53e41` (24차, 커밋 2026-12-21T20:10:02+01:00), deploy `6b29798e43eecc353a8a8bda`, state `ready`, published_at `2026-12-21T19:10:29.976Z`.
- 푸시한 커밋 `ecf9dde`(사이트 코드는 `0d2fc9d`)는 배포되지 않음.
- `ecf9dde`를 따로 빌드하면 검수 목록 10항목이 모두 있음. 배포 주소에는 1~9번이 없음.

## (a) 떠 있는 판

| 회차 | 읽은 시각 (`date -u`, 호출 직후) | currentDeploy / commit_ref | 비고 |
|---|---|---|---|
| 1 | 19:13:33 | 6b29798e… / 6b46ca5 | |
| 2 | 19:16:04 | 같음 | 2분 이상 뒤 |
| 3 | 19:17:23 | 같음 | 간격 약 80초(2분 미달) |
| 4 | 약 19:18:18 | 같음 | `sleep 120`과 병렬로 실행돼 간격이 약 1분(2분 미달) |
| 5 | 19:20:26 | 같은 deploy id | `get-project`만 읽음. commit_ref는 같은 deploy의 앞선 값 |

`netlify-open-deployments` (19:13경): 최근 5건이 모두 `"state":"skipped"`, `"error":"Skipped due to account credit usage exceeded"`. 맨 위는 `6b2c1d415f71064b40617fb5`, createdAt `2026-12-23T19:13:05.437Z`, 제목 "Session 32: records (…), prospects with southern Swedish galleries (240), workshop questionnaire item 19"(= ecf9dde의 푸시). 나머지 네 건은 31차 두 건, 30차 두 건.

`git log --oneline 6b46ca5..ecf9dde -- src index.html public`:
```
0d2fc9d Session 32 …
ab8de18 Session 31: a line break in a mark becomes a space
051a0b2 Session 31: fixes after verification …
0cc3d7e Session 31: the 3D model hint names the format …
cc08d4e Session 31: a mark per order line …
f9d3420 Session 30: fixes after verification …
590861a Session 30: audiences as tabs …
9aef8a9 Session 29: fixes after verification …
1254366 Session 29: finish samples can be requested on their own (?sample) …
9e25014 Session 28: order link carries the choices …
ac4c184 Order sheet: no sideways overflow when opened on a phone …
037e974 Session 27: quantity in the configurator …
dd45e7e Session 26: specification sheet …
36c2df7 Session 25: drawings as DXF for CAD …
```

배포 주소: `curl`로 한 번만 시도. 네트워크가 호스트를 거절함: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`, `curl: (56) CONNECT tunnel failed, response 403`. 로그인 화면은 보지 못함(`get-project`에는 `"requiresSSOTeamLogin":true`). 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.

## (b) 내용

| | 떠 있는 커밋 6b46ca5 | ecf9dde |
|---|---|---|
| `npm ci` / `npm run build` | 통과 (500 kB 청크 경고) | 통과 (같은 경고) |
| `npm test` | 60 passed | 90 passed |

Chromium, 1280·390, 영어·스웨덴어.

| # | 항목 | 6b46ca5 | ecf9dde |
|---|---|---|---|
| 1 | 접힌 표시 단추 | **없음** (줄 셋만 있고 단추·칸 없음, "Anna K"도 안 보임) | 있음 |
| 2 | 누르면 칸·초점·안내·문자 거르기·Remove | **없음** | 있음 |
| 3 | 개인 고객의 지급 문장 | **없음** (대신 "Card payment is being set up; until then we send a payment link." / "Kortbetalning är på väg; …") | 있음 |
| 4 | 학생 탭 여섯 줄 | **없음** (탭 없음, 다섯 줄, 은행 이체 문장 없음) | 있음 |
| 5 | quoted → approved → ready | **없음** (내부 화면에 기록 내려받기·`#record-paste` 없음) | 있음 |
| 6 | 인도 확인서·handed over | **없음** | 있음 |
| 7 | 청구서 초안 | **없음** | 있음 |
| 8 | invoiced·quote 없는 기록 | **없음** | 있음 |
| 9 | 내부 단추 모양 | **없음** (대상 단추가 없음. 작업 시트의 단추 3개는 1px·6px·39px) | 있음 |
| 10 | 넘침 0·오류 0·테스트 90 | **일부** (본 화면은 넘침 0·오류 0, 테스트는 60) | 있음 (넘침 측정 52건 모두 0, 오류 0) |

### ecf9dde에서 잰 값
- 1: 단추 y 390에서 434 / 1,201, 1280에서 442 / 1,040. 폭 143(sv 168), 높이 40. 모두 목록과 같음.
- 2: 초점이 `mark-1`로 감. 값 `2:1 A+B,x`. Remove 뒤 `mark-1`="Anna K", 단추 `mark-add-2`.
- 4: 묶음 높이 390에서 791(sv 840), 1280에서 459. 목록과 같음.
- 5: 파일 이름과 `quote` JSON이 목록과 글자까지 같음. 상태 글·꺼진 단추·켜짐·`status` "ready" 확인.
- 6: 인도 확인서 2,912 B. `status` "handedOver".
- 7: 초안 2,474 B(sv 2,497 B). 목록의 문자열 모두 있음, `Due: 2027-01-22`(오늘+30), sv 제목 "Fakturautkast …", 390 넘침 0.
- 8: `…-invoiced.json`, "Invoiced 2026-12-23 as 1001. …", 목록 끝 "invoiced: 2026-12-23", "paid: next". quote를 지우면 문구와 꺼진 단추.

### 목록의 글·수치와 다른 점
- 1번 "줄 높이 304 / 295 / 304, 246 / 254 / 246": 이 값은 줄 안의 `.order-spec` 높이와 정확히 같음. 줄 전체(`article.order-item`)는 390에서 388 / 379 / 388, 1280에서 295 / 303 / 295. 값이 틀린 것이 아니라 무엇을 잰 것인지 목록에 없음.
- 9번 "내부 화면의 단추 … 1 px·4 px·약 35 px": 기록 화면의 단추는 맞음. 같은 내부 화면 위쪽 작업 시트의 "Download job sheet (.txt)", "… cutting list (.csv)", "… order record (.json)", "… handover receipt (.html)"은 6 px·39 px. 390에서 "Download customer quote SK-…-Q2"는 두 줄이 되어 52 px. 목록의 "Download job sheet …"는 어느 쪽인지 모호함.
- 그 밖의 차이는 찾지 못함.

## 목록 밖 결함 (ecf9dde 빌드, 떠 있는 판에는 해당 기능이 없음)

심각: 없음.

1. **보통. 줄을 지우면 초점이 다른 표시 칸으로 튐.** 재현: `/?order&items=podium.300.300.900.18.raw.domino*1~podium.300.300.1100.18.raw.domino*1`, `mark-add-2` 누름 → 아무것도 치지 않고 제목을 눌러 초점 해제 → 첫 줄 "Remove". 결과: `document.activeElement`가 `mark-1`(빈 칸). 휴대전화에서는 자판이 올라오고 화면이 밀릴 것(추정). 3줄에서 1·3을 열고 2를 지우면 `mark-2`로 초점, scrollY 496. 원인 추정: `Order.tsx`의 줄 key에 index가 있어 다시 만들어지고 `autoFocus`가 다시 걸림.
2. **보통. 청구서 초안이 입력한 청구일(`#i-date`)을 무시함.** 재현: handedOver=2026-12-15인 기록을 붙임, `#i-date`=2026-12-16, `#i-number`=1001, 고객 입력, 초안 내려받기. 결과: "Invoice number: 1001"은 들어가는데 "Invoice date: 2026-12-23"(오늘), "Due: 2027-01-22"(오늘+30).
3. **보통. 인도 확인서에 줄 표시가 없음.** 재현: 표시 `P-01`인 기록을 ready까지 진행 → `#record-receipt`. 파일에 P-01이 없음. 학생 탭은 반 주문에서 줄마다 이름을 적으라고 안내하는데, 인도 때 누구 것인지 확인서로는 알 수 없음.
4. **가벼움. 개인 고객 초안의 줄 금액이 부가세 제외.** 재현: 내려받은 기록의 `choices.customer`를 `"private"`로 고쳐 붙임, `#q-paytext`·`#q-withdrawal` 등 채워 invoiced 직전까지. 견적은 단가 6 375 kr·운임 1 500 kr(포함), 초안은 5 100 kr·1 200 kr(제외). 합계 14 250 kr는 같음. "Due: as stated in the quote"라 만기일 날짜가 없음. 흐름 자체는 끝까지 됨.
5. **가벼움. 인도 확인서에 viewport meta가 없음.** 파일을 390 폭 모바일(isMobile)로 열면 레이아웃 폭 980(글씨가 작아짐). 데스크톱 390 창에서는 넘침 0. 초안에는 meta가 있음.
6. **가벼움. 청구서 초안: 띄어쓰기 없는 긴 고객 칸이 390에서 넘침.** `#i-customer`에 `A` 46자 → 넘침 43 px, 55자 → 126 px. 실제 꼴의 이름·주소·이메일(약 47자, `@`·`.` 포함)은 0.
7. **가벼움. 손으로 고친 기록이 화면 전체를 백지로 만듦(새로고침 필요).** handedOver 기록에서 `"quote": {}` → `Cannot read properties of undefined (reading 'reduce')`. approved 기록에서 `"dates.approved": 1` → `e.date.slice is not a function`. `choices` 삭제 → `Cannot read properties of undefined (reading 'invoice')`.
8. **가벼움. 할 수 없는 일을 안내함.** quote 없는 handedOver 기록의 "… Make the quote again, …": 승인 뒤에는 견적 칸(`#q-ready`)이 없어 다시 만들 수 없음.
9. **가벼움. "오늘"이 UTC 날짜.** 재현: 시간대 Europe/Stockholm, 시계 2026-12-23T23:30Z(현지 24일 00:30), approved 기록, `#s-date`=2026-12-24 → "The day cannot be in the future.", `max`=2026-12-23.
10. **가벼움. 송장 번호 검사.** `#i-number`에 `...`도 "Ready to record.". `<b>`는 말없이 `b`로 바뀌는 식(켜짐까지만 확인, 저장 값은 코드의 정규식으로 판단).

참고(결함으로 세지 않음): 참조번호가 같은 다른 기록을 붙이면 `#i-customer`에 친 값이 남음(참조번호가 다르면 비워짐).

문제 없었던 것: 표시 칸을 열고 비우면 칸과 안내가 남음(오류 없음). 링크로 온 "Anna K"를 비워도 칸이 남음. 언어를 SV로 바꿔도 고친 표시가 유지됨. 키보드: Tab으로 "+ Add your own mark"에 닿고(검은 2 px 초점 테두리) Enter·Space로 열리며 초점이 칸으로 감, Tab·Shift+Tab 정상. 잘못된 날짜(견적 전 승인, 승인 전 ready, ready 전 인도, 인도 전 청구, 미래 날짜)는 모두 이유와 함께 거절됨. 보통 길이 자료의 초안·확인서는 390 창에서 넘침 0.

## 보지 않은 것
- 배포 주소의 실제 화면(호스트 거절), Netlify 양식 등록.
- 인쇄·PDF 모양, 화면 낭독기, Chromium 밖의 브라우저, 실제 휴대전화와 자판.
- 스웨덴어 문장의 원어민 수준 검토.
- `#record-file`(파일 선택)로 기록 열기(붙여넣기만 씀).
- 25~31차의 검수 목록, `ecf9dde`의 문서 변경 내용, 프로젝트 문서.

## 규칙에 대해
- 읽기 전용을 지킴. 푸시·배포·양식 전송·로그인 시도 없음. `/home/claude/sockel-lab`은 건드리지 않음.
- 배포 판 읽기 3·4회의 간격이 2분에 못 미침, 5회는 `get-project`만 읽음(위 표).
- 띄운 미리보기 서버(포트 4611·4612)는 작업 폴더를 확인한 PID만 종료함.
- 파일은 `…/scratchpad/verify32/`와 이 보고서에만 씀(도구가 큰 출력을 자체 폴더에 저장한 것은 예외).
