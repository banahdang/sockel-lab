**판정: 반영됨** (떠 있는 커밋 62ccc54, 검수 항목 15·4 있음, 1·5·7·8 있음. D1은 고쳐짐. 낮음 새 결함 1건)

# 검수 54b (둘째 확인)

## (a) 배포
- 첫 읽기(07:21 UTC 무렵): currentDeploy 6b335d0cbfb1dad4d54f5f2b = 774923b (published_at 2026-12-29T07:11:20.727Z)
- 다시 읽음: currentDeploy 6b335f72a8f79a812f47e87f, commit_ref 62ccc544a28504c2c6fca4ac6ac1101d07901b31, state ready, published_at 2026-12-29T07:21:46.604Z, context production, branch main
- https://sockel-lab.netlify.app : curl "CONNECT tunnel failed, response 403", "connect_rejected, HTTP 403 (this session's network settings don't allow this host)". Netlify 설정 requiresSSOTeamLogin=true. 로그인 뒤라 직접 열람 불가, 떠 있는 커밋을 빌드해 확인함.

## (b) 빌드
62ccc54: npm ci 통과, npm test 178/178, npm run build 통과, vite preview 4198(끝나고 그 프로세스만 종료). Chromium, 1280 en / 390 sv (항목 4는 320 en·sv 추가). POST는 모두 가로챔. 화면 오류·콘솔 오류 0, 잰 화면의 가로 넘침 0. 스크립트 verify54b/v.cjs, w.cjs, 로그 verify54b/v.log.

### 항목 15: 있음 (1280 en, 390 sv 모두)
- Peppol + `2120`, `212.000-1124`, `556`: 단추·Enter 모두 POST 0건, "Ten digits, for example 212000-0000. Spaces, 16… in front and SE…01 are read too." / "Tio siffror, …"
- 공백 셋: POST 0건, "Write something other than spaces here." / "Skriv något annat än mellanslag här."
- 빈칸: POST 0건, validity.valueMissing=true
- 반복 누름, 이름 칸에서 Enter: POST 0건
- `212 000-1124`: 단추·Enter 모두 보내짐, invoiceMethod=peppol
- 추가: `212 000-1124` 입력(자동 Peppol) → PDF by email → 다시 Peppol → 보내짐(peppol)
- 추가: PDF by email에서 틀린 번호(위 넷): 보내짐(invoiceMethod=email, 번호는 적은 대로)
- 추가: email에서 `2120` 적고 Peppol로 바꿈 → 막힘. 다시 email → 보내짐
- 추가: `2120`을 둔 채 새로고침 → 값과 오류가 남고 POST 0건
- 추가: 보낸 요청을 다시 열어 `556`으로 고침 → 새 POST 0건

### 항목 4: 있음 (글은 바뀐 문안)
- "Opens the same pieces on another device. It carries the pieces, your own marks and your choices, not your contact details, and does not show the status of the request." / "Öppnar samma möbler på en annan enhet. Den innehåller möblerna, era egna märkningar och era val, inte era kontaktuppgifter, och visar inte förfrågans status."
- 단추 누르면 "Link copied" / "Länken är kopierad". 링크 ?order&items=…&c=deadline.2027-03-13~receiveBy.2027-03-05 (연락처 없음). 새 컨텍스트에서 개막일 2027-03-13, 이름 빔
- 크기: 1280 632×62(단추 204×40), 390 sv 350×105, 320 280×127. 넘침 0

### 표본 (1280 en, 390 sv)
- 1 있음: 제목·라벨·안내문 일치, 칸 x854 388×43 / x20 350×44
- 5 있음: 제목·세 단추, No 기본, note 바뀜, More choices 위, 큐브만 주문에도 있음, 새로고침 뒤 유지, 388×68 / 350×68
- 7 있음: "This is your order, everything as quoted." / "Det här är er beställning, allt enligt offerten.", #answer-handover가 답 fieldset 바로 뒤·이름 칸 앞, 512×151 / 350×205. (v.log의 "order ok false"는 숨은 양식의 name=answer 입력까지 잡은 스크립트 잘못. w.cjs로 DOM 순서 확인)
- 8 있음: 네 표기 모두 peppol 눌림, valid, POST invoiceMethod=peppol

## (c) 새 결함
### N1 낮음: Peppol에서 빈 조직번호 칸의 안내가 형식 문구로 바뀜 (62ccc54에서 생긴 변화)
- 재현: ?order&items=cube.400.350.400.18.birch.domino*1 → E-invoice (Peppol) → 조직번호 비운 채 보내기.
- 실제: validationMessage "Ten digits, for example 212000-0000. …" / "Tio siffror, …" (customError=true, valueMissing=true). 전송은 막힘.
- 코드상 이전(774923b)은 빈칸에 사용자 오류를 두지 않아 브라우저의 필수 입력 문구가 나왔을 것(774923b를 다시 실행해 보지는 않음). 원인: src/components/Order.tsx orgNumberProblem이 v === '' 일 때도 orgNumberFormat을 돌려줌.
- 영향은 작음: 문구가 무엇을 적을지는 말함. 검수 목록 15의 조건(valueMissing)은 만족.

## 확인하지 못한 것
- 실제 사이트 직접 열람(403), 배포 파일과 로컬 빌드의 바이트 일치
- 실제 Netlify 양식 접수(모두 가로챔)
- 실제 휴대폰, Safari, Firefox, 낭독기, 브라우저의 오류 말풍선 모양, 스웨덴어 원어민 검토
- 첫 검수의 D2(40줄 넘는 링크 잘림), D4, D5는 이번 범위 밖이라 다시 보지 않음. 목록의 2·3·6·9~14도 다시 걷지 않음(13의 테스트 수만 확인)
