# 31차 독립 검수 결과 (2026-12-23 UTC)

## (c) 판정: 반영 안 됨
- 떠 있는 커밋: **6b46ca57b659b16c624ef5be6ed61f6cb5c53e41** (24차). state ready, published_at **2026-12-21T19:10:29.976Z**, deploy id 6b29798e43eecc353a8a8bda.
- 푸시한 커밋: ca15177c633b902305632cd2deca7e654ad35ef0.
- `git log --oneline 6b46ca57..ca15177 -- src index.html public`:

```
0cc3d7e Session 31: the 3D model hint names the format, not programs it was not opened in
cc08d4e Session 31: a mark per order line (link, drawings, order sheet, record, job sheet), 3D model (OBJ) ...
f9d3420 Session 30: fixes after verification (...)
590861a Session 30: audiences as tabs with a shop block on the front page, receiving hours ...
9aef8a9 Session 29: fixes after verification (...)
1254366 Session 29: finish samples can be requested on their own (?sample), ...
9e25014 Session 28: order link carries the choices, ...
ac4c184 Order sheet: no sideways overflow when opened on a phone
037e974 Session 27: quantity in the configurator, order sheet on one page, ...
dd45e7e Session 26: specification sheet from the configurator, ...
36c2df7 Session 25: drawings as DXF for CAD, ...
```

## (a) Netlify 읽기 (5회)
| # | UTC(직전·직후 `date -u`) | 호출 | 결과 |
|---|---|---|---|
|1|13:13:17~18|get-project, get-deploy-for-site|6b46ca57, ready|
|2|13:15:39|get-project|currentDeploy 6b29798e, ready|
|3|13:15:45|get-project|같음|
|4|13:17:31|get-project|같음|
|5|13:18:38|get-deploy-for-site|6b46ca57, ready, published_at 같음|

간격 지시(2분)를 3번째(직전과 6초)와 5번째(직전과 약 67초)에서 지키지 못했음. 총 횟수 5회는 지킴.

## 배포 주소 직접 열람
로그인 뒤라 직접 열람 불가(또는 네트워크 차단), 떠 있는 커밋을 빌드해 확인함. `curl -sSI https://sockel-lab.netlify.app` 1회:
`curl: (56) CONNECT tunnel failed, response 403` / `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`. 재시도 안 함. (Netlify 설정상으로도 requiresSSOTeamLogin: true.)

## (b-1) 떠 있는 커밋 빌드 (6b46ca57, 포트 4311, 1280·390 × en·sv)
`npm ci` 통과, `npm test` 60개 통과, build 통과(500 kB 청크 경고만).

| 항목 | 판정 | 관찰 |
|---|---|---|
|1 줄 표시 칸|없음|줄 셋은 나오나 `input[name^=mark-]` 0개. 줄 y 1280: 263/516/769(폭 687), 390: 238/584/896(폭 350)|
|2 내려받기·링크|일부|접힌 묶음 없음. "Download all drawings in one file (SVG)"와 "Copy link to this order"만 있음. `sockel-drawings.svg` 12,764 B(sv 12,816 B), "M-01"·"Rum 2.14" 없음. DXF 단추·주문서 단추 없음. 복사한 링크에 표시 없음|
|3 새로고침 유지|없음|표시 칸·받는 시간 칸 없음|
|4 SV 주소|없음|`?order&lang=en`에서 SV를 눌러도 주소가 `?order&lang=en` 그대로|
|5 3D 모델|없음|`.model-obj` 0개. 묶음 없이 "Download dimension drawing (SVG)"만|
|6 설계자 탭 목록|없음|role=tab 0개, `#designers` 없음, "What you take with you" 문구 없음("Design" 제목의 옛 묶음만)|
|7 내부 기록 흐름|없음|내부 단추는 job sheet(.txt), cutting list(.csv), handover receipt뿐. `#record-paste` 없음, "Download order record (.json)" 없음|
|8 승인 기록·작업 지시|없음|7이 없어 불가|
|9 개인 고객 견적서|없음|견적 기능 없음|
|10 넘침·오류·테스트|일부|연 화면의 가로 넘침 0, 화면 오류 0. 테스트는 87개가 아니라 60개|

## (b-2) 올린 커밋을 따로 빌드(배포된 것 아님) (ca15177, 포트 4312, 1280·390 × en·sv)
`npm ci` 통과, `npm test` **87개 통과**, build 통과(같은 청크 경고). walk 스크립트에서 pageerror·console error 0.

| 항목 | 판정 | 관찰 |
|---|---|---|
|1|있음|줄 3, `mark-1`="M-01", `mark-2`="Rum 2.14", `mark-3`="". 라벨 "Your mark for this line optional"/"Er märkning för raden valfritt", 자리글 일치, 안내는 첫 줄만, DOM 순서 dl→칸→수량. 390: y 476/908/1270 폭 224. 1280: y 467/825/1128 폭 224. 합쳐지지 않음. `a<b>c*d~e"f`를 치면 "abcdef", 40자를 치면 24자|
|2|있음(크기 숫자 다름)|`sockel-drawings.svg` **12,804 B**(sv 12,856), `.dxf` **15,089 B**(sv 15,275), 둘 다 M-01·Rum 2.14 포함. `sockel-order-sheet.html` 17,087 B(sv 17,226), "Mark: M-01"/"Märkning: M-01". 클립보드 `…table…*1*M-01~podium…birch.domino*2*Rum%202.14~podium…birch.domino*1`, 새 컨텍스트에서 표시 유지|
|3|있음|새로고침 뒤 "Entré vägg A"와 "Mon-Fri 8-16" 남음. 복사한 링크에 받는 시간 없음|
|4|있음|`?order&lang=sv` (1280·390)|
|5|있음|DXF 단추 다음에 "3D model (OBJ, in mm)"/"3D-modell (OBJ, i mm)". 390: y 2264 폭 324. 1280: y 788 폭 317(목록은 "y 약 732"로 56 px 다름. 390의 값은 일치). `sockel-table-1200x1000x450.obj` 1,390 B(sv 1,394), 첫 줄 일치, o 6 / v 48 / f 36, 범위 x ±600, y 0~450, z ±500, 안쪽을 향한 면 0. title 문구 일치|
|6|있음(390 높이 다름)|탭 선택됨, 문구·목록 4·링크 3 일치(`?sample`). 묶음 높이 1280: 331(일치). **390: 529**(목록은 약 504). 넘침 0|
|7|있음|`…-quoted.json`에 quoteRevision 1. 다시 붙이면 "Fill in the revised quote (Q2 replaces Q1)", "Download customer quote SK-20261223-AB12-Q2", 승인 칸 둘, 단추 꺼짐, "The day of the approval is missing." Q2 입력 → "The customer must have accepted SK-20261223-AB12-Q1, the quote in force.", Q1 → "Ready. …" 켜짐. `…-approved.json` status approved, approvedQuote …-Q1|
|8|있음|`#quote-final` 0개, "Approved 2026-12-23: documents for the workshop", `sockel-job-sheet-SK-20261223-AB12.txt` 1,123 B(첫 두 줄·CUSTOMER'S MARK: P-01·DELIVERY ADDRESS 문구 일치), `sockel-cut-list-…csv` 339 B, 단계 "approved: 2026-12-23"/"ready: next". 100 낮추면 단추 둘 다 사라지고 "Line 1: the record says 5000 kr each but the site now calculates 5100 kr. The price list changed after the request."|
|9|있음(이번에 브라우저로 처음 확인)|아래|
|10|있음|`#designers`, 주문 화면(묶음 연 상태 포함), 구성기(묶음 연 상태), 내부 화면 모두 넘침 0, 오류 0. 87개. 다만 결함 1은 오류를 내지 않고 화면만 틀어짐|

### 9. 개인 고객 견적서 (브라우저에서 "Private" 선택 → 주문 기록 내려받기 → ref·received 수정 → 붙임 → 칸 채움 → 내려받아 390 폭으로 엶)
- 파일: `sockel-quote-SK-20261223-PR12-Q1.html` 2,732 B(sv 2,756 B). 빈칸이 있으면 단추 꺼짐. #q-paytext, #q-withdrawal 있음.
- 열: `# | Piece | Qty | Unit incl. VAT | Line incl. VAT` / `# | Möbel | Antal | À-pris inkl. moms | Rad inkl. moms`. "ex VAT"/"exkl. moms" 0회.
- 금액: 7 562,50 + 19 125(3 × 6 375) = 26 687,50. 운임 1001 → 1 251,25. 합계 27 938,75. of which VAT 25 % 5 587,75 (= 27 938,75 − 22 351). **모두 맞음.**
- Q2: "Replaces quote SK-20261223-PR12-Q1" / "Ersätter offert …-Q1".
- 390 폭: 페이지 넘침 0. 보통 표시("Rum 2.14")면 표 366/366으로 맞음. 띄어쓰기 없는 24자 표시면 표 안 가로 스크롤(결함 3).
- 내부 화면의 상태 글은 개인 고객에게도 "Total 22 351 kr ex VAT"(내부용이므로 결함으로 세지 않음).

## 망가뜨려 보기
- `%3Cscript%3E` → 표시 "script"(실행 없음, 대화상자 없음). `<img src=x onerror=alert(1)>` → "img srcx onerroralert1". 40자 링크 → 24자. `%E0%A4%A` → "A". 
- 키보드: 주문 화면에서 Tab 6번째에 mark-1, 13번째에 mark-2(1280·390), 초점 테두리 solid rgb(17,17,17). 구성기에서 내려받기 summary 뒤 Tab 3번에 3D 단추, Enter로 OBJ 내려받음.
- 라벨: 화면에 보이는 입력칸(접힌 묶음 연 상태)과 내부 화면 입력칸 중 라벨 없는 것 0. (index.html의 숨은 Netlify 양식 칸은 제외.)
- 내부 기록: 합계만 안 맞으면 "The lines add up to …", 줄만 낮추면 "Line 1: unit price × quantity is not the line total."

## 결함
1. **[심각] 같은 설계의 줄이 둘 이상이면 "Remove" 뒤에 유령 줄이 화면에 남음.** 원인: `src/components/Order.tsx`의 `<article key={designToQuery(d)}>`(키 중복).
   - 링크 없이 화면만으로: 테이블 담기 → 포디움 담고 P-01 → 다시 담고 P-02 → 다시 담기 → **테이블 Remove** → 저장된 줄 3, 합계 19 125 kr인데 **화면에 5줄**, 칸 이름이 mark-2, mark-3, mark-1, mark-2, mark-3. 새로고침하면 3줄.
   - 검수 목록 1번의 링크에서 첫 줄 Remove: 저장 2줄, 화면 3줄(1280·390). 이어서 마지막 줄 Remove: 저장 1줄, 화면 2줄.
   - 31차의 줄 표시 때문에 "같은 설계의 줄 여러 개"가 정상 흐름이 됨. 키 자체는 이전부터 있어 6b46ca5에서도 같은 링크로 재현됨. 인쇄·PDF에도 유령 줄이 실릴 것으로 보임(확인 안 함). 그림: v31-dl-push/ghost-ui-full.png
2. **[중간] 표시 없는 같은 설계 줄이 둘이면 하나를 더 담을 때 두 줄 모두 늘어남.** `addToOrder`(src/core/cart.ts). `…*2*A~…*1`을 열고 A를 지운 뒤(수량 2, 1) 구성기에서 1개 담기 → 3, 2 (2개가 늘어남). 저장값도 [3],[2].
3. [낮음] 개인 고객 견적서: 띄어쓰기 없는 24자 표시(W×24)면 390 폭에서 표가 안에서 가로 스크롤(en 483/366, sv 494/366), 금액 열이 처음에 잘림.
4. [낮음] 표시에서 허용 밖 글자가 말없이 지워짐: "Anna's hall (north), 2:1" → "Annas hall north 21"(2:1이 21로 뜻이 바뀜). 분해형(NFD)으로 붙인 "Entré vägg" → "Entre vagg". 24자 자르기가 지우기보다 먼저라 특수 글자가 섞인 붙여넣기는 24자보다 짧아짐. 안내 문구에 허용 글자가 없음.
5. [낮음, 내부용] 손으로 고친 기록: 수량 −1(금액도 맞춤)이면 작업 지시서가 "-1 pieces, -5 panels …"로 나옴. 표시에 줄바꿈을 넣으면 작업 지시서에 새 줄("DELIVERY: free <b> …")이 생김(기록의 mark를 다시 거르지 않음).

## 검수 목록의 글과 화면이 다른 점
- 1·7번 주소의 마감 `oil`은 없는 값(값은 birch/white/grey/black/raw). 조용히 `birch`("Birch, clear oil")로 바뀌고 복사한 링크에는 `birch`로 나옴.
- 2번 파일 크기: 목록 SVG 약 8.8 kB, DXF 약 10 kB ↔ 실제 12.8 kB, 15.1 kB.
- 5번 1280 폭 단추 y: 목록 732 ↔ 실제 788.
- 6번 390 폭 묶음 높이: 목록 약 504 ↔ 실제 529.

## 확인하지 않은 것
- 배포 주소의 실제 화면(차단). Netlify에 양식·새 칸(sample, receivingHours)이 등록됐는지.
- 주문 요청 보내기와 보낸 뒤 화면(거기의 표시, 도면·주문서·사본). 양식 제출은 하지 않음.
- 인쇄/PDF, 주문서 HTML을 열어 본 모양, OBJ·DXF를 CAD/3D 프로그램에서 여는 것, 화면 낭독기, Chromium 밖 브라우저, 스웨덴어 원어민 검토.
- OBJ는 테이블만 브라우저에서 받음. 25~30차의 검수 목록.

## 마무리
내가 띄운 미리보기 서버(4311, 4312)는 종료함. /home/claude/sockel-lab은 고치지 않았고, 푸시·배포·외부 연락 없음. 새 클론·스크립트·받은 파일은 scratchpad에 있음(verify-live, verify-push, v31-scripts, v31-dl-push, v31-dl-live, v31-push.log, v31-live.log).
