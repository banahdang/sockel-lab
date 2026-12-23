# 벤치마크 31차: 설계 전문가에게 파는 구성형 가구 2곳 (USM, ManufakturX)

조사일 2026-12-23. 읽기만 했고 구성기를 눌러 보지는 못했다. 저장소의 BENCHMARK.md와 research/의 주소 목록에 두 곳은 없었다.

표기: **원문 열람** = WebFetch로 쪽을 엶(내용은 도구의 추출·요약, 글자 단위 대조 안 함. 저장소의 기존 관례로는 "요약 열람"). **요약 열람** = 검색 조각만 봄.

주의: USM은 자작 합판도 mm 단위 맞춤도 아닌 **모듈 구성형**(스위스)이다. 설계 전문가용 자료의 본보기로 골랐다. ManufakturX는 스웨덴어 맞춤 가구 구성기지만 설계 전문가용 제공물은 거의 없다.

## 1. USM

| 항목 | 내용 | 출처(모두 원문 열람) |
|---|---|---|
| URL | https://usm.com/en/specifiers , https://www.usm.com/en/support-for-architects-and-designers | |
| 고를 수 있는 것 | 처음부터 짜기(Haller 시스템), 견본 구성 고쳐 쓰기(사이드보드·선반·수납), 테이블의 상판 마감·규격, 구성 코드로 불러오기, AR로 방에 놓아 보기 | https://www.usm.com/configure-your-own (저장본 2026-11-23) |
| 값 표시 | 구성기 쪽에는 값 설명 없음. 영국 상점의 구성 상품 쪽은 £2,800.09 고정 표시, 부가세 표기 없음 | https://uk.usm.com/products/usm-configuration-95576077 |
| 주문 방식 | 그 상품 쪽에는 담기 단추가 없고 "3D Configurator Tool"과 "Contact a Design Specialist" 링크. 구성기 쪽은 공인 판매점·매장·문의로 안내 | 위 두 곳 |
| 전문가가 받는 것 | 2D DWG 라이브러리, AutoCAD 2D·3D, SketchUp, Revit(BIM), BIMobject·pCon.planner, **구성기에서 내 구성을 2D·3D 모델로 내려받기**, 브로슈어, 전화 설계 상담 | specifiers / support 쪽 |
| 거래 계정 | 미국: 인테리어 디자이너·건축가·스펙 담당·면허 시공사. 사업자 서류 필요. 거래 가격(율 미공개), **제품·마감 견본 무료**, 전담 담당자, 3D 모델 | https://us.usm.com/pages/trade-program |
| 납기 | "4~8주"(서비스 쪽), 영국 상품 쪽 "4~5주". 조립팀 설치 | https://www.usm.com/en/home/about-usm/service/ , 영국 상품 쪽 |
| 없거나 미확인 | 견적 PDF, 구성 저장 계정, 규격서(사양서) 파일 | |

### Sockel이 가져올 만한 것
1. **"내 구성의 3D 파일" 내려받기.** Sockel은 2D DXF·SVG까지 있다. 건축·전시 설계자는 배치 검토에 3D를 쓰므로 상자 형상의 3D 파일(예: OBJ나 DAE) 하나를 구성기에서 내보내는 안. 어떤 형식이 SketchUp·Rhino·Revit에서 바로 열리는지는 확인이 필요(미확인).
2. **"건축가·디자이너" 탭을 자료 모음으로.** 첫 화면에 그 탭은 이미 있다(`i18n.tsx`). DXF·SVG·3D, 치수 규칙, 마감 견본 요청(`?sample`), 거래 조건을 한 묶음에 링크하는 안.
3. **짧은 구성 코드.** Sockel은 긴 링크로 공유한다. 도면·견적서에 인쇄해 두면 다시 불러올 수 있는 짧은 코드는 전화·메일·PO에 적기 쉽다. 서버 저장이 필요할 수 있음(설계 검토 필요).

가져오지 않을 것: 거래 할인. Sockel은 마진 근거가 아직 없고 할인은 적자의 원인이었다(프로젝트 문서의 S-01 기록). 견본 무료도 값이 정해지기 전에는 권하지 않는다.

## 2. ManufakturX

| 항목 | 내용 | 출처(모두 원문 열람) |
|---|---|---|
| URL | https://manufakturx.se/blog/skraddarsydda-mobler-steg-for-steg-matt-material-och , https://manufakturx.se/mattbestallda-mobler/molnlycke | |
| 고를 수 있는 것 | 유리 벽·다락문, 칸막이, 선반·진열장, 테이블, 서랍장·사이드보드 등. 치수 범위를 품목별로 공개(예: 식탁 길이 100~400 cm, 폭 60~400 cm, 높이 70~110 cm). 마감 선택지는 쪽에서 확인 못 함. 합판 가구인지 미확인(식탁은 강철 틀 + 원목 상판) | 블로그 |
| 값 표시 | 치수를 넣으면 즉시 표시. 목록은 "från" 값(다락문 18,895 kr, 칸막이 25,438 kr, 식탁 38,985 kr), 운임 1,999 kr. **부가세 표기 없음** | Mölnlycke 쪽 |
| 주문 방식 | 3D로 구성 후 온라인 직접 주문. 특수 요청은 스케치·사진을 보내 견적 | Mölnlycke 쪽 |
| 전문가가 받는 것 | 견적마다 3D 그림, 조립 설명 PDF. CAD·DXF·견본·거래 계정·설계자 안내는 쪽에서 못 찾음. 부동산 개발사에 "큰 프로젝트는 직접 연락" 한 줄 | 두 쪽 |
| 납기·배송 | 다락문·칸막이 약 5~6주, 그 밖 약 7~9주(블로그: 생산 6~8주 + 운송 약 1주). 화물 운송 | 두 쪽 |
| 제작 전 확인 | "최종 치수는 먼저 함께 확인하고, 승인한 뒤에만 생산" | Mölnlycke 쪽 |

참고: Mölnlycke 쪽은 지역별 안내 쪽(검색에 Björlanda·Torslanda·Södertälje 등이 같이 나옴)이라 내용이 틀로 만든 것일 수 있다(추정).

### Sockel이 가져올 만한 것
1. **"승인 전에는 만들지 않음" 한 문장**을 값·주문 단추 곁에. Sockel의 흐름에 이미 도면 승인이 있으므로 문장만 눈에 띄게(현재 위치는 화면에서 확인하지 않음).
2. **납기를 품목 곁에, 운임은 금액이 생기면 한 줄로.** 이곳은 운임 1,999 kr을 공개한다. Sockel은 실제 운송 견적을 받기 전에는 금액을 넣지 않는 현재 방침 유지.
3. **스케치·사진 첨부 길.** Sockel은 메모 칸에 글로만 받는다("A size outside the limits, a sketch you want to send..."). 파일 받기는 저장소·개인정보 설계가 필요(BENCHMARK의 기존 후보 ⑥과 같음).

피할 것: 부가세 표기 없는 가격.

## 살펴봤으나 고르지 않은 곳 (원문 열람)
- Woodely 거래 계정 https://woodely.com/en/content/19-trade-account : 프랑스 가구 판매점. 건축가·디자이너·호텔에 10~15 % 할인, 당일 승인, 24~48시간 견적. 구성기·CAD·견본 언급 없음. 참고점: **견적 회신 시간을 숫자로 약속**(Sockel은 목공소 답이 필요해 지금은 약속 불가).
- smow의 Moormann 선반 플래너 https://www.smow.com/en/manufacturers/moormann/shelving-planner/ : 자작 합판(FU)·MDF 선반, "Individual price", 부가세 포함, 납기 3~5주. 내려받기·거래 조건 언급 없음.

## 연 URL (전부)
성공:
- https://woodely.com/en/content/19-trade-account
- https://manufakturx.se/blog/skraddarsydda-mobler-steg-for-steg-matt-material-och
- https://manufakturx.se/mattbestallda-mobler/molnlycke
- https://www.smow.com/en/manufacturers/moormann/shelving-planner/
- https://www.usm.com/en/support-for-architects-and-designers (저장본)
- https://usm.com/en/specifiers (저장본)
- https://www.usm.com/configure-your-own (저장본)
- https://us.usm.com/pages/trade-program
- https://uk.usm.com/products/usm-configuration-95576077 (저장본)
- https://www.usm.com/en/home/about-usm/service/ (저장본)

열람 실패:
- https://faustlinoleum.com/en/products/tabletops-linoleum-table-top-lino-table-top-custom-model-custom-linoleum-table-tops : "Not fetched: ... failed at its site (client_error), and nothing of the page was retrieved."
- https://uk.usm.com/pages/usm-haller-configurator : "REDIRECT DETECTED ... Status: 302 Found" (→ https://www.usm.com/en-uk/how-to-buy/configurator). 옮겨 간 주소는 검색 결과에 없어 열지 않음

## 찾았으나 못 찾은 것
- **합판 + mm 맞춤 + 설계 전문가용 CAD 내려받기**를 한꺼번에 갖춘 곳
- 좌대 맞춤 구성기 가운데 새로운 곳의 전문가용 자료
- 두 곳의 견적 PDF, ManufakturX의 부가세 표기·견본, USM의 거래 할인율

## 규칙 준수
어긴 것 없음으로 판단한다. 외부 연락·가입·양식 제출 없음. 연 주소는 모두 WebSearch 결과의 것이며 쪽 안의 링크와 옮겨 간(redirect) 주소는 열지 않았다. 열리지 않은 곳은 2건(5회 한도 안). 개인 연락처는 적지 않았고 저장소는 읽기만 했다.
