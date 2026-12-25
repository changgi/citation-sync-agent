import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeRevision, deriveSignals, classifyCitation, normalizeCitation, normalizeChange,
  STATE_MACHINE, RUNBOOK, ruleMatches, VERSION,
} from '../engine/triage.js';
import { SCENARIOS } from '../data/scenarios.js';
import { evaluate, predictionsFromResult } from '../engine/evaluate.js';

const sc = (id) => SCENARIOS.find((s) => s.id === id);
const find = (r, citeId) => r.findings.find((f) => f.citeId === citeId);

test('VERSION 은 1.0.0', () => {
  assert.equal(VERSION, '1.0.0');
});

test('상태 머신 — 9단계 파이프라인 + 승인/거절 종료 상태', () => {
  assert.equal(STATE_MACHINE.initial, 'ingested');
  assert.deepEqual(STATE_MACHINE.transitions.ingested, ['normalized']);
  assert.deepEqual(STATE_MACHINE.transitions.policy_checked, ['alert_pending', 'closed']);
  assert.deepEqual(STATE_MACHINE.transitions.alert_pending, ['approved', 'rejected']);
  assert.equal(STATE_MACHINE.states.length, 12);
});

test('런북 — 조용히 통과 Q1–Q7 · 알림 W1–W6 · 판단 갈림 G1', () => {
  assert.equal(RUNBOOK.filter((r) => r.kind === 'quiet').length, 7);
  assert.equal(RUNBOOK.filter((r) => r.kind === 'alert').length, 6);
  assert.equal(RUNBOOK.filter((r) => r.kind === 'gray').length, 1);
  assert.equal(RUNBOOK.length, 14);
});

test('정규화 — 인용 kind 기본값은 body, 이미 반영·연혁 플래그 기본 false', () => {
  const q = normalizeCitation({ id: 'Q1', file: 'a.md', line: 3, article: '제9조', quote: '30년', text: '...' }, 0);
  assert.equal(q.kind, 'body');
  assert.equal(q.alreadyUpdated, false);
  assert.equal(q.historical, false);
  const ch = normalizeChange({ type: 'value_changed', article: '제9조' }, 0);
  assert.equal(ch.status, 'enacted');
  assert.equal(ch.article, '제9조');
});

test('R01 기록물관리법 — 제14조 → 제16조 이동은 C1 만 알림(W1), 각주·이미 갱신 인용은 조용히', () => {
  const r = analyzeRevision(sc('R01'), { rules: [] });
  assert.equal(r.alerts.length, 1);
  const f = find(r, 'Q1');
  assert.equal(f.disposition, 'alert');
  assert.equal(f.reasonType, 'article_moved');
  assert.equal(f.runbookId, 'W1');
  assert.equal(find(r, 'Q2').quietClass, 'unquoted_article');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R02 행정절차법 — 이의신청 조문 이동을 잡는다', () => {
  const r = analyzeRevision(sc('R02'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'article_moved');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
});

test('R03 개인정보 보호법 — 고충처리 제38조 → 제40조 이동', () => {
  const r = analyzeRevision(sc('R03'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'article_moved');
  assert.equal(find(r, 'Q1').runbookId, 'W1');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R04 공공데이터법 — "직접 확인" → "서면 확인" 내용 변경, 같은 조문의 무관한 부분은 Q6', () => {
  const sig = deriveSignals(sc('R04'), normalizeCitation(sc('R04').citations[0], 0));
  assert.equal(sig.conflict, true);
  assert.equal(sig.quoteMatch, 'old');
  const r = analyzeRevision(sc('R04'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'article_changed');
  assert.equal(find(r, 'Q1').runbookId, 'W2');
  assert.equal(find(r, 'Q4').quietClass, 'not_affected_scope');
});

test('R05 근로기준법 — 연차 요건 변경문 인용 알림, 이미 반영한 인용은 조용히', () => {
  const r = analyzeRevision(sc('R05'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'article_changed');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R06 저작권법 — 수업 목적 복제 범위 변경 + 참고문헌·편집 메모는 조용히', () => {
  const r = analyzeRevision(sc('R06'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'article_changed');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'editorial_memo');
});

test('R07 기록물관리법 — 보존기간 30년 → 25년 수치 변경(W3)', () => {
  const r = analyzeRevision(sc('R07'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'value_changed');
  assert.equal(find(r, 'Q1').runbookId, 'W3');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R08 개인정보 보호법 — 영향평가 대상 5만 → 10만 명 기준', () => {
  const r = analyzeRevision(sc('R08'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'value_changed');
  assert.equal(find(r, 'Q2').quietClass, 'unquoted_article');
});

test('R09 산업안전보건법 — 안전관리자 선임 기준 50인 → 100인', () => {
  const r = analyzeRevision(sc('R09'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'value_changed');
  assert.equal(find(r, 'Q3').quietClass, 'already_updated');
  assert.equal(find(r, 'Q4').quietClass, 'footnote_style');
});

test('R10 중대재해처벌법 — 안전보건교육 16시간 → 24시간', () => {
  const r = analyzeRevision(sc('R10'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'value_changed');
  assert.equal(find(r, 'Q2').quietClass, 'unquoted_article');
});

test('R11 행정절차법 — 의견제출 기한 10일 이상 → 15일 이상(W4)', () => {
  const r = analyzeRevision(sc('R11'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'period_changed');
  assert.equal(find(r, 'Q1').runbookId, 'W4');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R12 정보공개법 — 정보공개 결정 기한 10일 → 7일', () => {
  const r = analyzeRevision(sc('R12'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'period_changed');
});

test('R13 민원 처리에 관한 법률 — 처리 기한 14일 → 10일 (차단 시험의 대상)', () => {
  const r = analyzeRevision(sc('R13'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'period_changed');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R14 기록물관리법 — 제출 주체 국가기록원장 → 기록물관리책임자(W5)', () => {
  const r = analyzeRevision(sc('R14'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'authority_changed');
  assert.equal(find(r, 'Q1').runbookId, 'W5');
});

test('R15 전자정부법 — 접근성 점검 주체 변경', () => {
  const r = analyzeRevision(sc('R15'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'authority_changed');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
});

test('R16 공공기관운영법 — 감독 주체 변경 + 참고문헌 단순 표기', () => {
  const r = analyzeRevision(sc('R16'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'authority_changed');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R17 개인정보 보호법 — 수탁자 감독 주체 변경', () => {
  const r = analyzeRevision(sc('R17'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'authority_changed');
});

test('R18 기록물관리법 — 제12조 폐지(W6), 각주·메모는 조용히', () => {
  const r = analyzeRevision(sc('R18'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'repealed');
  assert.equal(find(r, 'Q1').runbookId, 'W6');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'editorial_memo');
});

test('R19 정보공개법 — 제8조의2 폐지, 다른 조문 인용은 Q2', () => {
  const r = analyzeRevision(sc('R19'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'repealed');
  assert.equal(find(r, 'Q4').quietClass, 'unquoted_article');
});

test('R20 행정절차법 — 제23조의2 폐지 + 참고문헌', () => {
  const r = analyzeRevision(sc('R20'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'repealed');
  assert.equal(find(r, 'Q4').quietClass, 'footnote_style');
});

test('R21 복합 — 수치 변경 + 조문 이동 알림 2건, 연혁 각주는 판단 갈림, 편집 메모는 조용히', () => {
  const r = analyzeRevision(sc('R21'), { rules: [] });
  assert.equal(r.alerts.length, 3);
  assert.equal(find(r, 'Q1').reasonType, 'value_changed');
  assert.equal(find(r, 'Q2').reasonType, 'article_moved');
  const gray = find(r, 'Q3');
  assert.equal(gray.reasonType, 'gray');
  assert.equal(gray.grayClass, 'historical_footnote');
  assert.equal(gray.runbookId, 'G1');
  assert.equal(gray.hitl, true);
  assert.equal(gray.confidence, 'low');
  assert.equal(find(r, 'Q4').quietClass, 'editorial_memo');
  assert.equal(r.summary.alerts, 3);
  assert.equal(r.summary.urgent, 2);
  assert.equal(r.summary.gray, 1);
  assert.equal(r.summary.closed, 1);
});

test('R21 — 최소 수정안(전/후 Diff)·검증 방법이 알림마다 붙고, 상태 경로와 trace 9단계를 남긴다', () => {
  const r = analyzeRevision(sc('R21'), { rules: [] });
  const f = find(r, 'Q1');
  assert.ok(f.patch);
  assert.equal(f.patch.changed, true);
  assert.match(f.patch.before, /30년/);
  assert.match(f.patch.after, /25년/);
  assert.ok(f.patch.verify.length > 0);
  assert.equal(f.patch.tentative, false);
  assert.equal(find(r, 'Q3').patch.tentative, true);
  assert.deepEqual(r.trace.map((t) => t.tool), [
    'normalize_revision', 'parse_amendment', 'match_citations', 'extract_signals', 'assess_delta',
    'match_runbook', 'classify_delta', 'apply_policy', 'escalate_hitl',
  ]);
  assert.equal(r.trace.length, 9);
  assert.equal(f.state, 'alert_pending');
  assert.equal(f.states[0], 'ingested');
  assert.equal(f.states[f.states.length - 1], 'alert_pending');
  assert.equal(find(r, 'Q4').state, 'closed');
});

test('R21 — 인용 quote 는 서로 달라 exact 규칙 범위를 구분할 수 있다', () => {
  const r = analyzeRevision(sc('R21'), { rules: [] });
  const quotes = new Set(r.findings.map((f) => f.quote));
  assert.equal(quotes.size, 4);
});

test('R22 복합 — 기한 변경 + 주체 변경 알림 2건', () => {
  const r = analyzeRevision(sc('R22'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'period_changed');
  assert.equal(find(r, 'Q2').reasonType, 'authority_changed');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R23 복합 — 파기 시점 내용 변경 + 제67조의2 폐지 알림 2건', () => {
  const r = analyzeRevision(sc('R23'), { rules: [] });
  assert.equal(find(r, 'Q1').reasonType, 'article_changed');
  assert.equal(find(r, 'Q2').reasonType, 'repealed');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'footnote_style');
});

test('R24 정비 개정 — 오탈자·띄어쓰기 정비뿐이면 4건 모두 조용히(Q1)', () => {
  const r = analyzeRevision(sc('R24'), { rules: [] });
  assert.equal(r.alerts.length, 0);
  assert.equal(r.quies.length, 4);
  for (const q of r.quies) assert.equal(q.quietClass, 'typo_fix');
  assert.equal(r.quies[0].runbookId, 'Q1');
});

test('R25 입법예고 초안 — 시행 전 예고만 된 미확정 초안은 모두 조용히(Q3)', () => {
  const r = analyzeRevision(sc('R25'), { rules: [] });
  assert.equal(r.alerts.length, 0);
  assert.equal(r.quies.length, 4);
  for (const q of r.quies) assert.equal(q.quietClass, 'proposed_only');
  assert.equal(r.quies[0].runbookId, 'Q3');
});

test('R26 인용하지 않은 다른 조문 — 개정이 있어도 내 인용 조문이 아니면 Q2', () => {
  const r = analyzeRevision(sc('R26'), { rules: [] });
  assert.equal(r.alerts.length, 0);
  for (const q of r.quies) assert.equal(q.quietClass, 'unquoted_article');
});

test('R27 이미 최신 문구 반영 — 4건 모두 already_updated(Q4)', () => {
  const r = analyzeRevision(sc('R27'), { rules: [] });
  assert.equal(r.alerts.length, 0);
  for (const q of r.quies) assert.equal(q.quietClass, 'already_updated');
  assert.equal(r.quies[0].runbookId, 'Q4');
});

test('R28 각주·참고문헌 단순 표기 — 본문 인용 아닌 각주·참고문헌은 Q5', () => {
  const r = analyzeRevision(sc('R28'), { rules: [] });
  assert.equal(r.alerts.length, 0);
  assert.equal(r.quies.length, 4);
  for (const q of r.quies) assert.equal(q.quietClass, 'footnote_style');
  assert.equal(r.quies[0].runbookId, 'Q5');
});

test('R29 부칙 유예 조항 — 판단 갈림 grace_clause(G1)', () => {
  const r = analyzeRevision(sc('R29'), { rules: [] });
  assert.equal(r.alerts.length, 1);
  const g = find(r, 'Q1');
  assert.equal(g.reasonType, 'gray');
  assert.equal(g.grayClass, 'grace_clause');
  assert.equal(g.runbookId, 'G1');
  assert.equal(find(r, 'Q3').quietClass, 'footnote_style');
  assert.equal(find(r, 'Q4').quietClass, 'editorial_memo');
});

test('R30 부칙 유예 조항 — 이미 15년으로 갱신한 인용은 조용히(Q4)', () => {
  const r = analyzeRevision(sc('R30'), { rules: [] });
  assert.equal(find(r, 'Q1').grayClass, 'grace_clause');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R31 단순 용어 순화 — 판단 갈림 terminology_soft(G1)', () => {
  const r = analyzeRevision(sc('R31'), { rules: [] });
  assert.equal(find(r, 'Q1').grayClass, 'terminology_soft');
  assert.equal(find(r, 'Q4').quietClass, 'already_updated');
});

test('R32 조문 통폐합 — 판단 갈림 consolidation(G1)', () => {
  const r = analyzeRevision(sc('R32'), { rules: [] });
  assert.equal(find(r, 'Q1').grayClass, 'consolidation');
  assert.equal(find(r, 'Q1').runbookId, 'G1');
  assert.equal(find(r, 'Q4').quietClass, 'editorial_memo');
});

test('해석·적용 범위 미묘 — ad hoc 입력에서도 scope_ambiguous 판단 갈림으로 분류', () => {
  const adhoc = {
    id: 'adhoc', title: '범위 미묘', doc: '테스트 원고',
    revision: {
      law: '테스트법', from: '2025-01-01 시행', to: '2026-07-01 시행', status: 'enacted', amend: '법률 제1호', summary: '적용 범위 조정',
      notice: ['[개정] 제5조의 적용 범위를 조정한다.'],
      changes: [{ id: 'CH-1', type: 'scope_ambiguous', article: '제5조', old: '기관', new: '기관 및 위탁기관', detail: '적용 범위 조정', fix: '적용 범위 확인', verify: '원고 확인' }],
    },
    citations: [normalizeCitation({ id: 'Q1', file: 'a.md', line: 1, article: '제5조', quote: '기관', text: '제5조의 기관', kind: 'body' }, 0)],
    mustFix: [],
  };
  const r = analyzeRevision(adhoc, { rules: [] });
  const f = classifyCitation(adhoc, adhoc.citations[0], 0);
  assert.equal(f.disposition, 'alert');
  assert.equal(f.grayClass, 'scope_ambiguous');
  assert.equal(r.alerts.length, 1);
});

test('전체 코퍼스 — 에이전트 기본 규칙으로 정답 26건을 모두 잡는다(미탐 0)', () => {
  let tp = 0, fn = 0, fp = 0;
  for (const s of SCENARIOS) {
    const ev = evaluate(predictionsFromResult(analyzeRevision(s, { rules: [] })), s.mustFix);
    tp += ev.tp; fn += ev.fn; fp += ev.fp;
  }
  assert.equal(tp, 26);
  assert.equal(fn, 0);
  assert.equal(fp, 5);
});

test('ruleMatches — 판단 갈림 분류 규칙과 exact 규칙의 범위를 구분한다', () => {
  const r = analyzeRevision(sc('R29'), { rules: [] });
  const g = r.alerts[0];
  const grayRule = { scope: { reasonType: 'gray', grayClass: 'grace_clause' } };
  assert.equal(ruleMatches(grayRule, g, 'R29'), true);
  assert.equal(ruleMatches(grayRule, { ...g, grayClass: 'terminology_soft' }, 'R29'), false);
  const exact = { scope: { exact: true, scenarioId: 'R29', citeId: 'Q1', reasonType: 'gray', grayClass: 'grace_clause', quoteSq: '' } };
  assert.equal(ruleMatches(exact, g, 'R29'), true);
  assert.equal(ruleMatches(exact, g, 'R30'), false);
});
