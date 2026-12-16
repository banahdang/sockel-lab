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

## 매 세션 다루는 영역
(가) 시뮬레이션 진행 (나) 사이트 벤치마크와 개선 (다) 품목·판매 방식 기획 (라) 운영 최적화 (마) 잠재 고객 목록. (가)는 매번, 나머지는 돌아가며 최소 두 영역.
