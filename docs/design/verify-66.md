# 검수 66 (독립 검수)

대상: `banahdang/sockel-lab` 커밋 `1d29b5c05b6279a695fd0715f5e9251885ac4588`. 새 클론을 빌드해 `vite preview --port 4317`에서 Chromium으로 직접 확인(1280 영어, 390 스웨덴어, 320 영어). GET이 아닌 요청은 모두 가로챔. 운영 사이트, Netlify, 원격 저장소는 건드리지 않음.

**결과: 목록 11 / 11 있음.** 높음 0, 중간 0, 낮음 3.

## 커밋, 설정, 테스트, 빌드
- 커밋 메시지에 `[skip netlify]` 있음.
- `netlify.toml`의 ignore 줄 그대로: `[ $(date -u +%Y%m%d) -lt 20270201 ] || git diff --quiet ...`
- `npm ci` 통과(취약점 0). `npm test` 206 / 206 통과.
- `describe('session 66: ...')` 있음(`src/core/quote.test.ts:2838`), 4개 통과.
- `npm run build` 통과(500 kB 초과 청크 경고만 있음).

## 검수 목록 11개
자리는 문서 좌표 (x, y) 너비×높이.

| # | 판정 | 직접 본 것 | 잰 자리 (목록과 차이) |
|---|---|---|---|
| 1 | 있음 | `#special-cases` 닫힌 채. 머리말과 안내가 두 말 모두 글자 그대로. 닫힌 동안 참조, `#copy-to`, `#quote-by`, `#travel-choices`는 `checkVisibility()` 거짓, 머리말을 누르면 넷 다 보임 | 1280 (854,2273) 388×48, 390 (20,4454) 350×64, 320 (20,5059) 280×80. 차이 0 px |
| 2 | 있음 | "2 filled in" / "2 ifyllda". Peppol: 참조가 묶음 밖, 값 "PO 4471", "1 filled in" / "1 ifyllt". e-mail: 다시 안, 값 그대로 | 목록에 수치 없음 |
| 3 | 있음 | "kollega" + 닫고 보내기: POST 0, 묶음 열림, 초점 `#copy-to`. 고친 뒤 POST 1, `reference=PO 4471`과 사본 주소 포함, 보낸 뒤 화면 나옴 | 해당 없음 |
| 4 | 있음 | 합계 아래 열린 파일 단추는 `#order-sheet`뿐. `#order-downloads` 닫힘, 머리말 두 말 그대로. 열면 단추 다섯. DXF 받음: `sockel-drawings.dxf` 14 281 B(영어), 14 467 B(스웨덴어), EOF로 끝남. OBJ 4 904 B, CSV 348 B도 받음 | 1280 (64,2240) 306×39, 390 (20,2107) 350×56. 차이 0 px |
| 5 | 있음 | 납작 포장 후 "Assembled instead" / "Monterade i stället". 누르면 줄이 조립 문구로 복귀, 초점 `#assembled-goto`, 눌린 단추 "Assembled" / "Monterade" | 1280 (638,2049) 112×40, 390 (261,1882) 109×40. 차이 0 px (320: (188,2225) 112×40) |
| 6 | 있음 | "Special cases" / "Särskilda fall", 안내 두 말 그대로. `form.order-form input[name="reference"]` 0개, `#copy-to` 없음 | 해당 없음 |
| 7 | 있음 | 03 단계 글 두 말 그대로 | 1280 (866,2260) 350×158, 390 (20,2848) 350×158, 320 (20,2843) 280×182. 차이 0 px |
| 8 | 있음 | "Project: Kv Exempel, showroom" / "Projekt: …", "4 pieces: 3 × Podium, 1 × Display table. …" / "4 möbler: 3 × Podium, 1 × Utställningsbord. …". `podium.9`이면 `#answer-summary` 없음. `pk`·`pn`을 지우면 "4 pieces, as listed in the quote." | 프로젝트: 1280 (97,643) 464×20, 390 (53,583) 302×20. 차이 0 px. 종류: 1280 (97,665) 464×40, 390 (53,605) 302×60 |
| 9 | 있음 | SHOP 주문 화면 길이: 390 sv 5 304 px, 1280 en 3 130 px (320 en 6 008 px). 65차의 5 858은 다시 재지 않음 | 차이 0 px |
| 10 | 있음 | 206개 통과, "session 66" 4개 통과, 설명한 네 주제와 일치 | 해당 없음 |
| 11 | 있음 | 첫 화면, ARCH, SHOP, 보낸 뒤 화면, private, ANS: 화면 오류 0, 가로 넘침 0, 겹치는 id 0 (세 폭) | 해당 없음 |

## 목록 밖에서 찾은 결함

### 낮음 1: 참조 칸이 밖에 있어도 묶음 안내가 "reference or PO number"를 말함
재현: `?order&items=podium.400.400.900.18.birch.domino*2&buyer=organisation&lang=sv`에서 `#invoice-peppol`을 누르거나 조직번호에 `212000-1124`를 입력(묶음 안 다른 값은 비움). 참조 칸은 묶음 밖 청구 영역으로 나가는데 `#special-cases-hint`는 "Allt är valfritt: referens eller inköpsordernummer, …"(영어 "All optional: reference or PO number, …") 그대로. 공공 구매자가 묶음 안에서 참조 칸을 찾게 될 수 있음.

### 낮음 2: 지난 날짜가 "1 filled in"으로 세지만 "no special day"로 보내짐
재현: `?order&items=podium.400.400.900.18.birch.domino*1&buyer=organisation&lang=en&qb=2026-12-01` 열기(묶음 열림, "1 filled in") → 머리말을 눌러 닫기 → 필수 칸 채워 보내기. POST의 `quoteWantedBy=no special day`. 닫힌 동안 `#quote-by-past` 경고는 보이지 않고 안내는 계속 "1 filled in". 지난 날짜를 버리는 동작 자체는 이전부터 있던 것으로 보이며, 접기 때문에 경고가 가려질 수 있게 된 것이 새로움. 같은 이유로 `#quote-by-late`, `#quote-by-after` 경고도 닫으면 가려짐(이 둘은 실행해 보지 않고 코드로만 확인).

### 낮음 3: 60자 경계에 걸린 이모지가 견적서의 답 링크 생성을 예외로 만듦 (드문 경우)
- `answerLinkQuery(..., { project: 'a'.repeat(59) + '😀' })` → `URIError: URI malformed` (vitest 임시 파일로 확인 후 삭제). `cleanProject`의 `slice(0, 60)`이 surrogate 쌍을 자르고, 66차에 새로 쓴 `encodeURIComponent`가 던짐(`src/core/documents.ts:1681`).
- 화면 경로: `?order&items=podium.400.400.900.18.birch.domino*1&buyer=organisation&pn=<a 59개 + 😀를 URL 인코딩>` 열기 → 보내기. POST의 `orderRecord`의 project가 `…\ud83d`로 끝남. 이 기록으로 내부 화면의 "Download customer quote"를 누르면 같은 함수를 지나므로 실패할 것으로 추정(단추는 눌러 보지 않음).
- 직접 입력은 `maxLength=60`이 이모지를 통째로 막아 문제 없음. 손으로 만든 긴 링크나 고친 기록에서만 생김.

## 문제 없음을 확인한 것
- **키보드:** `#phone`에서 Tab으로 가면 `#special-cases-summary`에 닿고 초점 테두리가 보임. 닫힌 상태의 다음 Tab은 "More choices" 머리말(안의 칸은 건너뜀). Enter와 Space로 열고 닫힘. 열린 순서: 참조 → 사본 → 날짜 → 운반 단추 셋 → More choices. `#assembled-back`은 Tab으로 닿고 Space로 작동, 초점이 `#assembled-goto`로 감.
- **닫힌 묶음 속 틀린 값:** 틀린 사본 주소(보내기 클릭, 보내기 단추에서 Enter, email/phone/organisation 칸에서 Enter), 연도 0202, 2099년, 덜 친 날짜 모두 POST 0, 묶음 열림, 해당 칸에 초점, 화면 안(1280과 390). 닫힌 묶음 속 참조 값은 정상 전송.
  - 참고(사용자 결함으로 세지 않음): 닫기 클릭 직후 지연 없이(자동화 속도) Enter를 치면 첫 번째에는 묶음이 안 열리고 콘솔에 "An invalid form control with name='copyTo' is not focusable."가 남음(6/6 재현, 두 번째 Enter에는 열림). 30 ms 지연부터는 재현 안 됨. 스크립트의 `requestSubmit()`에서는 묶음은 열리지만 초점이 머리말에 감.
- **참조 값 유지:** Peppol ↔ e-mail, 조직번호 212000-1124 ↔ 556000-0001 ↔ 빈 칸, 한 글자씩 입력 모두에서 값 "PO 7" 유지, 참조 칸은 늘 1개, 전송됨.
- **`&buyer=private`:** 묶음 안 입력은 `#quote-by`뿐(과 운반 단추). 조직 전용 칸 없음.
- **값이 있을 때:** 새로고침, `&qb=`·`&tr=` 링크에서 묶음이 열린 채 뜸.
- **인쇄(print 에뮬레이션):** `#special-cases`, `#assembled-back`, `#order-downloads`, `#order-dxf`, 양식 모두 숨음. `#assembled-line` 글은 인쇄됨.
- **답 쪽의 이상한 값**(320, 1280): `<script>`, `<img onerror>`는 글자로만 보이고 요소·대화상자 없음. `pn` 2 000자는 60자로 잘리고 넘침 0. 합이 안 맞음, 초과, 모르는 품목, 중복, 빈 `pk=`는 요약 전체 없음. `pk` 없는 링크는 예전 문장. 공백뿐인 `pn`은 프로젝트 줄 없음. 깨진 인코딩 `%E0%A4%A`는 "�%A"로 보이고, 이모지 경계 값은 깨진 글자 하나가 남음(손으로 고친 링크). 링크를 손으로 만들면 60자 이내의 아무 글이나 "Project:" 줄에 나오는 것은 설계상 그러함.
- **스웨덴어:** 첫 화면, 주문(묶음 모두 연 상태), 보낸 뒤, 답 쪽 글에서 영어 섞임을 찾지 못함("Podium"은 품목 이름). 브라우저 자체의 입력 검사 문구는 헤드리스 브라우저 언어라 영어로 나옴. 영어 낱말 목록으로 거른 검사이며 원어민 검토는 아님.

## 확인하지 못한 것
- 운영 사이트와 실제 Netlify 양식 수신(로그인 뒤, 배포 보류).
- 내부 화면(`?internal`)에서 견적서 파일을 실제로 내려받아 답 링크의 `pk`·`pn`을 보는 것(단위 테스트로만).
- 실제 휴대폰, Safari, Firefox, 화면 낭독기. 네이티브 검사 말풍선이 실제로 뜨는 모습.
- 65차의 길이 5 858 px.

## 작업 흔적
작업 폴더: `/tmp/claude-0/-home-claude/2490df1c-2baf-5912-ac4d-9f372e34a6c2/scratchpad/verify66`. `/home/claude/sockel-lab`은 건드리지 않음. 클론의 `git status`는 깨끗함. 내가 띄운 미리보기 서버(PID 13784)는 종료했고 4317이 응답하지 않는 것을 확인함.
