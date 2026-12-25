# 리버전 — Citation Sync Agent

**달라진 인용만 짚어 최소 수정안으로 알립니다.**

법령·표준·논문의 개정 내역과 내 원고·매뉴얼·강의안의 인용 구간을 받아 ① **실제로 내용이 달라진 인용**(조문 이동·번호 변경 · 조문 내용·요건 변경 · 수치·금액 변경 · 기한·기간 변경 · 주체·기관 변경 · 조문 삭제)만 근거 원문과 **최소 수정안(전/후 Diff) · 검증 방법**과 함께 알림으로 올리고 ② 오탈자·띄어쓰기·부호 정비 · 인용하지 않은 다른 조문 개정 · 시행 전 예고만 된 미확정 초안 · 이미 최신 문구가 반영된 인용 · 각주·참고문헌 단순 표기 · 인용한 부분이 개정 대상이 아님 · 편집 메모 속 인용은 이유와 함께 **조용히 통과**시키며 ③ 런북 밖의 **판단 갈림**(부칙 유예 조항 · 단순 용어 순화 · 참고용 연혁 각주 · 해석·적용 범위 미묘 · 조문 통폐합)은 지우지 않고 사람에게 묻습니다. 자동 원고 덮어쓰기·출판은 하지 않습니다.

- 라이브 데모: **https://changgi.github.io/citation-sync-agent/** (GitHub Pages, 브라우저 안에서 결정적으로 실행 — 서버 없음)
- 벤치마크 전문: [BENCHMARK_REPORT.md](BENCHMARK_REPORT.md)
- 증빙: [EVIDENCE.md](EVIDENCE.md)

> 2026 LangChain Personal Agent Hackathon 심사 총평(타산지석)의 5대 필승 구조를 그대로 구현한 10대 프로젝트 중 **6호**. 모티브는 “리버전” — 법령이 개정될 때마다 내 원고·매뉴얼의 인용을 다시 맞춰 주는 인용 동기화 에이전트.
> ※ 코퍼스의 법령 개정 내역·조문·수치·원고는 모두 벤치마크용 예시 데이터이며 실제 법령 개정과 무관합니다.

---

## 30초 데모 (화면에 그대로 있는 순서)

1. **대조 분석** 탭 — 개정 시나리오 32개(조문 이동 3 · 조문 내용 3 · 수치 4 · 기한 3 · 주체 4 · 조문 삭제 3 · 복합 3 · 조용히 통과할 개정 5 · 판단 갈림 4). 기본 R21(기록물관리법 — 보존기간 30년 → 25년 + 폐기 절차 제14조 → 제16조 이동 + 연혁 각주)을 열면 개정 내역과 인용 4건이 나란히 있고, **실제로 달라진 인용 2건**만 높은 확신 알림으로, **참고용 연혁 각주 1건**은 판단 갈림으로 올라오며 **편집 메모 1건**은 이유와 함께 조용히 통과합니다.
2. **HITL 승인/거절** — 알림 카드마다 `최소 수정안` 전/후(빨간 삭제 줄 · 초록 추가 줄)와 `검증 방법`이 붙어 있고, `타당 · 수정안 승인` 또는 `거절…` → 사유 선택(시행 전 유예 조항은 알리지 않음 / 단순 용어 순화는 알리지 않음 / 참고용 연혁 각주는 알리지 않음 / 해석·적용 범위가 미묘한 건은 알리지 않음 / 조문 통폐합은 알리지 않음 / 이 인용만 넘어감) → `거절하고 회귀시험 돌리기`.
   - R21의 참고용 연혁 각주(판단 갈림)를 “참고용 연혁 각주는 알리지 않음”으로 거절 → 과거 32개 개정 시나리오 회귀시험 **오탐 1 → 0 · 미탐 0** 통과 → 규칙 `R-5` 활성화, 판단 갈림 0건.
   - R13(민원 처리에 관한 법률)의 민원 처리 기한 알림을 거절 → 회귀시험에서 **미탐 1건**(정답 인용을 놓침) → 규칙 **차단**.
3. **재생** 탭 — 개정 정규화부터 HITL 수정안 승인 요청까지 9단계 도구 호출(`normalize_revision` → `parse_amendment` → `match_citations` → `extract_signals` → `assess_delta` → `match_runbook` → `classify_delta` → `apply_policy` → `escalate_hitl`)과 각 단계의 데이터를 타임라인으로 재생합니다.
4. **규칙** 탭 — 활성 규칙, 차단된 후보(놓치게 되는 정답 인용 목록), 스크립트 학습 기록 4건, 내가 내린 결정 기록.
5. **벤치마크** 탭 — Baseline · 에이전트 기본 · 에이전트 학습 후 비교표, 7회 반복 분산, 시나리오별 FP/FN.

---

## 실측 결과 (단순 Baseline 대비 · 같은 32개 개정 시나리오 · 7회 반복)

| 시스템 | 정밀도 | 재현율 | F1 | TP | FP | FN | 오알람률 | 지연 중앙(ms) | p95(ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 단순 Baseline (개정 알림 조문번호·키워드 매칭) | 0.221 | 0.654 | 0.330 | 17 | 60 | 9 | 77.9% | 0.01 | 0.02 |
| 에이전트 · 기본 규칙 | 0.839 | 1.000 | 0.912 | 26 | 5 | 0 | 16.1% | 0.05 | 0.21 |
| **에이전트 · 학습 규칙 후** | **0.963** | **1.000** | **0.981** | **26** | **1** | **0** | **3.7%** | **0.04** | **0.06** |

- 코퍼스: **시나리오 32개 · 인용 128건 · 정답 수정 필요 26건** · 7회 반복(시스템마다 224회 실행). 판단은 결정적이라 정밀도·재현율은 회차마다 같고 지연만 달라진다.
- 에이전트는 기본 규칙만으로 정답 인용 수정 26건을 모두 잡습니다(미탐 0). 남은 오탐 5건은 모두 **판단 갈림**(부칙 유예 조항 2 · 단순 용어 순화 1 · 조문 통폐합 1 · 참고용 연혁 각주 1)이고, 사람의 거절 3건이 규칙(R-1·R-2·R-3)이 되어 4건이 내려가 **1건**이 남습니다.
- 사람이 거절한 4번째 사유(민원 처리 기한 알림을 넘기려는 시도)는 회귀시험에서 미탐 1건이 생겨 **차단**되었습니다 — “미탐 0건 + 오탐 감소”를 모두 만족해야만 규칙이 활성화됩니다.
- Baseline은 개정 알림 줄에 내 인용의 조문 번호나 키워드가 보이면 문맥을 가리지 않고 인용을 의심으로 올립니다. 그래서 조문 번호·옛 문구 없이 새 기준으로만 설명된 변경 9건을 놓치고(미탐 9), 각주·참고문헌·편집 메모·이미 갱신한 인용·시행 전 입법예고 초안·오탈자 정비 알림·판단 갈림 인용까지 오탐 60건으로 냅니다. 자세한 정의·산식·시나리오별 표는 [BENCHMARK_REPORT.md](BENCHMARK_REPORT.md).

---

## 5대 필승 구조 ↔ 이 저장소

| # | 원칙 | 구현 |
| --- | --- | --- |
| 1 | **초선명 고통 1점** | “법령 개정 때 내 원고·매뉴얼의 인용 중 실제로 달라진 것만 알림” 하나만. 자동 원고 덮어쓰기·자동 출판·자동 커밋은 하지 않는다 |
| 2 | **Quiet vs Alert + HITL** | `engine/triage.js` 의 9단계 상태 머신 파이프라인(런북 Q1–Q7 조용히 · W1–W6 알림 · G1 판단 갈림) + 카드별 승인/거절 UI·API(`POST /api/decide`) + 최소 수정안 전/후 Diff·검증 방법 |
| 3 | **거절 이유 → 규칙화 → 과거 회귀시험** | `engine/policy.js` — `buildRuleCandidate` → `validateCandidate`(32개 개정 시나리오 전체에 적용해 전/후 비교) → 미탐 0 & 오탐 감소일 때만 `active`, 아니면 `blocked` + 차단 사유 |
| 4 | **Baseline 대비 실측 + 다회 반복** | `engine/baseline.js`(조문번호·키워드 매칭) vs 에이전트. `scripts/benchmark.mjs` 7회 반복 → `reports/benchmark.json` → [BENCHMARK_REPORT.md](BENCHMARK_REPORT.md) |
| 5 | **Trace + Replay 웹 UI + 표준 100점** | 9단계 trace 를 남기고 재생 화면에서 타임라인·스테이지로 재생. `agentic-repo-standard` lint 100.0 · run PASS |

---

## 판단 파이프라인 (9단계 · 상태 머신)

```
한 개정 ─▶ 1 normalize_revision  ─ 개정·원고 인용 정규화 · 법령·시행일·개정 항목·인용 구간·파일      [ingested → normalized]
         ─▶ 2 parse_amendment    ─ 개정 알림 → 개정 항목 파싱 · 유형별 분류 (내용 변경·편집 정비)      [normalized → parsed]
         ─▶ 3 match_citations    ─ 인용 구간 ↔ 개정 항목 조문 경로 매칭 (조문·항·호 정규화)          [parsed → matched]
         ─▶ 4 extract_signals    ─ 인용 문구·수치·기한·주체·조문 번호 비교 + 문맥 신호               [matched → signalized]
         ─▶ 5 assess_delta       ─ 실제로 달라진 인용의 변경 심각도 평가 (높음·중간·없음)            [signalized → scored]
         ─▶ 6 match_runbook      ─ Q1–Q7(조용히) · W1–W6(알림) · G1(판단 갈림)                      [scored → triaged]
         ─▶ 7 classify_delta     ─ Quiet(조용히 통과) vs Alert(알림) vs 판단 갈림                   [triaged → policy_checked]
         ─▶ 8 apply_policy       ─ 학습 규칙으로 알림을 조용히 통과로                               [policy_checked → closed]
         ─▶ 9 escalate_hitl      ─ 남은 알림을 최소 수정안·검증 방법과 함께 사람 승인 요청           [policy_checked → alert_pending]
```

- **상태 머신**: 인용 하나가 `ingested → normalized → parsed → matched → signalized → scored → triaged → policy_checked → alert_pending | closed` 로만 전이합니다. 표에 없는 전이는 `walkStates` 가 거부합니다. HITL 승인·거절 뒤에는 `alert_pending → approved | rejected`.
- **런북**: 조용히 통과 — Q1 오탈자·띄어쓰기·부호 정비 · Q2 인용하지 않은 다른 조문 개정 · Q3 시행 전 예고만 된 미확정 초안 · Q4 이미 최신 문구가 반영된 인용 · Q5 각주·참고문헌 단순 표기 · Q6 인용한 부분은 개정 대상 아님 · Q7 편집 메모·교정 주석 속 인용. 알림 — W1 조문 이동·번호 변경 · W2 조문 내용·요건 변경 · W3 수치·금액 변경 · W4 기한·기간 변경 · W5 주체·기관 변경 · W6 조문 삭제. 판단 갈림 — G1(부칙 유예 조항 · 단순 용어 순화 · 참고용 연혁 각주 · 해석·적용 범위 미묘 · 조문 통폐합).
- **채점**: 예측은 `alerts[]`(알림 후보 + 판단 갈림), 정답은 `mustFix`. 인용과 알림 유형이 모두 같아야 TP.

---

## 실행·검증

```bash
npm test                                           # 단위 시험 76개 (node:test)
node scripts/benchmark.mjs --gate --no-write       # 벤치마크 게이트 6/6
node scripts/benchmark.mjs                         # 7회 반복 → reports/benchmark.json · .js
python3 scripts/verify_doc_sync.py --gate          # 문서 수치 ↔ 실측 대조
HOST=127.0.0.1 PORT=8787 node server/server.mjs    # 로컬 서버 + 정적 화면
python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots   # 화면 E2E 37검사
python3 <ai-dev-toolkit>/skills/agentic-repo-standard/scripts/repo_standard.py lint --project .
python3 <ai-dev-toolkit>/skills/agentic-repo-standard/scripts/repo_standard.py run --project . --out .verify
```

- 브라우저 화면은 GitHub Pages 정적 호스팅에서 서버 없이 돌아갑니다(외부 요청 0, iPhone Safari 호환, 판단·학습 기록은 `localStorage` 키 `citation-sync-agent-state-v1`).
- 의존성 0 — Node 20+ 표준 라이브러리와 브라우저 표준 API 만 씁니다. 외부 LLM·네트워크 호출이 없습니다.
- 구조: `engine/{triage,policy,evaluate,baseline,text,lexicon}.js` · `data/scenarios.js` · `app/{app.js,styles.css}` · `index.html` · `server/server.mjs` · `tests/` · `scripts/` · `docs/`.
- 화면 파일: `index.html`, `app/app.js`, `app/styles.css`, `reports/benchmark.js`, `data/scenarios.js`, `engine/*.js` — 모두 상대 경로 ES 모듈.

## 라이선스

MIT — [LICENSE](LICENSE)
