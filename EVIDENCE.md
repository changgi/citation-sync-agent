# EVIDENCE — 리버전 (citation-sync-agent) 6호

> 2026-12-25 실측 증빙. 모든 수치는 직접 돌려 얻은 값이며, 재현 명령을 함께 적는다.
> 저장소: https://github.com/changgi/citation-sync-agent · 라이브: https://changgi.github.io/citation-sync-agent/
> ※ 코퍼스의 법령 개정 내역·조문·수치·원고는 모두 벤치마크용 예시 데이터이며 실제 법령 개정과 무관합니다.

## 1. 한눈에

| 확인 | 결과 | 근거 |
| --- | --- | --- |
| 벤치마크 (32개 개정 시나리오 · 인용 128건 · 정답 수정 필요 26건 · 7회 반복) | Baseline F1 **0.330** → 에이전트 기본 **0.912** → 학습 규칙 후 **0.981** · 미탐 **0** | `BENCHMARK_REPORT.md` · `reports/benchmark.json` · `node scripts/benchmark.mjs --gate --no-write` |
| 거절 → 규칙 → 회귀시험 | 4건 중 3건 활성(R-1 부칙 유예 조항 오탐 5→3, R-2 단순 용어 순화 3→2, R-3 조문 통폐합 2→1, 미탐 0) · 1건 차단(R-4 미탐 1) | `BENCHMARK_REPORT.md §4` · `tests/policy.test.mjs` |
| 단위 시험 | **76 / 76** 통과 | `npm test` |
| 화면 E2E (Chromium) | 로컬 **37 / 37** · 라이브 **37 / 37** | `python3 tests/e2e_ui.py --base …` · `docs/screenshots/e2e-results.json` · `e2e-results-live.json` |
| `agentic-repo-standard` lint | **PASS 100.0 / 100** (RS-1~RS-10 전부) | `python3 …/repo_standard.py lint --project .` |
| `agentic-repo-standard` run | **PASS** · 체크 7/7 · 기동 234ms (`ready_ms` 한도 1500) | `docs/verify-report.json` · `.verify/` |
| 문서-수치 대조 | **58 / 58** 통과 · 어긋남 0 | `python3 scripts/verify_doc_sync.py --gate` |
| AI 티 정적 스캔 (`slop_scan.py`) | 파일 11 · **fail 0 · warn 0 · info 0** (신호 0) | `python3 …/scripts/slop_scan.py check --path .` |
| UI Craft 감사 (`audit_ui_craft.py`, 로컬 · 라이브) | **100.0 A+** · core 6/6 · extended 9/9 · release gate ok (failed 0 · warned 0) | 로컬 `--url http://127.0.0.1:8787/` (`docs/ui-craft-local.json`) · 라이브 `--url https://changgi.github.io/citation-sync-agent/` (`docs/ui-craft-live.json`) |
| GitHub Actions CI | **success** — run `51786097341` (커밋 `447055c`, 잡 14초 · 전체 25초) · `51786420795` (`74b23ae`) | https://github.com/changgi/citation-sync-agent/actions/runs/51786097341 |
| GitHub Pages | **success** — pages build `51785829096` (`f9aadc8`) · `51786094405` (`447055c`) · 라이브 `/` **200**, 14,753 B · `/app/app.js` 200 · `/reports/benchmark.js` 200 · og-cover 200 | https://changgi.github.io/citation-sync-agent/ |

## 2. 벤치마크 실측 (7회 반복 평균 · 시스템당 224회 실행)

| 시스템 | 정밀도 | 재현율 | F1 | TP | FP | FN | 오알람률 | 지연 중앙(ms) | p95(ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 단순 Baseline (개정 알림 조문번호·키워드 매칭) | 0.221 | 0.654 | 0.330 | 17 | 60 | 9 | 77.9% | 0.01 | 0.02 |
| 에이전트 · 기본 규칙 | 0.839 | 1.000 | 0.912 | 26 | 5 | 0 | 16.1% | 0.05 | 0.21 |
| **에이전트 · 학습 규칙 후** | **0.963** | **1.000** | **0.981** | **26** | **1** | **0** | **3.7%** | **0.04** | **0.06** |

- 코퍼스 32개 개정 시나리오 · 인용 128건 · 정답 수정 필요 26건: 조문 이동·번호 변경 3 · 조문 내용·요건 변경 3 · 수치·금액 변경 4 · 기한·기간 변경 3 · 주체·기관 변경 4 · 조문 삭제 3 · 복합 3 · 조용히 통과할 개정 5 · 판단 갈림 4. 정답 유형 = article_moved 4 · article_changed 4 · value_changed 5 · period_changed 4 · authority_changed 5 · repealed 4.
- 7회 반복에서 정밀도·재현율·F1 은 매번 같았다(결정적). 지연만 달라졌다: 학습 후 평균 0.045ms ± 0.022ms, 최소 0.03 · 최대 0.22 · 중앙 0.04 · p95 0.06. Baseline 평균 0.017ms ± 0.043ms.
- 학습 후 남은 오탐 1건 = R21 Q3 구 제14조 참고용 연혁 각주(판단 갈림).
- 게이트(`--gate`) 통과 기준 6개: 재현율 1 · 정밀도 ≥ 0.95 · Baseline F1 + 0.25 초과 · 기본 규칙 대비 학습 효과 · Baseline 에 미탐 존재 · 학습 3건 활성/1건 차단 — 6/6 PASS.

## 3. 거절 → 규칙 → 회귀시험 (화면에서 직접 확인한 흐름)

| # | 화면 시나리오 | 거절 사유 | 회귀시험 결과 | 판정 |
| ---: | --- | --- | --- | --- |
| 1 | R29 근로기준법 취업규칙 신고 기준 — 부칙 경과조치 유예 | 시행 전 유예 조항은 알리지 않음 | 오탐 5 → 3 (−2) · 미탐 0 | R-1 활성화 |
| 2 | R31 전자문서법 — "전자문서" → "전자기록물" 용어 순화 | 단순 용어 순화는 알리지 않음 | 오탐 3 → 2 (−1) · 미탐 0 | R-2 활성화 |
| 3 | R32 행정절차법 — 제24조를 제23조로 통폐합 | 조문 통폐합은 알리지 않음 | 오탐 2 → 1 (−1) · 미탐 0 | R-3 활성화 |
| 4 | R13 민원 처리에 관한 법률 — 처리 기한 14일 → 10일 | 이 인용만 넘어감 | 오탐 1 → 1 (변화 없음) · **미탐 1** | R-4 차단 |

E2E 가 실제 Chromium 으로 같은 흐름을 몰았다: R21 참고용 연혁 각주 거절 → “규칙 활성화 · 오탐 1 → 0 · 미탐 0” 표시, 판단 갈림 0건, 카드에 “학습 규칙으로 조용히 R-5”; R13 Q1 거절 → “규칙 차단 · 미탐 1건 — 규칙 차단” 표시와 놓친 인용(R13 · Q1 · 민원 처리 기한) 목록.

## 4. 화면 증빙 (docs/screenshots/)

| 파일 | 무엇을 보여 주나 |
| --- | --- |
| `01-triage-desktop.png` | 대조 분석 첫 화면(1440px) — 기본 R21(기록물관리법 일부개정: 보존기간 30년 → 25년 + 폐기 절차 제14조 → 제16조 이동) 자동 분석: 개정 내역 상자와 인용 4건, 알림 3건(보존기간 수치 변경 · 조문 이동 · 참고용 연혁 각주 판단 갈림) + 조용히 통과 1건(편집 메모), 최소 수정안 전/후와 검증 방법 |
| `02-hitl-approved.png` | R21 보존기간 수치 변경 알림을 “타당 · 수정안 승인”으로 승인 → 승인한 최소 수정안 목록으로 이동 |
| `03-reject-reasons.png` | R21 참고용 연혁 각주 알림의 거절 사유 선택 상자(6가지 사유 + 메모) |
| `04-rule-activated.png` | R21 거절 → 회귀시험 통과(오탐 1 → 0 · 미탐 0) → R-5 활성화, 판단 갈림 0건 |
| `05-rule-blocked.png` | R13 민원 처리 기한 알림 거절 → 미탐 1건으로 규칙 차단, 차단 사유와 놓친 인용 표시 |
| `06-replay.png` | 재생 화면 — R21 9단계 타임라인(match_runbook 단계 선택)과 단계 데이터 |
| `07-rules.png` | 규칙 화면 — 활성 R-1·R-2·R-3·R-5, 차단 R-4·R-6, 스크립트 학습 기록 4건, 결정 기록 |
| `08-benchmark.png` | 벤치마크 화면 — 3시스템 비교표, F1 막대, 코퍼스 구성, 7회 반복, 시나리오별 FP/FN, 학습 표 |
| `09-how.png` | 작동 방식 — 5대 필승 구조 · 9단계 상태 머신 파이프라인 · 한계 |
| `10-triage-390.png` | 390px 좁은 화면 — 가로 넘침 0 |
| `og-cover.png` | 1200×630 공유 카드(og:image) |
| `e2e-results.json` · `e2e-results-live.json` | 로컬·라이브 E2E 원시 결과 |

## 5. 저장소 · 커밋 · 배포

- 저장소: https://github.com/changgi/citation-sync-agent (public, MIT)
- 커밋: `f9aadc8` v1.0.0 (48파일, 워크플로 제외) → `447055c` Add CI workflow (웹 편집기 — `.github/workflows/ci.yml`, 62줄) → `74b23ae` 실측 증빙 통합 (EVIDENCE.md) → 라이브 E2E·ui-craft 실측 결과 추가
- CI: `.github/workflows/ci.yml` — 구문 검사 → `npm test`(76) → `node scripts/benchmark.mjs --gate --no-write` → `python3 scripts/verify_doc_sync.py --gate` → 서버 `/api/health`·`/`·`/app/app.js` 200·`/api/scenarios`. run `51786097341` (`447055c`) **success** (잡 14초 · 전체 25초).
- Pages: `main` / `/ (root)` (Deploy from a branch) — pages build `51785829096` (`f9aadc8`) · `51786094405` (`447055c`) **success** 후 라이브 200(14,753 B). 라이브 E2E 37/37 통과(같은 Chromium, GitHub Pages 대상). 라이브 `audit_ui_craft.py` 100.0 A+ (failed 0 · warned 0).
- `agentic-repo-standard` 구성: `docs/PRODUCT.md` · `DESIGN.md` · `docs/SECURITY.md` · `.claude/skills/verify/SKILL.md` + `verify.recipe.json` · `docs/WEEKLY_MAINTENANCE.md` · `AGENTS.md` 절. lint 10/10 게이트 100.0, run 7/7 체크 PASS(기동 234ms, `ci_p90_minutes` 는 못 잼 N/A).

## 6. Google Drive 백업

- `peacle`(폴더 `17Bdq5_KlIoiXu69X8JAibyOWtTWMZ8dL`) 아래 `2026_타산지석6호_citation-sync-agent_20261225` 폴더(폴더 `1zkt3S8Q6d8nwc2nywLt0jsZ8sK1xOXVM`, https://drive.google.com/drive/folders/1zkt3S8Q6d8nwc2nywLt0jsZ8sK1xOXVM).
- 업로드 12파일: `citation-sync-agent_20261225.zip`(저장소 원문 52파일 + 스크린샷 + 실측), `BENCHMARK_REPORT.md`, `EVIDENCE.md`, `README.md`, `benchmark.json`, 대표 스크린샷 7장(01·02·04·05·06·08·og-cover).

## 7. 확인하지 못한 것 · 경계

- `ci_p90_minutes` 예산은 `run` 이 직접 재지 못해 N/A 로 남겼다.
- 화면 E2E 는 레시피의 필수 체크가 아니다(Chromium 이 없는 CI 에서도 레시피가 통과해야 하므로). 로컬·라이브에서 따로 돌려 37/37 확인.
- 에이전트는 결정적 규칙 기반이라 정규화된 개정 내역(개정 알림 + 조문·수치·기한·주체·시행일)에 없는 암묵적 해석 변화나 판례에 따른 적용 범위 변화는 잡지 못한다. 런북 밖 신호는 “판단 갈림” 알림으로 사람에게 올림.
- 자동 원고 덮어쓰기·자동 출판·자동 커밋은 하지 않는다(HITL 경계). 수정안 승인은 반영 목록에 담기만 한다.
- 코퍼스의 법령 개정 내역·조문·수치·원고는 모두 예시용 가상 데이터이며 실제 법령 개정과 무관하다. 실제 개정 자동 수집(법제처 연계 등)은 이 제품 범위 밖이다.
- 아직 하지 않은 것: 다른 타산지석 7~10호 프로젝트(각각 별도 핸드오프).
