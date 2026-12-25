# 검수 40b: 첫 화면 슬라이드와 V1 ~ V4 (검수 목록 2)

## 판정: 반영됨
- (a) 떠 있는 배포 6b2ee011a9343bdc1b9c9831: commit_ref **43f421a**5a15f05ea46e7fe86841108c1cb46f5cf, state ready, published_at 2026-12-25 21:29:00 UTC (Netlify 읽기 도구).
- (b) 그 커밋을 새 폴더에서 `npm ci`, `npm test`(116개 통과), `npm run build`, `vite preview --port 4198`, Playwright Chromium. POST는 가로채 로컬에서 200으로 응답. 화면 오류 0.

## 항목별
| 항목 | 결과 | 근거 |
|---|---|---|
| S1 | 있음 | 1280: x 581.8, 폭 698, 높이 830. 390: 글 아래(y 494), 390 × 487.5. 영·스 설명, "Design a podium →" / "Designa ett podium →", href `?p=podium&w=400&d=400&h=1100&t=18&f=birch` |
| S2 | 있음 | 6.6초 뒤 "Risers as steps on a table, cubes on the floor. Render."(스: "Bryggor som trappsteg …"). 멈춤 뒤 라벨 "Play the slides" / "Spela bildspelet", 7.2초 뒤 같은 장 |
| S3 | 있음 | 점 5개, 28 × 44, "Show slide 5 of 5" / "Visa bild 5 av 5". 5·4·3번째 설명이 목록과 같음, 5번째 링크 없음 |
| S4 | 있음 | 다섯 jpg 모두 200 image/jpeg(58 ~ 76 kB, reference 367 kB). `?scene=gallery`(및 shop, bench, studio) canvas 1개, 오류 0, gallery 캡처로 3D 장면 확인 |
| S5 | 있음 | 320: 단추 288 × 44, 수량 아래 둘째 줄, "Add to order" 한 줄. 390: 수량과 같은 줄, 89 × 46(단추 안의 글은 두 줄로 접힘: 아래 "목록 밖" 참고). 넘침 0 |
| S6 | 있음 | 영·스, 1280·390: POST에 `message` 없음, `answerRecord`의 `"message":""`, 보낸 뒤 화면에 입력한 글 없음 |
| S7 | 있음 | 1280·390·320, 두 언어: 수량 6 → Podium 선택 → 1, "Add to order" / "Lägg till i beställning", `#update-line` 없음 |
| S8 | 있음 | 116개 통과. `src/core/quote.test.ts`에 `toContain('stopped being valid')`(유효일 2027-01-15 뒤의 답) |
| S9 | 있음 | 첫 화면 1280·390·320, 두 언어, 모든 장에서 가로 넘침 0, 화면 오류 0 |

## (d) 목록 밖: 처음 온 사람 눈의 첫 화면 (1280·390, 영·스)
1. **중간** 키보드 초점이 있어도 넘어감: `#slide-link`에 초점을 둔 채 마우스가 슬라이드를 지나가면(mouseleave가 held를 풂) 6.6초 뒤 설명과 초점 링크의 href가 다음 장 것으로 바뀜. 고침: hover와 focus를 따로 두고 `held = hover || focusWithin`.
2. **중간** 휴대폰(터치 에뮬레이션)에서 사진을 한 번 톡 치면 자동 넘김이 조용히 멈추는데 단추는 여전히 "Stop the slides"(❙❙). 다른 곳을 누를 때까지 이어질 것으로 보임(7초까지 확인). 고침: `pointerenter`에서 `pointerType === 'mouse'`일 때만 hold.
3. **중간** 그림이 늦으면 빈 회색 판: shop.jpg를 12초 늦추니 7.5초에 설명은 "Risers …"인데 그림 자리는 회색. 고침: 다음 그림의 load/decode 뒤에 넘기고, 그때까지 앞 장 유지.
4. **중간** (눈으로 본 판단) 렌더의 결이 굵은 소나무처럼 보여 "birch" 링크와 어긋나 보임. 옛 사진을 바꾼 까닭 중 하나가 "자작이 아님"이었음. 여백이 커서 390 폭에서 가구가 작고, 참고 사진은 Sockel이 팔지 않는 벽 선반을 보임. 고침: 자작 결을 옅게, 카메라를 더 가까이, 참고 사진 설명에 "우리 제품이 아님"을 적거나 빼기.
5. **낮음** 390 × 844에서 슬라이드는 y 494에서 시작해 설명·링크·멈춤·점(y 889 ~ 982)이 첫 화면 아래. 띠가 그림의 19%(320 폭 23%)를 덮음. 고침: 좁은 폭에서 그림 비율을 1:1쯤으로 하거나 조작 단추를 설명 링크와 한 줄로.

문제로 보지 않은 것: 설명 띠 대비(흰 92% 위 #222), 초점 테두리(2 px 검정, 보임), 초점 순서(머리글 → Start a design → 설명 링크 → 멈춤 → 점 1 ~ 5), 동작 줄이기 설정(처음부터 멈춤), 스웨덴어 설명의 줄바꿈(최대 2줄, 넘침 0).
참고(낮음): JS가 늦으면 첫 화면이 완전히 빈 쪽(`#root`가 비어 있음. 4초 지연에서 확인). index.html에 정적 제목 한 줄이나 noscript를 두는 정도.

## 목록 밖, 구성기에서 본 것 (V1의 남은 부분)
**중간** 스웨덴어 아래 줄 단추 "Lägg till i beställning": 381 폭에서 71 × 62 px, 세 줄, 가로로 11 px 잘림("beställnin"). 390 폭에서도 두 줄, 2 px 넘침(글이 단추 끝에 닿음). 380 이하의 둘째 줄 규칙이 381 ~ 약 400 폭에는 걸리지 않음. 영어는 잘리지 않으나 두 줄. 고침: 경계를 430 px쯤으로. 증거: verify40b/bar-sv-381.png, bar-sv-390.png

## 보지 않은 것
배포 주소의 실제 화면(지시대로 열지 않음), 실제 접수·알림, Chromium 밖의 브라우저, 실제 휴대폰·낭독기, 800 ~ 1280 사이 대부분의 폭, 첫 화면의 슬라이드 아래 부분, 다른 탭에 가 있을 때의 동작.

캡처와 스크립트: /tmp/claude-0/-home-claude/3629a3c0-2eff-5fd9-a9c4-4e1e9348c0d8/scratchpad/verify40b/
