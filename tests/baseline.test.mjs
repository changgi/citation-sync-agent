import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baselineAnalyze, baselineAmendLines } from '../engine/baseline.js';
import { SCENARIOS } from '../data/scenarios.js';
import { evaluate, predictionsFromBaseline } from '../engine/evaluate.js';

const sc = (id) => SCENARIOS.find((s) => s.id === id);

test('baselineAmendLines — 개정 알림 줄([개정]·[이동]·[정비]·[예고] 등)만 고른다', () => {
  const lines = baselineAmendLines(sc('R21').revision);
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith('[개정]'));
  assert.ok(lines.some((l) => l.startsWith('[이동]')));
  const r29 = baselineAmendLines(sc('R29').revision);
  assert.equal(r29.length, 1); // [부칙] 줄은 개정 알림이 아니므로 뺀다
});

test('R01 — 개정 알림에 조문 번호가 없으면 Baseline 은 정답 인용을 놓친다', () => {
  const b = baselineAnalyze(sc('R01'));
  assert.equal(b.amendLines, 3);
  assert.equal(b.flags.length, 0);
  const ev = evaluate(predictionsFromBaseline(b), sc('R01').mustFix);
  assert.equal(ev.fn, 1);
  assert.equal(ev.tp, 0);
});

test('R03 — 개정 알림에 조문 번호가 보이면 정답과 각주·이미 갱신 인용까지 함께 올린다', () => {
  const b = baselineAnalyze(sc('R03'));
  const ids = b.flags.map((f) => f.citeId).sort();
  assert.deepEqual(ids, ['Q1', 'Q3', 'Q4']);
  const ev = evaluate(predictionsFromBaseline(b), sc('R03').mustFix);
  assert.equal(ev.tp, 1);
  assert.equal(ev.fp, 2);
});

test('R07 — 새 기준(25년)만 적은 알림은 이미 갱신한 인용만 올리고 옛 값 인용은 놓친다', () => {
  const b = baselineAnalyze(sc('R07'));
  assert.deepEqual(b.flags.map((f) => f.citeId), ['Q4']);
  const ev = evaluate(predictionsFromBaseline(b), sc('R07').mustFix);
  assert.equal(ev.tp, 0);
  assert.equal(ev.fn, 1);
  assert.equal(ev.fp, 1);
});

test('R21 복합 — 알림에 조문 번호가 있는 수치 변경은 잡고, 이동 조문은 놓친다', () => {
  const b = baselineAnalyze(sc('R21'));
  assert.deepEqual(b.flags.map((f) => f.citeId).sort(), ['Q1', 'Q4']);
  const ev = evaluate(predictionsFromBaseline(b), sc('R21').mustFix);
  assert.equal(ev.tp, 1);
  assert.equal(ev.fn, 1);
  assert.equal(ev.fp, 1);
});

test('R24 정비 개정 — 오탈자·띄어쓰기 정비 알림에도 인용 4건을 모두 오탐으로 올린다', () => {
  const b = baselineAnalyze(sc('R24'));
  assert.equal(b.flags.length, 4);
  const ev = evaluate(predictionsFromBaseline(b), sc('R24').mustFix);
  assert.equal(ev.tp, 0);
  assert.equal(ev.fp, 4);
});

test('R27 이미 최신 반영 — 새 기준이 알림에 보이면 이미 갱신된 인용 4건을 오탐으로 올린다', () => {
  const b = baselineAnalyze(sc('R27'));
  assert.equal(b.flags.length, 4);
  const ev = evaluate(predictionsFromBaseline(b), sc('R27').mustFix);
  assert.equal(ev.fp, 4);
});

test('R29 부칙 유예 조항 — 판단 갈림 인용과 각주·메모까지 의심으로 올린다', () => {
  const b = baselineAnalyze(sc('R29'));
  assert.deepEqual(b.flags.map((f) => f.citeId).sort(), ['Q1', 'Q3', 'Q4']);
});

test('R25 입법예고 초안 — 시행 전 초안 알림에도 인용을 의심으로 올린다(오탐)', () => {
  const b = baselineAnalyze(sc('R25'));
  assert.ok(b.flags.length >= 2);
  const ev = evaluate(predictionsFromBaseline(b), sc('R25').mustFix);
  assert.equal(ev.tp, 0);
  assert.ok(ev.fp >= 2);
});

test('Baseline 지연은 숫자로 재고 0 이상이다', () => {
  const b = baselineAnalyze(sc('R21'));
  assert.equal(typeof b.latencyMs, 'number');
  assert.ok(b.latencyMs >= 0);
});

test('전체 코퍼스 — Baseline 은 TP 17 · FP 60 · FN 9 (정밀도 0.221 · 재현율 0.654)', () => {
  let tp = 0, fp = 0, fn = 0;
  for (const s of SCENARIOS) {
    const ev = evaluate(predictionsFromBaseline(baselineAnalyze(s)), s.mustFix);
    tp += ev.tp; fp += ev.fp; fn += ev.fn;
  }
  assert.equal(tp, 17);
  assert.equal(fp, 60);
  assert.equal(fn, 9);
  const precision = tp / (tp + fp);
  const recall = tp / (tp + fn);
  assert.equal(Math.round(precision * 1000) / 1000, 0.221);
  assert.equal(Math.round(recall * 1000) / 1000, 0.654);
});
