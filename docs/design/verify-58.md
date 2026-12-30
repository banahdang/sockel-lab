# 검수 58

## 판정: 반영됨 (단, 4번의 목적인 Y2 고침은 390·320에서 듣지 않음: Z1)
- 떠 있는 커밋: f70ad9505e221ed7f049e5cf7541a7ffed07e9a6 (= 푸시한 커밋). state ready, published_at 2026-12-30T07:10:22.266Z (deploy 6b34ae44956ab0f5aa453091).
- 첫 조회 때는 648a29a(01:04:37 UTC 배포)였고, 약 2분 뒤 다시 볼 때 새 배포로 바뀜.
- 사이트 직접 열람: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 오류 원문(WebFetch, 한 번, 재시도 안 함): {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."} 막힌 주소: https://sockel-lab.netlify.app (이 오류는 권한 요청의 시간 초과이며 로그인 화면을 본 것은 아님. 로그인 필요는 Netlify 설정 requiresSSOTeamLogin=true로 확인.)

## 방법
새로 clone, f70ad95 checkout, npm ci, npm test(188/188), npm run build, vite preview 4199, Playwright Chromium. GET이 아닌 요청은 모두 가로챔. 1280 en, 390 sv, 320 en. 화면 오류·콘솔 오류/경고 0, 가로 넘침 0(주문, 보낸 뒤, 내부 1280·390, 견적서, 답 쪽). 끝난 뒤 preview는 내가 띄운 것만 종료.

## 항목
| # | 결과 | 비고 |
|---|---|---|
|1|있음|단추 글 en/sv 일치. 다른 선택을 누른 뒤 다시 눌러 선택됨. 1280 125×68, 390 350×36, 320 280×52.|
|2|있음|1280 240×40, 390 292×40. "62 px 위"는 윗변끼리의 차이(빈 간격은 22). 보내기 단추 바로 앞 형제. sockel-order-sheet.html 실제 수신(22 061 / 22 114 B), 단체 이름 있음.|
|3|있음|2999: 새 말, 388×40 / 350×40 / 280×60, POST 0. 0202: 예전 말, POST 0.|
|4|있음(목적 미달)|구조·순서·350×52(390 sv)·인쇄 글의 끝 모두 명세대로. 두 링크 모두 파일 수신(.txt, -sheet.html, 단체 이름 있음). 그러나 390 sv·320 en에서 "·"가 여전히 혼자 한 줄(Z1).|
|5|있음|1280 612×48, 390 330×96. deadline을 적어 보낸 요청과 receiveBy를 적어 보낸 요청 모두 #done-no-dates 없음.|
|6|있음|en/sv 글 일치.|
|7|있음|JSON, "칸: 값" 줄, CRLF 모두 #q-customer = 단체/이름/배송 주소. orderRecord만이면 빈칸. 1280·390.|
|8|있음|휴지 경고 있음, days 경고 없음, 단추 켜짐. 오늘+20/+60(2027-01-19 / 02-28)에는 없음. 1280 632×77, 390 350×114.|
|9|있음|sockel-quote-…-Q1.html 수신(4404 B). en "the answer page for …", sv "svarssidan för …". .print-url은 화면에서 숨고 인쇄에서 보임. 답 쪽 51 900 / 64 875, 요약 있음. 링크의 호스트는 내부 화면을 연 주소(여기서는 localhost)라 `?` 뒤를 로컬에 붙여 확인.|
|10|있음|188 passed, session 58 테스트 둘.|
|11|있음|오류 0, 넘침 0.|

## 목록 밖 결함 (고치지 않음)
- **Z1 (중간)** src/styles.css:2866, src/components/Order.tsx:1565. 390 sv에서 점 y=484, 단추 y=504; 320 en에서 점 y=573, 단추 y=593. inline-block 안에서 긴 단추가 점 옆에 못 들어가 점만 첫 줄에 남음(화면 out/dot-390-sv.png). 검수 57의 Y2가 그대로임. 고침: `.done-top-second{display:flex;align-items:center;gap:.25rem}` 와 `.done-top-second button{flex:1;min-width:0;text-align:left}`.
- **Z2 (중간)** src/core/documents.ts:912-916. notes(또는 accessDetails 등) 값 안의 줄이 "Name: …", "organisation = …"로 시작하면 진짜 이름·단체를 덮어씀(실행: "Real Person" → "Other Artist"). 견적서에 남의 이름이 들어갈 수 있음. 고침: 이미 채운 칸은 다시 받지 않음(`if (current in fields) current = ''`).
- **Z3 (중간)** src/components/Order.tsx:500 (documents.ts:878-883과 함께). 새 안내는 "받은 요청 전체"를 붙이라고 하는데, 철회 요청 전체를 붙이면 "Write no quote" 경고 대신 JSON은 "Not a Sockel order record (schema sockel-order/1).", 줄 형식은 "Not JSON."이 나옴(orderRecord 칸만 붙이면 정상). 고침: 추출 뒤의 recordText에도 readWithdrawalNote를 적용하고, 줄 형식에서는 `{"sockelWithdrawal"…}`도 찾기.
- **Z4 (낮음)** src/core/documents.ts:917. 모르는 표지("Delivery address:", "Submitted:")나 뒤에 붙은 꼬리말("-- / Sent by …")이 앞 칸에 이어 붙어 고객 칸에 들어감. 고침: 빈 줄 또는 "짧은 표지:" 꼴의 줄에서 이어 붙이기를 끝냄.
- **Z5 (낮음)** src/core/documents.ts:906,913. 주소의 이어지는 줄이 "Reference: dock 3"처럼 아는 칸 이름으로 시작하면 주소가 거기서 잘림(실행에서 그 줄과 다음 줄이 빠짐). 고침: 표지는 폼의 정확한 대소문자만 인정(i 플래그 제거, 대신 대소문자 테스트 조정).
- **Z6 (낮음)** src/core/documents.ts:869,878. JSON 키가 대문자("Organisation", "Name")면 고객 칸이 말없이 빔(줄 형식은 대소문자 무시). 고침: 키를 소문자로 맞춰 찾기.
- 참고: known 목록에 폼이 보내는 `project`, `narrowestRaw`가 없음. 지금의 전송 순서에서는 해가 없음.
- 문제없던 가장자리: CRLF, 문자열 안의 중괄호·따옴표, 줄 형식의 대소문자, 빈 organisation/invoiceAddress.
- 새 문구: en/sv 사이에 어긋남을 찾지 못함. "Change the request"는 실제 단추 글의 일부와 일치.

## 확인하지 못한 것
- 떠 있는 주소의 화면 자체(위 오류). 확인한 것은 같은 커밋의 로컬 빌드.
- 실제 휴대폰·Safari·낭독기, 스웨덴어 원어민 검토.
- Netlify Forms 알림이 실제로 어떤 꼴로 오는지(Z2~Z6은 함수에 만든 입력을 넣어 본 것).
- 실제 양식 전송(가로챔).
- 참고(문서): docs/LOG.md 58차는 "실제 실행은 12-30 07:52 UTC 무렵에 시작"이라 적었지만 커밋 시각은 07:09:52 UTC, 배포는 07:10:22 UTC. 시각이 맞지 않음.
