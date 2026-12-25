# 40차 독립 검수 결과

## 판정: 반영됨
떠 있는 커밋 = 6d629263bde860b27944e182dda126c4907dff2b, 검수 목록 14항목 모두 있음.
단, 목록 밖에서 결함을 찾음(높음 1, 중간 3, 낮음 5. 아래 (d)).

## (a) 떠 있는 빌드 (Netlify 읽기 도구, 첫 조회에서 일치)
- currentDeploy.id 6b2ec04322a166122fcddf5c, state ready, context production
- commit_ref 6d629263bde860b27944e182dda126c4907dff2b
- published_at 2026-12-25T19:13:31.830Z
- 폼 목록(get-forms-for-project): `answer` 폼이 등록되어 있음(필드 12개, 2026-12-25T19:13:31Z 생성, 접수 0건). `order`, `sample`도 있음.

## (b) 배포 주소 직접 열람 (WebFetch 1회)
로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. (실제로 받은 것은 로그인 화면이 아니라 오류임) 오류 원문:
`{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
재시도와 우회는 하지 않음.

## (b) 빌드
새 폴더 scratchpad/verify40/repo, `git checkout 6d62926`, `npm ci`(취약점 0), `npm test` 116/116 통과, `npm run build` 성공(500 kB 초과 청크 경고만), `vite preview --port 4199`(검수 뒤 그 프로세스만 종료). Chromium 1280·390, 영어·스웨덴어. POST는 모두 로컬에서 200으로 응답(외부 전송 없음).

## 14항목 (두 폭, 두 언어에서 같은 결과. 다른 점은 적음)
| # | 판정 | 근거 |
|---|---|---|
| 1 | 있음 | h1 "Answer the quote"/"Svara på offerten", 번호 칸 채워짐, "24 750 kr excl. VAT (30 937,50 kr incl. VAT). Valid until 2027-01-20."(스웨덴어 문구 일치), 라디오 4개, 선택 0. 높이 1280 영어 1,412 px, 넘침 0 |
| 2 | 있음 | 동의 칸·`#answer-binding`·단추 "Approve the quote"/"Godkänn offerten". 동의 없이는 POST 0. 체크 후 POST `form-name=answer`, answerRecord `{"schema":"sockel-answer/1","quote":"SK-20261225-AB12-Q1","answer":"approve",…,"totalExVatKr":24750}`. "Quote approved"/"Offerten är godkänd". download 이벤트로 `sockel-answer-SK-20261225-AB12-Q1.txt` 받음 |
| 3 | 있음 | without: "What to leave out" 필수(빈 채 POST 0), "Ask for the revised quote". decline: "Reason" optional, "Decline the quote", 뒤에 "Quote declined" |
| 4 | 있음 | "The quote was valid until 2026-12-01.", 승인 라디오 비활성. hello는 patternMismatch=true, `#answer-total` 0개 |
| 5 | 있음 | 마지막 줄 아래 "Add another piece:"/"Lägg till en möbel till:" 링크 6개(?p=podium…riser). 눌러서 구성기로 이동, 언어 유지 |
| 6 | 있음 | 누른 뒤 "Collection near Malmö 0 kr"/"Hämtning nära Malmö 0 kr", 단추 0개 |
| 7 | 있음 | "Send request for a quote"/"Skicka offertförfrågan", #next-steps 둘째 문장 두 언어 일치 |
| 8 | 있음 | 390: −/+ 44×44 px, +두 번 → 3, "Add 3 to order"/"Lägg till 3 i beställningen", 오른쪽 끝 x=374, 넘침 0, 주문에 qty 3 저장. 1280에서는 안 보임. (320·360 폭은 결함 1) |
| 9 | 있음 | line=1: `#update-line` 1, `#add-instead` 0, 세트 단추 0. h=200: `#add-instead` 1. 다른 품목 탭 → `#update-line` 0, "Add 6 to order"(항목의 "Add to order"와 달리 수량 6이 남음: 결함 4), 탭에 aria-pressed=true |
| 10 | 있음 | 줄 그림 주소 셋이 `&line=1/2/3`으로 끝남 |
| 11 | 있음 | 체크·날짜 빈 상태에서 제목을 눌러도 open=true. 체크를 풀면 접힘 |
| 12 | 있음 | "Bara se en yta först? Be om ett ytprov". 개인 주문서 파일의 제목 "For when"/"Till när", "For whom and for when" 없음 |
| 13 | 있음 | 테스트 116 통과, 지정한 세 테스트 통과, documents.ts:904 `id="how-to-answer"`. 코드 외에 화면으로도 확인(1280 영어): 주문 전송(가로챔) → 내부 화면에 기록 붙임 → 견적서 내려받기(링크 있음) → quoted 기록 → 링크에서 승인 → `#a-answer`(첫 칸)에 붙이면 "Ready…", 합계를 1로 바꾸면 거부 |
| 14 | 있음 | 콘솔·화면 오류 0. 첫 화면·구성기·주문·답 화면 넘침 0. 주문 화면 높이 영어 2,954/5,488, 스웨덴어 2,909/5,514 px |

## (d) 목록 밖 결함

### 1. [높음] 좁은 휴대폰에서 아래 줄의 담기 단추가 찌그러짐 (40차의 수량 칸 때문)
재현: 320 폭 `?p=riser` 또는 `?p=cabinet` → `.buybar .primary` 너비 **20 px**, 글자가 "A / 12 / to / or"로 잘림(수량 1에서도 20 px). 360 폭(흔한 안드로이드 폭) `?p=cabinet`: 영어 59 px, 스웨덴어 50 px, "bestäl"에서 잘림. 390 폭은 80~89 px로 읽힘. 가로 넘침 값은 0이라 넘침 검사로는 안 잡힘.
증거: scratchpad/verify40/bar-320-en-riser.png, bar-360-sv-cabinet.png
고침: 약 430 px 이하에서 `.buybar { flex-wrap: wrap }` + `.primary { flex: 1 1 100% }`(둘째 줄 전체 폭), 또는 단추 min-width 140 px. 320·360을 검사 폭에 추가.

### 2. [중간] 유효일이 지난 견적이 승인됨
재현: `?answer=SK-…-Q1&total=24750&until=2026-12-01`에서 번호를 `-Q2`로 고치면 승인 라디오가 활성. 또는 링크에서 `&until=`을 지우면(`?answer=SK-…-Q1`) 승인 가능, POST의 totalExVatKr=null. 내부 화면도 통과: 기록의 `quote`에 validUntil이 저장되지 않아(extras, totalExVatKr, readyDate, paymentDays, paymentText뿐) `applyQuoteReply`가 검사할 수 없음. 합계 없는 답은 금액 대조도 건너뛰고 "Ready"가 됨(화면에서 확인. 유효일 경과 자체는 코드로 확인).
고침: `markQuoted`에서 validUntil을 저장하고 `applyQuoteReply`에서 `reply.day > validUntil`이면 거부. totalExVatKr=null이면 경고를 띄우거나 거부.

### 3. [중간] 숨은 글이 "견적 그대로 승인"에 따라감
재현: "Approve, but leave something out" 선택 → "no cable hole" 입력 → "Approve the quote and its drawings"로 바꿈(글 칸이 사라짐) → 동의·전송. answerRecord가 `"answer":"approve", "message":"no cable hole"`, 완료 화면에 "Message: no cable hole". 내부 화면은 approve의 message를 보지 않으므로 그대로 승인됨(코드). decline으로 바꿔도 글이 Reason 칸에 남음.
고침: 전송 때 kind가 approve면 message를 ''로(`Answer.tsx` submit), 종류를 바꾸면 `setMessage('')`.

### 4. [중간] 줄 고치기 중 품목을 바꾸면 그 줄의 수량이 남음
재현(390): 진열 받침 6개 줄 → `?p=riser&…&line=1` → Podium 탭 → 단추 "Add 6 to order"(5,700 kr짜리 6개) → 누르면 포디움 6개가 새 줄로 담김.
고침: 품목이 lineWas와 다르면 수량을 1로(돌아오면 줄의 수량 복원).

### 5. [낮음] 공백만 적으면 전송이 말없이 안 됨
재현: ?answer에서 이름 "   " 또는 change의 글 "    " → 눌러도 POST 0, `role=alert` 0, 초점만 이동. 고침: 주문 화면의 blankOnly 문구 같은 오류 표시(setCustomValidity).

### 6. [낮음] 띄어쓰기 없는 긴 글이 완료 화면을 넘침
재현(390): change에 'a' 300자 → 전송 → 가로 넘침 2,325 px. 고침: `#answer-done-message { overflow-wrap: anywhere }`.

### 7. [낮음] 손댄 링크의 값을 그대로 표시
`until=2027-99-99` → "Valid until 2027-99-99.", `total=0.001` → "Quote total: 0 kr". 고침: 실제 날짜인지 검사, 1 kr 미만은 버림.

### 8. [낮음] 키보드 초점이 사라짐
`#collect-instead`를 Enter로 누르면 단추가 없어지고 초점이 BODY, 바뀐 줄의 알림(aria-live) 없음. 답 전송 뒤에도 초점 BODY(제목의 role=status는 새로 생긴 요소라 읽힌다고 보장 못 함). 고침: 수령 라디오나 바뀐 줄, 완료 제목(tabIndex=-1)으로 초점 이동.

### 시험했고 문제 없던 것
키보드만으로 승인 완료(Tab·화살표·Space·Enter, 초점 테두리 보임), 만료 링크에서 화살표가 비활성 승인을 건너뜀, 언어 바꿔도 선택·입력 유지, 서버 500이면 실패 문구와 단추 재사용 가능, 두 번 클릭해도 POST 1, `<img>` 같은 이상한 번호는 버려짐, 소문자 번호 허용, 320 폭 답 화면 넘침 0.

## 보지 않은 것
- 배포 주소의 실제 화면, Netlify의 실제 접수와 알림(폼 등록만 읽음)
- Safari·Firefox, 실제 휴대폰, 화면 낭독기
- 개인 구매자 답 링크(&inc=1), 스웨덴어 견적서의 링크를 끝까지 따라가는 흐름
- 내부 화면의 승인 뒤 단계(작업 지시서·인도·청구), 3D 모델과 값 계산의 정확성
- 문서·잠재 고객·리서치 변경(docs/), 사이트의 법적 문구
