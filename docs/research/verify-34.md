# Sockel 34차 독립 검수 (2026-12-24, 시각은 모두 UTC)

## 판정: 반영됨
- 떠 있는 커밋: `0dc768bd7548fe6f9b7117d8cbce1a6c57c03d8b` (올린 커밋과 같음)
- state `ready`, published_at `2026-12-24T07:21:13.345Z`, context production, branch main, deploy `6b2cc7de4946748f93ae310b`
- 검수 목록 10개 항목 모두 있음. 확인한 것은 이 커밋을 받아 로컬에서 빌드한 판이며, 배포 주소의 화면은 직접 보지 못함.

## (a) Netlify 읽기 (읽기 1회로 일치해 더 읽지 않음)
| 시각 | 호출 | 결과 |
| --- | --- | --- |
| 07:21:23~07:21:25 | get-project | currentDeploy.id `6b2cc7de4946748f93ae310b`, ready, requiresSSOTeamLogin true |
| 07:21:25~07:21:30 | get-deploy-for-site | commit_ref 0dc768b…, ready, created 07:21:02, published 07:21:13, skipped null, error_message null |
| 07:29 무렵 | get-forms-for-project | 폼 `order`에 invoiceMethod, invoiceTo, orgNumber 등록. `sample` 폼도 있음. 두 폼 모두 submission_count 0 |

- 시각은 호출 앞뒤에 찍은 `date -u` 사이의 범위임.
- 배포 목록을 읽는 도구가 없어, 건너뛰었거나 실패한 다른 배포는 확인하지 않음.

## 배포 주소 직접 열람
WebFetch 1회 실패. 메시지 그대로: `PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings.`
막힌 주소: https://sockel-lab.netlify.app. 다시 시도하지 않았고 curl로도 돌아가지 않음. 로그인 화면 자체는 관찰하지 못함(Netlify 설정상 팀 로그인 필요). **직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.**

## (b) 빌드
`git checkout 0dc768b` → `npm ci`(취약점 0) → `npm test` 93/93 통과 → `npm run build` 성공(500 kB 초과 청크 경고) → `vite preview --port 4835`. Chromium, 폭 1280/390, EN/SV. POST "/"는 가로채 200으로 답함.

| # | 판정 | 근거 |
| --- | --- | --- |
| 1 | 있음 | 제목·단추 넷의 EN/SV 문구 일치, 두 줄에 둘씩. 1280: 191×36, email y=540. 390: 172×36, y=2095. 처음 aria-pressed는 email, select 0개 |
| 2 | 있음 | input type=email, 이름표와 안내 EN/SV 일치 |
| 3 | 있음 | text, placeholder `0007:5560000000`, 안내 일치, "optional" 사라지고 required. 조직번호를 비우면 POST 0건, 포커스가 org-number |
| 4 | 있음 | portal/post 모두 textarea, org-number는 optional, 안내 일치 |
| 5 | 있음 | POST 1건: invoiceMethod=peppol, invoiceTo=0007:5560000000, orgNumber=556000-0000. 보낸 뒤 넘침 0(네 조합) |
| 6 | 있음 | Private에서 청구 단추 0개, Terms는 닫혀 있고 첫 줄 EN/SV 일치, 옛 글 없음. 회사로 되돌리면 단추 복귀 |
| 7 | 있음 | `#overdue` 문구 일치, 단추 235×34 / 244×34. 내려받은 파일 2개의 이름·첫 줄·본문 문장 일치, kr·%·SEK 없음 |
| 8 | 있음 | SOON: "Invoiced 2026-12-20 as 1001. Due 2027-01-19.", 단추 0. PAID: "Paid 2026-11-20 (invoice 1001). This order is closed…", 단추 0. HAND도 단추 0 |
| 9 | 있음 | count 문구 일치. 390: 머리 줄은 1×1로 숨김, 카드 4개(1px 테두리), 표 폭 350, 가로 넘침 0, overdue 붉은색 rgb(170,17,17). 1280: 머리 줄 있는 표(폭 687) |
| 10 | 있음 | 첫 화면·주문·보낸 뒤·내부 화면 넘침 0, console error/pageerror 0, 테스트 93개. 내부 화면은 `&lang=sv`에서도 영어 |

## 깨 보기
- 키보드: reference 칸에서 Tab 네 번으로 단추 넷을 차례로 지나고 다음 Tab은 `#invoice-to`. Enter(email, portal)와 Space(peppol, post)가 작동. focus-visible 2px 실선 테두리 보임(1280, 390).
- 잘못된 이메일 `not-an-email`과 공백만 넣은 이메일은 막힘.
- Peppol 선택 뒤 EN→SV 전환: 선택·입력값·required 유지.
- Peppol → Private → 회사: 선택(peppol)은 유지, `#invoice-to` 입력값은 비워짐.
- Peppol 선택 뒤 새로고침: email로 돌아감(선택이 남지 않음).

## 발견한 결함 (폭 1280, 390에서 같음)
1. **낮음~중간. 공백만 넣어도 필수 칸을 통과함.** 재현: `/?order&items=podium.300.300.1100.18.raw.domino*3~podium.400.400.900.18.raw.domino*2` → E-invoice (Peppol) → `#invoice-to`와 `#org-number`에 공백 3개, organisation·name·email·deliveryAddress는 정상 값 → 보내기. 결과: POST가 나가며 `invoiceTo="   "`, `orgNumber="   "`. Supplier portal의 textarea도 공백만으로 전송됨. 청구할 곳이 없는 주문이 접수될 수 있음.
2. **낮음. Peppol ID·GLN의 형식 검사가 없음.** 같은 화면에서 `hello <script>&=%å`나 x 400자를 넣어도 전송됨(길이 제한도 없음). 화면 넘침이나 오류는 없었음. 의도한 설계일 수 있음.
3. **낮음. 청구 방식을 바꾸면 입력한 값이 지워짐.** email 칸에 `a@b.se` → Peppol → PDF by email: 빈칸. Private에 갔다 와도 `#invoice-to`가 빔.
4. **참고.** 새로고침하면 청구 방식이 email로 돌아감.
5. **외관.** 390 내부 화면: 독촉 안내문의 첫 몇 단어("A first reminder")가 스웨덴어 단추 옆에 붙고 나머지가 아래 줄로 끊김. 카드의 "kr ex VAT:" 줄만 오른쪽 정렬이고 다른 줄은 왼쪽 정렬. 겹침이나 잘림은 본 화면에서 없었음.

## 검수 목록의 부정확한 곳
- 틀린 문구·수치는 찾지 못함.
- 읽을 때 참고: 9번의 18 300 kr은 견적 합계(운임 1 200 kr 포함)이고, 같은 파일의 기록 화면 위쪽은 17 100 kr ex VAT를 보임(fixture JSON에서 확인). 목록은 이 차이를 적지 않음.

## 확인하지 않은 것
- 배포 주소의 실제 화면, 실제 Netlify 양식 접수(POST는 로컬에서 가로챔)
- 실제 휴대전화, Chromium 밖의 브라우저, 화면 낭독기, Shift+Tab
- SV→EN 방향의 전환, 개인 고객 주문 보내기, 독촉문 밖의 내려받기
- 34차 목록 밖의 기능(25~32차 재확인 포함), 문서·잠재 고객 자료
- 스크린샷은 일부만 눈으로 봄(390의 카드, Peppol 양식 SV, 독촉 단추, 포커스, 보낸 뒤 화면)

## 자료
`/tmp/claude-0/-home-claude/b418b022-3855-517b-88d7-373aa99b82d2/scratchpad/s34/verify/` 의 `run.txt`(전체 출력), `scripts/run.cjs`, `shots/`, `dl/`. 내가 띄운 preview(4835)는 종료함. 4834의 preview는 내 것이 아니라 그대로 둠. git push, 배포, Netlify 설정 변경은 하지 않음.
