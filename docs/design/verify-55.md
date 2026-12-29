# 55차 배포 검수 (모의 사업 Sockel)

## 판정
**반영됨**: 떠 있는 커밋이 a9a1403이고, 그 커밋을 빌드해 확인한 검수 목록 1–10이 모두 있음. 목록 밖 결함은 중간 1건, 낮음 4건(높음 없음).

## (a) 떠 있는 판
- commit_ref: `a9a14034b2b6a3f1b74371869c3d4fff85535c4b`
- state: `ready` (프로젝트의 currentDeploy.id `6b33b1450b026ed9ec70f495`)
- published_at: `2026-12-29T13:10:42.389Z`
- 읽은 횟수: 1회 (get-project 1번, get-deploy-for-site 1번)
- 직접 열람: **로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함**. WebFetch를 한 번 시도했고 로그인 화면까지 가지 못한 채 거절됨. 오류 원문: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` 막힌 주소는 https://sockel-lab.netlify.app. 다시 시도하지 않음. Netlify 설정상 팀 로그인이 필요함(`requiresSSOTeamLogin: true`).

## (b) 항목별 있음·없음
`npm ci`(취약점 0), `npm test` 181/181 통과(파일 1개), `npm run build` 성공(500 kB 초과 청크 경고만). `vite preview`(4174)에서 Chromium으로 확인. POST는 모두 가로챔.

| # | 결과 | 확인한 것 |
|---|---|---|
| 1 | 있음 | 영·스 제목, 줄 넷, 밑 주석의 글이 일치. 합계 밑, 네 답 위. 1280: x 64, 512×204. 390 스: 350×264. 320 영: 280×322 (모두 목록과 같음) |
| 2 | 있음 | 영·스 글 일치, 지급 줄 없음 |
| 3 | 있음 | 옛 링크, `fr=99999`, 다른 번호 입력의 셋 모두 요약 없음. 옛 링크는 합계 있음, 다른 번호는 합계도 사라짐 |
| 4 | 있음 | POST 1건(`answer=approve`, `totalExVat=28450`), "Quote approved" / "Offerten är godkänd". 같은 탭에서 다시 열면 답이 보임 |
| 5 | 있음 | 45줄: `#done-link` 밑에 글 일치. 1280 632×58, 390 350×77. `#handoff`를 펴면 같은 글. 세 줄 주문에는 없음 |
| 6 | 있음 | +80일이면 `#quote-by-after`(1280: x 854, 388×58), `#quote-by-late` 없음. +7일이면 둘 다 없음 |
| 7 | 있음 | 0002·0020·0202는 말 없음. 2026-12-01은 "지난 날" 글 |
| 8 | 있음 | 빈 값: POST 0, valueMissing=true, customError=false. `2120`·공백: POST 0, 글 일치. 보내기 단추, 이름 칸 Enter, 번호 칸 Enter 모두 같음 |
| 9 | 있음 | 181개 통과. "session 55" 묶음에 테스트 셋 |
| 10 | 있음 | 화면 오류 0(구성기에 THREE 폐기 예고·GL 성능 경고만). 가로 넘침 0(첫 화면, 구성기, SHOP55, 보낸 뒤, ANS55 답하기 전·뒤) |

목록의 표기 하나: 구성기 주소의 `f=oil`은 있는 마감 id가 아님(`birch`, `white`, `grey`, `black`, `raw`). 열면 `f=birch`로 바뀜.

## 목록 밖 결함

### D1 [중간] 두 합계 견적에서 요약이 "수령" 선택과 어긋남
- 재현: `?answer=SK-20261229-AB12-Q1&total=28450&collect=27250&until=2027-01-20&n=9&ho=d&fr=1200&rd=2027-02-12&pd=30&lang=en` → 승인 → "We collect near Malmö (no freight)" 선택.
- 관찰: 위 요약은 계속 "Delivered to your address. Freight is 1 200 kr excl. VAT and is part of the total." / "Ready for delivery on 2027-02-12 if approved in time." 아래에서 고른 합계 27 250 kr에는 운임이 없음. 스웨덴어, 1280·390 모두 같음. POST 값(`collect near Malmö (total ex VAT 27250 kr)`)과 답한 뒤 화면은 맞음.
- 손으로 꾸민 링크에서만 나는 일이 아님: `quoteHtml`에 `bothTotals: true` 배송 견적을 넣으면 `total=12650&collect=11700&...&n=6&ho=d&fr=950&rd=2027-02-12&pd=30`이 나옴.
- 위치: `src/components/Answer.tsx` 325–346(`collectTotal`·`handoverPick`을 보지 않음), `src/core/documents.ts` 1077.

### D2 [낮음] 보내기 전의 40줄 안내가 그 화면에 없는 것을 내려받으라고 함
- 재현: 41줄 이상 주문으로 `?order` → 보내기 전에 `#handoff`를 폄.
- 관찰: "For the whole list, download the copy of the request instead." 그 화면의 단추는 Copy link, Order sheet for approval, Print, SVG, Piece list (CSV)이고 "요청 사본" 내려받기는 없음(보낸 뒤에 생김).
- 위치: `src/components/Order.tsx` 2141·2157, `src/i18n.tsx` `linkCut`.

### D3 [낮음] 견적 희망일의 연도 오타가 말없이 빠진 채 전송됨
- 재현: SHOP55에서 단체 칸을 채우고 `#quote-by`에 `0202-01-15`(또는 `0002-01-15`, `1999-12-31`) → 보내기.
- 관찰: 글이 없고, POST 1건의 `quoteWantedBy=no special day`. 55차 D5 수정으로 2000년 전 날짜의 안내가 칸을 벗어난 뒤에도 뜨지 않음.
- 위치: `src/components/Order.tsx` 1162(`quoteByTyping`), 2563.

### D4 [낮음] 손댄 링크의 이상한 값을 요약이 그대로 보여 줌
(주석 "The quote file has every line and decides…"는 함께 뜸. 합계 자체도 링크 값임.)

| 링크 값 | 화면 |
|---|---|
| `n=9999` | "9999 pieces" 표시 |
| `n=10000` | 요약 숨김 |
| `pd=999` | "999 days" 표시 |
| `rd=2020-01-01`, 어제, `9999-12-31` | "Ready for delivery on <그 날>" 표시 |
| `fr` 소수 3자리 | 요약 숨김 |
| `fr=0` | "Freight is included without a charge." |
| `fr=28449` (합계 28450), `collect` 차액과 다른 `fr=200` | 그대로 표시 |
| `ho=d`, `fr` 없음 | "Delivered to your address." |
| `ho=c`와 `collect=` | 요약은 "You collect… No freight", 위에는 두 합계와 선택. 생성기는 이 조합을 만들지 않음 |
| `inc=1`과 `pd=30` | 부가세 포함 화면에 "30 days" 청구 줄, 운임은 1 500 kr incl. VAT |

- 위치: `src/core/documents.ts` `answerSummaryFromLink`(1580 부근, 날짜 하한과 `pd` 상한 없음).

### D5 [낮음] 만료된 견적에도 요약이 "if approved in time"
- 재현: `until=2026-12-01`과 요약 값이 있는 링크. 승인 단추는 막혀 있는데 요약은 그대로 뜸.
- 위치: `src/components/Answer.tsx` 106.

### 결함이 아니었던 것
- 키보드: 요약에는 초점 받는 것이 없어 Tab은 견적 번호에서 답 선택으로 바로 감. 제목 순서 h1 → h2.
- 조직 번호: `2120`, 공백, NBSP, `212000-0000x`는 단추·Enter 어느 쪽으로도 POST 0건.

## 확인하지 못한 것
- 떠 있는 사이트 화면 자체(위 거절). 배포 산출물과 로컬 빌드의 바이트 비교도 하지 않음.
- 실제 Netlify Forms 수신(POST를 모두 가로챔).
- 실제 휴대폰, Safari, Firefox, 낭독기.
- 내부 화면에서 견적서를 만들어 링크를 누르는 흐름(`quoteHtml` 함수를 직접 불러 링크만 확인).
- 스웨덴어 새 문장의 원어민 검토.

검수 스크립트: `/tmp/claude-0/-home-claude/7b33da7f-06e6-5c42-8ff5-ca5ce30d7554/scratchpad/verify55-scripts/`. 직접 띄운 preview 프로세스는 종료함. `/home/claude/sockel-lab`은 건드리지 않음.
