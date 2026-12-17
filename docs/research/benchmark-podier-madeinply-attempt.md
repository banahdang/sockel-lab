# S12 벤치마크 (경쟁사 / 렌탈 모델) - 결과: 열람 전부 실패

작성일: 2026-12-17. 주의: 아래 모든 WebFetch가 권한 승인 대기 시간 초과로 차단되어 어떤 페이지도 열람하지 못했다. 따라서 수치/사실은 하나도 확인되지 않았고, 추측으로 채우지 않았다.

## Task A. 경쟁사 벤치마크

### 1. podierochmontrar.se - 열람 실패
- URL: https://podierochmontrar.se
- 오류 원문: {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The permission request for this URL was not answered in time. Do not retry. Continue without this page and report the blocked URL in your findings."}
- 메뉴 구조 / 제품군 / 표준 사이즈 / 가격(부가세 포함 여부) / 하중 / 소재·마감 / 맞춤 주문 방식 / 신뢰 요소 / 주문 방식: 모두 미확인

### 2. madeinply.co.uk - 열람 실패
- URL: https://madeinply.co.uk
- 오류 원문: {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}
- 첫 화면 구성 / 사진 사용 / 신뢰 요소 / 메뉴 / 컨피규레이터 유무 / 가격 표시 / 주문 방식: 모두 미확인

### 대체 사이트 (같은 종류) - 열람 실패
- https://www.opendesk.cc 시도 1회: {"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}
- 같은 오류가 반복되어 pickawood.com, tylko.com 등 다른 도메인은 시도하지 않았다(차단 원인이 개별 사이트가 아니라 열람 권한 승인 대기로 보임).

## Task B. 렌탈 모델 (스웨덴)
- WebSearch("hyra podium utställning mässa hyra sockel montrar pris per dag")는 실행됨. 결과는 제목/URL 목록뿐이고 본문은 열람하지 않았다(검색 결과 요약조차 가격 정보 없음).
- 스웨덴 렌탈 업체의 가격 구조(일/주 단위, 보증금, 배송, 파손 조건): 미확인
- 검색 결과에 나온 URL 중 참고용(내용 미열람, 렌탈 업체인지/가격이 있는지 미확인):
  - https://elmia.se/en/3d/for-exhibitors/stand-out-during-the-fair/advertise-on-site-during-the-fair/lobbies-passageways-and-stairs/podium-in-the-window-passage (제목에 "9 995 SEK one side"가 보이나 광고 공간 상품으로 보이며 플린스 렌탈과 무관할 가능성이 큼. 미확인)
  - https://en.vitalis.nu/for-exhibitors/stand-solutions/ (미열람)
  - https://svenskamassan.se/?p=709703 (미열람)
- 결론: 가격이 확인된 스웨덴 렌탈 업체 없음.

## Sockel과의 차이 / Sockel이 외부 사실 없이 구현할 수 있는 개선 후보
경쟁사 사실을 확인하지 못했으므로 "차이" 비교는 불가. 아래는 외부 사실이 필요 없는 일반 개선 후보이다.
- 컨피규레이터 가격 옆에 "부가세 포함/별도"를 항상 명시하고 토글 제공 (Sockel 자체 결정 사항).
- 제품/사이즈별 하중(허용 적재) 문구를 Sockel이 직접 시험/계산한 값으로만 표기하고, 근거 없으면 "미확인" 대신 문의 안내.
- 맞춤 치수 요청용 간단 견적 폼(치수, 수량, 납기, 파일 첨부)과 컨피규레이터 설정값 자동 첨부.
- 신뢰 요소 섹션: 실제 납품 사진, 자작나무 합판 소재/마감 설명, 납기/배송/반품 조건을 한 곳에 정리 (Sockel이 보유한 사실만 사용).
- 렌탈은 외부 가격 근거가 없으므로, 렌탈 도입은 Sockel 자체 원가와 파손 정책을 먼저 정한 뒤 별도 검토.
- 위 벤치마크는 권한 승인 후 재실행 필요.
