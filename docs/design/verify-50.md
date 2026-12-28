# 50차 독립 검수 (verify-50)

검수일 2026-12-28. 읽기 전용(푸시·커밋·배포·메일·Netlify 설정 변경 없음). 모든 POST는 Playwright에서 가로챔. 작업은 이 폴더 안에서만 함. 띄운 preview 서버(PID 30849, 30861, 30862)는 종료함.

## 판정
**반영됨.** 떠 있는 commit_ref `8c72f3069fef419fd798f2a4572f36d12cccc4a3`(= 푸시한 커밋), state `ready`, published_at `2026-12-28T07:16:25.128Z`. 검수 목록 16 / 16 있음.
목록 밖 결함 10건(F1 ~ F10, 높음 2). F1·F2는 "보낸 요청 고치기"에서 실제 접수 내용이 고객 뜻과 달라지는 것.

## (a) 떠 있는 것
- Netlify get-project(site 978e4655-…) → currentDeploy `6b320cbdd78e30ad93f7496e`. get-deploy-for-site → commit_ref 8c72f30…, state ready, context production, published_at 2026-12-28T07:16:25.128Z. 첫 확인에서 일치해 다시 기다리지 않음.
- https://sockel-lab.netlify.app 한 번 열어 봄: **로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.** 오류 원문: `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}` 다시 시도하지 않음. (Netlify 프로젝트 정보에는 requiresSSOTeamLogin: true.)

## (b) 검수 목록
새로 clone → 8c72f30 checkout → `npm ci`(취약점 0) → `npm test`(157 통과) → `npm run build`(성공, 500 kB 초과 청크 경고만) → vite preview 4850. 1280×800, 390×844, 320×640 × 영어·스웨덴어로 1 ~ 13을 모두 실행.

| # | 결과 | 직접 본 것 |
| --- | --- | --- |
| 1 | 있음 | 개막 4-10 → `strip-note`. 링크 누르면 초점 `#receive-by`. 4-06 → `strip-note`, 영·스 문구 그대로 |
| 2 | 있음 | 4-30 → `strip-warn` 문구 그대로. 2026-12-01 → `strip-warn`과 `#past-date` 둘 다 같은 문구(영·스) |
| 3 | 있음 | 수령 + 3-15 → `strip-ok`, 문구·단추 그대로(영·스). 누르면 초점 `#receive-by` |
| 4 | 있음 | 배송: 둘 다 없음. 둘 다·수령: 둘 다 있음. `#van-line` 문구 그대로, 14 px, 위치 1280 x854 388×102(sv 388×85), 390 x20 350×102, 320 280×136(sv 280×119). `#collection-times` 388×41 / 350×42 / 280×42 |
| 5 | 있음 | type=text, 160 px, label·안내 분리. 90 → "90 looks like centimetres." + "Use 900 mm"(sv 동일), 누르면 900과 판정 문장. 0·29·5001·800.5는 안내만, 판정 없음(299는 "Use 2990 mm") |
| 6 | 있음 | POST manualReasons=wayIn, openQuestions ["wayIn"], collectionTimes=Mondays, replaces=none, jobSheet "CAN COLLECT". 보낸 뒤 화면의 질문·청구 주소·Can collect·무게 줄 있음. 사본 .txt가 실제로 내려옴(1627 / 1608 바이트, kg·Mondays·주소 포함). "Latest day to collect"는 받는 날을 적은 경우에 확인 |
| 7 | 있음 | narrowestMm 없음, narrowestRaw=`not compared: "90" is outside 300-5000 mm`, `#done-narrowest-raw` 영·스 문구 그대로 |
| 8 | 있음 | `#done-change`가 `#done-email` 바로 밑, 1280 x64 632×60, 390 350×80, 단추 295×40(sv 236×40). 누르면 줄 3, 수령 눌림, Mondays·이름·메일 남음, 회사 이름 빔, `#replaces-line`·`#replaces-cancel` 문구 그대로, `#belongs-line` 없음 |
| 9 | 있음 | 다시 보내면 replaces=SK-…, belongsWith=none, record에 번호, jobSheet 2째 줄 "REPLACES SK-…", `#done-replaces` 영·스. 취소 뒤 보내면 replaces=none(단 F1) |
| 10 | 있음 | 새로고침 뒤 체크와 주소 남음, label "Invoice address"/"Fakturaadress", aria-describedby=invoice-address-hint |
| 11 | 있음 | `#hero-private` 영·스 문구 그대로, href에 buyer=private 없음·vat=inc 있음. 새 탭 → 담기 → 주문: "Company or organisation" 눌림 |
| 12 | 있음 | Notes 안내 영·스 문구 그대로 |
| 13 | 있음 | Enter 뒤 초점 `#freight-label`, outline solid 2px |
| 14 | 있음 | 테스트 통과 + 화면에서 보낸 POST의 jobSheet: 납작 포장이면 "largest panel…", "before gluing up" 없음. `site.ts` transitWorkingDays: null |
| 15 | 있음 | 157개 통과, "session 50" 묶음 다섯 통과 |
| 16 | 있음 | 화면·콘솔 오류 0. 세 폭·두 언어의 첫 화면·SHOP50 수령·보낸 뒤·다시 연 주문에서 가로 넘침 0 |

## (c) 결론
반영됨. 떠 있는 커밋 = 푸시한 커밋이고 목록이 모두 있음. 두 커밋 사이 차이를 따질 것 없음.

## (d) 목록 밖 결함
주소는 `?` 뒤를 로컬 빌드 기준으로 적음(배포 주소에서는 확인하지 못함). SHOP50은 LOG의 정의와 같음. CUBE1 = `?order&items=cube.400.350.400.18.birch.oil*1&lang=en`. 고치지 않음.

### F1 (높음) "Send it as a separate request instead"를 누르면 옛 요청과 "함께 견적"이 미리 체크됨
- 재현: SHOP50 → 채워 보냄 → "Change the request" → "Send it as a separate request instead" → 보냄.
- 본 것: `#replaces-line`이 사라지고 `#belongs-line` "Belongs with SK-(방금 고치려던 번호)… quote both together, with one freight line"이 **체크된 채** 나타남. POST `replaces=none`, `belongsWith=SK-…: quote both together, one freight line`. 영·스, 세 폭 모두.
- 영향: 같은 가구를 담은 옛 요청과 새 요청을 합쳐 견적·제작하라고 감(두 배 주문).
- 추정 원인: `src/components/Order.tsx` `#replaces-cancel`의 onClick(약 1934행)이 replaces만 비움. `lastRef`가 그 번호라 belongs(기본 체크)가 살아남(약 1925, 1145, 1061행).
- 제안: 취소할 때 belongs도 끄기(setBelongs(false) 및 저장).

### F2 (높음) 고쳐 보내면 여러 값이 말없이 기본값으로 돌아감
- 재현(sv, 1280): `?order&items=cube.400.350.400.18.birch.oil*3*A~riser.400.250.150.18.birch.oil*4` → 회사 Keramik AB, 조직번호 556677-8899, PO-77, E-faktura(Peppol) 0007:5566778899, 받는 시간 "Vardagar 8-11", 케이블(바닥 홈) 대상 "A", 개막 4-10으로 보냄 → "Ändra förfrågan".
- 본 것: 조직번호·PO·받는 시간·케이블 대상이 빈칸, 청구 방식이 PDF 메일. 채워 지는 회사 이름만 적고 다시 보내면 `invoiceMethod=email`(전 peppol), `orgNumber=""`, `reference=""`, `receivingHours=not given`, `cableOpening=…, every piece`(전 "A"). 그런데 새 요청은 옛 것을 "drop" 하라고 함.
- 프로젝트 이름도 같음: SHOP50을 열고 새로고침 → `#project-name` "Window project" → 보냄(POST project 있음) → 고치기 → 다시 보냄: project 없음.
- 안내 띠는 "연락처와 글 칸을 확인하라"만 말함. LOG는 회사 이름·조직번호·PO만 알려진 한계로 적음. 케이블 대상이 "모든 가구"로 넓어지면 값이 달라짐.
- 추정 원인: `changeSent`(Order.tsx 약 1234 ~ 1244행)는 연락처와 order draft만 되돌림. 보낼 때 `clearChoices()`가 청구 초안·받는 시간을 지우고 `setProject('')`, `saveCablePieces('')`. 값은 `sent.admin`·`sent.choices`에 있음.
- 제안: changeSent에서 saveInvoiceDraft, saveReceivingHours(c.receivingHours), saveCablePieces(c.cablePieces), saveProject(ad.project)도 복원.

### F3 (중) 고치기를 그만두고 새 주문을 만들어도 "옛 요청을 대체"로 나감
- 재현: CUBE1 → 보냄 → 고치기 → 줄 Remove(빈 주문) → `?p=podium&w=500&d=500&h=900&t=18&f=oil` 담기 → `?order` → 보냄.
- 본 것: 전혀 다른 가구인데 `#replaces-line`이 다시 뜨고 POST `replaces=SK-…`, 작업 지시서 "Drop SK-… and quote this one only." 브라우저 뒤로 가기로 빠져나와도 표시는 남음.
- 추정 원인: `sockel-replaces-v1`(cart.ts)은 보내기·취소 때만 지움. 주문이 비어도 남음.
- 제안: 주문 줄이 0이 되면 지우기. 띠에 원래 가구와의 관계를 분명히.

### F4 (중) 수령 가능 시간이 80자에서 잘림
- 재현(sv): `?order&items=cube.400.350.400.18.birch.oil*1&buyer=private` → 수령 → 118자 입력(칸은 120자 허용) → 보냄.
- 본 것: POST `collectionTimes`는 전부, `jobSheet`의 CAN COLLECT와 `#done-collection-times`는 "…utom den 2 april"에서 끊김("ring innan ni säger en tid tack SLUT" 사라짐). 고치기로 다시 열어도 잘린 값.
- 원인: Order.tsx 약 1063행 `cleanPieces()`가 `.slice(0, 80)`(documents.ts 1317행).
- 제안: 120자를 지키는 정리 함수를 쓰거나 maxLength를 80으로.

### F5 (중) 앞 요청과 "함께" 보낸 것을 고치면 연결이 사라짐
- 재현: CUBE1 → 보냄(A) → `?order&items=riser.400.250.150.18.birch.oil*2` → 보냄(B, belongsWith A) → 고치기 → 보냄(C).
- 본 것: 다시 연 화면에 `#belongs-line` 없음. C는 `belongsWith=none`, `replaces=B`. A와 합친다는 말이 사라짐.
- 원인: saveLastRef(B) 뒤 `lastRef === replaces`라 줄을 숨기고 '' 전송. `sent.choices.belongsWith`를 되살리지 않음.
- 제안: 고칠 때 원래 belongsWith를 lastRef로 복원.

### F6 (중) 고치려고 다시 연 화면이 "링크에서 연 주문"처럼 보이고 고치는 중이라는 띠는 한참 아래
- 재현(390): SHOP50 → 수령·둘 다로 보냄 → `#done-change-btn`에 초점, Enter.
- 본 것: 맨 위에 "This order was opened from a link. … came with the link too." `#replaces-line`은 문서 위에서 2 432 px. 초점은 BODY, 스크롤 0.
- 원인: changeSent가 `?order&items=…&c=…` 링크로 다시 들어옴(`linked`).
- 제안: 고치는 중이면 링크 안내를 숨기고 띠를 맨 위(주문 요약 제목 밑)에도 둠.

### F7 (낮음) 문 폭 칸의 일부 입력이 새로고침에 사라짐
- 재현: SHOP50 → `#narrowest-mm`에 " 800 "(판정이 나오는 정상 값), "80 cm", "1000 mm", "1 200" → 새로고침.
- 본 것: 네 값 모두 빈칸. "800,5"·"800.5"·"90"·"0800"은 남음.
- 원인: cart.ts `parseOrderDraft`의 `/^[\d.,]{0,7}$/`가 공백·글자를 버림.
- 제안: 저장 때 길이만 제한하거나 trim 후 검사.
- 그 밖의 문 폭 입력(29, 300, 5000, 90 단추의 키보드 사용)은 정상.

### F8 (낮음) 40줄이 넘는 주문은 고치기에서 41째 줄부터 사라짐
- 재현: 서로 다른 큐브 40줄을 링크로 열고 받침 하나를 더해 41줄 → 보냄 → 고치기.
- 본 것: 41줄 → 40줄, 안내 없음.
- 원인: changeSent가 링크를 거치고 `LINK_MAX_LINES = 40`(cart.ts 100행).
- 제안: 링크 대신 저장소에 직접 담기(F2·F6도 함께 풀림).

### F9 (낮음) 키보드로 `#replaces-cancel`을 누르면 초점이 BODY로
- 재현: F1의 화면에서 `#replaces-cancel`에 초점, Enter. 본 것: activeElement BODY.
- 제안: `#belongs-with`나 양식 제목으로 초점.

### F10 (낮음) 수령에서 받는 날 = 개막일이면 여유 0일이 녹색
- 재현: SHOP50 → 수령 → `#strip-deadline` 2027-04-10, `#receive-by` 2027-04-10.
- 본 것: `strip-ok` "In time for 10 April 2027, if the drawings are approved by 6 March 2027." 설치에 남는 날에 대한 말 없음. 개막일만 적으면 "Is that day an opening?"이 나오는데 같은 날을 받는 날로 적으면 그 질문이 사라짐.
- 참고: "수령은 녹색을 둔다"는 50차의 판단이므로 결함이 아니라 빈틈으로 볼 수 있음.

### 이상 없었던 것
- 날짜 판정: 배송·수령·둘 다, 지난 개막일·지난 받는 날, 개막 뒤 받는 날, 한 주 안, 5주 미만, 영·스. 판정 문장과 양식 아래 문장이 서로 어긋나는 경우는 F10 말고 찾지 못함.
- 고치기: 언어 유지(sv), 개인 구매자 유지, 보낸 뒤 화면을 새로고침해도 단추 동작, 다시 연 화면 새로고침 뒤에도 띠 유지. 새로고침하면 이름·메일이 비는 것은 코드에 적힌 동작이고 띠가 확인하라고 말함.
- 표시가 붙은 줄: `*`, `~`는 표시 입력에서 원래 지워져 링크가 깨지지 않음.
- 청구 주소의 새로고침 유지.
- 참고(결함으로 세지 않음): `#hero-private`를 거친 회사 손님은 주문 화면이 "incl. VAT" 보기로 시작함(링크 문구가 VAT 포함 값이라 의도로 보임, 전환 단추 있음).

## 확인하지 못한 것
- 배포 주소의 실제 화면(로그인·권한 오류). 화면은 모두 같은 커밋의 로컬 빌드.
- 실제 Netlify Forms가 새 필드 셋(replaces, collectionTimes, narrowestRaw)을 받는지, 메일. POST는 모두 가로챔. `index.html`의 숨은 양식에 세 필드가 있는 것은 diff로 봄.
- 실제 휴대폰, Safari·Firefox, 화면 낭독기, 인쇄. 주문서(HTML) 내려받기의 내용.
- `brand.transitWorkingDays`에 값을 넣었을 때의 화면(테스트로만).
- 내부 화면(`?order&internal`)과 답하는 쪽.
- 스웨덴어 문장의 원어민 검토.

## 증거 파일 (이 폴더)
`items.js`/`items.out`(목록 1 ~ 13), `probe*.js`/`probe*.out`(결함), `A-cancel-390.png`, `F-changed-top-390.png`, `live/`(검수한 checkout).
