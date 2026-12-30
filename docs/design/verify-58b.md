# 검수 58b (읽기 전용 재검수)

## 판정: 반영됨 (떠 있는 커밋 = 9779ef5, Z1~Z3 모두 고쳐짐)
- commit_ref 9779ef572df7f51c2aa644af33bb4a8181853421, state ready, published_at 2026-12-30T07:22:16.362Z (UTC), deploy 6b34b11cd06e6d19246f050c. 첫 조회에서 일치.
- origin/main도 9779ef5.
- https://sockel-lab.netlify.app 은 열지 않음(로그인 뒤). 같은 커밋을 새로 빌드해 확인.
- npm ci, npm test 188/188 통과, npm run build 성공. vite preview 4198(내가 띄운 것만 종료). GET이 아닌 요청은 모두 가로챔. 페이지 오류·콘솔 오류/경고 0.

## Z1: 고쳐짐
점이 단추 첫 글줄과 같은 줄, 단추 왼쪽에 있음. 점 y와 첫 글줄 y가 모두 같음.

| 폭/언어 | 점 x,y | 단추 x,y,w×h | 첫 글줄 y | 글줄 수 | 가로 넘침 |
|---|---|---|---|---|---|
|390 sv|20, 490|28.6, 484, 341.4×52|490|2|0|
|320 en|20, 579|28.6, 573, 271.4×52|579|2|0|
|1280 en|64, 514.2|72.6, 504.2, 306.7×40|514.2|1|0|
|320 sv|20, 603|28.6, 597, 271.4×52|603|2|0|
|390 en|20, 494|28.6, 484, 306.7×40|494|1|0|
|1280 sv|64, 514.2|72.6, 504.2, 374.1×40|514.2|1|0|
|360 sv|20, 518|28.6, 512, 311.4×52|518|2|0|
|280 sv|20, 627|28.6, 621, 231.4×52|627|2|0|

인쇄 모드: #done-email 글이 "·"로 끝나지 않음(8가지 모두). 두 링크의 파일 받기(.txt, -sheet.html)도 정상. 화면: dot-390-sv.png.

## Z2: 고쳐짐
notes: 줄 바로 뒤에 "Name: someone else"를 넣음(LF, CRLF). #q-customer = "Exempelstads konsthall / Tekniker Exempel / Lastkajen 1 / 211 00 Malmö". "someone else" 없음.

## Z3: 고쳐짐
orderRecord를 철회 표시로 바꾼 것: JSON, "칸: 값" 줄, {data:{...}}, 보기 좋게 펼친 JSON 줄, 표시만. 모두 "This is the customer's withdrawal of SK-20261230-OCQD, not an order record. Write no quote for SK-20261230-OCQD; if one has gone out, it no longer holds." 이고 #q-customer 없음.
추가: 보낸 쪽에서 실제로 철회를 눌러 가로챈 POST(칸 9개)를 JSON과 줄 형식으로 붙여도 같은 안내, #q-customer 없음.

## 7번 재확인: 정상
JSON과 "칸: 값" 줄은 #q-customer가 채워짐. orderRecord만 붙이면 빈칸.

## 새로 본 것 (모두 낮음, 고치지 않음)
1. (낮음) "첫 값 우선"이라 붙인 글에서 notes가 name보다 앞이면, notes 안의 "Name: someone else"가 고객 이름이 됨(실행 확인). 지금 폼과 가로챈 POST는 name이 notes보다 앞이라 실제로는 안 생김. 받은 알림이 칸 순서를 바꿀 때만 해당.
2. (낮음, 앞 검수의 Z5가 남음) 배송 주소의 둘째 줄이 "Reference: dock 3"이면 #q-customer가 "… Lastkajen 1"에서 끊기고 "211 00 Malmö"도 빠짐. 견적서 주소가 말없이 불완전해질 수 있음.
- 앞 검수의 Z4(모르는 표지·꼬리말이 이어 붙음), Z6(대문자 JSON 키)은 이번 변경이 건드리지 않았고 다시 실행하지 않음.

## 확인하지 못한 것
- 떠 있는 주소의 화면 자체(로그인 뒤).
- 실제 휴대폰·Safari·낭독기, 실제 인쇄물(인쇄는 media 흉내만).
- Netlify Forms 알림의 실제 꼴, 실제 양식 전송(가로챔).
