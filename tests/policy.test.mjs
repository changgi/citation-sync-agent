import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildRuleCandidate, validateCandidate, learnFromEpisodes, nextRuleId } from '../engine/policy.js';
import { analyzeRevision, ruleMatches } from '../engine/triage.js';
import { SCENARIOS, LEARNING_EPISODES } from '../data/scenarios.js';
import { evaluate, predictionsFromResult } from '../engine/evaluate.js';

const sc = (id) => SCENARIOS.find((s) => s.id === id);
const fpOf = (rules) => SCENARIOS.reduce((a, s) => a + evaluate(predictionsFromResult(analyzeRevision(s, { rules })), s.mustFix).fp, 0);
const fnOf = (rules) => SCENARIOS.reduce((a, s) => a + evaluate(predictionsFromResult(analyzeRevision(s, { rules })), s.mustFix).fn, 0);

test('nextRuleId — 기존 번호 다음으로', () => {
  assert.equal(nextRuleId([]), 'R-1');
  assert.equal(nextRuleId([{ id: 'R-1' }, { id: 'R-3' }]), 'R-4');
});

test('buildRuleCandidate — grace_ok 는 "부칙 유예 조항" 분류 전체 규칙으로', () => {
  const res = analyzeRevision(sc('R29'), { rules: [] });
  const f = res.alerts.find((x) => x.citeId === 'Q1');
  const rule = buildRuleCandidate(f, 'grace_ok', '시행 전 유예 조항은 알리지 않음', 'R29', []);
  assert.equal(rule.scope.reasonType, 'gray');
  assert.equal(rule.scope.grayClass, 'grace_clause');
  assert.equal(rule.scope.exact, undefined);
  assert.equal(rule.effect, 'quiet');
  assert.equal(rule.status, 'pending');
  assert.equal(rule.fromFinding.citeId, 'Q1');
});

test('buildRuleCandidate — terminology_ok 는 "단순 용어 순화" 분류 규칙으로', () => {
  const res = analyzeRevision(sc('R31'), { rules: [] });
  const f = res.alerts.find((x) => x.citeId === 'Q1');
  const rule = buildRuleCandidate(f, 'terminology_ok', '', 'R31', []);
  assert.equal(rule.scope.grayClass, 'terminology_soft');
});

test('buildRuleCandidate — consolidation_ok 는 "조문 통폐합" 분류 규칙으로', () => {
  const res = analyzeRevision(sc('R32'), { rules: [] });
  const f = res.alerts.find((x) => x.citeId === 'Q1');
  const rule = buildRuleCandidate(f, 'consolidation_ok', '', 'R32', []);
  assert.equal(rule.scope.grayClass, 'consolidation');
});

test('buildRuleCandidate — historical_ok 는 "참고용 연혁 각주" 분류 규칙으로', () => {
  const res = analyzeRevision(sc('R21'), { rules: [] });
  const f = res.alerts.find((x) => x.citeId === 'Q3');
  const rule = buildRuleCandidate(f, 'historical_ok', '', 'R21', []);
  assert.equal(rule.scope.reasonType, 'gray');
  assert.equal(rule.scope.grayClass, 'historical_footnote');
});

test('buildRuleCandidate — this_only 는 그 시나리오·그 인용 한 건에만 (quoteSq 포함)', () => {
  const res = analyzeRevision(sc('R21'), { rules: [] });
  const q1 = res.alerts.find((x) => x.citeId === 'Q1');
  const q2 = res.alerts.find((x) => x.citeId === 'Q2');
  const rule = buildRuleCandidate(q1, 'this_only', '', 'R21', []);
  assert.equal(rule.scope.exact, true);
  assert.equal(rule.scope.scenarioId, 'R21');
  assert.equal(rule.scope.citeId, 'Q1');
  assert.ok(rule.scope.quoteSq.length > 0);
  assert.equal(ruleMatches(rule, q1, 'R21'), true);
  assert.equal(ruleMatches(rule, q2, 'R21'), false);
  assert.equal(ruleMatches(rule, { ...q1, citeId: 'Q1' }, 'R22'), false);
});

test('validateCandidate — grace_ok: 오탐 2건 감소(R29·R30), 미탐 0건 → 통과', () => {
  const res = analyzeRevision(sc('R29'), { rules: [] });
  const f = res.alerts.find((x) => x.citeId === 'Q1');
  const rule = buildRuleCandidate(f, 'grace_ok', '', 'R29', []);
  const before = fpOf([]);
  assert.equal(before, 5);
  const v = validateCandidate(rule, SCENARIOS, []);
  assert.equal(v.passed, true);
  assert.equal(v.fpBefore, before);
  assert.equal(v.fpAfter, before - 2);
  assert.equal(v.misses, 0);
  assert.equal(v.fpReduced, 2);
  assert.equal(v.cases, 32);
  assert.equal(v.fpFixed.length, 2);
  assert.match(v.reason, /미탐 0건/);
});

test('validateCandidate — terminology_ok 는 오탐을 3→2 로 줄인다(R31)', () => {
  const f1 = analyzeRevision(sc('R29'), { rules: [] }).alerts.find((x) => x.citeId === 'Q1');
  const r1 = buildRuleCandidate(f1, 'grace_ok', '', 'R29', []);
  r1.status = 'active';
  const f2 = analyzeRevision(sc('R31'), { rules: [r1] }).alerts.find((x) => x.citeId === 'Q1');
  const r2 = buildRuleCandidate(f2, 'terminology_ok', '', 'R31', [r1]);
  const v2 = validateCandidate(r2, SCENARIOS, [r1]);
  assert.equal(v2.passed, true);
  assert.equal(v2.fpBefore, 3);
  assert.equal(v2.fpAfter, 2);
  assert.equal(v2.misses, 0);
});

test('validateCandidate — consolidation_ok 는 오탐을 2→1 로 줄인다(R32)', () => {
  const r1 = buildRuleCandidate(analyzeRevision(sc('R29'), { rules: [] }).alerts.find((x) => x.citeId === 'Q1'), 'grace_ok', '', 'R29', []);
  r1.status = 'active';
  const r2 = buildRuleCandidate(analyzeRevision(sc('R31'), { rules: [r1] }).alerts.find((x) => x.citeId === 'Q1'), 'terminology_ok', '', 'R31', [r1]);
  r2.status = 'active';
  const f3 = analyzeRevision(sc('R32'), { rules: [r1, r2] }).alerts.find((x) => x.citeId === 'Q1');
  const r3 = buildRuleCandidate(f3, 'consolidation_ok', '', 'R32', [r1, r2]);
  const v3 = validateCandidate(r3, SCENARIOS, [r1, r2]);
  assert.equal(v3.passed, true);
  assert.equal(v3.fpBefore, 2);
  assert.equal(v3.fpAfter, 1);
  assert.equal(v3.misses, 0);
});

test('validateCandidate — R13 Q1 을 넘기려는 거절은 미탐 1건으로 차단된다', () => {
  const r1 = buildRuleCandidate(analyzeRevision(sc('R29'), { rules: [] }).alerts.find((x) => x.citeId === 'Q1'), 'grace_ok', '', 'R29', []);
  r1.status = 'active';
  const r2 = buildRuleCandidate(analyzeRevision(sc('R31'), { rules: [r1] }).alerts.find((x) => x.citeId === 'Q1'), 'terminology_ok', '', 'R31', [r1]);
  r2.status = 'active';
  const r3 = buildRuleCandidate(analyzeRevision(sc('R32'), { rules: [r1, r2] }).alerts.find((x) => x.citeId === 'Q1'), 'consolidation_ok', '', 'R32', [r1, r2]);
  r3.status = 'active';
  const f4 = analyzeRevision(sc('R13'), { rules: [r1, r2, r3] }).alerts.find((x) => x.citeId === 'Q1');
  assert.ok(f4, 'R13 Q1 은 실제로 바뀐 인용이라 알림이어야 한다');
  const r4 = buildRuleCandidate(f4, 'this_only', '', 'R13', [r1, r2, r3]);
  const v4 = validateCandidate(r4, SCENARIOS, [r1, r2, r3]);
  assert.equal(v4.passed, false);
  assert.equal(v4.misses, 1);
  assert.equal(v4.missList[0].scenarioId, 'R13');
  assert.equal(v4.missList[0].cite, 'Q1');
  assert.match(v4.reason, /미탐 1건/);
});

test('learnFromEpisodes — 스크립트 에피소드 4건: 3건 활성(R-1·R-2·R-3) · 1건 차단(R-4)', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  assert.equal(learned.activeRules.length, 3);
  assert.deepEqual(learned.activeRules.map((r) => r.id), ['R-1', 'R-2', 'R-3']);
  assert.deepEqual(learned.activeRules.map((r) => r.scope.grayClass), ['grace_clause', 'terminology_soft', 'consolidation']);
  assert.equal(learned.log.length, 4);
  assert.deepEqual(learned.log.map((l) => l.accepted), [true, true, true, false]);
  assert.equal(learned.log[3].rule.id, 'R-4');
  assert.equal(learned.log[3].rule.status, 'blocked');
  assert.equal(learned.log[3].rule.scope.exact, true);
  assert.equal(learned.log[3].validation.misses, 1);
});

test('학습 규칙 후 — 전체 오탐 5→1, 미탐 0 유지', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  assert.equal(fpOf(learned.activeRules), 1);
  assert.equal(fnOf(learned.activeRules), 0);
  const remaining = SCENARIOS.flatMap((s) => evaluate(predictionsFromResult(analyzeRevision(s, { rules: learned.activeRules })), s.mustFix).falsePositives);
  assert.equal(remaining.length, 1);
  assert.equal(remaining[0].grayClass, 'historical_footnote');
});

test('차단된 규칙은 판단에 쓰지 않는다 — activeRules 에 없으면 R13 Q1 은 그대로 알림', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  const r = analyzeRevision(sc('R13'), { rules: learned.activeRules });
  const f = r.findings.find((x) => x.citeId === 'Q1');
  assert.equal(f.disposition, 'alert');
  const blockedRule = learned.log[3].rule;
  const r2 = analyzeRevision(sc('R13'), { rules: [...learned.activeRules, blockedRule] });
  assert.equal(r2.findings.find((x) => x.citeId === 'Q1').disposition, 'alert', 'blocked 상태 규칙은 applyPolicy 가 걸러 낸다');
});
