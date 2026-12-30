# 검증 59b: ffafedc 후속 수정 (2026-12-30)

대상: GitHub에 push된 커밋 ffafedc를 새로 clone해 **로컬 빌드**(vite preview :4181)로 확인. 배포된 사이트가 아님(sockel-lab.netlify.app은 열지 않음). POST는 모두 가로채 로컬에서 200 응답. push/Netlify 작업 없음.

## 기본 확인
- npm ci 취약점 0, npm test 190/190 통과, npm run build 성공(500 kB 초과 chunk 경고만).
- netlify.toml `ignore`는 `[ $(date -u +%Y%m%d) -lt 20270201 ] ||`로 시작: 확인.
- ffafedc 커밋 메시지에 `[skip netlify]`: 확인.

## F1 readRequestPaste: 고쳐짐
vitest import와 내부 화면(`?order&internal`, #record-paste -> #q-customer) 양쪽에서 같은 결과. 레코드는 주문 페이지 전송 POST의 orderRecord(2903자).
- a: 고쳐짐. "N\nStorgatan 2\nAtt: Anna\n411 00 Göteborg"
- b: 고쳐짐. "N\nA 1\n411 00 Göteborg" (빈 줄 없는 "-- " 뒤 꼬리말 제외)
- c: 고쳐짐. 두 키 순서 모두 "first"
- d: 유지. 레코드만 붙이면 "" / {"data":{...}}는 "O\nN\nA 1" / notes 뒤의 "Name: someone else"는 무시

## F2 company가 incl. VAT 보기로 전환 후 전송: 고쳐짐
- en: "6 pieces · 28 850 kr excl. VAT (36 062,50 kr incl. VAT), before freight"
- sv: "6 möbler · 28 850 kr exkl. moms (36 062,50 kr inkl. moms), före frakt"
- private: "6 pieces · 36 063 kr incl. VAT" / "6 möbler · 36 063 kr inkl. moms" (괄호 없음)
- 참고(변경 전부터 같은 동작): private가 excl. VAT 보기를 직접 고르면 두 금액이 괄호와 함께 나옴.

## F3 회귀: 고쳐짐(이상 없음)
- 1280 en: "11 pieces · 45 950 kr excl. VAT (57 437,50 kr incl. VAT), before freight"
- 390 sv: "11 möbler · 45 950 kr exkl. moms (57 437,50 kr inkl. moms), före frakt"
- 두 경우 모두 #done-bench-open 있음, page error 0, 가로 넘침 0px(전송 전/후).

## 깨뜨리기에서 나온 것 (src/core/documents.ts, 높음 없음)
실제 POST의 키 순서를 "key: value" 줄로, 그리고 띄어 쓴 라벨로 만든 전체 요청은 둘 다 고객 블록이 정확했음.

1. 낮음~중간: 주소 안에 빈 줄이 있으면 뒷부분이 빠짐 (L924).
   `deliveryAddress: Storgatan 2\n\n411 00 Göteborg` -> "N\nStorgatan 2". 라벨 뒤에 빈 줄이 오는 형태(`deliveryAddress:\n\nStorgatan 2`)는 주소가 통째로 빠짐("N"). 규칙상 의도된 것이고 이번 커밋에서 새로 생긴 것은 아님.
2. 낮음: 주소 안에 양식 필드와 같은 라벨이 있으면 거기서 주소가 끊김 (L917-923).
   `deliveryAddress: Lager\nPhone: 070-1\n411 00 Göteborg` -> "N\nLager". "Name: Anna Andersson" 줄도 동일 -> "N\nStorgatan 2". 이 부분에서는 "주소가 잘리는 것보다 한 줄 더 있는 편이 낫다"는 주석의 의도가 지켜지지 않음.
3. 낮음: 세 단어 이상 필드의 띄어 쓴 라벨은 인식 안 됨 (L919, 두 단어만 합침).
   `Delivery Address: A 1\nExact Delivery Day: yes` -> "N\nA 1\nExact Delivery Day: yes" (Total Ex Vat, Quote Wanted By도 같음). 라벨 모양 줄에서 끊던 규칙을 없앴기 때문에 이제 블록에 섞임. 현재 양식 순서에서는 주소 바로 뒤가 receivingHours(두 단어)라 정상 요청에서는 발생하지 않음.
4. 낮음: 빈 줄도 "--"도 없는 꼬리말은 블록에 포함됨 (L924). "Submitted: …", "IP: …", "---", "________ / Sent from my iPhone" 확인. 의도된 절충(견적 전에 사람이 읽는 편집 가능한 칸).
5. 낮음: 라벨의 NBSP나 공백 2개("Delivery  Address:")는 인식 안 되어 그 줄이 이름 값에 붙음. `*Name:* N`(굵게 표시)은 이름이 빠짐.
6. 낮음(가능성 희박): JSON {"name":"","Name":"second"}는 ""가 됨. L872 주석("빈 것은 채운다")과 달리 빈 문자열은 채워지지 않음(L877). 숫자값 name도 같음.

## 확인하지 못한 것
- 실제 메일/Netlify 알림의 본문 형식(위 붙여넣기는 모두 직접 만든 것).
- 배포 사이트, Chromium 이외 브라우저, F3 외 화면 폭.
