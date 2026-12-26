# 42차 배포 검수 (2026-12-26)

## 판정
**반영됨**: 떠 있는 커밋 = 푸시한 커밋 ad8f93d, 검수 목록 1~18 모두 있음. 목록 밖 결함 8건.

## (a) 떠 있는 판 (Netlify 읽기 도구)
- siteId 978e4655-2b3b-4c72-8ec3-a54cd222fcba, deployId 6b2f6a831b256e714b0a1aa5
- commit_ref ad8f93d1a79e4d4cc83a09dd5e8f2cab84e285d2, state ready, published_at 2026-12-26T07:19:44.050Z (첫 조회에서 일치, 재조회 없음)
- 접근 설정: requiresSSOTeamLogin true
- https://sockel-lab.netlify.app WebFetch 1회: 열리지 않음. 오류 PROVENANCE_REQUIRED "The permission request for this URL was not answered in time. Do not retry..." (로그인 화면은 보지 못함). 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.

## (b) 항목별 (로컬 빌드, Chromium, localhost:4317, POST 가로챔)
| # | 결과 | 본 값 |
|---|---|---|
|1|있음|영·스 문구 일치. 390 폭 y 476(1280: en 764/sv 712, 320: en 543/sv 500). 누르면 STUDENT(주소의 vat·buyer 는 읽은 뒤 지워짐), 값은 부가세 포함 5 313 kr|
|2|있음|390·320: "21 250 kr", "4 pieces · …"/"4 st · …". 1280: "4 of these: 21 250 kr"/"4 sådana: 21 250 kr". 수량 1이면 없음|
|3|있음|새로고침 뒤 이름·메일·전화·주소 유지, 안내 문장 영·스 일치|
|4|있음|2026-01-05 경고 영·스 일치, "sooner than usual" 없음, 2027-05-20 으로 고치면 사라짐 (단, 결함 D2)|
|5|있음|수령/배송 제목·칸 이름 영·스 일치|
|6|있음|초점 order-done-heading, #done-email·#done-approve-by(15 April 2027 / 15 april 2027) 일치, sockel-SK-….txt 내려받음(2,434/2,367자, 품목·값·수령·날짜 맞음). 날짜 없으면 승인 줄 없음|
|7|있음|새로고침 뒤 같은 번호, #done-new 뒤 빈 주문(새로고침해도), 새로 담으면 주문 화면·이름/메일 빈칸|
|8|있음|영·스 문구·두 단추, 새로고침 유지, 더하면 Podium+Bench, 글 사라짐|
|9|있음|줄 삭제 뒤 #all-raw-undo 없음(상태 글도 없음)|
|10|있음|마우스: 그림 밖으로 옮긴 뒤 6.0초에 다음 장(목록은 7~8초, 넘어가는 동작은 맞음). 키보드 초점: 14초 동안 그대로|
|11|있음|이름 줄·지우기 단추 영·스, 누르면 사라짐, pn 없는 ORDER 에서는 이름 줄 없음·무게 칸 빈값|
|12|있음|받은 sheet 링크가 …&pn=Kv.+Abborren&kg=45 로 끝남|
|13|있음|390·320, 영·스: 넘침 0, 표시 칸 열어도 0|
|14|있음|390 캡처 확인: 테이블 다리 끝, 가게의 흰 큐브 아래, 벤치 장 사람 머리 안 잘림. object-position 75/80/48 %|
|15|있음|#invoice-same 새로고침 뒤 체크 유지|
|16|있음|organisation 칸 top 96 px, 라벨 top 74 px (390·1280·320)|
|17|있음|npm test 126/126, describe('session 42') 5개, 빌드 통과(큰 chunk 경고만)|
|18|있음|1280·390·320×영·스×5화면 넘침 0, pageerror/console error 0. ORDER 영어 높이 2,995(1280)·5,566(390)|

## (d) 목록 밖 결함
### D1 [중간, 42차에서 생김] 보낸 뒤 화면의 주문서에서 프로젝트 이름·무게·케이블 가구가 빠짐
재현: ORDER&pn=Kv.+Abborren&kg=45 → 양식 채워 보냄 → 보낸 뒤 화면의 주문서 단추. 제목에 "Kv. Abborren" 없음, 링크가 items 뒤에서 끝남(&pn·&kg 없음). 새로고침 뒤에는 단체명·PO 번호도 빠짐(보내기 전 파일에는 모두 있음).
고칠 방향: 접수(sent)에 project·kg·cp·organisation·reference 를 담아 보낸 뒤의 주문서가 그 값을 쓰게.
### D2 [중간, 42차에서 생김] 지난 날짜에 "지난 날짜까지 승인하라"는 줄이 함께 뜸
재현: ?order 개막일(또는 받는 날) 2026-01-05 → "This date has passed" 아래 #approve-by "…need your approval by 1 December 2025 at the latest. That is within a week…" (스웨덴어도). 원인: tight 에 !pastDate 를 넣어 approval 계산이 켜짐.
고칠 방향: approval·approvalSoon 조건에도 !pastDate.
### D3 [중간] 치워 둔 주문이 있는 채로 같은 링크를 다시 열면 말없이 사라짐
재현: 벤치 담기 → 주문 링크 열기(알림) → 고르지 않고 같은 링크 다시 열기 → 알림 없음, 벤치 영영 없음.
고칠 방향: 새로 치울 것이 없으면 저장된 aside 를 덮어쓰지 말 것.
### D4 [중간] 더한 뒤 같은 링크를 다시 열면 링크의 가구가 겹쳐 담김
재현: 벤치 → 링크 → Add those pieces → 같은 링크 → "(2 pieces)" → Add → Podium, Podium, Bench.
고칠 방향: 치울 때 링크와 같은 줄은 빼기.
### D5 [낮음~중간] 서로 다른 링크 둘을 열면 처음의 자기 주문이 사라짐
재현: 벤치 → 링크 A(고르지 않음) → 링크 B → 알림은 A 의 포디움만, 더해도 벤치 없음.
고칠 방향: 기존 aside 에 덧붙이거나 자기 주문을 우선 보존.
### D6 [낮음] 링크의 줄을 모두 지우면 치워 둔 주문을 되살릴 단추가 없음
재현: 벤치 → 링크 → Remove → "Nothing here yet."(알림 없음). 나중에 다른 가구를 담으면 알림이 다시 나옴. 보낸 경우에는 치워 둔 가구가 알림 없이 버려지고, 탭을 닫아도 없어짐(sessionStorage).
고칠 방향: 빈 주문 화면에도 알림을 보임.
### D7 [낮음] 보낸 뒤에도 메일·배송 주소가 탭에 남는데 안내는 "보내거나 탭을 닫을 때까지"
재현: 배송으로 보냄 → sessionStorage sockel-sent-v1 에 메일·주소. "Back to start"/"Start a new order" 전까지 ?order 에 다시 보임.
고칠 방향: 문장에 "보낸 접수는 새 주문을 시작하거나 탭을 닫을 때까지 남음"을 더함(또는 주소는 저장하지 않음).
### D8 [중간, 42차 이전부터로 보임(코드 기준, 옛 판 실행은 안 함)] 지난 "받는 날"이 접힌 채면 보내기가 아무 반응 없이 막힘
재현: 수령, 받는 날 2026-01-05 → 날짜 묶음 접기 → 보내기. 화면 변화 없음, console "An invalid form control with name='receiveBy' is not focusable."
고칠 방향: pastDate 이면 묶음을 열어 둠.

### 참고(결함으로 세지 않음)
- 1280·390·320 구성기에서 수량 2 이상이면 "4 × 5 313 kr = 21 250 kr"와 "4 of these: 21 250 kr"가 함께 보임(같은 합계 두 번). #total-qty 하나로 정리 권장.

### 옆 길에서 정상
- 보낸 뒤: 새로 담기 → 주문 화면(옛 접수 안 나옴, 모두 지워도 안 나옴), 링크 열기 → 링크 주문(옛 접수 안 나옴), Back to start → ?order 빈 화면. 뒤로 가기는 구성기로 감.
- 연락 칸: 단체↔개인 전환에 유지, 보낸 뒤 비워짐.
- 프로젝트 이름 지우기: 새로고침해도 안 돌아옴.
- 320: 치워 둔 주문 알림 + 60자 이름, 긴 메일의 보낸 뒤 화면, 수량 99 막대 넘침 0.
- 휴대폰 탭(touch)으로 점을 누르면 슬라이드 계속 넘어감.

## 보지 않은 것
- 배포 주소의 실제 화면과 Netlify Forms 실제 접수(POST 는 모두 가로챔).
- 실제 휴대폰, Safari/Firefox, 화면 낭독기.
- ?order&internal(내부 화면), 견본 양식 보내기, 답 화면의 보내기, 3D 조작, DXF/SVG 내용.
- 옛 커밋 fba7793 을 실행한 비교(D2·D1 의 "42차에서 생김"은 코드 차이로 판단).
