# Sockel 41차 검수 (독립 검수)

## 판정: 반영됨
떠 있는 커밋 = fba7793, 검수 목록 18개 항목 모두 있음. 목록 밖의 결함은 아래에 따로 적음.

## (a) 떠 있는 빌드 (Netlify 읽기 도구)
- commit_ref `fba77938982c66f3ef771f7fd342467bdf27a67a`, state `ready`, published_at `2026-12-26T01:15:18.932Z`, deploy id `6b2f150ea56ddb7bf90968df`. 첫 확인에서 일치(재확인 불필요).
- 참고: Netlify Forms의 `order` 양식에 `project` 칸이 등록되어 있음(제출 0건).

## (b) 방법
- 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. WebFetch는 한 번만 시도했고 다시 시도하지 않음. 오류 원문: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` (차단된 주소: https://sockel-lab.netlify.app. 로그인 화면 자체는 보지 못함. 프로젝트 설정은 requiresSSOTeamLogin=true)
- 새로 clone, fba7793 checkout, `npm ci`, `npm test` 121/121, `npm run build`, `vite preview --port 4311`, Playwright Chromium(1280·390·320, en·sv). POST는 브라우저에서 가로채 200으로 답함. localhost 밖 요청은 차단.

## 항목별
| # | 결과 | 본 것 |
|---|---|---|
| 1 | 있음 | 1280: x 582, 폭 698, 그림 698×765, 막대 y 835~836 · 65 px. 390: 그림 390×325(6:5), 설명은 밑. 첫 장 글 en·sv와 `#slide-link` 일치, 클릭 동작 |
| 2 | 있음 | 점 5개, 2~5장 글·링크 일치(en·sv). 다섯째는 흰 바탕 도면이 contain으로 통째 보임. "Reference photo" 없음. 링크를 눌러 구성기에서 SVG·DXF 실제로 받음(sv, 1280·390). 도면 안 글자는 이 첫 화면 그림에서 영어(LOG에 적힌 한계) |
| 3 | 있음 | gallery·studio·shop·bench·drawing 200. reference.jpg는 200 text/html(첫 화면, 항목이 허용). 옅은 결(눈으로 확인) |
| 4 | 있음 | 약 6.5초 뒤 넘어감. 키보드 초점 + 마우스 들어왔다 나감: 7.5초 뒤 같은 장. 터치로 그림 탭: 넘어감. (점·재생 단추의 문제는 결함 2) |
| 5 | 있음 | 390 sv: "Lägg till i beställning" 둘째 줄 358×44. 320: 288×44. 넘침 0 |
| 6 | 있음 | en·sv 글 일치, 27 800 kr, 모든 줄 무마감, "Put the finishes back"/"Återställ ytbehandlingarna"로 원래대로 |
| 7 | 있음 | `#shelves-3` "2 fixed, about 376 mm clear between them" / "2 fasta, cirka 376 mm fritt mellan dem", 제목 Shelves/Hyllplan |
| 8 | 있음 | 링크로 열면 `#handoff`·`#not-buyer` 없음. 같은 탭 `?order`에는 있음. 복사 주소 끝 `&pn=Kv.+Abborren%2C+plan+2` |
| 9 | 있음 | `#link-project` en·sv 일치, 주소 `?order&lang=..`, 무게 칸 45 |
| 10 | 있음 | `sockel-order-sheet.html` 실제로 받음. "Kv. Abborren, plan 2 · 5 pieces"(sv "5 möbler"), 끝에 Approval/Godkännande와 두 문장 |
| 11 | 있음 | `sockel-table-1800x800x900-M-01.svg`, 제목 "Sockel · M-01 · …" |
| 12 | 있음 | "Collection near Malmö 0 kr"/"Hämtning nära Malmö 0 kr", 초점 `freight-label` |
| 13 | 있음 | 글 en·sv 일치, 체크하면 `#invoice-to` 사라짐. 가로챈 POST의 invoiceTo = email |
| 14 | 있음 | 390: "32 450 kr excl. VAT · Fill in your details ↓" 검은 띠 52 px(320 en에서 54). 누르거나 내리면 사라짐. 1280에는 없음 |
| 15 | 있음 | designers 탭 단추 `?p=table&w=1800&d=800&h=900&t=18&f=birch` |
| 16 | 있음 | 2027-99-99: 합계만. total=0.001: `#answer-total` 없음. 공백 이름: 두 언어 문구와 name 초점(전자우편은 채운 상태). 300자 보낸 뒤 넘침 0, 초점 `answer-done` |
| 17 | 있음 | "session 41" 시험 5개 통과(전체 121). 내부 화면에서 quoted→approved→ready를 거쳐 받은 배송 인도 확인서에 `id="damage-report"`(기록의 ref는 시험용으로 SK-를 넣음) |
| 18 | 있음 | 화면 오류 0. 시험한 기본 상태의 첫 화면·구성기·주문·답 화면 넘침 0. 높이(en) 2,957 / 5,528 px 일치. 단, 320에서 표시 칸을 열면 42 px(결함 6, 41차 이전부터) |

## (d) 목록 밖의 결함
1. **중간. "Put the finishes back"이 다른 줄의 마감을 붙임.** 재현: `?order&items=table.1800.800.900.18.birch.domino*1~podium.400.400.1100.18.black.domino*2~cube.400.400.400.18.white.domino` → Change → 첫 줄(table) 삭제(되돌리기 사라짐) → 남은 podium ×2를 나누기(split) → 되돌리기가 다시 나타남 → 누르면 검정이던 podium 하나가 clear oil이 되고 값도 바뀜(5 800 → 5 550 kr). 경고 없음. 원인: 줄 번호(index)로 저장, 줄 수만 비교. 고침: 삭제·나누기·수량 변경 때 `setRawUndo(null)` 하거나 줄에 원래 마감을 함께 저장. 관련(낮음): 줄 하나를 지우거나 새로고침하면 되돌릴 길이 없어짐.
2. **중간. 마우스로 점이나 재생 단추를 누르면 슬라이드가 계속 멈춰 있음.** 재현(1280): 일시정지 → 재생 → 마우스를 밖으로 → 14초 뒤에도 같은 장, 단추 이름은 "Stop the slides". 점을 눌러도 같음. 390 터치에서 점을 탭해도 14초 동안 안 넘어감. 원인: 단추에 남은 초점이 `focused`로 잡힘. 고침: `onFocus`에서 `e.target.matches(':focus-visible')`일 때만 멈춤.
3. **중간. 프로젝트 이름이 다음 주문으로 따라감.** 재현 A: `ORDER&pn=Alpha`를 열고 주문을 보낸 뒤, 같은 탭에서 cube를 담고 주문서를 받으면 "Alpha · 1 piece". 재현 B: `ORDER&pn=Alpha&kg=45` 뒤에 `pn`·`kg` 없는 다른 주문 링크를 열면 주문서 제목은 Alpha, 무게 칸은 45 그대로(배너에는 이름이 안 보임). 링크로 연 화면에는 이름을 보거나 지울 칸이 없음(private도 없음). 그 상태로 보내면 `project`에 실림. 고침: 전송 성공 때와 `pn`/`kg` 없는 링크를 열 때 비우고, 값이 있으면 고칠 수 있게 보이기.
4. **낮음~중간. 주문서 끝의 "Open or change this order" 링크에 `pn`·`kg`·`cp`가 없음.** 재현: 프로젝트 이름을 넣고 `#order-sheet` → 링크 확인. 승인할 사람이 그 링크로 열면 프로젝트를 모름. 고침: `orderSheet`의 link에도 `noteToLink(...)`를 붙임.
5. **낮음. 띄어쓰기 없는 긴 프로젝트 이름이 화면을 넓힘.** 재현: `ORDER&pn=` + W 100자(60자로 잘림) → 390에서 가로 넘침 427 px, 320에서 497 px. 고침: `.link-loaded { overflow-wrap: anywhere }`.
6. **낮음(41차 이전부터). 320에서 줄의 표시 칸을 열면 가로 넘침 42 px** (`#mark-add-1`). bc585d1 빌드도 같음. 고침: `.line-mark`의 input·hint에 `min-width:0; max-width:100%`(원인 요소 기준의 제안, 시험하지 않음).
7. **낮음. 390 폭 6:5 자르기에서 가장자리가 잘림.** 벤치 장은 남자 머리 위가 그림 윗변에 닿아 잘리고, 탁자·가게 장은 아래쪽 다리·큐브가 조금 잘림(캡처로 확인). 고침: 장마다 `object-position`을 두거나 렌더에 위아래 여백.
8. **낮음. "Send the invoice to the same e-mail…" 체크가 새로고침 뒤 풀림** (청구 메일 칸의 글은 남음). 청구 방식을 Peppol로 바꿨다 돌아오면 체크는 유지됨. 고침: invoice draft에 함께 저장.

이상 없음을 확인한 것: 프로젝트 칸의 `<b>`는 꺾쇠가 공백으로 바뀌어 "b x /b"로만 남고 주문서에서 이스케이프됨, 직접 입력은 60자 제한. 동작 줄이기(reduced motion)에서는 안 넘어감. `#fill-bar`는 키보드 Enter로 양식에 감. 빈 주문에는 막대 없음. private는 부가세 포함 금액.

## 확인하지 않은 것
- 실제 배포 주소의 화면(로그인), 실제 Netlify 접수·메일.
- 실기기, Safari·Firefox, 화면 낭독기, 인쇄 창/PDF 저장, DXF를 CAD에서 열기.
- 느린 회선에서의 슬라이드(W3), W1·W2의 모든 조합, 답 링크의 다른 답 종류, 수령(collect) 인도 확인서의 화면 확인(단위 시험만).
- 문서 변경(잠재 고객, ALOS 25, 벤치마크)의 내용.
- 견본(`?sample`) 화면과 3D 결의 구성기 쪽 모습.

저장소 `/home/claude/sockel-lab`은 건드리지 않음. 푸시·배포·설정 변경 없음. 이 검수가 띄운 preview 서버(4311, 비교용 4312)는 PID로 종료함.
