# 35차 검수 보고 (2026-12-24, 독립 검수, 읽기 전용)

## 판정
**반영됨**: 떠 있는 커밋 = c09825c, 검수 목록 13항목 모두 있음. 다만 아래의 결함 몇 가지가 있음(목록 밖, 모두 중간 이하).

## Netlify 읽기 (1회로 충분했음)
- 2026-12-24 13:10:37 UTC get-project: currentDeploy id 6b2d19b31b9346dace300b76, state ready. 접근 제한 requiresSSOTeamLogin true
- 2026-12-24 13:10:39 UTC 무렵 get-deploy-for-site: commit_ref c09825c5573491102c533b878f0618eb3e0d0626, state ready, published_at 2026-12-24T13:10:23.574Z (branch main, context production)

## 배포 주소 직접 열람
WebFetch 1회, 실패. 원문:
`{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}`
로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함. (실제로 받은 것은 로그인 화면이 아니라 위의 권한 요청 무응답 오류. 팀 로그인 필요는 Netlify 설정값으로만 확인.) 재시도하지 않음.

## 빌드
c09825c를 새로 clone, `npm ci` (0 vulnerabilities), `npm test` 95/95 통과, `npm run build` 성공(500 kB 초과 청크 경고만). dist를 127.0.0.1에서 제공, POST는 로컬에서 200, 외부 요청은 차단(시도 0건).

## 항목별 (1280·390, 영어·스웨덴어)
1. 있음. 문구 일치. 1280: total 420×32 (y 976), freight 420×30 (y 1008). 390: 350×32 (y 1137), freight 350×30 (y 1169). `.freight-line` 0개.
2. 있음. 문구 일치, 날짜 28 January 2027 / 28 januari 2027. 1280: 687×57 (y 1055). 390: 350×77 (y 1216).
3. 있음. 단추 작동. 합계 이름·freight 줄·띠 문구 일치. 새로고침 뒤에도 수령 유지.
4. 있음. 390: 세로 3개, 각 350×36. 1280: 가로 3개(각 125×52). 셋 다 눌림.
5. 있음. 새 제목 있음, "Deadline" 글자 없음.
6. 있음. 문구 일치, 보내기 단추 바로 위. 390: 350×188. 1280: 388×148.
7. 있음. 영어·스웨덴어 안내 문구 일치.
8. 있음. email↔peppol 전환, Private 왕복, 새로고침 뒤 방식·ID·조직번호·단체 이름(참조번호 포함) 유지.
9. 있음. 빈칸만이면 POST 0, 브라우저 검사 말풍선 문구 일치(화면 안의 글이 아니라 validationMessage로 확인). 바로 적으면 POST 1건, invoiceMethod=peppol, invoiceTo=0007:5560000000, orgNumber=556000-0000. 보낸 뒤 sessionStorage 키 없음. 추가 확인: name·organisation·주소·portal·post의 공백만도 막힘, 새로고침으로 되살아난 공백만도 막힘.
10. 있음. 390: reminder-en 235×34, sv 244×34 위아래, 안내 350×56. 1280: 한 줄, 안내 687×38. 두 단추 모두 .txt 내려받음(441 / 471바이트). 내용: "Payment reminder: invoice 1001, order SK-20261001-OVER" … "No reminder fee is charged for this reminder."(스웨덴어 판 대응), 이자·금액 없음.
11. 있음. 4건. 390 카드의 금액 줄 왼쪽 정렬, 1280 표는 오른쪽.
12. 있음. 제목·상태 문구 일치. 이름 전·공백만이면 단추 비활성. 내려받은 sockel-invoice-draft-SK-20261101-PRIV.html(영·스)에 "To pay, incl. VAT: 11 375 kr" / "Att betala, inkl. moms: 11 375 kr", "Sent as"/"Skickas som" 없음, 390 폭 scrollWidth 390.
13. 있음. 첫 화면·구성기·A·보낸 뒤 화면 가로 넘침 0(내부 화면도 0), pageerror·console error 0. 390 A 높이 4,296 px(영·스 모두; 1280은 3,596 / 3,564). 테스트 95개. 콘솔 경고만: THREE.Clock / PCFSoftShadowMap 폐기 예정, WebGL ReadPixels 성능(구성기).
수치 차이 10 px 초과 없음.

## 결함 (심각도 순)
### 중간
1. 직접 수령을 골라도 보내기 위의 1단계가 "We send a written quote with freight and dates." / "…med frakt och datum." 바로 위에서 "no freight", "0 kr"라 했으므로 운임이 붙는지 헷갈림. (4폭·언어 모두)
2. 기본(사업자, excl. VAT) 화면에서 굵고 큰 줄은 "Subtotal, excl. VAT 15 000 kr"이고 "Total incl. VAT, before freight 18 750 kr"는 보통 글씨. 35차의 목적("굵은 합계가 최종 금액으로 읽힘")이 기본 보기에서는 절반만 풀림: 가장 눈에 띄는 15 000에는 "before freight" 표시가 없음. (이전부터의 강조 방식)
### 낮음
3. 개인 고객 청구서 초안에 "To pay, incl. VAT 11 375 kr"가 두 번(표의 합계 줄 이름이 이미 "To pay, incl. VAT"인데 새 문단 #to-pay를 더함). 스웨덴어도 같음. 금액 오류는 아님.
4. 날짜 띠와 똑같은 문장이 "When do you need it?" 아래에도 한 번 더 나옴(코드상 readyStrip을 두 곳에서 씀).
5. 필요한 날짜를 띠의 날짜보다 이르게(2027-01-10) 넣거나 "Faster if possible"을 골라도 띠는 그대로 "ready about 28 January 2027". 아래에 "sooner than our usual 5 weeks" 경고는 뜨지만 위의 띠에는 반영 없음.
6. 반입 단추에서는 "loading dock"을 뺐지만 바로 아래 설명 "…unloads at the loading dock or the street door"와 보낸 뒤 화면 "Unloaded at the loading dock or street door"(스웨덴어 lastkaj)에는 남음.
7. 1280 폭: 합계 표(420 px, 오른쪽)와 날짜 띠(687 px, 왼쪽 끝부터)의 왼쪽 선이 어긋나 보임.
8. (코드로만 본 것, 이전부터) 새로고침하면 청구 칸은 남지만 배송 주소 등 연락 칸은 상태에 저장되지 않음.

390 폭 주문 화면 캡처를 직접 봄: 잘림·겹침·줄 어긋남 없음. 독촉 단추, 개요 카드도 정상(카드의 "kr ex VAT:" 이름표만 고정폭 글꼴이라 다른 이름표와 모양이 다름, 사소).

## 보지 않은 것
배포 주소의 실제 화면, Netlify의 실제 양식 접수, 인쇄/PDF, 화면 낭독기·키보드 전용, Chromium 밖의 브라우저, 실제 휴대폰, 스웨덴어 원어 감수, 1280 폭 외의 중간 폭(600 ~ 900), 커밋의 문서 변경(잠재 고객·벤치마크 등), 말풍선의 화면 모습.

## 참고
docs/LOG.md 35차의 "### 검수 결과"는 아직 VERIFY_PLACEHOLDER (푸시된 커밋 기준). 캡처·스크립트·내려받은 파일: verify35/shots, verify35/scripts, verify35/dl.
