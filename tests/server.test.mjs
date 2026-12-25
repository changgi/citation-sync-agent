import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8899;
const BASE = `http://127.0.0.1:${PORT}`;
let child;

async function waitUp() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE + '/api/health');
      if (r.ok) return;
    } catch { /* 아직 안 떴음 */ }
    await sleep(100);
  }
  throw new Error('server did not start');
}
const post = async (path, body) => {
  const r = await fetch(BASE + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}) });
  return { status: r.status, body: await r.json() };
};

before(async () => {
  child = spawn(process.execPath, [join(ROOT, 'server', 'server.mjs')], { env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' }, stdio: 'ignore' });
  await waitUp();
  await post('/api/reset');
});
after(() => { if (child) child.kill(); });

test('GET /api/health — ok·버전·시나리오 32·활성 규칙 3', async () => {
  const r = await fetch(BASE + '/api/health');
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.ok, true);
  assert.equal(j.service, 'citation-sync-agent');
  assert.equal(j.version, '1.0.0');
  assert.equal(j.scenarios, 32);
  assert.equal(j.activeRules, 3);
});

test('정적 파일 — / · /app/app.js · /app/styles.css · /reports/benchmark.js · /data/scenarios.js 200', async () => {
  for (const p of ['/', '/app/app.js', '/app/styles.css', '/reports/benchmark.js', '/data/scenarios.js']) {
    const r = await fetch(BASE + p);
    assert.equal(r.status, 200, p);
  }
  const bad = await fetch(BASE + '/..%2f..%2fpackage.json');
  assert.ok([403, 404].includes(bad.status));
});

test('GET /api/scenarios — 32개 개정 시나리오·인용·정답', async () => {
  const r = await fetch(BASE + '/api/scenarios');
  const j = await r.json();
  assert.equal(j.count, 32);
  assert.equal(j.scenarios.length, 32);
  const r21 = j.scenarios.find((s) => s.id === 'R21');
  assert.equal(r21.mustFix.length, 2);
  assert.equal(r21.citations.length, 4);
  assert.equal(r21.revision.changes.length, 2);
  const r29 = j.scenarios.find((s) => s.id === 'R29');
  assert.equal(r29.revision.changes[0].type, 'grace_clause');
});

test('POST /api/analyze — 시나리오와 ad hoc(개정+인용) 모두', async () => {
  const a = await post('/api/analyze', { scenarioId: 'R21' });
  assert.equal(a.status, 200);
  assert.equal(a.body.alerts.length, 3);
  assert.equal(a.body.trace.length, 9);

  const b = await post('/api/analyze', {
    title: '직접 입력 개정',
    doc: '데모 원고',
    revision: {
      law: '데모법', from: '2025-01-01 시행', to: '2026-07-01 시행', status: 'enacted', amend: '법률 제1호', summary: '데모',
      notice: ['[개정] 제10조의 보존기간을 5년에서 3년으로 단축한다.'],
      changes: [{ id: 'CH-1', type: 'value_changed', article: '제10조', old: '5년', new: '3년', detail: '5년 → 3년', fix: '5년을 3년으로', verify: '검색' }],
    },
    citations: [{ id: 'Q1', file: 'demo.md', line: 7, article: '제10조', quote: '5년', text: '제10조에 따라 보존기간은 5년이다.', fixed: '제10조에 따라 보존기간은 3년이다.', kind: 'body' }],
  });
  assert.equal(b.status, 200);
  assert.equal(b.body.alerts.length, 1);
  assert.equal(b.body.alerts[0].reasonType, 'value_changed');
  assert.equal(b.body.alerts[0].patch.after, '제10조에 따라 보존기간은 3년이다.');
});

test('POST /api/compare — 에이전트와 Baseline 점수를 함께 돌려준다', async () => {
  const r = await post('/api/compare', { scenarioId: 'R21' });
  assert.equal(r.status, 200);
  assert.equal(r.body.agent.score.tp, 2);
  assert.equal(r.body.agent.score.fp, 1);
  assert.equal(r.body.baseline.score.tp, 1);
  assert.equal(r.body.baseline.score.fn, 1);
});

test('POST /api/decide approve — 수정안을 반영 목록에 담는다(자동 덮어쓰기 없음)', async () => {
  const a = await post('/api/analyze', { scenarioId: 'R21' });
  const f = a.body.alerts.find((x) => x.reasonType === 'value_changed');
  const r = await post('/api/decide', { scenarioId: 'R21', findingId: f.id, decision: 'approve' });
  assert.equal(r.status, 200);
  assert.equal(r.body.decision, 'approve');
  assert.match(r.body.message, /자동 덮어쓰기 없음/);
});

test('POST /api/decide reject — R21 연혁 각주(history_ok → R-5 활성), R13 Q1(this_only → R-6 차단)', async () => {
  await post('/api/reset');
  const a = await post('/api/analyze', { scenarioId: 'R21' });
  const gray = a.body.alerts.find((x) => x.grayClass === 'historical_footnote');
  const r1 = await post('/api/decide', { scenarioId: 'R21', findingId: gray.id, decision: 'reject', reasonCode: 'historical_ok' });
  assert.equal(r1.status, 200);
  assert.equal(r1.body.rule.id, 'R-5');
  assert.equal(r1.body.rule.status, 'active');
  assert.equal(r1.body.validation.passed, true);
  assert.equal(r1.body.validation.fpBefore, 1);
  assert.equal(r1.body.validation.fpAfter, 0);
  assert.equal(r1.body.validation.misses, 0);

  const b = await post('/api/analyze', { scenarioId: 'R13' });
  const f = b.body.alerts.find((x) => x.citeId === 'Q1');
  const r2 = await post('/api/decide', { scenarioId: 'R13', findingId: f.id, decision: 'reject', reasonCode: 'this_only' });
  assert.equal(r2.status, 200);
  assert.equal(r2.body.rule.id, 'R-6');
  assert.equal(r2.body.rule.status, 'blocked');
  assert.equal(r2.body.validation.passed, false);
  assert.equal(r2.body.validation.misses, 1);
  assert.match(r2.body.message, /차단/);
});

test('GET /api/rules — 활성·차단·결정 기록', async () => {
  const r = await fetch(BASE + '/api/rules');
  const j = await r.json();
  assert.equal(j.active.length, 4);
  assert.equal(j.blocked.length, 2);
  assert.ok(j.decisions.length >= 2);
});

test('POST /api/analyze 잘못된 입력 — 404·400', async () => {
  const a = await post('/api/analyze', { scenarioId: 'NOPE' });
  assert.equal(a.status, 404);
  const b = await post('/api/analyze', {});
  assert.equal(b.status, 400);
});

test('POST /api/reset — 학습 초기 상태로 복귀(활성 3 · 차단 1)', async () => {
  const r = await post('/api/reset');
  assert.equal(r.status, 200);
  assert.equal(r.body.activeRules, 3);
  assert.equal(r.body.blocked, 1);
  const h = await fetch(BASE + '/api/health');
  assert.equal((await h.json()).activeRules, 3);
});

test('GET /api/benchmark — reports/benchmark.json 을 그대로 준다', async () => {
  const r = await fetch(BASE + '/api/benchmark');
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.corpus.scenarios, 32);
  assert.equal(j.systems.agentLearned.f1, 0.981);
});
