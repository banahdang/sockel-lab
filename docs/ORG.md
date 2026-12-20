# 업무 분장 (시뮬레이션 운영)

사업은 시뮬레이션으로 운영한다. 실제 외부인에게는 어떤 연락도 하지 않는다. 고객·목공소에게 보낼 메일은 전부 **yjlih.inter@gmail.com** 한 곳으로만 보내고 제목 앞에 `[SIM]`을 붙인다. 가정한 상황은 `docs/SIM.md`에 "가정"으로 표시한다.

| 역할 | 맡는 일 | 모델 | 산출물 위치 |
| --- | --- | --- | --- |
| 총괄(운영 세션) | 6시간마다 사업 평가, 우선순위 결정, 개발, 병합·커밋, 보고 | 세션 기본 모델 | `docs/PLAN.md`, `docs/LOG.md`, `docs/SIM.md` |
| 리서치 | 규정, 경쟁 가격, 파일럿 대상, 행사 일정 확인. 출처 필수 | sonnet | `docs/research/` |
| 마케팅·영업 | 메일 시안과 자체 평가, 검색어, 랜딩 문안, 게시글 | opus | `docs/outreach/` |
| 개발 | 사이트 변경, 테스트, 빌드 | 총괄이 직접 | `src/` |
| 디자인 | 화면·문안 배치 검토, 사진 촬영 지침 | 필요할 때 sonnet | `docs/design/` |
| 점검 | 숫자·링크·맞춤법 대조 같은 단순 검증 | haiku | 총괄에게 보고 |

원칙
- YJ만 아는 사실(공임, 납기, 하중, 사업자 정보)은 지어내지 않는다. 시뮬레이션을 위해 가정이 필요하면 가정이라고 적고 진행한다.
- 작업 저장소는 **banahdang/sockel-lab** 의 `main`(2026-12-16부터, YJ가 만든 독립 저장소). 원본 banahdang/plywood-configurator 는 읽기만 한다(`main`의 새 커밋을 가져와 병합할 때). 원본의 `main`, `survey`, `lab` 어디에도 푸시하지 않는다.
- 되돌릴 수 없는 일(실제 발송, 공개 게시, 결제, 원본 변경)은 하지 않는다.

## 대시보드와 기록 (5차 추가)
- 대시보드 아티팩트: slug `fe89a9cd-e860-4b82-a9ab-e874a2438095` (https://claude.ai/artifact/YS2FXMiP2G2jpYwQXpgp2x). 새로 만들지 말고 이 slug에 다시 게시한다.
- 원본 데이터: `docs/dashboard/data.json` → `node scripts/build-dashboard.mjs` → `docs/dashboard/index.html`, `docs/DASHBOARD.md`.
- 프로젝트 문서: `claude/sockel-dashboard.md`, `claude/sockel-success-plan.md`, `claude/sockel-prospects.md`.
- 세션 상호 평가: `docs/SESSIONS.md`. 벤치마크: `docs/BENCHMARK.md`. 운영 선택지: `docs/OPS.md`. 잠재 고객: `docs/prospects.csv`.

## 매 세션 다루는 영역 (2026-12-20 YJ 지시로 바뀜, 전문은 `docs/DIRECTION.md`)
(가) 사이트 UX/UI: 가상 고객이 메일 없이 주문을 끝낼 수 있는지 걸어 보고 고침 (나) 서비스의 폭과 품목: 선택·제외할 수 있는 것, 새 품목의 ROI (다) 목공소 자동 연계와 관리자 개입 줄이기 (라) 잠재 고객(상업 갤러리·가게·미술/디자인/건축 업종·대학생까지)과 광고 (마) 사업자·세무·운영. (가)는 매번, 나머지는 돌아가며 최소 두 영역. 가상 고객·목공소와 메일을 주고받는 연습은 중심이 아니다.
