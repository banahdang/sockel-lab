# 47차 검수 보고 (2026-12-27)

## 판정: 반영됨
- 떠 있는 커밋 `b2d646c` (b2d646c4c73961784aa5f48fbdcda1069e09a744) = 푸시한 커밋 = `git ls-remote` main
- state `ready`, published_at `2026-12-27T13:05:19.624Z`, deploy `6b310cf7d28fb42dfcfb2708` (Netlify 읽기 도구로 확인, 첫 조회에서 일치)
- 검수 목록 12항목 모두 있음

배포 주소: 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. 실제로 받은 메시지는 로그인 화면이 아니라 WebFetch의 다음 오류였고, 다시 시도하지 않았음:
`PROVENANCE_REQUIRED: "The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."` (https://sockel-lab.netlify.app)
(Netlify 프로젝트 정보에는 requiresSSOTeamLogin=true)

방법: 새로 clone → `git checkout b2d646c` → `npm ci`, `npm test`, `npm run build`, `vite preview --port 4311` → Playwright Chromium. POST는 모두 가로채 200으로 응답(4건), 바깥 요청은 차단.

## 목록 항목

| # | 결과 | 측정값 |
|---|---|---|
| 1 | 있음 | 단추 셋의 id·문구 두 언어 일치, 제목 "Delivery or collection" / "Leverans eller hämtning", `#both-totals` 0개. 390: 각 113×68, x 20/139/257 한 줄. 1280: 폭 125, x 854/985/1116 (높이 68). 320: 89×100 한 줄 |
| 2 | 있음 | `aria-pressed` both=true, deliver=false. note 문구 두 언어 일치, 주소 칸 유지. POST(en·sv): `totalForCollectionToo`="yes: state both totals in the quote", `handover`="deliver", `form-name`="order". Delivery를 다시 누르고 보내면 "no". `#done-both-totals`는 yes일 때만 있음. 주소 칸은 `[name=deliveryAddress]`가 2개 잡힘(보이는 칸에 입력) |
| 3 | 있음 | `#answer-total` "Quote total: 41 250 kr excl. VAT (51 562,50 kr incl. VAT). Valid until 2027-01-20." + `#answer-total-collect` "…38 350 kr excl. VAT (47 937,50 kr incl. VAT). You choose below when you approve." 스웨덴어 일치. collect 없는 링크에는 0개. 390 위 상자 y=460(sv 444), h=144 |
| 4 | 있음 | 390: 둘째 줄 열고(h 469) 첫 줄 Remove → Podium 열린 채, Floor plinth 닫힘. sv·320도 같음 |
| 5 | 있음 | aria-label "Details and drawing: Podium 400 × 400 × 1000" → "Hide details: …" / "Detaljer och ritning: …" → "Dölj detaljer: …". `aria-controls="line-spec-2"` 대상 있음. 표시 "A-12" 입력 뒤 `#line-more-1` 0개, 줄 열림 |
| 6 | 있음 | 390(en·sv): `#sets` y=250, scrollY=532, 3D 화면 0~239. 320: y=250(scrollY en 552, sv 532). 첫 화면 `#shop-steps` 링크를 눌러도 같음 |
| 7 | 있음 | 실제 내려받음. en 1행 `line,own_mark,piece,width_mm,…`, 2행 `1,,Display table,1800,900,900,18,"Birch, clear oil",1,7550,7550,44`. sv 2행 `1;;Utställningsbord;1800;900;900;18;Björk, klar olja;1;7550;7550;44`. BOM + CRLF |
| 8 | 있음 | PRIV 390: `.readout` x=12, 오른쪽 378, h=29. table 320: x=12, 오른쪽 308, h=58, 넘침 0. (PRIV 320도 h=58 두 줄, table 390도 h=58 두 줄. 목록이 요구한 범위 밖) |
| 9 | 있음 | 값 밑 두 곳 "Estimated price, incl. 25% VAT, before delivery" / "Uppskattat pris, inkl. 25 % moms, före frakt" (390·320·1280). 첫 화면 링크 문구 두 언어 일치, href는 PRIV |
| 10 | 있음 | `[name=consumerAck]` 문구 두 언어 일치, "What happens next" 1번 문구 일치 (390·1280·320) |
| 11 | 있음 | `npm test` 145/145 통과, `src/core/quote.test.ts:2087 describe('session 47: …')` |
| 12 | 있음 | 콘솔 error 0, pageerror 0. 경고만 있음(THREE.Clock 폐기 예정, PCFSoftShadowMap, ReadPixels). 첫 화면·PRIV·MIX46·ANS46의 1280·390·320 × en·sv 가로 넘침 모두 0 |

## 목록 밖의 결함

1. **답 화면 위 상자에서 금액이 중간에 끊김** (390, `ANS46&lang=en`). "Quote total: 41 250 kr excl. VAT (51 / 562,50 kr incl. VAT)", "38 350 / kr", 날짜 "2027-01- / 20". 화면 캡처 `verify47/answer-top-390.png`. 원인: `src/components/Answer.tsx:100`의 `kr()`이 줄바꿈 없는 공백을 보통 공백으로 바꿈. 제안: 화면 표시에는 U+00A0를 유지(보내는 글에만 치환), 날짜는 `white-space: nowrap`, 두 합계를 각각 한 줄의 라벨/값으로.
2. **똑같은 두 줄은 함께 열리고 닫힘** (390, `?order&items=podium.400.400.1000.18.birch.oil*1~podium.400.400.1000.18.birch.oil*1` → `#line-more-1`). 두 줄 모두 `line-open`, 두 단추 모두 "Hide details", aria-label도 같음. 원인: `lineKey` = 설계+표시 (47차 수정의 부작용). 제안: 줄마다 고유 id를 두거나 키에 같은 내용 중 몇 번째인지 붙임. aria-label에 줄 번호 추가.
3. **"quote both"를 골라도 주문 요약의 운임 줄은 그대로** (MIX46 → `#handover-both`). 요약 줄은 "Freight · Collect near Malmö instead: no freight · in the quote"이고 두 합계 언급 없음. 그 "Collect near Malmö instead"를 누르면 both 선택이 말없이 Collection으로 바뀜(확인: collect=true). 제안: both일 때 줄 문구를 "Freight: in the quote; collection total also stated"로 하고 그 링크를 숨김.
4. **320 px에서 단추 셋이 좁음**: 각 89×100, "Hämtning / nära / Malmö / (ingen / frakt)" 다섯 줄 (`verify47/handover-320-sv.png`). 잘림은 없음. 제안: 360 px 이하에서 세로로 쌓기.
5. **표시를 지워도 줄이 열린 채 단추가 없음** (390: `#line-more-1` → "+ Add your own mark" → 입력 → 지우고 Tab). 다시 접을 방법이 새로고침 전까지 없음. "Give each piece its own number"(수량 3) 뒤에도 세 줄 모두 열리고 접기 단추 없음. 제안: 표시가 비고 초점을 잃으면 `markOpen`에서 빼거나, 빈 칸일 때는 접기 단추를 남김.
6. **세 단추에 묶음 이름이 없음(낮음, 코드로 본 것)**: `.choices` div에 `role="group"`/`aria-labelledby`를 넣은 흔적을 diff에서 보지 못함. 제안: "Delivery or collection" 제목과 연결. 낭독기로는 확인하지 않음.
7. **320 px 치수 글자 줄바꿈(낮음, 알려진 것)**: PRIV에서 "CAD (DXF)"가 둘째 줄로 내려가 3D 화면 아래쪽을 더 가림 (`verify47/priv-320-sv.png`). 제안: 360 px 이하에서 단추 간격·여백 축소.

문제 없던 것: 키보드(Tab 두 번 → `#handover-both`, Space로 선택, 2px 검정 초점 테두리), 새로고침 뒤 both·collect 선택과 주소 유지, Delivery↔Collection을 오가도 주소 유지, 링크 `&c=bothTotals.1`로 both 복원, 수량 바꿔도 열림 유지, 표시 칸이 열린 채 윗줄을 지워도 같은 가구에 남음, 만료된 견적의 두 합계 표시, 스웨덴어 잘림(390·320의 네 화면에서 자동 검사 0건).

## 확인하지 못한 것
- 배포 주소 직접 열람(위 오류). 배포된 파일과 로컬 빌드의 바이트 비교도 하지 않음.
- 실제 휴대폰·Safari·Firefox, 낭독기, Excel에서 CSV 열기.
- 실제 Netlify Forms 접수(POST는 가로챔).
- 스웨덴어 문장의 원어민 검토, 법률 문구 검토.
- 내부 화면(견적 → 답 → 청구서 초안)은 걷지 않음.

증거: `scratchpad/verify47/` (a.log, b.log, 스크립트, 캡처, 내려받은 CSV). `/home/claude/sockel-lab`은 건드리지 않았고, 4311 미리보기는 종료함(4173의 다른 것은 그대로).
