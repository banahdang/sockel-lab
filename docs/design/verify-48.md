# 48차 독립 검수 (2026-12-27)

## 판정: 일부만
사이트 변경(1~12번)과 테스트(13번)는 모두 있음. **14번의 한 칸만 불일치**: `?order&internal` 320 px에서 가로 넘침 44 px(en·sv). 이전 커밋 b2d646c 빌드에서도 같은 44 px이므로 이번 배포에서 생긴 것도, 배포가 빠진 것도 아님. 목록의 "0" 주장이 틀린 것.

## 배포 상태
- live commit_ref: `603cd608965c8e562d13cf93e651923d6b43080c` (= 검수 대상)
- state: `ready`, published_at: `2026-12-27T19:14:44.571Z`, deploy id `6b316398e52d20d645d3196c` (재확인 불필요)
- 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함
  - WebFetch 오류: "PROVENANCE_REQUIRED: The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings." (막힌 주소 https://sockel-lab.netlify.app . 로그인 화면까지 가지 못함. 재시도 안 함)

## 빌드
`npm ci` 통과(취약점 0), `npm test` **148 / 148 통과**, `npm run build` 통과(500 kB 초과 청크 경고만). `vite preview --port 4311`, Chromium, POST는 모두 가로챔.

## 항목별
| # | 결과 | 잰 값 |
|---|---|---|
| 1 | 있음 | `#strip-date`는 `#ready-strip` 바로 다음 요소. 글 en/sv 일치. 1280: x 64, 폭 687, 높이 40. 390: x 20, 350 × 40. 320: 폭 280, 높이 63 |
| 2 | 있음 | 2027-03-20 → "In time, if the drawings are approved by 13 February 2027…" / "Hinner, om ritningarna godkänns senast 13 februari 2027…". 2027-01-15 → "Tighter than the usual 5 weeks…" / "Snävare än…". `[name=deadline]` 값 같이 바뀜 |
| 3 | 있음 | 212000-1124 → `#public-body-hint`와 `#public-body-peppol`(en/sv 문안 일치). 누르면 Peppol 단추 켜지고 안내 사라짐. 556677-8899 안내 없음 |
| 4 | 있음 | 1280·390·320, en/sv: 금액 4개와 2027-01-20 모두 한 줄, 날짜 `span.nowrap`, 넘침 0 |
| 5 | 있음 | 390·320: 나눈 뒤 [true,true] → `#line-more-1` → [false,true]. 1280에는 단추가 안 보임(정상) |
| 6 | 있음 | quote both: "Freight, or none if you collect: the quote states both totals" / "both in the quote"(sv 일치), `#collect-instead` 없음. delivery: "Freight" + 링크 복귀 |
| 7 | 있음 | `role="group"`, `aria-labelledby="handover-title"`(H2). 320: 세로, 각 280 × 44. 390: 한 줄, 각 113 × 68 |
| 8 | 있음 | 390·320: 빈 표시 칸을 연 뒤 단추 남음, aria-expanded true → 누르면 false, 줄 닫힘 |
| 9 | 있음 | 390·320, en/sv: 화면이 붙은 상태에서 초점 32개, 가려진 것 0(로그의 39개와는 세는 범위가 다름: 3D 화면 안 요소 제외). `#sets` 위쪽 y 251.75, 3D 아래 끝 240 |
| 10 | 있음 | `#belongs-line`이 "Who is ordering?" 아래(1280: 155 > 122, 390: 1832 > 1799). 체크 해제 후 새로고침해도 해제 상태 |
| 11 | 있음 | `sockel-order-sheet.html`을 실제로 받음: quote both일 때 두 합계 문장(en/sv) 있음, delivery일 때 없음 |
| 12 | 있음 | POST `orderRecord.choices.language` = "sv"/"en". sv 기록 → "Quote in Swedish", 고객 견적서 `#quote-final`의 title·h1 "Offert SK-…", lang=sv. en 기록과 language 없는 기록 → "Quote in English", "Quote SK-…". 참고: `#quote-draft`(내부 초안)는 언어와 무관하게 영어 |
| 13 | 있음 | 148개 통과, "session 48" describe 2개 |
| 14 | 일부 없음 | 콘솔·페이지 오류 0. 첫 화면·구성기·TECH48·MIX46·ANS46은 1280·390·320, en/sv 넘침 0. **`?order&internal` 320에서만 44 px**(`#record-file`, `#overview-files` 파일 입력의 오른쪽 끝 364 px) |
| 소스만 | 있음 | `Answer.tsx` 268~275행: `#answer-keep`의 onClick이 `setFresh(true)`를 부름(화면 동작은 보지 않음) |

## 목록 밖 결함 (고치지 않음)

### D1 (중간) 시기 상자 밑 판정이 "승인 마감이 오늘·내일"이어도 녹색 "In time"
- 재현: TECH48, 1280. `#handover-collect` 뒤 `#strip-deadline`에 2027-01-31, 또는 delivery에서 2027-02-01.
- 본 것: 요약은 `strip-ok` "In time, if the drawings are approved by 27 December 2026(오늘)/28 December 2026(내일)". 같은 화면의 양식 아래쪽에는 "That is within a week, and the quote and the drawings have to reach you first. The quote says whether the date can be kept."
- 원인: `Order.tsx` `#strip-verdict`가 `approvalSoon`을 보지 않음. 
- 제안: `approvalSoon`이면 `strip-warn`과 같은 취지의 한 문장을 보여 줌.

### D2 (중간~낮음) 배송 + 개막일만 적은 경우 요약은 단서 없이 "In time"
- 재현: TECH48, delivery, `#strip-deadline` 2027-03-20 (receiveBy 비움).
- 본 것: 요약 "In time…". 양식에는 "This counts to the day the pieces leave the workshop. Delivery and installation come after that…"(`openingOnly`). 요약에는 이 말이 없음.
- 제안: `openingOnly`일 때 "작업장 출고일 기준, 받을 수 있는 마지막 날을 적으라"는 짧은 말과 양식 칸 링크.

### D3 (낮음) 똑같은 두 줄에서 위 줄을 지우면 열림 상태가 엉뚱하게 옮겨감
- 재현: `?order&items=podium.400.400.1000.18.birch.oil*1~podium.400.400.1000.18.birch.oil*1`, 390. (a) `#line-more-2`로 둘째 줄만 열고 첫 줄 Remove → 남은 줄이 **닫힘**([false,true] → [false]). (b) 첫 줄만 열고 첫 줄 Remove → 닫혀 있던 남은 줄이 **열림**([true,false] → [true]).
- 원인: `lineKey`의 "같은 줄 가운데 몇째"가 삭제 뒤 당겨지는데 `lineOpen`은 그대로.
- 제안: 줄마다 고정 id를 두거나 `remove()`에서 `lineOpen` 키를 다시 매김.

### D4 (낮음) 전자청구서 전환 단추를 누르면 초점이 body로 빠짐
- 재현: TECH48, 1280·390. `#org-number`에 212000-1124, `#public-body-peppol`에 초점, Enter.
- 본 것: `activeElement` = BODY(Tab을 누르면 다음 칸 `reference`로는 감). 낭독기에는 바뀐 결과가 전해지지 않음.
- 제안: 누른 뒤 `#org-number` 또는 켜진 청구 방식 단추로 초점 이동, 짧은 status 문구.

### D5 (낮음) 안내와 단추가 `<label>` 안에 있음
- 재현: 위와 같고 접근성 트리 확인.
- 본 것: 조직번호 칸의 이름이 "Organisation number optional This number belongs to a public body. … Switch to e-invoice (Peppol)".
- 제안: `#public-body-hint`를 label 밖에 두고 `aria-describedby`.

### D6 (낮음) 공공 번호의 흔한 다른 표기는 안내가 안 뜸
- 본 것: `212 000-1124`, `212000 1124`, `212000–1124`(긴 줄표), `162120001124`(12자리), `SE212000112401` → 안내 0. `212000-1124`, `2120001124`, `202100-5489` → 1.
- 제안: 판정 전에 공백·줄표를 지우고 앞의 "16"을 허용.

### D7 (낮음) 날짜 판정의 작은 어긋남
- 연도를 키보드로 치는 중 0002·0020·0202에서 "This date has passed. Check the year."가 뜸(`role=status`라 읽힐 수 있음). 제안: 연도 4자리가 될 때까지(>= 2000) 판정 보류.
- `[name=receiveBy]`만 적으면 요약 칸은 비고 판정 없음. 개막 2027-05-01 + 수령 2027-01-08이면 늦은 날짜 밑에 "Tighter than…"이 떠 어느 날짜 얘기인지 안 보임. 제안: 판정이 수령일 기준일 때 그 날짜를 문장에 넣음.

### D8 (낮음, 기존) 내부 화면 320 px 가로 넘침 44 px
- 재현: `?order&internal`, 320 × 640. b2d646c에도 있음. 제안: `.record-desk input[type=file]{max-width:100%;min-width:0}`.

### 살펴봤고 문제 없던 것
세 단추 360(세로)·361·375 px(한 줄, 넘침 0) / 답 화면 위 상자의 만료·큰 금액·320 px / 초점 여백을 844×390, 667×375, 800×1280, 801×700, 320×480에서 / 내부 화면에서 sv→en→sv 기록을 잇달아 올릴 때 견적 언어 / 표시를 쓰다 지운 줄 / mark를 연 줄 위를 삭제.

## 확인하지 못한 것
- 배포된 사이트 자체(로그인 뒤). 같은 커밋의 로컬 빌드로 확인.
- 실제 휴대폰, Safari, Firefox, 낭독기, Excel.
- G5: 소스로만 확인. 초점이 실제로 결과 제목으로 가는지는 화면으로 보지 않음(목록이 "소스로만"이라 함).
- 스웨덴어 문장의 자연스러움.

검수 작업 폴더: /tmp/claude-0/-home-claude/a3d8f471-e3c9-54f3-872a-bc508db5aad6/scratchpad/verify48/ (스크립트, run.log, 화면 갈무리). 미리보기 서버는 종료함. push·배포·외부 전송 없음, /home/claude/sockel-lab은 건드리지 않음.
