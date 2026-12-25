// 리버전 — 어휘 사전 (알림 유형 · 조용히 통과 사유 · 판단 갈림 분류 · 거절 사유)
// "조용히 통과" 와 "알림" 을 가르는 근거가 되는 이름표.

/** 알림이 필요한 이유(알림 유형) — 인용이 실제로 달라진 개정 종류 */
export const REASON_LABELS = {
  article_moved: '조문 이동·번호 변경',
  article_changed: '조문 내용·요건 변경',
  value_changed: '수치·금액 변경',
  period_changed: '기한·기간 변경',
  authority_changed: '주체·기관 변경',
  repealed: '조문 삭제',
  gray: '판단 갈림',
};

/** 조용히 통과시키는 이유 */
export const QUIET_LABELS = {
  typo_fix: '오탈자·띄어쓰기·부호 정비',
  unquoted_article: '인용하지 않은 다른 조문 개정',
  proposed_only: '시행 전 예고만 된 미확정 초안',
  already_updated: '이미 최신 문구가 반영된 인용',
  footnote_style: '각주·참고문헌 단순 표기',
  not_affected_scope: '인용한 부분은 개정 대상 아님',
  editorial_memo: '편집 메모·교정 주석 속 인용',
};

export const QUIET_REASONS = {
  typo_fix: '오탈자·띄어쓰기·부호만 정비되어 인용 문구의 뜻이 바뀌지 않았습니다',
  unquoted_article: '개정이 있지만 이 인용이 참조하는 조문은 개정 대상이 아닙니다',
  proposed_only: '아직 시행 전 입법예고 초안이라 확정 전에는 원고를 고치지 않습니다',
  already_updated: '이미 개정 후 문구·조문 번호가 반영되어 있습니다',
  footnote_style: '각주·참고문헌의 단순 표기라 본문 인용을 따라 고치지 않습니다',
  not_affected_scope: '같은 조문이지만 이 인용이 쓰는 부분은 개정 대상이 아닙니다',
  editorial_memo: '편집 메모·교정 주석 속 인용이라 원고 본문이 아닙니다',
};

/** 판단이 갈리는 알림의 분류 */
export const GRAY_LABELS = {
  grace_clause: '시행 전 유예 조항(경과조치)',
  terminology_soft: '단순 용어 순화',
  historical_footnote: '참고용 연혁 각주',
  scope_ambiguous: '해석·적용 범위 미묘',
  consolidation: '조문 통폐합',
  unclassified: '미분류 판단 갈림',
};

export const GRAY_REASONS = {
  grace_clause: '개정은 시행됐지만 부칙 경과조치로 정해진 기간까지 종전 기준을 적용합니다 — 지금 고칠지 유예 종료 후 고칠지 사람이 정합니다.',
  terminology_soft: '뜻은 같은 단순 용어 순화입니다 — 인용 표기까지 바꿀지 사람이 정합니다.',
  historical_footnote: '연혁을 밝히는 참고용 각주입니다 — 연혁 표기를 유지할지 현행 조문으로 갱신할지 사람이 정합니다.',
  scope_ambiguous: '개정 취지는 비슷하지만 해석·적용 범위가 미묘합니다 — 사람이 확인합니다.',
  consolidation: '조문이 다른 조문으로 통폐합되었습니다 — 어느 항·호로 옮길지 사람이 확인합니다.',
  unclassified: '명확한 런북 규칙에 걸리지 않았습니다 — 사람이 확인합니다.',
};

/** 거절 사유 — 사람이 고르는 이유와 그것이 만드는 규칙의 범위 */
export const REJECT_REASONS = [
  {
    code: 'grace_ok', label: '시행 전 유예 조항은 알리지 않음',
    hint: '부칙 경과조치로 종전 기준을 적용하는 유예 조항은 앞으로 조용히 통과시킵니다.',
    scope: { reasonType: 'gray', grayClass: 'grace_clause' },
  },
  {
    code: 'terminology_ok', label: '단순 용어 순화는 알리지 않음',
    hint: '뜻이 바뀌지 않는 단순 용어 순화는 앞으로 조용히 통과시킵니다.',
    scope: { reasonType: 'gray', grayClass: 'terminology_soft' },
  },
  {
    code: 'historical_ok', label: '참고용 연혁 각주는 알리지 않음',
    hint: '연혁을 밝히는 참고용 각주는 앞으로 조용히 통과시킵니다.',
    scope: { reasonType: 'gray', grayClass: 'historical_footnote' },
  },
  {
    code: 'scope_ok', label: '해석·적용 범위가 미묘한 건은 알리지 않음',
    hint: '개정 취지는 비슷하고 적용 범위만 미묘한 건은 앞으로 조용히 통과시킵니다.',
    scope: { reasonType: 'gray', grayClass: 'scope_ambiguous' },
  },
  {
    code: 'consolidation_ok', label: '조문 통폐합은 알리지 않음',
    hint: '조문 통폐합으로 옮겨진 인용은 앞으로 조용히 통과시킵니다.',
    scope: { reasonType: 'gray', grayClass: 'consolidation' },
  },
  {
    code: 'this_only', label: '이 인용만 넘어감',
    hint: '이 시나리오의 이 인용 한 건에만 적용합니다.',
    scope: { exact: true },
  },
];
