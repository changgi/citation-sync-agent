// 리버전 — 텍스트 도구 (브라우저·Node 공용, 의존성 0)
// 정규화 · 비교용 형태 · 잘라내기 · HTML 이스케이프 · 위치 표기

export function nfc(s) {
  return (s == null ? '' : String(s)).normalize('NFC');
}

const PUNCT_SQUEEZE = /[\s\u00a0\u3000]+|[「」『』"'“”‘’()\[\]{}<>《》〈〉·•,，、;；:：.!?。！？…~\-–—_/\\|@]/g;

/** 공백·문장부호를 걷어낸 비교용 형태 (조문 경로·수치·주체 비교에 쓴다) */
export function squeeze(s) {
  return nfc(s).toLowerCase().replace(PUNCT_SQUEEZE, '');
}

/** 조문 경로 비교 — "제9조 제2항" 과 "제9조제2항" 을 같은 조문으로 본다 */
export function articleEq(a, b) {
  const x = squeeze(a);
  return x !== '' && x === squeeze(b);
}

export function clip(s, n = 100) {
  const t = nfc(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1) + '…' : t;
}

export function tokenize(s) {
  return nfc(s).toLowerCase().match(/[가-힣a-z0-9_./@-]+/g) || [];
}

/** 인용 위치 — "원고/3장_보존기간.md:41" */
export function loc(file, line) {
  return `${file || ''}${line != null ? `:${line}` : ''}`;
}

export function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
