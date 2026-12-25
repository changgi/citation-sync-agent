// 리버전 — 인용 법령·논문 개정 대조 에이전트 핵심 (브라우저·Node 공용, 의존성 0)
// 법령 개정 1건(개정 알림 + 개정 항목)과 내 원고·매뉴얼의 인용 구간 4건을 받아
// ① 실제로 내용이 달라진 인용(조문 이동·번호 변경 · 조문 내용·요건 변경 · 수치·금액 · 기한·기간 · 주체·기관 · 조문 삭제)
// ② 조용히 통과시킬 인용(오탈자·부호 정비 · 인용하지 않은 다른 조문 · 시행 전 예고 초안 · 이미 최신 반영 · 각주·참고문헌 단순 표기 · 인용한 부분은 개정 대상 아님 · 편집 메모)
// ③ 판단이 갈리는 인용(시행 전 유예 조항 · 단순 용어 순화 · 참고용 연혁 각주 · 해석·적용 범위 미묘 · 조문 통폐합)
// 을 가르고, 상태 머신 파이프라인의 판단 과정을 trace 로 남긴다.
// 알림에는 근거 원문과 최소 수정안(전/후 Diff)·검증 방법을 붙이지만, 반영은 사람 승인(HITL) 뒤에만 한다.
// 자동 원고 덮어쓰기·출판은 하지 않는다.

import { nfc, squeeze, articleEq, loc, clip } from './text.js';
import {
  REASON_LABELS, QUIET_LABELS, GRAY_LABELS, GRAY_REASONS, QUIET_REASONS,
} from './lexicon.js';

export const VERSION = '1.0.0';

const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
const round = (x) => Math.round(x * 100) / 100;

// ───────────────────────────── 상태 머신 ─────────────────────────────
// 인용 하나가 거치는 상태 전이. 파이프라인은 이 표에 있는 전이만 허용한다.

export const STATE_MACHINE = {
  initial: 'ingested',
  states: ['ingested', 'normalized', 'parsed', 'matched', 'signalized', 'scored', 'triaged', 'policy_checked', 'alert_pending', 'closed', 'approved', 'rejected'],
  transitions: {
    ingested: ['normalized'],
    normalized: ['parsed'],
    parsed: ['matched'],
    matched: ['signalized'],
    signalized: ['scored'],
    scored: ['triaged'],
    triaged: ['policy_checked'],
    policy_checked: ['alert_pending', 'closed'],
    alert_pending: ['approved', 'rejected'],
    closed: [],
    approved: [],
    rejected: [],
  },
};

function walkStates(steps) {
  let cur = STATE_MACHINE.initial;
  const path = [cur];
  for (const next of steps) {
    const allowed = STATE_MACHINE.transitions[cur] || [];
    if (!allowed.includes(next)) throw new Error(`invalid state transition ${cur} → ${next}`);
    cur = next;
    path.push(cur);
  }
  return path;
}

// ───────────────────────────── 런북 규칙표 ─────────────────────────────

export const RUNBOOK = [
  { id: 'Q1', kind: 'quiet', quietClass: 'typo_fix', name: '오탈자·띄어쓰기·부호 정비', when: '개정이 오탈자·띄어쓰기·문장부호 정비뿐이고 인용 내용에는 변화가 없음' },
  { id: 'Q2', kind: 'quiet', quietClass: 'unquoted_article', name: '인용하지 않은 다른 조문 개정', when: '개정은 있지만 이 인용이 참조하는 조문은 개정 대상이 아님' },
  { id: 'Q3', kind: 'quiet', quietClass: 'proposed_only', name: '시행 전 예고만 된 미확정 초안', when: '개정이 아직 시행 전 입법예고·확정 전 초안 단계' },
  { id: 'Q4', kind: 'quiet', quietClass: 'already_updated', name: '이미 최신 문구가 반영된 인용', when: '원고가 이미 개정 후 문구·조문 번호를 쓰고 있음' },
  { id: 'Q5', kind: 'quiet', quietClass: 'footnote_style', name: '각주·참고문헌 단순 표기', when: '각주·참고문헌에 단순히 표기한 인용(연혁 각주는 G1)' },
  { id: 'Q6', kind: 'quiet', quietClass: 'not_affected_scope', name: '인용한 부분은 개정 대상 아님', when: '같은 조문이지만 인용이 쓰는 문구·수치가 바뀐 부분과 겹치지 않음' },
  { id: 'Q7', kind: 'quiet', quietClass: 'editorial_memo', name: '편집 메모·교정 주석 속 인용', when: '원고 본문이 아니라 편집 메모·교정 주석에만 있는 인용' },
  { id: 'W1', kind: 'alert', reasonType: 'article_moved', name: '조문 이동·번호 변경', when: '인용한 조문이 다른 번호·위치로 이동' },
  { id: 'W2', kind: 'alert', reasonType: 'article_changed', name: '조문 내용·요건 변경', when: '인용한 조문의 규정 문구·요건이 바뀜' },
  { id: 'W3', kind: 'alert', reasonType: 'value_changed', name: '수치·금액 변경', when: '인용한 수치·금액·기준이 바뀜' },
  { id: 'W4', kind: 'alert', reasonType: 'period_changed', name: '기한·기간 변경', when: '인용한 기한·기간이 바뀜' },
  { id: 'W5', kind: 'alert', reasonType: 'authority_changed', name: '주체·기관 변경', when: '인용한 주체·기관·직위가 바뀜' },
  { id: 'W6', kind: 'alert', reasonType: 'repealed', name: '조문 삭제', when: '인용한 조문이 폐지·삭제됨' },
  { id: 'G1', kind: 'gray', reasonType: 'gray', name: '판단 갈림', when: '유예 조항·단순 용어 순화·연혁 각주·해석 범위 미묘·조문 통폐합 — 사람이 정함' },
];

const ALERT_RUNBOOK = {
  article_moved: 'W1', article_changed: 'W2', value_changed: 'W3', period_changed: 'W4', authority_changed: 'W5', repealed: 'W6',
};

const ALERT_HIGH = new Set(['article_moved', 'article_changed', 'value_changed', 'period_changed', 'repealed']);
const BREAKING_TYPES = new Set(['article_moved', 'article_changed', 'value_changed', 'period_changed', 'authority_changed', 'repealed']);

// ───────────────────────────── 정규화 ─────────────────────────────

export function normalizeCitation(ci, i) {
  return {
    id: ci.id || `Q${i + 1}`,
    file: nfc(ci.file || ''),
    line: ci.line == null ? null : Number(ci.line),
    article: nfc(ci.article || ''),
    quote: nfc(ci.quote || ''),
    quoteType: ci.quoteType || 'text',
    kind: ci.kind || 'body',
    text: nfc(ci.text || ''),
    fixed: nfc(ci.fixed || ''),
    note: nfc(ci.note || ''),
    alreadyUpdated: ci.alreadyUpdated === true,
    historical: ci.historical === true,
  };
}

export function normalizeChange(ch, i) {
  return {
    id: ch.id || `CH-${i + 1}`,
    type: ch.type || 'article_changed',
    article: nfc(ch.article || ''),
    oldArticle: nfc(ch.oldArticle || ''),
    newArticle: nfc(ch.newArticle || ''),
    old: nfc(ch.old || ''),
    new: nfc(ch.new || ''),
    oldText: nfc(ch.oldText || ''),
    newText: nfc(ch.newText || ''),
    detail: nfc(ch.detail || ''),
    fix: nfc(ch.fix || ''),
    verify: nfc(ch.verify || ''),
    effective: nfc(ch.effective || ''),
    graceUntil: nfc(ch.graceUntil || ''),
    status: ch.status || 'enacted',
  };
}

// ───────────────────────────── 신호 추출 ─────────────────────────────
// 개정 항목과 인용 구간을 조문 경로로 맞대고, 인용한 문구·수치·조문 번호를 구조로 비교한다.

export function deriveSignals(sc, citation) {
  const rev = (sc && sc.revision) || {};
  const changes = Array.isArray(rev.changes) ? rev.changes : [];
  const substantive = changes.filter((ch) => ch.type !== 'typo_fix');
  const matchedChange = changes.find((ch) =>
    (ch.article && articleEq(ch.article, citation.article))
    || (ch.oldArticle && articleEq(ch.oldArticle, citation.article))
    || (ch.newArticle && articleEq(ch.newArticle, citation.article))) || null;

  const q = squeeze(citation.quote || '');
  let quoteMatch = 'none';
  if (matchedChange) {
    if (q && squeeze(matchedChange.old || '') === q) quoteMatch = 'old';
    else if (q && squeeze(matchedChange.new || '') === q) quoteMatch = 'new';
    else quoteMatch = 'other';
  }
  const citesOldArticle = !!(matchedChange && matchedChange.oldArticle && articleEq(matchedChange.oldArticle, citation.article)
    && !articleEq(matchedChange.article || matchedChange.newArticle || '', citation.article));
  const breakingMatch = !!(matchedChange && BREAKING_TYPES.has(matchedChange.type));
  const typoMatch = !!(matchedChange && matchedChange.type === 'typo_fix');
  const grayMatch = !!(matchedChange && !BREAKING_TYPES.has(matchedChange.type) && !typoMatch);

  let conflict = false;
  let conflictReason = '';
  let compatible = false;
  let compatReason = '';
  if (breakingMatch) {
    const ch = matchedChange;
    if (ch.type === 'article_moved') {
      if (citesOldArticle) { conflict = true; conflictReason = `${ch.oldArticle} 이(가) ${ch.newArticle} 로 이동했습니다`; }
      else { compatible = true; compatReason = `이미 새 조문 번호 ${ch.newArticle || ch.article} 를 인용하고 있습니다`; }
    } else if (ch.type === 'repealed') {
      conflict = true;
      conflictReason = `${ch.article} 이(가) 폐지되었습니다`;
    } else if (quoteMatch === 'old') {
      conflict = true;
      conflictReason = `인용한 "${citation.quote}" 이(가) "${ch.new}" 로 바뀌었습니다`;
    } else if (quoteMatch === 'new') {
      compatible = true;
      compatReason = `이미 개정 후 문구 "${ch.new}" 를 쓰고 있습니다`;
    } else if (quoteMatch === 'other') {
      compatible = true;
      compatReason = `같은 조문이지만 인용한 "${citation.quote}" 부분은 개정 대상이 아닙니다`;
    }
  }

  return {
    matchedChange, breakingMatch, typoMatch, grayMatch,
    hasBreaking: substantive.length > 0,
    hasAnyChange: changes.length > 0,
    quoteMatch, citesOldArticle, conflict, compatible, conflictReason, compatReason,
  };
}

// ───────────────────────────── 인용 분류 ─────────────────────────────

/**
 * 인용 하나를 런북(Q1..Q7 → W1..W6 → G1)에 태워 disposition·분류·설명을 정한다.
 * @returns {{disposition:'quiet'|'alert', reasonType:string|null, quietClass:string|null, grayClass:string|null, runbookId:string, confidence:string|null, detail:string, title:string}}
 */
export function classifyCitation(sc, citation, index, sig) {
  const s = sig || deriveSignals(sc, citation, index);
  const ch = s.matchedChange;
  const rev = sc.revision || {};

  const A = (reasonType, runbookId, detail, title) => ({
    disposition: 'alert', reasonType, quietClass: null, grayClass: null, runbookId, confidence: 'high', detail, title: title || citation.article,
  });
  const G = (grayClass, detail) => ({
    disposition: 'alert', reasonType: 'gray', quietClass: null, grayClass, runbookId: 'G1', confidence: 'low', detail,
    title: `${citation.article} — ${GRAY_LABELS[grayClass] || grayClass}`,
  });
  const Q = (quietClass, runbookId, detail) => ({
    disposition: 'quiet', reasonType: null, quietClass, grayClass: null, runbookId, confidence: null, detail, title: citation.article,
  });

  // 1) 편집 메모·교정 주석 속 인용
  if (citation.kind === 'memo') {
    return Q('editorial_memo', 'Q7', `편집 메모·교정 주석 속 인용입니다 — 원고 본문이 아니어서 고치지 않습니다`);
  }

  // 2) 시행 전 예고만 된 미확정 초안
  if (rev.status === 'proposed') {
    return Q('proposed_only', 'Q3', `「${rev.law || '법령'}」 개정은 아직 시행 전 입법예고 초안입니다 — 확정 전에는 원고를 고치지 않습니다`);
  }

  // 3) 각주·참고문헌 단순 표기 (연혁 각주는 판단 갈림)
  if (citation.kind === 'footnote' || citation.kind === 'bibliography') {
    if (citation.kind === 'footnote' && citation.historical && s.breakingMatch) {
      return G('historical_footnote', `연혁을 밝히는 참고용 각주입니다 — 현행 조문으로 갱신할지 연혁 표기를 유지할지 사람이 정합니다 (${ch.oldArticle || ch.article})`);
    }
    return Q('footnote_style', 'Q5', `각주·참고문헌의 단순 표기입니다 — 본문 인용이 아니라 개정을 따라 고치지 않습니다`);
  }

  // 4) 개정 대상 조문이 인용에 없음
  if (!ch) {
    if (!s.hasBreaking) {
      return Q('typo_fix', 'Q1', `「${rev.law || '법령'}」 개정은 오탈자·띄어쓰기·부호 정비뿐입니다 — 인용 내용에는 변화가 없습니다`);
    }
    return Q('unquoted_article', 'Q2', `개정이 있지만 이 인용이 참조하는 ${citation.article} 조문은 개정 대상이 아닙니다`);
  }

  // 5) 오탈자·부호 정비뿐인 조문
  if (ch.type === 'typo_fix') {
    return Q('typo_fix', 'Q1', `${ch.article} 조문은 오탈자·띄어쓰기·문장부호만 정비되었습니다 — 인용 문구의 뜻은 그대로입니다`);
  }

  // 6) 이미 최신 문구·조문 번호가 반영된 인용
  if (ch.type === 'article_moved') {
    if (citation.alreadyUpdated || !s.citesOldArticle) {
      return Q('already_updated', 'Q4', `이미 개정 후 조문 번호 ${ch.newArticle || ch.new || ch.article} 를 쓰고 있습니다`);
    }
  } else if (citation.alreadyUpdated || s.quoteMatch === 'new') {
    return Q('already_updated', 'Q4', `이미 개정 후 문구 "${ch.new || ch.newArticle}" 가 반영되어 있습니다`);
  }

  // 7) 판단 갈림 (런북 밖 — 사람에게)
  if (ch.type === 'grace_clause') {
    return G('grace_clause', `부칙 경과조치로 ${ch.graceUntil || '유예 기간 종료일'}까지 종전 기준을 적용하는 유예 조항입니다 — 지금 고칠지 유예 종료 후 고칠지 사람이 정합니다`);
  }
  if (ch.type === 'terminology') {
    return G('terminology_soft', `단순 용어 순화("${ch.old}" → "${ch.new}")입니다 — 규범 내용은 같지만 인용 표기를 바꿀지 사람이 정합니다`);
  }
  if (ch.type === 'consolidation') {
    return G('consolidation', `${ch.oldArticle || ch.article} 이(가) ${ch.article} 로 통폐합되었습니다 — 어느 항·호로 옮길지 사람이 확인합니다`);
  }
  if (ch.type === 'scope_ambiguous') {
    return G('scope_ambiguous', `개정 취지는 비슷하지만 해석·적용 범위가 미묘합니다 — 사람이 확인합니다`);
  }

  // 8) 실제로 달라진 인용 — 알림
  const reasonType = ch.type;
  const runbookId = ALERT_RUNBOOK[reasonType] || 'W2';
  const where = loc(citation.file, citation.line);
  if (reasonType === 'repealed') {
    return A(reasonType, runbookId,
      `${where} 인용이 가리키는 ${ch.article} 이(가) 폐지되었습니다 — ${ch.detail}`,
      `${citation.article} — 조문 삭제 (${citation.file}:${citation.line})`);
  }
  if (reasonType === 'article_moved') {
    return A(reasonType, runbookId,
      `${where} 인용의 ${ch.oldArticle} 이(가) ${ch.newArticle} 로 이동했습니다 — ${ch.detail}`,
      `${citation.article} — 조문 이동·번호 변경 (${citation.file}:${citation.line})`);
  }
  if (s.quoteMatch === 'old') {
    return A(reasonType, runbookId,
      `${where} 인용의 "${citation.quote}" 이(가) 개정으로 "${ch.new}" 로 바뀌었습니다 — ${ch.detail}`,
      `${citation.article} — ${REASON_LABELS[reasonType] || reasonType} (${citation.file}:${citation.line})`);
  }
  // 같은 조문이지만 인용한 부분이 개정 대상과 겹치지 않음
  return Q('not_affected_scope', 'Q6', `같은 조문이지만 이 인용이 쓰는 "${citation.quote}" 부분은 개정 대상이 아닙니다`);
}

export function priorityOf(sc, citation, sig, cls) {
  const reasons = [];
  let level = 'low';
  if (cls.disposition === 'alert' && cls.reasonType !== 'gray') {
    level = ALERT_HIGH.has(cls.reasonType) ? 'high' : 'medium';
    reasons.push(`${REASON_LABELS[cls.reasonType] || cls.reasonType} — ${cls.confidence === 'high' ? '인용 갱신 필요' : '확인 필요'}`);
  } else if (cls.reasonType === 'gray') {
    reasons.push(GRAY_LABELS[cls.grayClass] || cls.grayClass);
  } else {
    reasons.push(QUIET_LABELS[cls.quietClass] || cls.quietClass);
  }
  return { level, reasons };
}

// ───────────────────────────── 최소 수정안 제안 ─────────────────────────────

/** 승인하면 손으로 반영할 최소 수정안(전/후 Diff)과 검증 방법 — 자동 덮어쓰기는 하지 않는다 */
export function buildPatch(f, sc) {
  const ch = f.evidence.change;
  const citation = f.evidence.citation;
  if (!ch) return null;
  const after = citation.fixed || ch.fix || citation.text;
  const changed = after !== citation.text;
  return {
    file: citation.file,
    line: citation.line,
    before: citation.text,
    after,
    changed,
    note: ch.fix || ch.detail,
    verify: ch.verify || '원고 내 같은 인용 일괄 검색 · 출처 갱신',
    tentative: f.reasonType === 'gray',
  };
}

// ───────────────────────────── 규칙 매칭 ─────────────────────────────

export function ruleMatches(rule, finding, scenarioId) {
  const s = rule.scope || {};
  if (s.scenarioId && s.scenarioId !== scenarioId) return false;
  if (s.reasonType && s.reasonType !== finding.reasonType) return false;
  if (s.grayClass && s.grayClass !== (finding.grayClass || null)) return false;
  if (s.citeId && s.citeId !== finding.citeId) return false;
  if (s.quoteSq && squeeze(finding.quote || '') !== s.quoteSq) return false;
  return true;
}

// ───────────────────────────── 메인 ─────────────────────────────

export function analyzeRevision(input, opts = {}) {
  const started = now();
  const src = input || {};
  const id = src.id || 'adhoc';
  const title = src.title || '';
  const doc = nfc(src.doc || '');
  const revisionRaw = src.revision || {};
  const rules = (opts.rules || []).filter((r) => r && r.status !== 'blocked');
  const trace = [];
  let seq = 0;
  const step = (tool, label, detail, data, ms) => {
    trace.push({ seq: ++seq, tool, label, detail, data, ms: round(ms || 0) });
  };

  // 1) 개정·원고 정규화
  const t = now();
  const revision = {
    law: nfc(revisionRaw.law || ''),
    from: nfc(revisionRaw.from || ''),
    to: nfc(revisionRaw.to || ''),
    status: revisionRaw.status === 'proposed' ? 'proposed' : 'enacted',
    amend: nfc(revisionRaw.amend || ''),
    summary: nfc(revisionRaw.summary || ''),
    notice: (Array.isArray(revisionRaw.notice) ? revisionRaw.notice : []).map(nfc),
    changes: (Array.isArray(revisionRaw.changes) ? revisionRaw.changes : []).map(normalizeChange),
  };
  const citations = (Array.isArray(src.citations) ? src.citations : []).map(normalizeCitation);
  const sc = { id, title, doc, revision, citations, mustFix: src.mustFix || [] };
  const fileCount = new Set(citations.map((c) => c.file)).size;
  {
    const byKind = {};
    citations.forEach((c) => { byKind[c.kind] = (byKind[c.kind] || 0) + 1; });
    step('normalize_revision', '개정·원고 인용 정규화',
      `「${revision.law}」 ${revision.from} → ${revision.to} (${revision.status === 'proposed' ? '입법예고 초안' : '시행'}) · ${doc || '원고'} · 인용 ${citations.length}건 / 파일 ${fileCount}개${revision.summary ? ` — ${revision.summary}` : ''}`,
      {
        law: revision.law, from: revision.from, to: revision.to, status: revision.status, amend: revision.amend, doc, summary: revision.summary,
        noticeLines: revision.notice.length, files: fileCount, byKind,
        citations: citations.map((c) => ({ id: c.id, file: c.file, line: c.line, article: c.article, quote: c.quote, kind: c.kind })),
      }, now() - t);
  }

  // 2) 개정 알림 → 개정 항목 파싱
  {
    const t2 = now();
    const byType = {};
    revision.changes.forEach((ch) => { byType[ch.type] = (byType[ch.type] || 0) + 1; });
    const editorial = revision.changes.filter((ch) => ch.type === 'typo_fix').length;
    step('parse_amendment', '개정 알림 → 개정 항목 파싱',
      `개정 알림 ${revision.notice.length}줄 → 개정 항목 ${revision.changes.length}건 (내용 변경 ${revision.changes.length - editorial} · 편집 정비 ${editorial}) — ${Object.entries(byType).map(([k, v]) => `${REASON_LABELS[k] || QUIET_LABELS[k] || GRAY_LABELS[k] || k} ${v}`).join(' · ') || '개정 항목 없음'}`,
      {
        summary: revision.summary, notice: revision.notice,
        changes: revision.changes.map((ch) => ({
          id: ch.id, type: ch.type, article: ch.article, oldArticle: ch.oldArticle, newArticle: ch.newArticle,
          old: ch.old, new: ch.new, oldText: ch.oldText, newText: ch.newText, effective: ch.effective, status: ch.status,
        })),
        byType, editorial, substantive: revision.changes.length - editorial,
      }, now() - t2);
  }

  // 3) 인용 구간 ↔ 개정 항목 조문 매칭
  const signals = citations.map((citation, i) => deriveSignals(sc, citation, i));
  {
    const t3 = now();
    const rows = citations.map((citation, i) => {
      const s = signals[i];
      const ch = s.matchedChange;
      return {
        citeId: citation.id, article: citation.article, quote: citation.quote, kind: citation.kind, where: loc(citation.file, citation.line),
        how: ch ? (s.breakingMatch ? 'breaking' : s.typoMatch ? 'typo_fix' : 'gray') : 'none',
        changeId: ch ? ch.id : null, type: ch ? ch.type : null,
      };
    });
    const c = { breaking: 0, typo_fix: 0, gray: 0, none: 0 };
    rows.forEach((r) => { c[r.how] = (c[r.how] || 0) + 1; });
    step('match_citations', '인용 구간 ↔ 개정 항목 조문 매칭',
      `인용 ${citations.length}건 중 내용 변경 조문 일치 ${c.breaking} · 편집 정비 일치 ${c.typo_fix} · 판단 갈림 유형 일치 ${c.gray} · 개정 대상 밖 ${c.none}`,
      { matches: rows }, now() - t3);
  }

  // 4) 인용별 문구·수치·기한·주체·문맥 신호 추출
  {
    const t4 = now();
    const count = (k) => signals.filter((s) => s[k]).length;
    const qm = { old: 0, new: 0, other: 0, none: 0 };
    signals.forEach((s) => { qm[s.quoteMatch] = (qm[s.quoteMatch] || 0) + 1; });
    const rows = citations.map((citation, i) => {
      const s = signals[i];
      return {
        citeId: citation.id, article: citation.article, quote: citation.quote, kind: citation.kind,
        matchedChange: s.matchedChange ? s.matchedChange.id : null,
        quoteMatch: s.quoteMatch, citesOldArticle: s.citesOldArticle,
        conflict: s.conflict, compatible: s.compatible,
        alreadyUpdated: citation.alreadyUpdated, historical: citation.historical,
        memo: citation.kind === 'memo', footnote: citation.kind === 'footnote', bibliography: citation.kind === 'bibliography',
        conflictReason: s.conflictReason || null, compatReason: s.compatReason || null,
      };
    });
    step('extract_signals', '인용 문구·문맥 신호 추출',
      `인용한 옛 문구 일치 ${qm.old} · 이미 새 문구 ${qm.new} · 무관한 부분 ${qm.other} · 해당 없음 ${qm.none} · 충돌 ${count('conflict')} · 호환 ${count('compatible')} · 각주 ${citations.filter((x) => x.kind === 'footnote').length} · 참고문헌 ${citations.filter((x) => x.kind === 'bibliography').length} · 메모 ${citations.filter((x) => x.kind === 'memo').length} · 연혁 각주 ${citations.filter((x) => x.historical).length} · 이미 반영 ${citations.filter((x) => x.alreadyUpdated).length}`,
      { signals: rows }, now() - t4);
  }

  // 5) 실제로 달라진 인용의 변경 심각도 평가
  {
    const t5 = now();
    const rows = citations.map((citation, i) => {
      const s = signals[i];
      const level = !s.matchedChange ? 'none' : s.conflict ? (ALERT_HIGH.has(s.matchedChange.type) ? 'high' : 'medium') : 'none';
      return {
        citeId: citation.id, article: citation.article, quote: citation.quote, level,
        conflict: s.conflict, changed: s.matchedChange ? s.matchedChange.type : null,
        reason: s.conflict ? s.conflictReason : (s.compatible ? s.compatReason : null),
      };
    });
    const c = { high: 0, medium: 0, none: 0 };
    rows.forEach((r) => { c[r.level] = (c[r.level] || 0) + 1; });
    step('assess_delta', '실제로 달라진 인용 심각도 평가',
      `인용 갱신 필요 ${c.high + c.medium}건 (높음 ${c.high} · 중간 ${c.medium}) · 변경 없음 ${c.none}건 — 「${revision.law}」 ${revision.from} → ${revision.to} 대조 결과`,
      { levels: c, citations: rows }, now() - t5);
  }

  // 6) 런북 매칭 → 7) Quiet vs Alert 분류
  const clsByCitation = citations.map((citation, i) => classifyCitation(sc, citation, i, signals[i]));
  const findings = [];
  let findingSeq = 0;
  {
    const t6 = now();
    const hits = [];
    citations.forEach((citation, i) => {
      const cls = clsByCitation[i];
      const s = signals[i];
      const isAlert = cls.disposition === 'alert';
      const path = walkStates(['normalized', 'parsed', 'matched', 'signalized', 'scored', 'triaged', 'policy_checked', isAlert ? 'alert_pending' : 'closed']);
      const pri = priorityOf(sc, citation, s, cls);
      const ch = s.matchedChange;
      const f = {
        id: `F-${String(++findingSeq).padStart(2, '0')}`,
        citeId: citation.id,
        file: citation.file,
        line: citation.line,
        article: citation.article,
        quoteText: citation.quote,
        kind: citation.kind,
        reasonType: isAlert ? cls.reasonType : null,
        grayClass: isAlert && cls.reasonType === 'gray' ? cls.grayClass : null,
        quietClass: isAlert ? null : cls.quietClass,
        runbookId: cls.runbookId,
        disposition: cls.disposition,
        confidence: cls.confidence,
        hitl: isAlert,
        decision: isAlert ? 'pending' : null,
        ruleId: null,
        quietReason: isAlert ? null : (QUIET_REASONS[cls.quietClass] || cls.quietClass),
        title: cls.title,
        detail: cls.detail,
        quote: `${citation.article} ${citation.quote} @ ${citation.file}:${citation.line}`,
        patch: null,
        priority: pri,
        evidence: {
          revision: { law: revision.law, from: revision.from, to: revision.to, status: revision.status, summary: revision.summary, effective: ch ? ch.effective : '' },
          change: ch ? {
            id: ch.id, type: ch.type, article: ch.article, oldArticle: ch.oldArticle, newArticle: ch.newArticle,
            old: ch.old, new: ch.new, oldText: ch.oldText, newText: ch.newText,
            detail: ch.detail, fix: ch.fix, verify: ch.verify, effective: ch.effective, graceUntil: ch.graceUntil, status: ch.status,
          } : null,
          citation: {
            id: citation.id, file: citation.file, line: citation.line, article: citation.article, quote: citation.quote,
            quoteType: citation.quoteType, kind: citation.kind, text: citation.text, fixed: citation.fixed,
            note: citation.note, alreadyUpdated: citation.alreadyUpdated, historical: citation.historical,
          },
          signals: {
            conflict: s.conflict, compatible: s.compatible, quoteMatch: s.quoteMatch, citesOldArticle: s.citesOldArticle,
            conflictReason: s.conflictReason || null, compatReason: s.compatReason || null, hasBreaking: s.hasBreaking,
          },
        },
        states: path,
        state: path[path.length - 1],
      };
      if (isAlert && ch) f.patch = buildPatch(f, sc);
      findings.push(f);
      hits.push({ citeId: citation.id, ruleId: cls.runbookId, disposition: cls.disposition, reasonType: f.reasonType, quietClass: f.quietClass, grayClass: f.grayClass });
    });
    const rc = {};
    hits.forEach((h) => { rc[h.ruleId] = (rc[h.ruleId] || 0) + 1; });
    step('match_runbook', '런북 규칙 매칭',
      `런북 ${RUNBOOK.length}종 중 ${Object.keys(rc).length}종 적중 — ${Object.entries(rc).map(([k, v]) => `${k} ${v}`).join(' · ') || '없음'}`,
      { hits, runbook: RUNBOOK.map((r) => ({ id: r.id, name: r.name, kind: r.kind })) }, now() - t6);
  }
  {
    const t7 = now();
    const alerts = findings.filter((f) => f.disposition === 'alert');
    const quies = findings.filter((f) => f.disposition === 'quiet');
    const byReason = {};
    alerts.forEach((f) => { byReason[f.reasonType] = (byReason[f.reasonType] || 0) + 1; });
    const byQuiet = {};
    quies.forEach((f) => { byQuiet[f.quietClass] = (byQuiet[f.quietClass] || 0) + 1; });
    step('classify_delta', 'Quiet vs Alert 분류',
      `알림 후보 ${alerts.length}건(높은 확신 ${alerts.filter((f) => f.confidence === 'high').length} · 판단 갈림 ${alerts.filter((f) => f.reasonType === 'gray').length}) · 조용히 통과 ${quies.length}건(${Object.entries(byQuiet).map(([k, v]) => `${QUIET_LABELS[k] || k} ${v}`).join(' · ') || '없음'})`,
      {
        alerts: alerts.map((f) => ({ id: f.id, citeId: f.citeId, article: f.article, quote: f.quoteText, reasonType: f.reasonType, grayClass: f.grayClass, runbookId: f.runbookId, where: loc(f.file, f.line) })),
        quiet: quies.map((f) => ({ id: f.id, citeId: f.citeId, article: f.article, quietClass: f.quietClass, runbookId: f.runbookId })),
        byReason, byQuiet,
      }, now() - t7);
  }

  // 8) 학습 규칙 적용
  {
    const t8 = now();
    const hits = [];
    for (const f of findings) {
      if (f.disposition !== 'alert') continue;
      for (const rule of rules) {
        if (!ruleMatches(rule, f, id)) continue;
        f.disposition = 'quiet';
        f.ruleId = rule.id;
        f.hitl = false;
        f.decision = null;
        f.confidence = null;
        f.quietReason = `학습 규칙 ${rule.id} — ${rule.reasonText}`;
        f.state = 'closed';
        f.states = walkStates(['normalized', 'parsed', 'matched', 'signalized', 'scored', 'triaged', 'policy_checked', 'closed']);
        hits.push({ findingId: f.id, citeId: f.citeId, ruleId: rule.id, reason: rule.reasonText, article: f.article });
        break;
      }
    }
    const quietN = findings.filter((f) => f.disposition === 'quiet').length;
    step('apply_policy', '학습 규칙 적용',
      `활성 규칙 ${rules.length}건 중 적용 ${hits.length}건 — 조용히 ${quietN} · 남은 알림 ${findings.length - quietN}`,
      { activeRules: rules.map((r) => ({ id: r.id, reason: r.reasonText, scope: r.scope })), hits }, now() - t8);
  }

  // 9) HITL 승인 요청 — 최소 수정안(전/후 Diff)과 검증 방법을 붙여 사람에게
  const alerts = findings.filter((f) => f.disposition === 'alert');
  const quies = findings.filter((f) => f.disposition === 'quiet');
  {
    const t9 = now();
    const gray = alerts.filter((f) => f.reasonType === 'gray').length;
    const patchable = alerts.filter((f) => f.patch && f.patch.changed).length;
    step('escalate_hitl', '사람 승인 요청(HITL)',
      alerts.length
        ? `최소 수정안 승인 요청 ${alerts.length}건 (높은 확신 ${alerts.length - gray} · 판단 갈림 ${gray} · 전/후 수정안 제시 ${patchable})`
        : '알림 없음 — 인용 그대로 두어도 되는 개정',
      {
        pending: alerts.map((f) => ({
          id: f.id, citeId: f.citeId, article: f.article, title: f.title, reasonType: f.reasonType,
          confidence: f.confidence, where: loc(f.file, f.line), patch: f.patch,
        })),
        closed: quies.map((f) => ({ id: f.id, citeId: f.citeId, quietClass: f.quietClass })),
        patchesApply: '자동 원고 덮어쓰기 없음 — 사람이 "수정안 승인"을 누른 인용만 반영 목록에 담긴다',
      }, now() - t9);
  }

  const totalMs = now() - started;
  return {
    version: VERSION,
    scenarioId: id,
    title,
    doc,
    law: revision.law,
    from: revision.from,
    to: revision.to,
    status: revision.status,
    findings,
    alerts,
    quies,
    summary: {
      citations: citations.length,
      alerts: alerts.length,
      urgent: alerts.filter((f) => f.reasonType !== 'gray').length,
      gray: alerts.filter((f) => f.reasonType === 'gray').length,
      closed: quies.length,
      rulesApplied: findings.filter((f) => f.ruleId).length,
      patchable: alerts.filter((f) => f.patch && f.patch.changed).length,
    },
    trace,
    latencyMs: round(totalMs),
  };
}

export { REASON_LABELS, QUIET_LABELS, GRAY_LABELS, GRAY_REASONS, BREAKING_TYPES };
