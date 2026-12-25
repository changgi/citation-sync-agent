// 단순 조문번호·키워드 매칭 Baseline — "개정 알림 줄에 내 인용의 조문 번호나 키워드가 보이면 그 인용을 의심으로 올린다"
// 흔한 첫 개정 대조 봇이다. 문맥(본문/각주/편집 메모/이미 최신 반영/시행 전 초안/편집 정비)을 가리지 못하고
// 같은 조문을 인용한 각주·메모·이미 갱신한 인용까지 의심으로 올리며(오탐),
// 개정 알림이 조문 번호·옛 문구 없이 새 기준으로만 설명된 변경은 놓친다(미탐).

import { squeeze } from './text.js';

const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());

const AMEND_LINE = /^\[(개정|삭제|폐지|이동|전문개정|통폐합|정비|신설|예고)\]/;

/** 개정 알림에서 개정을 알리는 줄만 적는다 */
export function baselineAmendLines(revision) {
  const lines = revision && Array.isArray(revision.notice) ? revision.notice : [];
  return lines.map((l) => String(l).trim()).filter((l) => AMEND_LINE.test(l)).map((l) => l.toLowerCase());
}

export function baselineAnalyze(sc) {
  const t0 = now();
  const rev = (sc && sc.revision) || {};
  const lines = baselineAmendLines(rev);
  const squashed = lines.map((l) => squeeze(l));
  const flags = [];
  for (const c of (sc && sc.citations) || []) {
    const art = squeeze(c.article || '');
    const baseArt = art.replace(/^(제?\d+조).*/, '$1');
    const q = squeeze(c.quote || '');
    const hit = squashed.findIndex((l) => (art && l.includes(art)) || (baseArt && baseArt.length >= 3 && l.includes(baseArt)) || (q.length >= 2 && l.includes(q)));
    if (hit >= 0) {
      flags.push({
        citeId: c.id,
        reason: 'article_or_keyword_in_notice',
        text: `${c.article} "${c.quote || ''}" — 개정 알림 줄에 이름이 보임 "${lines[hit].slice(0, 72)}" (${c.file}:${c.line})`,
      });
    }
  }
  const t1 = now();
  return { flags, amendLines: lines.length, latencyMs: Math.round((t1 - t0) * 100) / 100 };
}
