// 벤치마크 코퍼스 — 32개 "인용 법령 개정 대조" 시나리오 (조문 이동 · 조문 내용 · 수치 · 기한 · 주체 · 조문 삭제 · 복합 · 조용히 통과 · 판단 갈림)
//
// ※ 모든 법령 개정 내역·조문·수치·원고는 벤치마크용 예시 데이터이며 실제 법령 개정과 무관합니다.
//
// 각 시나리오는 한 법령의 개정 1건과 내 원고·매뉴얼의 인용 구간 4건을 가진다.
//   revision: { law, from, to, status:'enacted'|'proposed', amend, summary, notice:[문자열],
//               changes:[{ id, type, article, oldArticle?, newArticle?, old, new, oldText, newText,
//                          detail, fix, verify, effective?, graceUntil?, status? }] }
//     type: 'article_moved' | 'article_changed' | 'value_changed' | 'period_changed' | 'authority_changed' | 'repealed'
//           | 'typo_fix' | 'terminology' | 'grace_clause' | 'consolidation' | 'scope_ambiguous'
//   citations: [{ id, file, line, article, quote, quoteType:'article'|'value'|'period'|'authority'|'text',
//                 kind:'body'|'footnote'|'bibliography'|'memo', text, fixed?, note?, alreadyUpdated?, historical? }]
//   mustFix: 사람이 반드시 알려야 하는 진짜 인용 수정 (조문 이동·내용·수치·기한·주체·삭제)
//               매칭: { cite: 'Q1', type, note }
//   나머지 인용은 모두 "조용히 통과(quiet)" 또는 "판단 갈림(gray)" 이어야 하며,
//   에이전트가 알림으로 올리면 오탐(FP)으로 센다.
//
// 분류: article_moved · article_changed · value_changed · period_changed · authority_changed · repealed ·
//       mixed(복합) · quiet(조용히 통과) · ambiguous(판단 갈림)

export const SCENARIOS = [
  {
    "id": "R01",
    "title": "기록물관리법 — 기록물 폐기 절차가 제14조 → 제16조로 이동",
    "category": "article_moved",
    "doc": "「기록관리 실무 매뉴얼」 3판",
    "revision": {
      "law": "기록물관리법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제20951호",
      "summary": "기록물 폐기 절차 규정이 제5장으로 옮겨져 조문 번호가 제14조에서 제16조로 바뀌었습니다.",
      "notice": [
        "[이동] 기록물 폐기 절차 규정을 제5장으로 옮긴다.",
        "[정비] 관련 조문 번호를 조정한다.",
        "[개정] 폐기 절차에 승인 기록을 추가한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_moved",
          "article": "제16조",
          "oldArticle": "제14조",
          "newArticle": "제16조",
          "old": "제14조",
          "new": "제16조",
          "oldText": "제14조(기록물의 폐기) 기록물의 폐기는 대통령령으로 정하는 절차에 따른다.",
          "newText": "제16조(기록물의 폐기) 기록물의 폐기는 대통령령으로 정하는 절차에 따른다.",
          "detail": "기록물 폐기 절차 조문이 제14조에서 제16조로 이동했습니다.",
          "fix": "조문 번호 제14조를 제16조로 바꾸고 항·호 위치를 함께 갱신",
          "verify": "원고 내 \"제14조\" 인용 일괄 검색 · 이동 후 조문 위치 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/4장_폐기절차.md",
        "line": 38,
        "article": "제14조",
        "quote": "제14조",
        "quoteType": "article",
        "kind": "body",
        "text": "기록물의 폐기는 제14조에서 정한 절차에 따른다.",
        "fixed": "기록물의 폐기는 제16조에서 정한 절차에 따른다.",
        "note": "폐기 절차 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_수집.md",
        "line": 22,
        "article": "제5조제1항",
        "quote": "제5조제1항",
        "quoteType": "article",
        "kind": "body",
        "text": "수집은 제5조제1항의 방법으로 한다.",
        "note": "수집 방법 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/부록_참고문헌.md",
        "line": 71,
        "article": "제9조제2항",
        "quote": "30년",
        "quoteType": "value",
        "kind": "footnote",
        "text": "[각주] 보존기간은 기록물관리법 제9조제2항(2025년 기준)에 따른다.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/4장_폐기절차.md",
        "line": 52,
        "article": "제16조",
        "quote": "제16조",
        "quoteType": "article",
        "kind": "body",
        "text": "폐기 승인은 제16조에 따라 기록한다.",
        "note": "개정 후 조문 번호로 이미 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_moved",
        "note": "제14조 → 제16조 이동"
      }
    ]
  },
  {
    "id": "R02",
    "title": "행정절차법 — 이의신청 절차가 제36조 → 제38조로 이동",
    "category": "article_moved",
    "doc": "「행정업무 매뉴얼」 2판",
    "revision": {
      "law": "행정절차법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21002호",
      "summary": "이의신청 절차 조문이 제4장으로 재편되어 제36조에서 제38조로 이동했습니다.",
      "notice": [
        "[이동] 이의신청 절차 규정을 제4장으로 편성한다.",
        "[정비] 조문 배치를 조정한다.",
        "[개정] 이의신청 처리 주체의 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_moved",
          "article": "제38조",
          "oldArticle": "제36조",
          "newArticle": "제38조",
          "old": "제36조",
          "new": "제38조",
          "oldText": "제36조(이의신청) 처분에 이의가 있는 당사자는 처분이 있음을 안 날부터 30일 이내에 이의신청을 할 수 있다.",
          "newText": "제38조(이의신청) 처분에 이의가 있는 당사자는 처분이 있음을 안 날부터 30일 이내에 이의신청을 할 수 있다.",
          "detail": "이의신청 조문이 제36조에서 제38조로 이동했습니다.",
          "fix": "조문 번호 제36조를 제38조로 갱신",
          "verify": "원고 내 \"제36조\" 인용 일괄 검색 · 조문 배치 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/5장_권리구제.md",
        "line": 44,
        "article": "제36조",
        "quote": "제36조",
        "quoteType": "article",
        "kind": "body",
        "text": "처분에 이의가 있으면 제36조에 따라 이의신청을 할 수 있다.",
        "fixed": "처분에 이의가 있으면 제38조에 따라 이의신청을 할 수 있다.",
        "note": "이의신청 절차 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/3장_처분절차.md",
        "line": 18,
        "article": "제12조제2항",
        "quote": "제12조제2항",
        "quoteType": "article",
        "kind": "body",
        "text": "처분의 사전통지는 제12조제2항에 따른다.",
        "note": "사전통지 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/부록_참고문헌.md",
        "line": 65,
        "article": "제36조",
        "quote": "제36조",
        "quoteType": "article",
        "kind": "bibliography",
        "text": "행정절차법 제36조(이의신청), 2025년 기준.",
        "note": "참고문헌 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/5장_권리구제.md",
        "line": 58,
        "article": "제38조",
        "quote": "제38조",
        "quoteType": "article",
        "kind": "body",
        "text": "이의신청은 제38조의 절차에 따른다.",
        "note": "이미 제38조로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_moved",
        "note": "제36조 → 제38조 이동"
      }
    ]
  },
  {
    "id": "R03",
    "title": "개인정보 보호법 — 고충처리 절차가 제38조 → 제40조로 이동",
    "category": "article_moved",
    "doc": "「개인정보 보호 실무 안내서」",
    "revision": {
      "law": "개인정보 보호법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21014호",
      "summary": "고충처리 절차 조문이 제38조에서 제40조로 이동했습니다.",
      "notice": [
        "[이동] 고충처리 절차를 제38조에서 제40조로 이동한다.",
        "[정비] 조문 번호를 조정한다.",
        "[개정] 처리 기한 표기를 정비한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_moved",
          "article": "제40조",
          "oldArticle": "제38조",
          "newArticle": "제40조",
          "old": "제38조",
          "new": "제40조",
          "oldText": "제38조(고충처리) 개인정보처리자는 고충처리를 위한 전담 조직을 두어야 한다.",
          "newText": "제40조(고충처리) 개인정보처리자는 고충처리를 위한 전담 조직을 두어야 한다.",
          "detail": "고충처리 조문이 제38조에서 제40조로 이동했습니다.",
          "fix": "조문 번호 제38조를 제40조로 갱신",
          "verify": "원고 내 \"제38조\" 인용 일괄 검색 · 조문 위치 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/6장_구제절차.md",
        "line": 31,
        "article": "제38조",
        "quote": "제38조",
        "quoteType": "article",
        "kind": "body",
        "text": "개인정보처리자는 제38조에 따른 고충처리 조직을 두어야 한다.",
        "fixed": "개인정보처리자는 제40조에 따른 고충처리 조직을 두어야 한다.",
        "note": "고충처리 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_수집근거.md",
        "line": 14,
        "article": "제15조제1항",
        "quote": "제15조제1항",
        "quoteType": "article",
        "kind": "body",
        "text": "수집 근거는 제15조제1항의 동의를 받는다.",
        "note": "수집 근거 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/6장_구제절차.md",
        "line": 49,
        "article": "제38조",
        "quote": "제38조",
        "quoteType": "article",
        "kind": "footnote",
        "text": "[각주] 고충처리 근거: 개인정보 보호법 제38조.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/6장_구제절차.md",
        "line": 57,
        "article": "제40조",
        "quote": "제40조",
        "quoteType": "article",
        "kind": "body",
        "text": "고충처리 결과 통지는 제40조에 따른다.",
        "note": "이미 제40조로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_moved",
        "note": "제38조 → 제40조 이동"
      }
    ]
  },
  {
    "id": "R04",
    "title": "공공데이터법 — 제공 요청 처리 방식이 \"직접 확인\" → \"서면 확인\"",
    "category": "article_changed",
    "doc": "「공공데이터 개방 안내서」",
    "revision": {
      "law": "공공데이터의 제공 및 이용 활성화에 관한 법률",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21021호",
      "summary": "공공데이터 제공 요청 시 이용 목적 확인 방식을 서면 확인으로 바꿨습니다.",
      "notice": [
        "[개정] 제공 요청 처리 방식을 서면 확인으로 바꾼다.",
        "[정비] 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_changed",
          "article": "제17조제1항",
          "old": "직접 확인",
          "new": "서면 확인",
          "oldText": "제17조제1항 공공기관은 제공 요청 시 이용 목적을 직접 확인하여야 한다.",
          "newText": "제17조제1항 공공기관은 제공 요청 시 이용 목적을 서면 확인하여야 한다.",
          "detail": "제17조제1항의 이용 목적 확인 방식이 \"직접 확인\"에서 \"서면 확인\"으로 바뀌었습니다.",
          "fix": "\"직접 확인\"을 \"서면 확인\"으로 바꾸고 확인 절차 예시를 보완",
          "verify": "원고 내 \"직접 확인\" 인용 일괄 검색 · 확인 절차 예시 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/4장_제공절차.md",
        "line": 26,
        "article": "제17조제1항",
        "quote": "직접 확인",
        "quoteType": "text",
        "kind": "body",
        "text": "공공기관은 제공 요청 시 이용 목적을 직접 확인하여야 한다.",
        "fixed": "공공기관은 제공 요청 시 이용 목적을 서면 확인하여야 한다.",
        "note": "제공 요청 확인 절차 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_기본원칙.md",
        "line": 12,
        "article": "제9조",
        "quote": "제9조",
        "quoteType": "article",
        "kind": "body",
        "text": "공공데이터의 제공은 제9조의 기본원칙에 따른다.",
        "note": "기본원칙 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/4장_제공절차.md",
        "line": 41,
        "article": "제17조제1항",
        "quote": "직접 확인",
        "quoteType": "text",
        "kind": "footnote",
        "text": "[각주] 제공 요청 처리 방식: \"이용 목적을 직접 확인\"(공공데이터법 제17조제1항).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/4장_제공절차.md",
        "line": 55,
        "article": "제17조제1항",
        "quote": "이용 목적",
        "quoteType": "text",
        "kind": "body",
        "text": "제17조제1항은 이용 목적을 제출하게 하는 절차를 함께 정한다.",
        "note": "같은 조문이지만 확인 방식과 무관한 절차 부분"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_changed",
        "note": "직접 확인 → 서면 확인"
      }
    ]
  },
  {
    "id": "R05",
    "title": "근로기준법 — 연차유급휴가 요건이 \"1년 이상 계속 근로\" → \"6개월 이상 계속 근로\"",
    "category": "article_changed",
    "doc": "「인사 실무 매뉴얼」 4판",
    "revision": {
      "law": "근로기준법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21033호",
      "summary": "연차유급휴가 발생 요건이 1년 이상 계속 근로에서 6개월 이상 계속 근로로 완화되었습니다.",
      "notice": [
        "[개정] 제60조제1항의 연차유급휴가 발생 요건을 1년 이상 계속 근로에서 6개월 이상 계속 근로로 완화한다.",
        "[정비] 관련 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_changed",
          "article": "제60조제1항",
          "old": "1년 이상 계속 근로",
          "new": "6개월 이상 계속 근로",
          "oldText": "제60조제1항 사용자는 1년간 80퍼센트 이상 출근한 근로자에게 연차유급휴가를 주어야 한다. 다만 1년 이상 계속 근로한 근로자에게는…",
          "newText": "제60조제1항 사용자는 1년간 80퍼센트 이상 출근한 근로자에게 연차유급휴가를 주어야 한다. 다만 6개월 이상 계속 근로한 근로자에게는…",
          "detail": "제60조제1항의 연차유급휴가 발생 요건이 \"1년 이상 계속 근로\"에서 \"6개월 이상 계속 근로\"로 완화되었습니다.",
          "fix": "\"1년 이상 계속 근로\"를 \"6개월 이상 계속 근로\"로 바꾸고 적용 예시를 갱신",
          "verify": "원고 내 \"1년 이상 계속 근로\" 인용 검색 · 연차 산정 예시 재계산",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_휴가.md",
        "line": 28,
        "article": "제60조제1항",
        "quote": "1년 이상 계속 근로",
        "quoteType": "text",
        "kind": "body",
        "text": "제60조제1항은 1년 이상 계속 근로한 근로자에게 연차유급휴가를 부여한다.",
        "fixed": "제60조제1항은 6개월 이상 계속 근로한 근로자에게 연차유급휴가를 부여한다.",
        "note": "연차 발생 요건 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_근로계약.md",
        "line": 17,
        "article": "제55조",
        "quote": "제55조",
        "quoteType": "article",
        "kind": "body",
        "text": "휴일 근로 가산임금은 제55조에 따른다.",
        "note": "휴일 가산임금 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_휴가.md",
        "line": 63,
        "article": "제60조제1항",
        "quote": "1년 이상 계속 근로",
        "quoteType": "text",
        "kind": "footnote",
        "text": "[각주] 연차유급휴가 요건은 근로기준법 제60조제1항의 \"1년 이상 계속 근로\" 기준.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_휴가.md",
        "line": 71,
        "article": "제60조제1항",
        "quote": "6개월 이상 계속 근로",
        "quoteType": "text",
        "kind": "body",
        "text": "개정 후에는 6개월 이상 계속 근로한 근로자도 연차유급휴가 대상이다.",
        "note": "이미 최신 문구 반영",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_changed",
        "note": "1년 이상 → 6개월 이상 계속 근로"
      }
    ]
  },
  {
    "id": "R06",
    "title": "저작권법 — 수업 목적 복제 범위에 \"온라인 수업\" 추가",
    "category": "article_changed",
    "doc": "「학교 저작권 안내서」",
    "revision": {
      "law": "저작권법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21041호",
      "summary": "수업 목적 복제의 범위가 \"교실 수업\"에서 \"교실 수업 및 온라인 수업\"으로 넓어졌습니다.",
      "notice": [
        "[개정] 제35조의2제1항의 수업 목적 복제 범위에 온라인 수업을 포함한다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_changed",
          "article": "제35조의2제1항",
          "old": "교실 수업",
          "new": "교실 수업 및 온라인 수업",
          "oldText": "제35조의2제1항 학교의 교실 수업 목적으로 저작물을 복제·배포할 수 있다.",
          "newText": "제35조의2제1항 학교의 교실 수업 및 온라인 수업 목적으로 저작물을 복제·배포할 수 있다.",
          "detail": "제35조의2제1항의 수업 목적 복제 범위가 \"교실 수업\"에서 \"교실 수업 및 온라인 수업\"으로 확대되었습니다.",
          "fix": "\"교실 수업\"을 \"교실 수업 및 온라인 수업\"으로 바꾸고 온라인 수업 적용 조건을 덧붙임",
          "verify": "원고 내 \"교실 수업\" 인용 검색 · 온라인 수업 사례 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/2장_수업활용.md",
        "line": 33,
        "article": "제35조의2제1항",
        "quote": "교실 수업",
        "quoteType": "text",
        "kind": "body",
        "text": "제35조의2제1항은 교실 수업 목적의 복제·배포를 허용한다.",
        "fixed": "제35조의2제1항은 교실 수업 및 온라인 수업 목적의 복제·배포를 허용한다.",
        "note": "수업 목적 복제 범위 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/1장_저작권기초.md",
        "line": 19,
        "article": "제32조",
        "quote": "제32조",
        "quoteType": "article",
        "kind": "body",
        "text": "인용은 제32조의 요건에 따라 허용된다.",
        "note": "인용 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/부록_참고문헌.md",
        "line": 58,
        "article": "제35조의2제1항",
        "quote": "교실 수업",
        "quoteType": "text",
        "kind": "bibliography",
        "text": "저작권법 제35조의2제1항(교실 수업 목적 복제), 2025년 기준.",
        "note": "참고문헌 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/2장_수업활용.md",
        "line": 77,
        "article": "제35조의2제1항",
        "quote": "교실 수업",
        "quoteType": "text",
        "kind": "memo",
        "text": "교정 메모: 교실 수업 사례 옆에 온라인 수업 사례도 추가할지 검토.",
        "note": "편집 메모 속 인용"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_changed",
        "note": "교실 수업 → 교실 수업 및 온라인 수업"
      }
    ]
  },
  {
    "id": "R07",
    "title": "기록물관리법 — 기록물 보존기간이 30년 → 25년",
    "category": "value_changed",
    "doc": "「기록관리 실무 매뉴얼」 3판",
    "revision": {
      "law": "기록물관리법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제20952호",
      "summary": "기록물의 보존기간이 30년에서 25년으로 단축되었습니다.",
      "notice": [
        "[개정] 기록물 보존기간을 25년으로 단축한다.",
        "[정비] 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제9조제2항",
          "old": "30년",
          "new": "25년",
          "oldText": "제9조제2항 기록물의 보존기간은 30년으로 한다.",
          "newText": "제9조제2항 기록물의 보존기간은 25년으로 한다.",
          "detail": "제9조제2항의 기록물 보존기간이 30년에서 25년으로 단축되었습니다.",
          "fix": "\"30년\"을 \"25년\"으로 바꾸고 보존기간 표·예시 갱신",
          "verify": "원고 내 \"30년\" 인용 일괄 검색 · 보존기간 표 재확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_보존기간.md",
        "line": 41,
        "article": "제9조제2항",
        "quote": "30년",
        "quoteType": "value",
        "kind": "body",
        "text": "제9조제2항에 따라 기록물 보존기간은 30년으로 한다.",
        "fixed": "제9조제2항에 따라 기록물 보존기간은 25년으로 한다.",
        "note": "보존기간 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_수집.md",
        "line": 25,
        "article": "제6조",
        "quote": "제6조",
        "quoteType": "article",
        "kind": "body",
        "text": "기록물의 수집 범위는 제6조에 따른다.",
        "note": "수집 범위 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_보존기간.md",
        "line": 58,
        "article": "제9조제2항",
        "quote": "30년",
        "quoteType": "value",
        "kind": "footnote",
        "text": "[각주] 보존기간 30년 기준: 기록물관리법 제9조제2항.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_보존기간.md",
        "line": 70,
        "article": "제9조제2항",
        "quote": "25년",
        "quoteType": "value",
        "kind": "body",
        "text": "개정 후 제9조제2항의 보존기간은 25년이다.",
        "note": "이미 25년으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "value_changed",
        "note": "보존기간 30년 → 25년"
      }
    ]
  },
  {
    "id": "R08",
    "title": "개인정보 보호법 — 영향평가 대상이 \"5만 명 이상\" → \"10만 명 이상\"",
    "category": "value_changed",
    "doc": "「개인정보 영향평가 안내」",
    "revision": {
      "law": "개인정보 보호법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21015호",
      "summary": "개인정보 영향평가 대상 기준이 5만 명 이상에서 10만 명 이상으로 상향되었습니다.",
      "notice": [
        "[개정] 제33조제1항의 개인정보 영향평가 대상 기준을 5만 명 이상에서 10만 명 이상으로 상향한다.",
        "[정비] 부칙 표기를 정비한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제33조제1항",
          "old": "5만 명 이상",
          "new": "10만 명 이상",
          "oldText": "제33조제1항 공공기관은 개인정보를 5만 명 이상 보유하게 되는 경우 영향평가를 실시하여야 한다.",
          "newText": "제33조제1항 공공기관은 개인정보를 10만 명 이상 보유하게 되는 경우 영향평가를 실시하여야 한다.",
          "detail": "제33조제1항의 개인정보 영향평가 대상 기준이 5만 명 이상에서 10만 명 이상으로 상향되었습니다.",
          "fix": "\"5만 명 이상\"을 \"10만 명 이상\"으로 바꾸고 대상 판정 예시 갱신",
          "verify": "원고 내 \"5만 명 이상\" 인용 검색 · 영향평가 대상 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/5장_영향평가.md",
        "line": 24,
        "article": "제33조제1항",
        "quote": "5만 명 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "제33조제1항은 개인정보 5만 명 이상 보유 시 영향평가를 실시하도록 한다.",
        "fixed": "제33조제1항은 개인정보 10만 명 이상 보유 시 영향평가를 실시하도록 한다.",
        "note": "영향평가 대상 기준 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_처리원칙.md",
        "line": 16,
        "article": "제28조의2",
        "quote": "제28조의2",
        "quoteType": "article",
        "kind": "body",
        "text": "가명정보 결합은 제28조의2에 따른다.",
        "note": "가명정보 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/5장_영향평가.md",
        "line": 47,
        "article": "제33조제1항",
        "quote": "5만 명 이상",
        "quoteType": "value",
        "kind": "footnote",
        "text": "[각주] 영향평가 대상 기준 5만 명 이상(개인정보 보호법 제33조제1항).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/5장_영향평가.md",
        "line": 55,
        "article": "제33조제1항",
        "quote": "10만 명 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "현행 제33조제1항은 10만 명 이상을 기준으로 한다.",
        "note": "이미 10만 명 이상으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "value_changed",
        "note": "5만 명 이상 → 10만 명 이상"
      }
    ]
  },
  {
    "id": "R09",
    "title": "산업안전보건법 — 안전관리자 선임 기준이 \"50인 이상\" → \"100인 이상\"",
    "category": "value_changed",
    "doc": "「산업안전 실무 매뉴얼」",
    "revision": {
      "law": "산업안전보건법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21047호",
      "summary": "안전관리자 선임 의무 사업장 기준이 50인 이상에서 100인 이상으로 조정되었습니다.",
      "notice": [
        "[개정] 제17조제1항의 안전관리자 선임 기준을 50인 이상에서 100인 이상 사업장으로 조정한다.",
        "[정비] 별표 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제17조제1항",
          "old": "50인 이상",
          "new": "100인 이상",
          "oldText": "제17조제1항 50인 이상의 근로자를 사용하는 사업주는 안전관리자를 선임하여야 한다.",
          "newText": "제17조제1항 100인 이상의 근로자를 사용하는 사업주는 안전관리자를 선임하여야 한다.",
          "detail": "제17조제1항의 안전관리자 선임 기준이 50인 이상에서 100인 이상으로 조정되었습니다.",
          "fix": "\"50인 이상\"을 \"100인 이상\"으로 바꾸고 적용 사업장 예시 갱신",
          "verify": "원고 내 \"50인 이상\" 인용 검색 · 선임 기준 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_안전조직.md",
        "line": 29,
        "article": "제17조제1항",
        "quote": "50인 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "제17조제1항에 따라 50인 이상 사업장은 안전관리자를 선임한다.",
        "fixed": "제17조제1항에 따라 100인 이상 사업장은 안전관리자를 선임한다.",
        "note": "안전관리자 선임 기준 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/4장_교육.md",
        "line": 21,
        "article": "제29조",
        "quote": "제29조",
        "quoteType": "article",
        "kind": "body",
        "text": "정기 안전보건교육은 제29조에 따른다.",
        "note": "교육 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_안전조직.md",
        "line": 44,
        "article": "제17조제1항",
        "quote": "100인 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "개정 후 제17조제1항은 100인 이상 사업장에 적용된다.",
        "note": "이미 100인 이상으로 갱신",
        "alreadyUpdated": true
      },
      {
        "id": "Q4",
        "file": "원고/3장_안전조직.md",
        "line": 52,
        "article": "제17조제1항",
        "quote": "50인 이상",
        "quoteType": "value",
        "kind": "footnote",
        "text": "[각주] 선임 기준 50인 이상: 산업안전보건법 제17조제1항(2025년 기준).",
        "note": "각주 단순 표기"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "value_changed",
        "note": "50인 이상 → 100인 이상"
      }
    ]
  },
  {
    "id": "R10",
    "title": "중대재해처벌법 — 안전보건교육 이수시간이 \"16시간 이상\" → \"24시간 이상\"",
    "category": "value_changed",
    "doc": "「중대재해 예방 매뉴얼」",
    "revision": {
      "law": "중대재해 처벌 등에 관한 법률",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21052호",
      "summary": "안전보건교육 이수시간이 16시간 이상에서 24시간 이상으로 확대되었습니다.",
      "notice": [
        "[개정] 제19조제2항의 안전보건교육 이수시간을 16시간 이상에서 24시간 이상으로 확대한다.",
        "[정비] 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제19조제2항",
          "old": "16시간 이상",
          "new": "24시간 이상",
          "oldText": "제19조제2항 사업주는 종사자에게 매년 16시간 이상의 안전보건교육을 실시하여야 한다.",
          "newText": "제19조제2항 사업주는 종사자에게 매년 24시간 이상의 안전보건교육을 실시하여야 한다.",
          "detail": "제19조제2항의 연간 안전보건교육 이수시간이 16시간 이상에서 24시간 이상으로 확대되었습니다.",
          "fix": "\"16시간 이상\"을 \"24시간 이상\"으로 바꾸고 연간 교육계획 시간 배분 갱신",
          "verify": "원고 내 \"16시간 이상\" 인용 검색 · 교육계획 예시 재계산",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/4장_교육훈련.md",
        "line": 35,
        "article": "제19조제2항",
        "quote": "16시간 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "제19조제2항은 매년 16시간 이상의 안전보건교육을 요구한다.",
        "fixed": "제19조제2항은 매년 24시간 이상의 안전보건교육을 요구한다.",
        "note": "교육 이수시간 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/1장_총칙.md",
        "line": 13,
        "article": "제9조",
        "quote": "제9조",
        "quoteType": "article",
        "kind": "body",
        "text": "경영책임자의 안전보건 확보 의무는 제9조에 따른다.",
        "note": "확보 의무 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/4장_교육훈련.md",
        "line": 60,
        "article": "제19조제2항",
        "quote": "16시간 이상",
        "quoteType": "value",
        "kind": "footnote",
        "text": "[각주] 연간 안전보건교육 16시간 이상(중대재해처벌법 제19조제2항).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/4장_교육훈련.md",
        "line": 68,
        "article": "제19조제2항",
        "quote": "24시간 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "개정 후 제19조제2항은 24시간 이상을 요구한다.",
        "note": "이미 24시간 이상으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "value_changed",
        "note": "16시간 이상 → 24시간 이상"
      }
    ]
  },
  {
    "id": "R11",
    "title": "행정절차법 — 의견제출 기한이 \"10일 이상\" → \"15일 이상\"",
    "category": "period_changed",
    "doc": "「행정절차 실무 매뉴얼」 2판",
    "revision": {
      "law": "행정절차법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21003호",
      "summary": "사전통지에 따른 의견제출 기한이 10일 이상에서 15일 이상으로 늘어났습니다.",
      "notice": [
        "[개정] 사전통지에 따른 의견제출 기한을 15일 이상으로 늘린다.",
        "[정비] 관련 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "period_changed",
          "article": "제45조",
          "old": "10일 이상",
          "new": "15일 이상",
          "oldText": "제45조 행정청은 의견제출 기한을 10일 이상으로 정하여야 한다.",
          "newText": "제45조 행정청은 의견제출 기한을 15일 이상으로 정하여야 한다.",
          "detail": "제45조의 의견제출 기한이 10일 이상에서 15일 이상으로 늘어났습니다.",
          "fix": "\"10일 이상\"을 \"15일 이상\"으로 바꾸고 절차 일정표 갱신",
          "verify": "원고 내 \"10일 이상\" 인용 검색 · 절차 일정표 재확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/4장_의견제출.md",
        "line": 27,
        "article": "제45조",
        "quote": "10일 이상",
        "quoteType": "period",
        "kind": "body",
        "text": "제45조는 의견제출 기한을 10일 이상으로 정하도록 한다.",
        "fixed": "제45조는 의견제출 기한을 15일 이상으로 정하도록 한다.",
        "note": "의견제출 기한 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_처분기준.md",
        "line": 20,
        "article": "제27조",
        "quote": "제27조",
        "quoteType": "article",
        "kind": "body",
        "text": "처분 기준은 제27조에 따른다.",
        "note": "처분 기준 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/4장_의견제출.md",
        "line": 44,
        "article": "제45조",
        "quote": "10일 이상",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 의견제출 기한 10일 이상(행정절차법 제45조, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/4장_의견제출.md",
        "line": 52,
        "article": "제45조",
        "quote": "15일 이상",
        "quoteType": "period",
        "kind": "body",
        "text": "현행 제45조의 의견제출 기한은 15일 이상이다.",
        "note": "이미 15일 이상으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "period_changed",
        "note": "의견제출 기한 10일 이상 → 15일 이상"
      }
    ]
  },
  {
    "id": "R12",
    "title": "정보공개법 — 정보공개 결정 기한이 \"10일 이내\" → \"7일 이내\"",
    "category": "period_changed",
    "doc": "「정보공개 청구 안내서」",
    "revision": {
      "law": "공공기관의 정보공개에 관한 법률",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21061호",
      "summary": "정보공개 결정 기한이 10일 이내에서 7일 이내로 단축되었습니다.",
      "notice": [
        "[개정] 제11조제1항의 정보공개 결정 기한을 10일 이내에서 7일 이내로 단축한다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "period_changed",
          "article": "제11조제1항",
          "old": "10일 이내",
          "new": "7일 이내",
          "oldText": "제11조제1항 공공기관은 청구를 받은 날부터 10일 이내에 공개 여부를 결정하여야 한다.",
          "newText": "제11조제1항 공공기관은 청구를 받은 날부터 7일 이내에 공개 여부를 결정하여야 한다.",
          "detail": "제11조제1항의 정보공개 결정 기한이 10일 이내에서 7일 이내로 단축되었습니다.",
          "fix": "\"10일 이내\"를 \"7일 이내\"로 바꾸고 처리 일정 예시 갱신",
          "verify": "원고 내 \"10일 이내\" 인용 검색 · 처리 일정표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_처리절차.md",
        "line": 30,
        "article": "제11조제1항",
        "quote": "10일 이내",
        "quoteType": "period",
        "kind": "body",
        "text": "제11조제1항에 따라 공공기관은 청구를 받은 날부터 10일 이내에 결정하여야 한다.",
        "fixed": "제11조제1항에 따라 공공기관은 청구를 받은 날부터 7일 이내에 결정하여야 한다.",
        "note": "정보공개 결정 기한 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/1장_총칙.md",
        "line": 11,
        "article": "제3조",
        "quote": "제3조",
        "quoteType": "article",
        "kind": "body",
        "text": "정보공개 원칙은 제3조에 따른다.",
        "note": "정보공개 원칙 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_처리절차.md",
        "line": 48,
        "article": "제11조제1항",
        "quote": "10일 이내",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 결정 기한 10일 이내(정보공개법 제11조제1항, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_처리절차.md",
        "line": 56,
        "article": "제11조제1항",
        "quote": "7일 이내",
        "quoteType": "period",
        "kind": "body",
        "text": "현행 제11조제1항의 결정 기한은 7일 이내이다.",
        "note": "이미 7일 이내로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "period_changed",
        "note": "결정 기한 10일 이내 → 7일 이내"
      }
    ]
  },
  {
    "id": "R13",
    "title": "민원 처리에 관한 법률 — 민원 처리 기한이 \"14일 이내\" → \"10일 이내\"",
    "category": "period_changed",
    "doc": "「민원 응대 매뉴얼」",
    "revision": {
      "law": "민원 처리에 관한 법률",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21066호",
      "summary": "민원 처리 기한이 14일 이내에서 10일 이내로 단축되었습니다.",
      "notice": [
        "[개정] 제17조제1항의 민원 처리 기한을 14일 이내에서 10일 이내로 단축한다.",
        "[정비] 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "period_changed",
          "article": "제17조제1항",
          "old": "14일 이내",
          "new": "10일 이내",
          "oldText": "제17조제1항 민원 처리기관은 민원을 접수한 날부터 14일 이내에 처리하여야 한다.",
          "newText": "제17조제1항 민원 처리기관은 민원을 접수한 날부터 10일 이내에 처리하여야 한다.",
          "detail": "제17조제1항의 민원 처리 기한이 14일 이내에서 10일 이내로 단축되었습니다.",
          "fix": "\"14일 이내\"를 \"10일 이내\"로 바꾸고 처리 기한 안내문 갱신",
          "verify": "원고 내 \"14일 이내\" 인용 검색 · 안내문 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/2장_처리기한.md",
        "line": 23,
        "article": "제17조제1항",
        "quote": "14일 이내",
        "quoteType": "period",
        "kind": "body",
        "text": "제17조제1항에 따라 민원은 접수일부터 14일 이내에 처리하여야 한다.",
        "fixed": "제17조제1항에 따라 민원은 접수일부터 10일 이내에 처리하여야 한다.",
        "note": "민원 처리 기한 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/1장_총칙.md",
        "line": 15,
        "article": "제8조",
        "quote": "제8조",
        "quoteType": "article",
        "kind": "body",
        "text": "민원 처리의 기본 원칙은 제8조에 따른다.",
        "note": "기본 원칙 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/2장_처리기한.md",
        "line": 45,
        "article": "제17조제1항",
        "quote": "14일 이내",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 민원 처리 기한 14일 이내(민원 처리에 관한 법률 제17조제1항, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/2장_처리기한.md",
        "line": 53,
        "article": "제17조제1항",
        "quote": "10일 이내",
        "quoteType": "period",
        "kind": "body",
        "text": "현행 제17조제1항의 처리 기한은 10일 이내이다.",
        "note": "이미 10일 이내로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "period_changed",
        "note": "민원 처리 기한 14일 이내 → 10일 이내"
      }
    ]
  },
  {
    "id": "R14",
    "title": "기록물관리법 — 제출 주체가 \"국가기록원장\" → \"기록물관리책임자\"",
    "category": "authority_changed",
    "doc": "「기록관리 실무 매뉴얼」 3판",
    "revision": {
      "law": "기록물관리법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제20953호",
      "summary": "기록물 이관·제출의 주체가 국가기록원장에서 기록물관리책임자로 일원화되었습니다.",
      "notice": [
        "[개정] 기록물 이관·제출의 주체를 기록물관리책임자로 일원화한다.",
        "[정비] 관련 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "authority_changed",
          "article": "제11조",
          "old": "국가기록원장",
          "new": "기록물관리책임자",
          "oldText": "제11조 기록물은 국가기록원장에게 제출하여야 한다.",
          "newText": "제11조 기록물은 기록물관리책임자에게 제출하여야 한다.",
          "detail": "제11조의 기록물 제출 주체가 국가기록원장에서 기록물관리책임자로 바뀌었습니다.",
          "fix": "\"국가기록원장\"을 \"기록물관리책임자\"로 바꾸고 제출 절차 흐름도 갱신",
          "verify": "원고 내 \"국가기록원장\" 인용 검색 · 제출 절차 흐름도 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_이관절차.md",
        "line": 19,
        "article": "제11조",
        "quote": "국가기록원장",
        "quoteType": "authority",
        "kind": "body",
        "text": "제11조에 따라 기록물은 국가기록원장에게 제출한다.",
        "fixed": "제11조에 따라 기록물은 기록물관리책임자에게 제출한다.",
        "note": "기록물 제출 주체 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_기록물분류.md",
        "line": 14,
        "article": "제7조",
        "quote": "제7조",
        "quoteType": "article",
        "kind": "body",
        "text": "기록물 분류 기준은 제7조에 따른다.",
        "note": "분류 기준 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_이관절차.md",
        "line": 36,
        "article": "제11조",
        "quote": "국가기록원장",
        "quoteType": "authority",
        "kind": "footnote",
        "text": "[각주] 제출처: 국가기록원장(기록물관리법 제11조, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_이관절차.md",
        "line": 44,
        "article": "제11조",
        "quote": "기록물관리책임자",
        "quoteType": "authority",
        "kind": "body",
        "text": "현행 제11조의 제출 주체는 기록물관리책임자이다.",
        "note": "이미 기록물관리책임자로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "authority_changed",
        "note": "국가기록원장 → 기록물관리책임자"
      }
    ]
  },
  {
    "id": "R15",
    "title": "전자정부법 — 접근성 점검 주체가 \"행정안전부장관\" → \"디지털정부혁신책임관\"",
    "category": "authority_changed",
    "doc": "「전자정부 사업 안내서」",
    "revision": {
      "law": "전자정부법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21072호",
      "summary": "전자정부 서비스 접근성 점검 주체가 행정안전부장관에서 디지털정부혁신책임관으로 변경되었습니다.",
      "notice": [
        "[개정] 제44조제1항의 전자정부 서비스 접근성 점검 주체를 행정안전부장관에서 디지털정부혁신책임관으로 변경한다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "authority_changed",
          "article": "제44조제1항",
          "old": "행정안전부장관",
          "new": "디지털정부혁신책임관",
          "oldText": "제44조제1항 행정안전부장관은 전자정부 서비스의 접근성을 매년 점검하여야 한다.",
          "newText": "제44조제1항 디지털정부혁신책임관은 전자정부 서비스의 접근성을 매년 점검하여야 한다.",
          "detail": "제44조제1항의 접근성 점검 주체가 행정안전부장관에서 디지털정부혁신책임관으로 바뀌었습니다.",
          "fix": "\"행정안전부장관\"을 \"디지털정부혁신책임관\"으로 바꾸고 점검 절차 담당 표 갱신",
          "verify": "원고 내 \"행정안전부장관\" 인용 검색 · 담당 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/5장_접근성.md",
        "line": 31,
        "article": "제44조제1항",
        "quote": "행정안전부장관",
        "quoteType": "authority",
        "kind": "body",
        "text": "제44조제1항에 따라 행정안전부장관은 접근성을 매년 점검한다.",
        "fixed": "제44조제1항에 따라 디지털정부혁신책임관은 접근성을 매년 점검한다.",
        "note": "접근성 점검 주체 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_전자문서.md",
        "line": 18,
        "article": "제36조",
        "quote": "제36조",
        "quoteType": "article",
        "kind": "body",
        "text": "전자문서의 발급은 제36조에 따른다.",
        "note": "전자문서 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/5장_접근성.md",
        "line": 49,
        "article": "제44조제1항",
        "quote": "행정안전부장관",
        "quoteType": "authority",
        "kind": "footnote",
        "text": "[각주] 접근성 점검 주체: 행정안전부장관(전자정부법 제44조제1항, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/5장_접근성.md",
        "line": 57,
        "article": "제44조제1항",
        "quote": "디지털정부혁신책임관",
        "quoteType": "authority",
        "kind": "body",
        "text": "현행 제44조제1항의 점검 주체는 디지털정부혁신책임관이다.",
        "note": "이미 디지털정부혁신책임관으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "authority_changed",
        "note": "행정안전부장관 → 디지털정부혁신책임관"
      }
    ]
  },
  {
    "id": "R16",
    "title": "공공기관운영법 — 감독 주체가 \"기획재정부장관\" → \"주무기관의 장\"",
    "category": "authority_changed",
    "doc": "「공공기관 관리 매뉴얼」",
    "revision": {
      "law": "공공기관의 운영에 관한 법률",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21078호",
      "summary": "공공기관 감독 주체가 기획재정부장관에서 주무기관의 장으로 조정되었습니다.",
      "notice": [
        "[개정] 제50조제1항의 공공기관 감독 주체를 기획재정부장관에서 주무기관의 장으로 조정한다.",
        "[정비] 관련 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "authority_changed",
          "article": "제50조제1항",
          "old": "기획재정부장관",
          "new": "주무기관의 장",
          "oldText": "제50조제1항 기획재정부장관은 공공기관의 운영을 감독한다.",
          "newText": "제50조제1항 주무기관의 장은 공공기관의 운영을 감독한다.",
          "detail": "제50조제1항의 공공기관 감독 주체가 기획재정부장관에서 주무기관의 장으로 바뀌었습니다.",
          "fix": "\"기획재정부장관\"을 \"주무기관의 장\"으로 바꾸고 감독 체계 표 갱신",
          "verify": "원고 내 \"기획재정부장관\" 인용 검색 · 감독 체계 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_감독체계.md",
        "line": 26,
        "article": "제50조제1항",
        "quote": "기획재정부장관",
        "quoteType": "authority",
        "kind": "body",
        "text": "제50조제1항에 따라 기획재정부장관이 공공기관의 운영을 감독한다.",
        "fixed": "제50조제1항에 따라 주무기관의 장이 공공기관의 운영을 감독한다.",
        "note": "감독 주체 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_설립.md",
        "line": 14,
        "article": "제15조",
        "quote": "제15조",
        "quoteType": "article",
        "kind": "body",
        "text": "공공기관의 설립은 제15조에 따른다.",
        "note": "설립 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/부록_참고문헌.md",
        "line": 62,
        "article": "제50조제1항",
        "quote": "기획재정부장관",
        "quoteType": "authority",
        "kind": "bibliography",
        "text": "공공기관의 운영에 관한 법률 제50조제1항(기획재정부장관 감독), 2025년 기준.",
        "note": "참고문헌 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_감독체계.md",
        "line": 48,
        "article": "제50조제1항",
        "quote": "주무기관의 장",
        "quoteType": "authority",
        "kind": "body",
        "text": "현행 제50조제1항의 감독 주체는 주무기관의 장이다.",
        "note": "이미 주무기관의 장으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "authority_changed",
        "note": "기획재정부장관 → 주무기관의 장"
      }
    ]
  },
  {
    "id": "R17",
    "title": "개인정보 보호법 — 수탁자 감독 주체가 \"개인정보처리자\" → \"개인정보보호위원회\"",
    "category": "authority_changed",
    "doc": "「개인정보 위탁 안내서」",
    "revision": {
      "law": "개인정보 보호법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21016호",
      "summary": "개인정보 수탁자 관리·감독 주체가 개인정보보호위원회로 변경되었습니다.",
      "notice": [
        "[개정] 제26조제2항의 수탁자 감독 주체를 개인정보보호위원회로 변경한다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "authority_changed",
          "article": "제26조제2항",
          "old": "개인정보처리자",
          "new": "개인정보보호위원회",
          "oldText": "제26조제2항 개인정보처리자는 수탁자의 개인정보 처리 실태를 감독한다.",
          "newText": "제26조제2항 개인정보보호위원회는 수탁자의 개인정보 처리 실태를 감독한다.",
          "detail": "제26조제2항의 수탁자 감독 주체가 개인정보처리자에서 개인정보보호위원회로 바뀌었습니다.",
          "fix": "\"개인정보처리자\"를 \"개인정보보호위원회\"로 바꾸고 위탁 점검 절차 갱신",
          "verify": "원고 내 \"개인정보처리자\" 감독 주체 인용 검색 · 위탁 점검 절차 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/4장_위탁관리.md",
        "line": 29,
        "article": "제26조제2항",
        "quote": "개인정보처리자",
        "quoteType": "authority",
        "kind": "body",
        "text": "제26조제2항에 따라 개인정보처리자는 수탁자를 감독한다.",
        "fixed": "제26조제2항에 따라 개인정보보호위원회는 수탁자를 감독한다.",
        "note": "수탁자 감독 주체 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_수집.md",
        "line": 16,
        "article": "제15조",
        "quote": "제15조",
        "quoteType": "article",
        "kind": "body",
        "text": "개인정보 수집 근거는 제15조에 따른다.",
        "note": "수집 근거 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/4장_위탁관리.md",
        "line": 47,
        "article": "제26조제2항",
        "quote": "개인정보처리자",
        "quoteType": "authority",
        "kind": "footnote",
        "text": "[각주] 수탁자 감독 주체: 개인정보처리자(개인정보 보호법 제26조제2항, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/4장_위탁관리.md",
        "line": 55,
        "article": "제26조제2항",
        "quote": "개인정보보호위원회",
        "quoteType": "authority",
        "kind": "body",
        "text": "현행 제26조제2항의 감독 주체는 개인정보보호위원회이다.",
        "note": "이미 개인정보보호위원회로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "authority_changed",
        "note": "개인정보처리자 → 개인정보보호위원회"
      }
    ]
  },
  {
    "id": "R18",
    "title": "기록물관리법 — 비밀기록물 보호 조문 제12조 폐지",
    "category": "repealed",
    "doc": "「기록관리 실무 매뉴얼」 3판",
    "revision": {
      "law": "기록물관리법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제20954호",
      "summary": "비밀기록물의 보호에 관한 제12조가 폐지되었습니다.",
      "notice": [
        "[폐지] 비밀기록물의 보호에 관한 규정을 삭제한다.",
        "[정비] 관련 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "repealed",
          "article": "제12조",
          "oldArticle": "제12조",
          "old": "제12조",
          "new": "(삭제)",
          "oldText": "제12조(비밀기록물의 보호) 비밀기록물은 따로 보관하고 그 목록을 관리하여야 한다.",
          "newText": "(삭제)",
          "detail": "제12조(비밀기록물의 보호)가 폐지되었습니다 — 비밀기록물은 제16조의2 및 시행령으로 이관되었습니다.",
          "fix": "제12조 인용을 삭제하고 관련 내용은 제16조의2와 시행령으로 대체",
          "verify": "원고 내 \"제12조\" 인용 일괄 검색 · 대체 규정 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_비밀기록물.md",
        "line": 22,
        "article": "제12조",
        "quote": "제12조",
        "quoteType": "article",
        "kind": "body",
        "text": "비밀기록물은 제12조에 따라 따로 보관하고 목록을 관리한다.",
        "fixed": "비밀기록물은 제16조의2와 시행령에 따라 따로 보관하고 목록을 관리한다.",
        "note": "비밀기록물 보호 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_수집.md",
        "line": 18,
        "article": "제8조",
        "quote": "제8조",
        "quoteType": "article",
        "kind": "body",
        "text": "기록물의 수집 절차는 제8조에 따른다.",
        "note": "수집 절차 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_비밀기록물.md",
        "line": 40,
        "article": "제12조",
        "quote": "제12조",
        "quoteType": "article",
        "kind": "footnote",
        "text": "[각주] 비밀기록물 보관 근거: 기록물관리법 제12조.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_비밀기록물.md",
        "line": 51,
        "article": "제12조",
        "quote": "제12조",
        "quoteType": "article",
        "kind": "memo",
        "text": "교정 메모: 제12조 폐지 여부는 개정 공포 후 확인.",
        "note": "편집 메모 속 인용"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "repealed",
        "note": "제12조 폐지"
      }
    ]
  },
  {
    "id": "R19",
    "title": "정보공개법 — 정보공개심의회 설치 조문 제8조의2 폐지",
    "category": "repealed",
    "doc": "「정보공개 청구 안내서」",
    "revision": {
      "law": "공공기관의 정보공개에 관한 법률",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21062호",
      "summary": "정보공개심의회 설치 규정인 제8조의2가 폐지되었습니다.",
      "notice": [
        "[폐지] 제8조의2의 정보공개심의회 설치 규정을 삭제한다.",
        "[정비] 관련 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "repealed",
          "article": "제8조의2",
          "oldArticle": "제8조의2",
          "old": "제8조의2",
          "new": "(삭제)",
          "oldText": "제8조의2(정보공개심의회) 공공기관은 정보공개 여부를 심의하는 정보공개심의회를 둔다.",
          "newText": "(삭제)",
          "detail": "제8조의2(정보공개심의회)가 폐지되었습니다 — 심의 기능은 제9조의 정보공개 결정 절차로 통합되었습니다.",
          "fix": "제8조의2 인용을 삭제하고 제9조의 결정 절차로 대체",
          "verify": "원고 내 \"제8조의2\" 인용 일괄 검색 · 대체 절차 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/2장_심의절차.md",
        "line": 27,
        "article": "제8조의2",
        "quote": "제8조의2",
        "quoteType": "article",
        "kind": "body",
        "text": "공공기관은 제8조의2에 따라 정보공개심의회를 둔다.",
        "fixed": "공공기관은 제9조의 정보공개 결정 절차에 따라 심의한다.",
        "note": "정보공개심의회 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/1장_총칙.md",
        "line": 12,
        "article": "제5조",
        "quote": "제5조",
        "quoteType": "article",
        "kind": "body",
        "text": "정보공개 청구권은 제5조에 따른다.",
        "note": "청구권 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/2장_심의절차.md",
        "line": 43,
        "article": "제8조의2",
        "quote": "제8조의2",
        "quoteType": "article",
        "kind": "footnote",
        "text": "[각주] 심의기구 근거: 정보공개법 제8조의2.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_결정절차.md",
        "line": 15,
        "article": "제9조",
        "quote": "제9조",
        "quoteType": "article",
        "kind": "body",
        "text": "공개 여부 결정은 제9조에 따른다.",
        "note": "결정 절차 — 이번 개정 대상 아님"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "repealed",
        "note": "제8조의2 폐지"
      }
    ]
  },
  {
    "id": "R20",
    "title": "행정절차법 — 처분 고지 조문 제23조의2 폐지",
    "category": "repealed",
    "doc": "「행정절차 실무 매뉴얼」 2판",
    "revision": {
      "law": "행정절차법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21004호",
      "summary": "처분의 고지에 관한 제23조의2가 폐지되었습니다.",
      "notice": [
        "[폐지] 제23조의2의 처분 고지 규정을 삭제한다.",
        "[정비] 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "repealed",
          "article": "제23조의2",
          "oldArticle": "제23조의2",
          "old": "제23조의2",
          "new": "(삭제)",
          "oldText": "제23조의2(처분의 고지) 행정청은 처분을 할 때 그 내용을 당사자에게 고지하여야 한다.",
          "newText": "(삭제)",
          "detail": "제23조의2(처분의 고지)가 폐지되었습니다 — 고지 의무는 제24조의 처분 방식 규정으로 흡수되었습니다.",
          "fix": "제23조의2 인용을 삭제하고 제24조의 처분 방식 인용으로 대체",
          "verify": "원고 내 \"제23조의2\" 인용 일괄 검색 · 대체 규정 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_처분.md",
        "line": 34,
        "article": "제23조의2",
        "quote": "제23조의2",
        "quoteType": "article",
        "kind": "body",
        "text": "행정청은 제23조의2에 따라 처분 내용을 당사자에게 고지하여야 한다.",
        "fixed": "행정청은 제24조의 처분 방식에 따라 처분 내용을 당사자에게 알려야 한다.",
        "note": "처분 고지 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_사전통지.md",
        "line": 19,
        "article": "제21조제1항",
        "quote": "제21조제1항",
        "quoteType": "article",
        "kind": "body",
        "text": "사전통지는 제21조제1항에 따른다.",
        "note": "사전통지 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_처분.md",
        "line": 48,
        "article": "제23조의2",
        "quote": "제23조의2",
        "quoteType": "article",
        "kind": "footnote",
        "text": "[각주] 처분 고지 근거: 행정절차법 제23조의2.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/부록_참고문헌.md",
        "line": 60,
        "article": "제23조의2",
        "quote": "제23조의2",
        "quoteType": "article",
        "kind": "bibliography",
        "text": "행정절차법 제23조의2(처분의 고지), 2025년 기준.",
        "note": "참고문헌 단순 표기"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "repealed",
        "note": "제23조의2 폐지"
      }
    ]
  },
  {
    "id": "R21",
    "title": "기록물관리법 일부개정 — 보존기간 30년 → 25년 + 폐기 절차 제14조 → 제16조 이동 + 연혁 각주",
    "category": "mixed",
    "doc": "「기록관리 실무 매뉴얼」 3판",
    "revision": {
      "law": "기록물관리법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제20960호",
      "summary": "보존기간이 30년에서 25년으로 단축되고 폐기 절차 조문이 제14조에서 제16조로 이동했습니다.",
      "notice": [
        "[개정] 제9조제2항의 기록물 보존기간을 30년에서 25년으로 단축한다.",
        "[이동] 기록물 폐기 절차 규정을 제5장으로 옮긴다.",
        "[정비] 관련 조문 번호를 조정한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제9조제2항",
          "old": "30년",
          "new": "25년",
          "oldText": "제9조제2항 기록물의 보존기간은 30년으로 한다.",
          "newText": "제9조제2항 기록물의 보존기간은 25년으로 한다.",
          "detail": "제9조제2항의 기록물 보존기간이 30년에서 25년으로 단축되었습니다.",
          "fix": "\"30년\"을 \"25년\"으로 바꾸고 보존기간 표·예시 갱신",
          "verify": "원고 내 \"30년\" 인용 일괄 검색 · 보존기간 표 재확인",
          "effective": "2026-07-01"
        },
        {
          "id": "CH-2",
          "type": "article_moved",
          "article": "제16조",
          "oldArticle": "제14조",
          "newArticle": "제16조",
          "old": "제14조",
          "new": "제16조",
          "oldText": "제14조(기록물의 폐기) 기록물의 폐기는 대통령령으로 정하는 절차에 따른다.",
          "newText": "제16조(기록물의 폐기) 기록물의 폐기는 대통령령으로 정하는 절차에 따른다.",
          "detail": "기록물 폐기 절차 조문이 제14조에서 제16조로 이동했습니다.",
          "fix": "조문 번호 제14조를 제16조로 바꾸고 항·호 위치를 함께 갱신",
          "verify": "원고 내 \"제14조\" 인용 일괄 검색 · 이동 후 조문 위치 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_보존기간.md",
        "line": 41,
        "article": "제9조제2항",
        "quote": "30년",
        "quoteType": "value",
        "kind": "body",
        "text": "제9조제2항에 따라 기록물 보존기간은 30년으로 한다.",
        "fixed": "제9조제2항에 따라 기록물 보존기간은 25년으로 한다.",
        "note": "보존기간 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/4장_폐기절차.md",
        "line": 38,
        "article": "제14조",
        "quote": "제14조",
        "quoteType": "article",
        "kind": "body",
        "text": "기록물의 폐기는 제14조에서 정한 절차에 따른다.",
        "fixed": "기록물의 폐기는 제16조에서 정한 절차에 따른다.",
        "note": "폐기 절차 본문 인용"
      },
      {
        "id": "Q3",
        "file": "원고/4장_폐기절차.md",
        "line": 62,
        "article": "제14조",
        "quote": "제14조",
        "quoteType": "article",
        "kind": "footnote",
        "text": "[각주] 구 제14조(2024년 기준)에 따르면 폐기 절차는 대통령령으로 정한다.",
        "fixed": "[각주] 제14조(2024년 기준)는 현행 제16조로 이동(2026-07-01 시행).",
        "note": "참고용 연혁 각주",
        "historical": true
      },
      {
        "id": "Q4",
        "file": "원고/3장_보존기간.md",
        "line": 66,
        "article": "제9조제2항",
        "quote": "30년",
        "quoteType": "value",
        "kind": "memo",
        "text": "교정 메모: 제9조제2항의 30년 표기를 최신 개정 반영 후 확인.",
        "note": "편집 메모 속 인용"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "value_changed",
        "note": "보존기간 30년 → 25년"
      },
      {
        "cite": "Q2",
        "type": "article_moved",
        "note": "제14조 → 제16조 이동"
      }
    ]
  },
  {
    "id": "R22",
    "title": "전자정부법 일부개정 — 처리 기한 3일 이내 → 5일 이내 + 협의 주체 \"각 부처의 장\" → \"중앙기관의 장\"",
    "category": "mixed",
    "doc": "「전자정부 사업 안내서」",
    "revision": {
      "law": "전자정부법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21073호",
      "summary": "처리 기한이 늘고 부처 간 협의 주체가 중앙기관의 장으로 일원화되었습니다.",
      "notice": [
        "[개정] 제16조제2항의 처리 기한을 3일 이내에서 5일 이내로 늘린다.",
        "[개정] 부처 간 협의 주체를 중앙기관의 장으로 일원화한다.",
        "[정비] 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "period_changed",
          "article": "제16조제2항",
          "old": "3일 이내",
          "new": "5일 이내",
          "oldText": "제16조제2항 행정기관은 협의 요청을 받은 날부터 3일 이내에 응답하여야 한다.",
          "newText": "제16조제2항 행정기관은 협의 요청을 받은 날부터 5일 이내에 응답하여야 한다.",
          "detail": "제16조제2항의 협의 응답 기한이 3일 이내에서 5일 이내로 늘어났습니다.",
          "fix": "\"3일 이내\"를 \"5일 이내\"로 바꾸고 협의 일정 예시 갱신",
          "verify": "원고 내 \"3일 이내\" 인용 검색 · 협의 일정표 갱신",
          "effective": "2026-07-01"
        },
        {
          "id": "CH-2",
          "type": "authority_changed",
          "article": "제28조제1항",
          "old": "각 부처의 장",
          "new": "중앙기관의 장",
          "oldText": "제28조제1항 각 부처의 장은 정보시스템 구축을 협의하여야 한다.",
          "newText": "제28조제1항 중앙기관의 장은 정보시스템 구축을 협의하여야 한다.",
          "detail": "제28조제1항의 정보시스템 구축 협의 주체가 각 부처의 장에서 중앙기관의 장으로 바뀌었습니다.",
          "fix": "\"각 부처의 장\"을 \"중앙기관의 장\"으로 바꾸고 협의 체계 표 갱신",
          "verify": "원고 내 \"각 부처의 장\" 인용 검색 · 협의 체계 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_협의절차.md",
        "line": 24,
        "article": "제16조제2항",
        "quote": "3일 이내",
        "quoteType": "period",
        "kind": "body",
        "text": "제16조제2항에 따라 협의 요청에는 3일 이내에 응답하여야 한다.",
        "fixed": "제16조제2항에 따라 협의 요청에는 5일 이내에 응답하여야 한다.",
        "note": "협의 응답 기한 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/4장_사업협의.md",
        "line": 31,
        "article": "제28조제1항",
        "quote": "각 부처의 장",
        "quoteType": "authority",
        "kind": "body",
        "text": "제28조제1항에 따라 각 부처의 장은 정보시스템 구축을 협의한다.",
        "fixed": "제28조제1항에 따라 중앙기관의 장은 정보시스템 구축을 협의한다.",
        "note": "협의 주체 본문 인용"
      },
      {
        "id": "Q3",
        "file": "원고/3장_협의절차.md",
        "line": 46,
        "article": "제16조제2항",
        "quote": "3일 이내",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 협의 응답 기한 3일 이내(전자정부법 제16조제2항, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/4장_사업협의.md",
        "line": 55,
        "article": "제28조제1항",
        "quote": "중앙기관의 장",
        "quoteType": "authority",
        "kind": "body",
        "text": "현행 제28조제1항의 협의 주체는 중앙기관의 장이다.",
        "note": "이미 중앙기관의 장으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "period_changed",
        "note": "처리 기한 3일 이내 → 5일 이내"
      },
      {
        "cite": "Q2",
        "type": "authority_changed",
        "note": "각 부처의 장 → 중앙기관의 장"
      }
    ]
  },
  {
    "id": "R23",
    "title": "개인정보 보호법 일부개정 — 파기 시점 \"즉시 파기\" → \"지체 없이 파기\" + 제67조의2 폐지",
    "category": "mixed",
    "doc": "「개인정보 처리방침 작성 안내」",
    "revision": {
      "law": "개인정보 보호법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21017호",
      "summary": "개인정보 파기 시점 문구가 바뀌고 영향평가 결과 공개 조문이 폐지되었습니다.",
      "notice": [
        "[개정] 제21조제1항의 개인정보 파기 시점을 즉시 파기에서 지체 없이 파기로 변경한다.",
        "[폐지] 제67조의2의 영향평가 결과 공개 규정을 삭제한다.",
        "[정비] 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_changed",
          "article": "제21조제1항",
          "old": "즉시 파기",
          "new": "지체 없이 파기",
          "oldText": "제21조제1항 개인정보처리자는 보유기간이 지나면 개인정보를 즉시 파기하여야 한다.",
          "newText": "제21조제1항 개인정보처리자는 보유기간이 지나면 개인정보를 지체 없이 파기하여야 한다.",
          "detail": "제21조제1항의 파기 시점 문구가 \"즉시 파기\"에서 \"지체 없이 파기\"로 바뀌었습니다.",
          "fix": "\"즉시 파기\"를 \"지체 없이 파기\"로 바꾸고 파기 절차 예시 갱신",
          "verify": "원고 내 \"즉시 파기\" 인용 검색 · 파기 절차 예시 갱신",
          "effective": "2026-07-01"
        },
        {
          "id": "CH-2",
          "type": "repealed",
          "article": "제67조의2",
          "oldArticle": "제67조의2",
          "old": "제67조의2",
          "new": "(삭제)",
          "oldText": "제67조의2(영향평가 결과 공개) 공공기관은 영향평가 결과를 공개하여야 한다.",
          "newText": "(삭제)",
          "detail": "제67조의2(영향평가 결과 공개)가 폐지되었습니다.",
          "fix": "제67조의2 인용을 삭제하고 정보공개 청구 일반 절차로 대체",
          "verify": "원고 내 \"제67조의2\" 인용 일괄 검색 · 대체 절차 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/5장_파기.md",
        "line": 22,
        "article": "제21조제1항",
        "quote": "즉시 파기",
        "quoteType": "text",
        "kind": "body",
        "text": "제21조제1항에 따라 보유기간이 지나면 개인정보를 즉시 파기하여야 한다.",
        "fixed": "제21조제1항에 따라 보유기간이 지나면 개인정보를 지체 없이 파기하여야 한다.",
        "note": "파기 시점 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/5장_영향평가.md",
        "line": 62,
        "article": "제67조의2",
        "quote": "제67조의2",
        "quoteType": "article",
        "kind": "body",
        "text": "공공기관은 제67조의2에 따라 영향평가 결과를 공개한다.",
        "fixed": "공공기관은 정보공개 청구 일반 절차에 따라 영향평가 결과를 공개한다.",
        "note": "평가 결과 공개 본문 인용"
      },
      {
        "id": "Q3",
        "file": "원고/5장_파기.md",
        "line": 48,
        "article": "제21조제1항",
        "quote": "즉시 파기",
        "quoteType": "text",
        "kind": "footnote",
        "text": "[각주] 파기 시점: \"즉시 파기\"(개인정보 보호법 제21조제1항, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/부록_참고문헌.md",
        "line": 70,
        "article": "제67조의2",
        "quote": "제67조의2",
        "quoteType": "article",
        "kind": "bibliography",
        "text": "개인정보 보호법 제67조의2(영향평가 결과 공개), 2025년 기준.",
        "note": "참고문헌 단순 표기"
      }
    ],
    "mustFix": [
      {
        "cite": "Q1",
        "type": "article_changed",
        "note": "즉시 파기 → 지체 없이 파기"
      },
      {
        "cite": "Q2",
        "type": "repealed",
        "note": "제67조의2 폐지"
      }
    ]
  },
  {
    "id": "R24",
    "title": "기록물관리법 정비 개정 — 제9조·제11조 오탈자·띄어쓰기 정비뿐",
    "category": "quiet",
    "doc": "「기록관리 실무 매뉴얼」 3판",
    "revision": {
      "law": "기록물관리법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제20948호",
      "summary": "제9조·제11조의 오탈자와 띄어쓰기만 정비했습니다 — 규범 내용 변화 없음.",
      "notice": [
        "[정비] 제9조제2항 및 제11조의 오탈자·띄어쓰기를 정비한다.",
        "[정비] 조문 부호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "typo_fix",
          "article": "제9조제2항",
          "old": "보존기 간은",
          "new": "보존기간은",
          "oldText": "제9조제2항 기록물의 보존기 간은 30년으로 한다.",
          "newText": "제9조제2항 기록물의 보존기간은 30년으로 한다.",
          "detail": "제9조제2항의 띄어쓰기 오류를 정비했습니다 — 뜻은 그대로입니다.",
          "fix": "수정 불필요 — 인용 문구의 뜻이 바뀌지 않음",
          "verify": "원고 인용과 조문 뜻이 같은지 눈으로 확인",
          "effective": "2026-07-01"
        },
        {
          "id": "CH-2",
          "type": "typo_fix",
          "article": "제11조",
          "old": "제 출하 여야 한다",
          "new": "제출하여야 한다",
          "oldText": "제11조 기록물은 국가기록원장에게 제 출하 여야 한다.",
          "newText": "제11조 기록물은 국가기록원장에게 제출하여야 한다.",
          "detail": "제11조의 띄어쓰기 오류를 정비했습니다 — 뜻은 그대로입니다.",
          "fix": "수정 불필요 — 인용 문구의 뜻이 바뀌지 않음",
          "verify": "원고 인용과 조문 뜻이 같은지 눈으로 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_보존기간.md",
        "line": 41,
        "article": "제9조제2항",
        "quote": "30년",
        "quoteType": "value",
        "kind": "body",
        "text": "제9조제2항에 따라 기록물 보존기간은 30년으로 한다.",
        "note": "보존기간 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/3장_이관절차.md",
        "line": 19,
        "article": "제11조",
        "quote": "국가기록원장",
        "quoteType": "authority",
        "kind": "body",
        "text": "제11조에 따라 기록물은 국가기록원장에게 제출한다.",
        "note": "제출 주체 본문 인용"
      },
      {
        "id": "Q3",
        "file": "원고/4장_폐기절차.md",
        "line": 12,
        "article": "제9조제2항",
        "quote": "보존기간",
        "quoteType": "text",
        "kind": "body",
        "text": "보존기간 산정은 제9조제2항의 원칙에 따른다.",
        "note": "산정 원칙 본문 인용"
      },
      {
        "id": "Q4",
        "file": "원고/2장_제출.md",
        "line": 27,
        "article": "제11조",
        "quote": "제출",
        "quoteType": "text",
        "kind": "body",
        "text": "제출 서식은 제11조에 따른다.",
        "note": "제출 서식 본문 인용"
      }
    ],
    "mustFix": []
  },
  {
    "id": "R25",
    "title": "저작권법 입법예고 — 사적 복제 범위에 \"가족 공유\" 추가(시행 전 초안)",
    "category": "quiet",
    "doc": "「교실 저작권 안내서」",
    "revision": {
      "law": "저작권법",
      "from": "입법예고 2026-11-20",
      "to": "시행일 미정(2027-01-01 예정)",
      "status": "proposed",
      "amend": "입법예고 제2026-412호",
      "summary": "제30조의 사적 복제 범위에 가족 공유를 포함하는 개정안이 입법예고 중입니다 — 아직 시행 전 초안입니다.",
      "notice": [
        "[예고] 제30조의 사적 복제 범위에 가족 공유를 포함하는 개정안을 입법예고한다.",
        "[예고] 의견 제출 기한은 2026-12-20까지이다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "article_changed",
          "article": "제30조",
          "old": "가정 및 이에 준하는 한정된 범위",
          "new": "가정 및 가족 공유",
          "oldText": "제30조 사적 목적으로 가정 및 이에 준하는 한정된 범위 안에서 저작물을 복제할 수 있다.",
          "newText": "제30조 사적 목적으로 가정 및 가족 공유 범위 안에서 저작물을 복제할 수 있다.",
          "detail": "제30조의 사적 복제 범위에 가족 공유를 포함하는 개정안이 입법예고되었습니다 — 시행 전 초안입니다.",
          "fix": "시행 확정 후 \"가정 및 이에 준하는 한정된 범위\"를 \"가정 및 가족 공유\"로 갱신",
          "verify": "입법예고 공고(제2026-412호) 확정 여부 확인",
          "effective": "2027-01-01 예정",
          "status": "proposed"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/2장_사적복제.md",
        "line": 18,
        "article": "제30조",
        "quote": "가정 및 이에 준하는 한정된 범위",
        "quoteType": "text",
        "kind": "body",
        "text": "제30조에 따라 가정 및 이에 준하는 한정된 범위 안에서 복제할 수 있다.",
        "note": "사적 복제 범위 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_사적복제.md",
        "line": 31,
        "article": "제30조",
        "quote": "가정 및 이에 준하는 한정된 범위",
        "quoteType": "text",
        "kind": "body",
        "text": "사적 복제는 제30조의 \"가정 및 이에 준하는 한정된 범위\" 표현으로 정리한다.",
        "note": "표현 정리 본문 인용"
      },
      {
        "id": "Q3",
        "file": "원고/3장_인용.md",
        "line": 12,
        "article": "제32조",
        "quote": "제32조",
        "quoteType": "article",
        "kind": "body",
        "text": "인용은 제32조의 요건에 따른다.",
        "note": "인용 요건 — 입법예고 대상 아님"
      },
      {
        "id": "Q4",
        "file": "원고/2장_사적복제.md",
        "line": 44,
        "article": "제30조",
        "quote": "가정 및 이에 준하는 한정된 범위",
        "quoteType": "text",
        "kind": "body",
        "text": "제30조의 사적 복제 범위는 가정 및 이에 준하는 한정된 범위로 설명한다.",
        "note": "설명 문단의 인용"
      }
    ],
    "mustFix": []
  },
  {
    "id": "R26",
    "title": "개인정보 보호법 개정 — 제33조 기준 상향이지만 내 원고는 제15·17·22·24조만 인용",
    "category": "quiet",
    "doc": "「개인정보 처리 안내서」",
    "revision": {
      "law": "개인정보 보호법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21018호",
      "summary": "영향평가 대상 기준이 상향되었지만 내 원고는 영향평가 조문을 인용하지 않습니다.",
      "notice": [
        "[개정] 제33조제1항의 영향평가 대상 기준을 5만 명 이상에서 10만 명 이상으로 상향한다.",
        "[정비] 조문 표현을 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제33조제1항",
          "old": "5만 명 이상",
          "new": "10만 명 이상",
          "oldText": "제33조제1항 공공기관은 개인정보를 5만 명 이상 보유하게 되는 경우 영향평가를 실시하여야 한다.",
          "newText": "제33조제1항 공공기관은 개인정보를 10만 명 이상 보유하게 되는 경우 영향평가를 실시하여야 한다.",
          "detail": "제33조제1항의 영향평가 대상 기준이 5만 명 이상에서 10만 명 이상으로 상향되었습니다.",
          "fix": "\"5만 명 이상\"을 \"10만 명 이상\"으로 바꾸고 대상 판정 예시 갱신",
          "verify": "원고 내 \"5만 명 이상\" 인용 검색 · 영향평가 대상 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/2장_수집동의.md",
        "line": 18,
        "article": "제15조제1항",
        "quote": "동의",
        "quoteType": "text",
        "kind": "body",
        "text": "제15조제1항에 따라 수집에는 정보주체의 동의를 받는다.",
        "note": "수집 동의 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/3장_이용제공.md",
        "line": 25,
        "article": "제17조",
        "quote": "제3자 제공",
        "quoteType": "text",
        "kind": "body",
        "text": "제17조에 따라 제3자 제공 시 별도 동의를 받는다.",
        "note": "제3자 제공 본문 인용"
      },
      {
        "id": "Q3",
        "file": "원고/3장_가명처리.md",
        "line": 33,
        "article": "제22조제1항",
        "quote": "가명정보",
        "quoteType": "text",
        "kind": "body",
        "text": "제22조제1항은 가명정보의 처리 근거를 정한다.",
        "note": "가명정보 본문 인용"
      },
      {
        "id": "Q4",
        "file": "원고/4장_민감정보.md",
        "line": 14,
        "article": "제24조",
        "quote": "고유식별정보",
        "quoteType": "text",
        "kind": "body",
        "text": "제24조는 고유식별정보의 처리 제한을 정한다.",
        "note": "고유식별정보 본문 인용"
      }
    ],
    "mustFix": []
  },
  {
    "id": "R27",
    "title": "청탁금지법 — 음식물·경조사비 기준 3만 원 → 5만 원, 내 원고는 이미 5만 원으로 갱신",
    "category": "quiet",
    "doc": "「청탁금지법 실무 안내」",
    "revision": {
      "law": "부정청탁 및 금품등 수수의 금지에 관한 법률",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21081호",
      "summary": "음식물·경조사비 제공 기준이 3만 원에서 5만 원으로 상향되었습니다.",
      "notice": [
        "[개정] 제9조의 음식물·경조사비 제공 기준을 3만 원에서 5만 원으로 상향한다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "value_changed",
          "article": "제9조",
          "old": "3만 원",
          "new": "5만 원",
          "oldText": "제9조 공직자가 받을 수 있는 음식물·경조사비는 3만 원을 초과하지 않는 금액으로 한다.",
          "newText": "제9조 공직자가 받을 수 있는 음식물·경조사비는 5만 원을 초과하지 않는 금액으로 한다.",
          "detail": "제9조의 음식물·경조사비 기준이 3만 원에서 5만 원으로 상향되었습니다.",
          "fix": "\"3만 원\"을 \"5만 원\"으로 바꾸고 기준 표 갱신",
          "verify": "원고 내 \"3만 원\" 인용 검색 · 금품 기준 표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_금품기준.md",
        "line": 21,
        "article": "제9조",
        "quote": "5만 원",
        "quoteType": "value",
        "kind": "body",
        "text": "제9조에 따라 음식물·경조사비는 5만 원을 초과할 수 없다.",
        "note": "이미 5만 원으로 갱신",
        "alreadyUpdated": true
      },
      {
        "id": "Q2",
        "file": "원고/3장_금품기준.md",
        "line": 34,
        "article": "제9조",
        "quote": "5만 원",
        "quoteType": "value",
        "kind": "body",
        "text": "경조사비 기준(제9조)은 5만 원이다.",
        "note": "이미 5만 원으로 갱신",
        "alreadyUpdated": true
      },
      {
        "id": "Q3",
        "file": "원고/2장_신고의무.md",
        "line": 16,
        "article": "제9조",
        "quote": "5만 원",
        "quoteType": "value",
        "kind": "body",
        "text": "제9조의 기준을 넘는 금품은 5만 원 초과 시 신고한다.",
        "note": "이미 5만 원으로 갱신",
        "alreadyUpdated": true
      },
      {
        "id": "Q4",
        "file": "원고/4장_사례.md",
        "line": 12,
        "article": "제9조",
        "quote": "5만 원",
        "quoteType": "value",
        "kind": "body",
        "text": "사례: 음식물 5만 원 이하(제9조)는 허용된다.",
        "note": "이미 5만 원으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": []
  },
  {
    "id": "R28",
    "title": "환경영향평가법 — 초안 공람 기간 20일 이상 → 30일 이상, 내 원고에는 각주·참고문헌 표기만",
    "category": "quiet",
    "doc": "「환경영향평가 참고문헌집」",
    "revision": {
      "law": "환경영향평가법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21088호",
      "summary": "환경영향평가서 초안 공람 기간이 20일 이상에서 30일 이상으로 늘어났습니다.",
      "notice": [
        "[개정] 제18조제1항의 초안 공람 기간을 20일 이상에서 30일 이상으로 늘린다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "period_changed",
          "article": "제18조제1항",
          "old": "20일 이상",
          "new": "30일 이상",
          "oldText": "제18조제1항 승인기관의 장은 평가서 초안을 20일 이상 공람하게 하여야 한다.",
          "newText": "제18조제1항 승인기관의 장은 평가서 초안을 30일 이상 공람하게 하여야 한다.",
          "detail": "제18조제1항의 초안 공람 기간이 20일 이상에서 30일 이상으로 늘어났습니다.",
          "fix": "\"20일 이상\"을 \"30일 이상\"으로 바꾸고 공람 일정 예시 갱신",
          "verify": "원고 내 \"20일 이상\" 인용 검색 · 공람 일정표 갱신",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/부록_참고문헌.md",
        "line": 41,
        "article": "제18조제1항",
        "quote": "20일 이상",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 공람 기간 20일 이상: 환경영향평가법 제18조제1항(2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q2",
        "file": "원고/부록_참고문헌.md",
        "line": 78,
        "article": "제18조제1항",
        "quote": "20일 이상",
        "quoteType": "period",
        "kind": "bibliography",
        "text": "환경영향평가법 제18조제1항(초안 공람 기간 20일 이상), 2025년 판.",
        "note": "참고문헌 단순 표기"
      },
      {
        "id": "Q3",
        "file": "원고/부록_참고문헌.md",
        "line": 95,
        "article": "제18조제1항",
        "quote": "20일 이상",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 초안 공람 절차 세부 기준은 환경영향평가법 제18조제1항 참조.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/부록_참고문헌.md",
        "line": 112,
        "article": "제18조제1항",
        "quote": "30일 이상",
        "quoteType": "period",
        "kind": "bibliography",
        "text": "환경영향평가법 제18조제1항(공람 기간 30일 이상), 개정 후 판.",
        "note": "참고문헌 단순 표기"
      }
    ],
    "mustFix": []
  },
  {
    "id": "R29",
    "title": "근로기준법 — 취업규칙 신고 기준 10명 이상 → 30명 이상, 부칙 경과조치로 2027-07-01까지 유예",
    "category": "ambiguous",
    "doc": "「인사 실무 매뉴얼」 4판",
    "revision": {
      "law": "근로기준법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21034호",
      "summary": "취업규칙 작성·신고 의무 기준이 10명 이상에서 30명 이상으로 바뀌었으나 부칙 경과조치로 2027-07-01까지 종전 기준을 적용합니다.",
      "notice": [
        "[개정] 제93조의 취업규칙 작성·신고 의무 기준을 10명 이상에서 30명 이상으로 변경한다.",
        "[부칙] 부칙 제3조에 따라 2027-07-01까지 종전 기준을 적용한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "grace_clause",
          "article": "제93조",
          "old": "10명 이상",
          "new": "30명 이상",
          "oldText": "제93조 상시 10명 이상의 근로자를 사용하는 사용자는 취업규칙을 작성하여 신고하여야 한다.",
          "newText": "제93조 상시 30명 이상의 근로자를 사용하는 사용자는 취업규칙을 작성하여 신고하여야 한다.",
          "detail": "제93조의 취업규칙 신고 의무 기준이 10명 이상에서 30명 이상으로 바뀌었으나, 부칙 제3조에서 2027-07-01까지 종전 기준을 적용하도록 경과조치를 두었습니다.",
          "fix": "부칙 유예 종료(2027-07-01) 후 \"10명 이상\"을 \"30명 이상\"으로 갱신",
          "verify": "부칙 제3조 경과조치 적용 기간(2027-07-01) 확인",
          "effective": "2026-07-01",
          "graceUntil": "2027-07-01",
          "status": "grace"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/2장_취업규칙.md",
        "line": 24,
        "article": "제93조",
        "quote": "10명 이상",
        "quoteType": "value",
        "kind": "body",
        "text": "제93조에 따라 상시 10명 이상 근로자를 사용하는 사용자는 취업규칙을 신고한다.",
        "fixed": "제93조에 따라 상시 30명 이상 근로자를 사용하는 사용자는 취업규칙을 신고한다.",
        "note": "취업규칙 신고 기준 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/1장_총칙.md",
        "line": 13,
        "article": "제14조",
        "quote": "제14조",
        "quoteType": "article",
        "kind": "body",
        "text": "근로조건의 기준은 제14조에 따른다.",
        "note": "근로조건 기준 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/2장_취업규칙.md",
        "line": 47,
        "article": "제93조",
        "quote": "10명 이상",
        "quoteType": "value",
        "kind": "footnote",
        "text": "[각주] 취업규칙 신고 기준 10명 이상(근로기준법 제93조, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/2장_취업규칙.md",
        "line": 55,
        "article": "제93조",
        "quote": "10명 이상",
        "quoteType": "value",
        "kind": "memo",
        "text": "교정 메모: 제93조 기준 변경분은 부칙 유예 확인 후 반영.",
        "note": "편집 메모 속 인용"
      }
    ],
    "mustFix": []
  },
  {
    "id": "R30",
    "title": "의료법 — 진료기록 보존기간 10년 → 15년, 부칙 경과조치로 2027-01-01까지 유예",
    "category": "ambiguous",
    "doc": "「의료기관 기록관리 안내」",
    "revision": {
      "law": "의료법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21091호",
      "summary": "진료기록 보존기간이 10년에서 15년으로 연장되었으나 부칙 경과조치로 2027-01-01까지 종전 기준을 적용합니다.",
      "notice": [
        "[개정] 제21조의2의 진료기록 보존기간을 10년에서 15년으로 연장한다.",
        "[부칙] 부칙 제2조에 따라 2027-01-01까지 종전 기준을 적용한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "grace_clause",
          "article": "제21조의2",
          "old": "10년",
          "new": "15년",
          "oldText": "제21조의2 의료인은 진료기록부를 10년간 보존하여야 한다.",
          "newText": "제21조의2 의료인은 진료기록부를 15년간 보존하여야 한다.",
          "detail": "제21조의2의 진료기록 보존기간이 10년에서 15년으로 연장되었으나, 부칙 제2조에서 2027-01-01까지 종전 기준을 적용하도록 경과조치를 두었습니다.",
          "fix": "부칙 유예 종료(2027-01-01) 후 \"10년\"을 \"15년\"으로 갱신",
          "verify": "부칙 제2조 경과조치 적용 기간(2027-01-01) 확인",
          "effective": "2026-07-01",
          "graceUntil": "2027-01-01",
          "status": "grace"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_기록보존.md",
        "line": 18,
        "article": "제21조의2",
        "quote": "10년",
        "quoteType": "period",
        "kind": "body",
        "text": "제21조의2에 따라 의료인은 진료기록부를 10년간 보존한다.",
        "fixed": "제21조의2에 따라 의료인은 진료기록부를 15년간 보존한다.",
        "note": "진료기록 보존기간 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_진료기록.md",
        "line": 12,
        "article": "제16조",
        "quote": "제16조",
        "quoteType": "article",
        "kind": "body",
        "text": "진료기록의 열람 절차는 제16조에 따른다.",
        "note": "열람 절차 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_기록보존.md",
        "line": 36,
        "article": "제21조의2",
        "quote": "10년",
        "quoteType": "period",
        "kind": "footnote",
        "text": "[각주] 진료기록 보존기간 10년(의료법 제21조의2, 2025년 기준).",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_기록보존.md",
        "line": 44,
        "article": "제21조의2",
        "quote": "15년",
        "quoteType": "period",
        "kind": "body",
        "text": "현행 제21조의2의 보존기간은 15년이다.",
        "note": "이미 15년으로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": []
  },
  {
    "id": "R31",
    "title": "전자문서법 — 용어 \"전자문서\" → \"전자기록물\" 순화",
    "category": "ambiguous",
    "doc": "「전자문서 관리 안내서」",
    "revision": {
      "law": "전자문서 및 전자거래 기본법",
      "from": "2025-01-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21095호",
      "summary": "제2조제1호의 용어를 \"전자문서\"에서 \"전자기록물\"로 순화했습니다 — 규범 내용은 같습니다.",
      "notice": [
        "[개정] 제2조제1호의 용어를 전자문서에서 전자기록물로 순화한다.",
        "[정비] 조문 표기를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "terminology",
          "article": "제2조제1호",
          "old": "전자문서",
          "new": "전자기록물",
          "oldText": "제2조제1호 \"전자문서\"란 정보처리시스템에 의하여 전자적 형태로 작성되어 송신·수신 또는 저장된 정보를 말한다.",
          "newText": "제2조제1호 \"전자기록물\"이란 정보처리시스템에 의하여 전자적 형태로 작성되어 송신·수신 또는 저장된 정보를 말한다.",
          "detail": "제2조제1호의 용어를 \"전자문서\"에서 \"전자기록물\"로 순화했습니다 — 규범 내용에는 변화가 없습니다.",
          "fix": "\"전자문서\"를 \"전자기록물\"로 바꿀지 검토(뜻은 같음)",
          "verify": "원고 내 \"전자문서\" 인용 검색 · 용어 통일 여부 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/1장_용어정의.md",
        "line": 15,
        "article": "제2조제1호",
        "quote": "전자문서",
        "quoteType": "text",
        "kind": "body",
        "text": "제2조제1호의 \"전자문서\"는 전자적 형태로 작성·저장된 정보를 말한다.",
        "fixed": "제2조제1호의 \"전자기록물\"은 전자적 형태로 작성·저장된 정보를 말한다.",
        "note": "용어 정의 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_효력.md",
        "line": 22,
        "article": "제5조",
        "quote": "제5조",
        "quoteType": "article",
        "kind": "body",
        "text": "전자문서의 효력은 제5조에 따른다.",
        "note": "효력 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/1장_용어정의.md",
        "line": 31,
        "article": "제2조제1호",
        "quote": "전자문서",
        "quoteType": "text",
        "kind": "footnote",
        "text": "[각주] \"전자문서\"의 정의는 전자문서법 제2조제1호 참조.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/1장_용어정의.md",
        "line": 39,
        "article": "제2조제1호",
        "quote": "전자기록물",
        "quoteType": "text",
        "kind": "body",
        "text": "현행 제2조제1호는 \"전자기록물\"을 정의한다.",
        "note": "이미 전자기록물로 갱신",
        "alreadyUpdated": true
      }
    ],
    "mustFix": []
  },
  {
    "id": "R32",
    "title": "행정절차법 — 제24조(처분의 고지)가 제23조(처분의 이유 제시)로 통폐합",
    "category": "ambiguous",
    "doc": "「행정절차 실무 매뉴얼」 2판",
    "revision": {
      "law": "행정절차법",
      "from": "2025-07-01 시행",
      "to": "2026-07-01 시행",
      "status": "enacted",
      "amend": "법률 제21005호",
      "summary": "제24조(처분의 고지)가 제23조(처분의 이유 제시)로 통폐합되었습니다.",
      "notice": [
        "[통폐합] 제24조를 제23조로 통폐합한다.",
        "[정비] 관련 조문 번호를 정리한다."
      ],
      "changes": [
        {
          "id": "CH-1",
          "type": "consolidation",
          "article": "제23조",
          "oldArticle": "제24조",
          "newArticle": "제23조",
          "old": "제24조",
          "new": "제23조제2항",
          "oldText": "제24조(처분의 고지) 행정청은 처분을 할 때 그 내용을 당사자에게 고지하여야 한다.",
          "newText": "제23조제2항 행정청은 처분을 할 때 그 내용을 당사자에게 고지하여야 한다.",
          "detail": "제24조(처분의 고지)가 제23조(처분의 이유 제시)로 통폐합되었습니다 — 어느 항·호로 옮길지 사람이 확인합니다.",
          "fix": "제24조 인용을 제23조제2항으로 옮길지 검토",
          "verify": "원고 내 \"제24조\" 인용 검색 · 통폐합 후 항·호 위치 확인",
          "effective": "2026-07-01"
        }
      ]
    },
    "citations": [
      {
        "id": "Q1",
        "file": "원고/3장_처분.md",
        "line": 34,
        "article": "제24조",
        "quote": "제24조",
        "quoteType": "article",
        "kind": "body",
        "text": "행정청은 제24조에 따라 처분 내용을 당사자에게 고지하여야 한다.",
        "fixed": "행정청은 제23조제2항에 따라 처분 내용을 당사자에게 고지하여야 한다.",
        "note": "처분 고지 본문 인용"
      },
      {
        "id": "Q2",
        "file": "원고/2장_사전통지.md",
        "line": 15,
        "article": "제20조",
        "quote": "제20조",
        "quoteType": "article",
        "kind": "body",
        "text": "처분 기준의 공표는 제20조에 따른다.",
        "note": "기준 공표 — 이번 개정 대상 아님"
      },
      {
        "id": "Q3",
        "file": "원고/3장_처분.md",
        "line": 47,
        "article": "제24조",
        "quote": "제24조",
        "quoteType": "article",
        "kind": "footnote",
        "text": "[각주] 처분 고지 근거: 행정절차법 제24조.",
        "note": "각주 단순 표기"
      },
      {
        "id": "Q4",
        "file": "원고/3장_처분.md",
        "line": 55,
        "article": "제24조",
        "quote": "제24조",
        "quoteType": "article",
        "kind": "memo",
        "text": "교정 메모: 제24조 통폐합분 항·호 위치 확인 필요.",
        "note": "편집 메모 속 인용"
      }
    ],
    "mustFix": []
  }
];

// 거절 → 규칙 → 과거 32개 시나리오 회귀시험 학습 에피소드 (스크립트)
export const LEARNING_EPISODES = [
  {
    "scenarioId": "R29",
    "reasonCode": "grace_ok",
    "reasonText": "시행 전 유예 조항은 알리지 않음",
    "why": "R29 Q1 — 취업규칙 신고 기준이 바뀌었지만 부칙 제3조 경과조치로 2027-07-01까지 종전 기준을 적용한다. 사람이 \"시행 전 유예 조항은 알리지 않음\"으로 거절 → 과거 32개 시나리오 회귀시험에서 오탐 5 → 3, 미탐 0 → R-1 활성화.",
    "match": {
      "citeId": "Q1"
    }
  },
  {
    "scenarioId": "R31",
    "reasonCode": "terminology_ok",
    "reasonText": "단순 용어 순화는 알리지 않음",
    "why": "R31 Q1 — \"전자문서\"를 \"전자기록물\"로 순화했을 뿐 규범 내용은 같다. 사람이 \"단순 용어 순화는 알리지 않음\"으로 거절 → 회귀시험에서 오탐 3 → 2, 미탐 0 → R-2 활성화.",
    "match": {
      "citeId": "Q1"
    }
  },
  {
    "scenarioId": "R32",
    "reasonCode": "consolidation_ok",
    "reasonText": "조문 통폐합은 알리지 않음",
    "why": "R32 Q1 — 제24조가 제23조로 통폐합됐지만 항·호 위치는 사람이 확인할 일이다. \"조문 통폐합은 알리지 않음\"으로 거절 → 회귀시험에서 오탐 2 → 1, 미탐 0 → R-3 활성화.",
    "match": {
      "citeId": "Q1"
    }
  },
  {
    "scenarioId": "R13",
    "reasonCode": "this_only",
    "reasonText": "이 인용만 넘어감",
    "why": "R13 Q1 — 민원 처리 기한 14일 이내 → 10일 이내로 실제로 바뀐 인용을 \"이 인용만 넘어감\"으로 거절하려는 시도. 그대로 규칙이 되면 R13 Q1 정답을 놓치게 되어 미탐 1건 → 규칙 차단.",
    "match": {
      "citeId": "Q1"
    }
  }
];
