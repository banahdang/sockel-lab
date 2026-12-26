# 비평 41: 건축·인테리어 사무소 직원, 말뫼 (고객이 결제)

위치는 스크린샷의 대략 px. "코드"는 화면이 아니라 소스에서 읽은 것. 걸어 본 주문: 테이블 1800×800×900 한 개, 포디움 400×400×1100 세 개, 진열장 900×400×1200 한 개 = 32 450 kr(부가세 별도, 운임 전).
한계: 정지 화면과 코드만 봄. DXF를 CAD에서 열어 보지 못함. 스웨덴어 첫 화면과 보낸 뒤 화면은 스크린샷이 없어 코드로만 봄.

**판정: 메일 0통으로는 아직 못 끝냄.** 막는 곳은 주문 양식이 아니라 넘기는 순간(1위)과 고객이 승인할 문서(3위).

## 1. 막히는 곳, 심한 순서

**1. 주문 링크를 받은 고객이 "어느 프로젝트, 누가 보냈나"를 모르고, 설계자에게 견적이 돌아오지 않음** · 중간
- 어디: 주문 390 y≈2210 / 1280 y≈1830 "Is someone else placing the order?". 받는 쪽은 맨 위 "This order was opened from a link."
- 왜: 링크에는 프로젝트 이름도 보낸 사람도 없음. "Also send the quote and drawings to"는 고객이 설계자 주소를 알아서 적어야 함. 비우면 설계자는 견적을 못 받음. 최대 무게, 메모, 케이블 구멍을 낼 가구도 빠짐(코드 `orderLinkHint`가 스스로 말함). 이 셋은 바로 설계자가 아는 것이라 메일을 따로 쓰게 됨.
- 고침: 접힌 묶음 안에 선택 칸 둘을 링크 복사 단추 위에 둠. 연락처가 아닌 값(프로젝트 이름, 무게 kg, 케이블 가구)은 링크에 그대로 실음. 설계자 메일은 "연락처는 링크에 싣지 않음" 규칙의 예외이므로 **본인이 적고 체크할 때만**, `?` 대신 `#` 뒤에 실어 서버 기록에 남지 않게 함. 받는 화면에서 "Also send…"를 미리 채우고 고객이 지울 수 있게 함.
- EN: "Project name" / "Send me a copy of the quote (my e-mail travels in the link)". 받는 화면: "Order for [project], prepared for you to check and send. The quote also goes to [e-mail]. You can remove it below."
- SV: "Projektnamn" / "Skicka en kopia av offerten till mig (min e-postadress följer med i länken)". "Beställning för [projekt], förberedd för er att kontrollera och skicka. Offerten går även till [e-post]. Ni kan ta bort adressen nedan."
- 메일을 싣지 않기로 하면 최소한 복사되는 글에 한 줄: EN "Please enter my e-mail under 'Also send the quote and drawings to'." / SV "Fyll gärna i min e-postadress under 'Skicka även offert och ritningar till'."

**2. DXF가 "바로 얹는 도면"이 아님** · 중간
- 어디: 구성기 오른쪽 위 "CAD (DXF)", 주문 390 y≈2430 "All drawings for CAD (DXF)".
- 왜(코드 `drawing.ts`): 판마다 사각형을 그려 **가려진 선도 실선**임. 포디움 정면에는 뒤에 있는 옆판의 선이, 테이블에는 앞뒤 가로대의 겹선이 그대로 나옴. 세 면이 블록 없이 낱선(테이블 72줄)이고, 주문 파일은 다섯 가구를 X축으로 늘어놓음. 그는 선을 지우고, 묶고, 이름을 붙여야 함.
- 고침: ① 가려진 선은 새 층 `SOCKEL-HIDDEN`(점선), 겹선은 하나로. ② 가구·면마다 BLOCK 하나와 INSERT 하나, 이름은 표시에서(`P-01_TOP`). 이 파일 판(AC1009)은 블록 이름의 글자와 길이가 좁으므로 표시의 빈칸·점을 `_`로 바꾸고 31자로 자름. ③ 기준점은 평면의 왼쪽 아래 모서리.
- 단추 아래 EN: "1:1 in mm. One block per view, named after your mark." / SV: "1:1 i mm. Ett block per vy, med er märkning som namn." 블록이 실제로 된 뒤에만 적음.

**3. 고객이 승인할 문서가 .html이고, 승인할 자리가 없음** · 중간
- 어디: 주문 390 y≈2275 / 1280 y≈1900 "Order sheet for approval (with drawings)"와 그 아래 "Print or save as PDF".
- 왜(코드): 첫 단추는 `sockel-order-sheet.html`을 내려받음. 고객에게 붙이는 파일로는 어색하고 메일 거름망에 걸릴 수 있음. 둘째 단추는 다른 배치의 문서를 인쇄함. 같은 일에 문서가 둘. 프로젝트 이름, 만든 사람, 판 번호, 서명 줄은 없음. 회사·참조는 결제 고객의 청구 칸에서만 옴.
- 고침: 단추 하나로 합치고, 새 탭에 주문서를 열어 바로 인쇄 창을 띄움. 머리에 프로젝트 이름, 만든 사무소, 날짜. 끝에 승인 줄. 운임이 빠진 값임을 승인 줄 안에 적음.
- 단추 EN "Order sheet as PDF, for your client" / SV "Beställningsblad som PDF, till er kund". 도움말 EN "Opens the print window: choose Save as PDF." / SV "Utskriftsfönstret öppnas: välj Spara som PDF."
- 승인 줄 EN "Design approved, excluding freight. Name, date: ____" / SV "Utformningen godkänd, exklusive frakt. Namn, datum: ____". 바로 밑에 EN "This is not an order to Sockel." / SV "Detta är ingen beställning till Sockel."

**4. "Give each piece its own number"가 번호를 주지 않음** · 작음~중간
- 어디: 주문 390 y≈895, 1280 y≈820(포디움 줄).
- 왜(코드 `splitLine`): 세 줄로 쪼개고 빈칸 셋을 열 뿐임. 표시는 줄마다 따로 열어야 해서 다섯 가구에 누름 셋과 입력 다섯. 390 폭에서는 약 400 px짜리 줄이 둘 더 생김.
- 고침: 줄 목록 위에 주문당 하나. 시작 번호 하나를 적으면 다섯 가구에 차례로 채우고, 낱개는 뒤에 고침. 쪼갠 줄은 표시와 크기만 보이는 짧은 줄로.
- EN: "Number all pieces, starting at [M-01]" / "Number 5 pieces" / SV: "Numrera alla möbler, från [M-01]" / "Numrera 5 möbler"
- 같은 곳의 거짓말 하나(작음, 먼저): `markHint`는 표시가 "printed on the drawings"라고 하는데 줄의 "Drawing (SVG)"에는 표시가 실리지 않음(코드 `drawing(d)`가 표시를 넘기지 않음). 주문 전체 파일에만 실림.

**5. 진열장의 선반 수를 고를 수도, 주문 화면에서 볼 수도 없음** · 보이기 작음 / 고르기 중간
- 어디: 구성기는 맨 아래 내려받기 뒤의 회색 줄(표 화면 기준 390 y≈2330 자리), 주문 화면의 진열장 줄에는 없음.
- 왜(코드): 높이에서 자동으로 정해져 1200 높이는 고정 선반 2장, 사이 약 376 mm. 전시물 높이가 400이면 안 들어감. 뺄 길이 없으니 Notes나 메일로 물음. 게다가 줄의 그림은 품목 아이콘이라 선반 3장을 보임. 고객이 승인하는 그림과 사는 물건이 다름.
- 고침: 높이 칸 바로 아래에 선반 수 단추(자동 / 하나 적게 / 하나 많이). 값은 판 수로 이미 계산됨. 주문 줄·주문서·DXF에 한 행. 줄의 그림은 실제 치수로 그림. 하나 많은 선반은 하중 수치를 약속하지 않음.
- EN: "Shelves: 2 fixed, about 376 mm clear" / SV: "Hyllplan: 2 fasta, cirka 376 mm fritt"

**6. 하중이라는 가장 큰 불확실이 접혀 있거나 맨 아래에 있음** · 작음
- 어디: 구성기 390 y≈2330 "Table spans are provisional until load-tested."(담기 단추 뒤). 무게 칸은 주문의 "More choices" 안(390 y≈4690).
- 왜: 1800 폭 테이블에 모형을 올릴 사람은 이것부터 알아야 함. 지금은 담고, 넘기고, 견적이 온 뒤에 "아니오"를 들을 수 있음.
- 고침: 이 줄을 길이 칸 바로 아래로. 주문에 테이블·벤치·진열장이 있으면 무게 칸을 접힌 묶음 밖으로. 답은 1위의 링크에 실음.
- EN: "Spans are not load tested yet. Enter the heaviest object in the order: the quote says yes or no." / SV: "Spännvidderna är inte belastningsprovade än. Ange det tyngsta föremålet i beställningen: offerten svarar ja eller nej."

**7. 설계자용 길이 첫 화면의 3분의 2 아래에 숨어 있고 엉뚱한 테이블을 엶** · 작음 (비평 40의 8위, 가게 탭에서 지적한 것이 아직 남음)
- 어디: "Architects and designers" 탭 390 y≈2920 / 1280 y≈3110. 첫 화면의 말은 "studios".
- 왜: CAD 도면과 "고객에게 넘기기"는 이 사람이 남을 이유인데 "How ordering works for institutions" 뒤에 옴. "Start with a model table"은 1200×1000×450 **무마감**을 엶(코드). 바로 위 슬라이드의 테이블은 1800×800×900 오일.
- 고침: CTA 아래 글 링크 하나를 `#designers`로. 탭 묶음을 품목 타일 바로 뒤로. 탭의 단추는 1800×800×900 투명 오일.
- EN: "For architects: drawings for CAD, one link for your client" / SV: "För arkitekter: CAD-ritningar och en länk till er kund"

**8. 구성기의 담기가 폭마다 다르게 어긋남** · 작음
- 어디: 스웨덴어 390의 아래 막대. "Lägg till i beställningen"이 단추 오른쪽에서 잘림(이미 아는 W6, 화면으로 확인). 1280×900에서는 값·수량·담기가 첫 화면에 하나도 없음(비평 40의 1위 가운데 남은 반).
- 왜: 세 품목을 넣는 사람은 이 단추를 세 번 찾음.
- 고침: 막대의 글을 EN "Add 3" / SV "Lägg till 3"으로 줄이고 `aria-label`에 전체 문장. 1280에서는 같은 막대를 왼쪽 판 바닥에 붙임.

## 2. 뺄 것·접을 것·합칠 것

1. "Not the buyer? Copy the link to this order instead"(1280 y≈143): "Is someone else placing the order?"와 같은 일. **제거**(비평 40의 4번, 아직 있음). 남은 하나는 줄 목록 바로 아래로 올림.
2. 링크로 연 주문에서는 넘기기 묶음과 "Not the buyer?"를 **숨김**. 받은 사람이 사는 사람임.
3. "Print or save as PDF"와 "Order sheet for approval": **하나로**(3위).
4. 줄마다의 "Drawing (SVG)", "All drawings for CAD (DXF)", "More files": **"Files" 묶음 하나**(비평 40의 2번, 아직 있음). DXF만 밖에 남김.
5. 합계 아래 회색 세 문단(무게, 가구 크기, 하중)과 "Indicative prices…" 상자: **한 줄로**. EN "About 147 kg in all. Heaviest piece 41 kg." / SV "Cirka 147 kg totalt. Tyngsta möbeln 41 kg." 크기는 주문서에, 하중 문장은 무게 칸 옆에.
6. "Planned production time is about 5 weeks…"(390 y≈4500)와 "Standard. Included in the price.": 바로 옆 단추 "Usual time (about 5 weeks)"와 합계 아래 날짜 띠가 이미 말함. **제거**(좁은 날짜일 때의 경고는 남김).

## 3. 첫 화면 슬라이드

**판정: 렌더로 품목을 보이는 방향은 맞음. 지금의 네 장은 빈 벽이 절반이고 나무가 자작으로 보이지 않아 첫인상으로는 아직 모자람. 다섯째 사진은 뺌.**

**순서**: gallery → **studio** → shop → bench. 설계자와 학교가 둘째 장에서 자기 물건을 봄. `reference.jpg`는 소나무 합판, 팔지 않는 벽 선반, 분홍 러그가 주인공이라 앞 네 장의 약속을 깸. 사진을 꼭 남기려면 슬라이드 밖으로. 대신 만들면 가장 좋은 다섯째 장은 **같은 테이블의 치수 도면**(studio와 같은 1800×800×900의 세 면, 흰 바탕).

**설명 글** (링크가 여는 그 가구의 치수를 적음)

| 장 | EN | SV |
| --- | --- | --- |
| gallery | "Podiums to your height. Left: 400 × 400 × 1100 mm. Render." | "Podier i den höjd ni väljer. Till vänster: 400 × 400 × 1100 mm. Rendering." |
| studio | "Model table, 1800 × 800 × 900 mm, and an open cabinet. Render." | "Modellbord, 1800 × 800 × 900 mm, och ett öppet skåp. Rendering." |
| shop | "Risers in three heights on a table, cubes on the floor. Render." | "Bryggor i tre höjder på ett bord, kuber på golvet. Rendering." |
| bench | "Bench, 1600 × 400 × 450 mm, and podiums in black stain. Render." | "Bänk, 1600 × 400 × 450 mm, och svartbetsade podier. Rendering." |
| (도면) | "The same table as a drawing. Download it for your CAD." | "Samma bord som ritning. Ladda ner den till ert CAD-program." |

**카메라와 자르기** (`Scene.tsx`, 숫자는 출발값: 찍어 보고 맞출 것)
- 가구가 작은 원인은 거리만이 아니라 **옆으로 벌어진 배치**임. gallery는 포디움과 사람이 약 2.5 m에 걸쳐 있어 확대하면 잘림. 먼저 모으고 그다음 좁힘.
- gallery: x를 -700 / 80 / 760에서 -480 / 80 / 520으로, 사람은 1330에서 860으로. `fov` 34 → 24~26. 가장 높은 포디움이 그림 높이의 약 절반이 되게.
- studio: `fov` 34 → 26(테이블이 폭의 약 66 % → 86 %). 진열장은 지금 테이블 뒤에 아래가 가려지므로 x 350 → -350쯤으로 옮겨 선반이 보이게 하고, 잘리지 않는지 확인.
- shop: `fov` 약 28, 겨냥점을 받침 쪽(y 0.55 → 0.75)으로. 흰 큐브 위의 그릇이 **초록 상자를 뚫고 있음**: 그릇을 옮기거나 뺌.
- bench: 뒤 포디움 둘을 안쪽으로 모으고 사람을 1250 → 950. `fov` 약 27.
- 390: 설명 막대가 그림의 아래 약 19 %를 덮음. 그림 **밑**에 따로 둠. 위쪽 빈 벽(gallery에서 보이는 그림의 약 40 %)은 390용 정사각에 가까운 자르기로 버림.

**나뭇결** (`textures.ts`, 구성기도 같이 나아짐)
- 원인: 무늬 한 칸 900 mm에 띠 16줄, 곧 약 56 mm마다 가늘고 진한 줄. 여기에 거울 반복이 겹쳐 대칭 눈 모양이 생김. 이것이 소나무로 읽힘.
- 방향: 띠 `rings` 16 → 5~7, `depth` 0.09 → 0.03~0.04, 띠의 뾰족함(`Math.pow(…, 5)`) → 2. 넓고 흐린 구름 무늬에 짧고 가는 섬유만. 타일 900 → 1800 mm 이상으로 하여 1100 포디움에서 거울선이 안 보이게.
- 잘린 면은 지금 갈색 테두리선처럼 보임. 진한 겹 `#a98558` → `#c9ab7c`쯤으로 밝혀 겹이 보이게.
- 합격 기준: 390 폭에서 결의 줄을 셀 수 없고, 1280에서 가까이 볼 때만 보임.
- 그다음: 꽃병의 옆선이 각져 있음(점 여덟 개를 직선으로 이음). 곡선으로. studio의 흰 상자와 회색 상자는 "모형"으로 읽히지 않음. 높이가 다른 상자 다섯을 판 하나에 모아 건물 모형으로.

## 4. 접근성

1. **선택 상태가 색뿐이고 묶음 이름이 없음**(비평 40의 일부, 아직 남음). "Person for scale" 단추에 `aria-pressed`가 없음. "Who is ordering?"과 "Delivery or collection"의 단추 묶음에 이름이 없음. 고르지 않은 단추의 테두리 `#e4e4e4`는 흰 바탕에서 약 1.3:1.
2. **누르는 넓이**(비평 40, 아직 남음). 주문의 − / +는 34×34 px, EN/SV는 높이 약 25 px. "Remove"가 "Drawing (SVG)" 옆에 붙어 있어 도면을 받으려다 줄을 지울 수 있고 되돌리기가 없음.
3. **수량과 그림 링크의 이름**. 주문 줄의 수량은 `<span aria-label="Quantity">`라 바뀌어도 읽히지 않음(구성기 막대에는 `aria-live`가 있음). 줄의 그림 링크 이름은 "Display table"뿐인데 누르면 편집으로 감. EN "Change Display table in 3D" / SV "Ändra Utställningsbord i 3D".

## 5. 넘어온 항목의 판정

- **(a) 같은 메일 체크칸, PO·Peppol 접기 → 체크칸은 함, 접기는 닫음.** 체크칸은 메일을 두 번 적는 일을 없앰. 단 지금은 청구 메일이 연락 메일보다 **위**에 있어 "above"가 틀리므로 연락처를 청구 앞으로 옮겨야 함. Peppol 칸은 이미 골라야 나오고, PO 칸을 숨기면 참조 없는 청구서가 되돌아와 메일이 생김. EN "Send the invoice to the same e-mail as above" / SV "Skicka fakturan till samma e-postadress som ovan". 처음에는 체크하지 않음: 이 주문의 결제자는 경리 주소를 따로 가진 회사일 때가 많음.
- **(b) "모두 무마감이면" 한 줄 → 함.** 이 주문에서 32 450 → 27 800 kr(4 650 kr 차이, 사이트 계산식으로 확인). 고객이 값에서 멈출 때 설계자가 다시 짜지 않고 답할 수 있음. 마감만 바꾸고 두께는 두며, 가구마다의 원래 마감으로 되돌리는 단추가 있어야 함. EN "All pieces unfinished instead: 27 800 kr excl. VAT. Change" / SV "Alla möbler obehandlade i stället: 27 800 kr exkl. moms. Ändra".
- **(c) 휴대폰 주문의 붙는 막대 → 함, 단 보내기 단추가 아니라 양식으로 가는 막대로.** 양식은 5 442 px 가운데 y≈2 700에서 시작함. 빈 필수 칸 위에 뜬 "Send"는 오류만 냄. 양식이 보이면 사라지게. EN "32 450 kr excl. VAT · Fill in your details" / SV "32 450 kr exkl. moms · Fyll i uppgifter".
- **(d) 날짜 단추 셋, 견본을 날짜 위로 → 둘 다 닫음.** 개막일과 마지막 수령일은 서로 다른 답이고 승인 기한 계산이 둘 다 씀. 단추 셋은 개막일을 지움. 지금의 칸 하나와 접힘으로 "날짜 없음"은 이미 0번 누름. 견본은 주문 전에 받는 것이고 `?sample`과 구성기 링크가 그 일을 함. 양식 안에서는 고객 주소로 가므로 설계자에게 도움이 안 됨.

## 이번에 하나씩 한다면
작은 것 먼저: 8위(스웨덴어 잘림), 4위의 줄 도면 표시, 7위의 링크, 2장의 1·2번, 5위의 보이기. 그다음 1위와 3위를 같은 "프로젝트 이름" 칸으로 한 번에. 2위(DXF)는 따로.
