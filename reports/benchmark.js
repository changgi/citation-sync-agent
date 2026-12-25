export const BENCHMARK = {
  "generatedAt": "2026-12-25T12:22:06.311Z",
  "corpus": {
    "scenarios": 32,
    "mustFix": 26,
    "citations": 128,
    "quietCitations": 97,
    "grayAlerts": 5,
    "byCategory": {
      "article_moved": 3,
      "article_changed": 3,
      "value_changed": 4,
      "period_changed": 3,
      "authority_changed": 4,
      "repealed": 3,
      "mixed": 3,
      "quiet": 5,
      "ambiguous": 4
    },
    "byKind": {
      "body": 90,
      "footnote": 26,
      "bibliography": 7,
      "memo": 5
    },
    "mustByType": {
      "article_moved": 4,
      "article_changed": 4,
      "value_changed": 5,
      "period_changed": 4,
      "authority_changed": 5,
      "repealed": 4
    },
    "quietByClass": {
      "unquoted_article": 29,
      "footnote_style": 32,
      "already_updated": 22,
      "not_affected_scope": 1,
      "editorial_memo": 5,
      "typo_fix": 4,
      "proposed_only": 4
    }
  },
  "repeat": 7,
  "systems": {
    "baseline": {
      "name": "baseline",
      "runs": 7,
      "scenarios": 32,
      "mustFix": 26,
      "tp": 17,
      "fp": 60,
      "fn": 9,
      "precision": 0.221,
      "recall": 0.654,
      "f1": 0.33,
      "falseAlarmRate": 0.779,
      "falseAlarmPerScenario": 1.875,
      "scenariosWithFalseAlarm": 27,
      "latencyMs": {
        "n": 224,
        "mean": 0.017,
        "sd": 0.043,
        "min": 0.01,
        "median": 0.01,
        "p95": 0.02,
        "max": 0.46
      },
      "precisionRange": [
        0.221,
        0.221
      ],
      "recallRange": [
        0.654,
        0.654
      ],
      "f1Range": [
        0.33,
        0.33
      ],
      "perRun": [
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.048
        },
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.014
        },
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.013
        },
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.013
        },
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.01
        },
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.01
        },
        {
          "tp": 17,
          "fp": 60,
          "fn": 9,
          "precision": 0.221,
          "recall": 0.654,
          "f1": 0.33,
          "meanLatencyMs": 0.012
        }
      ],
      "perScenario": [
        {
          "id": "R01",
          "title": "기록물관리법 — 기록물 폐기 절차가 제14조 → 제16조로 이동",
          "category": "article_moved",
          "tp": 0,
          "fp": 0,
          "fn": 1,
          "falsePositives": [],
          "misses": [
            {
              "cite": "Q1",
              "type": "article_moved",
              "note": "제14조 → 제16조 이동"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R02",
          "title": "행정절차법 — 이의신청 절차가 제36조 → 제38조로 이동",
          "category": "article_moved",
          "tp": 0,
          "fp": 0,
          "fn": 1,
          "falsePositives": [],
          "misses": [
            {
              "cite": "Q1",
              "type": "article_moved",
              "note": "제36조 → 제38조 이동"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R03",
          "title": "개인정보 보호법 — 고충처리 절차가 제38조 → 제40조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제38조 \"제38조\" — 개정 알림 줄에 이름이 보임 \"[이동] 고충처리 절차를 제38조에서 제40조로 이동한다.\" (원고/6장_구제절차.md:49)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제40조 \"제40조\" — 개정 알림 줄에 이름이 보임 \"[이동] 고충처리 절차를 제38조에서 제40조로 이동한다.\" (원고/6장_구제절차.md:57)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R04",
          "title": "공공데이터법 — 제공 요청 처리 방식이 \"직접 확인\" → \"서면 확인\"",
          "category": "article_changed",
          "tp": 0,
          "fp": 0,
          "fn": 1,
          "falsePositives": [],
          "misses": [
            {
              "cite": "Q1",
              "type": "article_changed",
              "note": "직접 확인 → 서면 확인"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R05",
          "title": "근로기준법 — 연차유급휴가 요건이 \"1년 이상 계속 근로\" → \"6개월 이상 계속 근로\"",
          "category": "article_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제60조제1항 \"1년 이상 계속 근로\" — 개정 알림 줄에 이름이 보임 \"[개정] 제60조제1항의 연차유급휴가 발생 요건을 1년 이상 계속 근로에서 6개월 이상 계속 근로로 완화한다.\" (원고/3장_휴가.md:63)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제60조제1항 \"6개월 이상 계속 근로\" — 개정 알림 줄에 이름이 보임 \"[개정] 제60조제1항의 연차유급휴가 발생 요건을 1년 이상 계속 근로에서 6개월 이상 계속 근로로 완화한다.\" (원고/3장_휴가.md:71"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R06",
          "title": "저작권법 — 수업 목적 복제 범위에 \"온라인 수업\" 추가",
          "category": "article_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제35조의2제1항 \"교실 수업\" — 개정 알림 줄에 이름이 보임 \"[개정] 제35조의2제1항의 수업 목적 복제 범위에 온라인 수업을 포함한다.\" (원고/부록_참고문헌.md:58)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제35조의2제1항 \"교실 수업\" — 개정 알림 줄에 이름이 보임 \"[개정] 제35조의2제1항의 수업 목적 복제 범위에 온라인 수업을 포함한다.\" (원고/2장_수업활용.md:77)"
            }
          ],
          "misses": [],
          "latencyMs": 0.02
        },
        {
          "id": "R07",
          "title": "기록물관리법 — 기록물 보존기간이 30년 → 25년",
          "category": "value_changed",
          "tp": 0,
          "fp": 1,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제9조제2항 \"25년\" — 개정 알림 줄에 이름이 보임 \"[개정] 기록물 보존기간을 25년으로 단축한다.\" (원고/3장_보존기간.md:70)"
            }
          ],
          "misses": [
            {
              "cite": "Q1",
              "type": "value_changed",
              "note": "보존기간 30년 → 25년"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R08",
          "title": "개인정보 보호법 — 영향평가 대상이 \"5만 명 이상\" → \"10만 명 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제33조제1항 \"5만 명 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제33조제1항의 개인정보 영향평가 대상 기준을 5만 명 이상에서 10만 명 이상으로 상향한다.\" (원고/5장_영향평가.md:47)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제33조제1항 \"10만 명 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제33조제1항의 개인정보 영향평가 대상 기준을 5만 명 이상에서 10만 명 이상으로 상향한다.\" (원고/5장_영향평가.md:55)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R09",
          "title": "산업안전보건법 — 안전관리자 선임 기준이 \"50인 이상\" → \"100인 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제17조제1항 \"100인 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제17조제1항의 안전관리자 선임 기준을 50인 이상에서 100인 이상 사업장으로 조정한다.\" (원고/3장_안전조직.md:44)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제17조제1항 \"50인 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제17조제1항의 안전관리자 선임 기준을 50인 이상에서 100인 이상 사업장으로 조정한다.\" (원고/3장_안전조직.md:52)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R10",
          "title": "중대재해처벌법 — 안전보건교육 이수시간이 \"16시간 이상\" → \"24시간 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제19조제2항 \"16시간 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제19조제2항의 안전보건교육 이수시간을 16시간 이상에서 24시간 이상으로 확대한다.\" (원고/4장_교육훈련.md:60)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제19조제2항 \"24시간 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제19조제2항의 안전보건교육 이수시간을 16시간 이상에서 24시간 이상으로 확대한다.\" (원고/4장_교육훈련.md:68)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R11",
          "title": "행정절차법 — 의견제출 기한이 \"10일 이상\" → \"15일 이상\"",
          "category": "period_changed",
          "tp": 0,
          "fp": 1,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제45조 \"15일 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 사전통지에 따른 의견제출 기한을 15일 이상으로 늘린다.\" (원고/4장_의견제출.md:52)"
            }
          ],
          "misses": [
            {
              "cite": "Q1",
              "type": "period_changed",
              "note": "의견제출 기한 10일 이상 → 15일 이상"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R12",
          "title": "정보공개법 — 정보공개 결정 기한이 \"10일 이내\" → \"7일 이내\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제11조제1항 \"10일 이내\" — 개정 알림 줄에 이름이 보임 \"[개정] 제11조제1항의 정보공개 결정 기한을 10일 이내에서 7일 이내로 단축한다.\" (원고/3장_처리절차.md:48)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제11조제1항 \"7일 이내\" — 개정 알림 줄에 이름이 보임 \"[개정] 제11조제1항의 정보공개 결정 기한을 10일 이내에서 7일 이내로 단축한다.\" (원고/3장_처리절차.md:56)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R13",
          "title": "민원 처리에 관한 법률 — 민원 처리 기한이 \"14일 이내\" → \"10일 이내\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제17조제1항 \"14일 이내\" — 개정 알림 줄에 이름이 보임 \"[개정] 제17조제1항의 민원 처리 기한을 14일 이내에서 10일 이내로 단축한다.\" (원고/2장_처리기한.md:45)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제17조제1항 \"10일 이내\" — 개정 알림 줄에 이름이 보임 \"[개정] 제17조제1항의 민원 처리 기한을 14일 이내에서 10일 이내로 단축한다.\" (원고/2장_처리기한.md:53)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R14",
          "title": "기록물관리법 — 제출 주체가 \"국가기록원장\" → \"기록물관리책임자\"",
          "category": "authority_changed",
          "tp": 0,
          "fp": 1,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제11조 \"기록물관리책임자\" — 개정 알림 줄에 이름이 보임 \"[개정] 기록물 이관·제출의 주체를 기록물관리책임자로 일원화한다.\" (원고/3장_이관절차.md:44)"
            }
          ],
          "misses": [
            {
              "cite": "Q1",
              "type": "authority_changed",
              "note": "국가기록원장 → 기록물관리책임자"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R15",
          "title": "전자정부법 — 접근성 점검 주체가 \"행정안전부장관\" → \"디지털정부혁신책임관\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제44조제1항 \"행정안전부장관\" — 개정 알림 줄에 이름이 보임 \"[개정] 제44조제1항의 전자정부 서비스 접근성 점검 주체를 행정안전부장관에서 디지털정부혁신책임관으로 변경한다.\" (원고/5장_접근성.md:49)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제44조제1항 \"디지털정부혁신책임관\" — 개정 알림 줄에 이름이 보임 \"[개정] 제44조제1항의 전자정부 서비스 접근성 점검 주체를 행정안전부장관에서 디지털정부혁신책임관으로 변경한다.\" (원고/5장_접근성.md:57"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R16",
          "title": "공공기관운영법 — 감독 주체가 \"기획재정부장관\" → \"주무기관의 장\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제50조제1항 \"기획재정부장관\" — 개정 알림 줄에 이름이 보임 \"[개정] 제50조제1항의 공공기관 감독 주체를 기획재정부장관에서 주무기관의 장으로 조정한다.\" (원고/부록_참고문헌.md:62)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제50조제1항 \"주무기관의 장\" — 개정 알림 줄에 이름이 보임 \"[개정] 제50조제1항의 공공기관 감독 주체를 기획재정부장관에서 주무기관의 장으로 조정한다.\" (원고/3장_감독체계.md:48)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R17",
          "title": "개인정보 보호법 — 수탁자 감독 주체가 \"개인정보처리자\" → \"개인정보보호위원회\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제26조제2항 \"개인정보처리자\" — 개정 알림 줄에 이름이 보임 \"[개정] 제26조제2항의 수탁자 감독 주체를 개인정보보호위원회로 변경한다.\" (원고/4장_위탁관리.md:47)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제26조제2항 \"개인정보보호위원회\" — 개정 알림 줄에 이름이 보임 \"[개정] 제26조제2항의 수탁자 감독 주체를 개인정보보호위원회로 변경한다.\" (원고/4장_위탁관리.md:55)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R18",
          "title": "기록물관리법 — 비밀기록물 보호 조문 제12조 폐지",
          "category": "repealed",
          "tp": 0,
          "fp": 0,
          "fn": 1,
          "falsePositives": [],
          "misses": [
            {
              "cite": "Q1",
              "type": "repealed",
              "note": "제12조 폐지"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R19",
          "title": "정보공개법 — 정보공개심의회 설치 조문 제8조의2 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제8조의2 \"제8조의2\" — 개정 알림 줄에 이름이 보임 \"[폐지] 제8조의2의 정보공개심의회 설치 규정을 삭제한다.\" (원고/2장_심의절차.md:43)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R20",
          "title": "행정절차법 — 처분 고지 조문 제23조의2 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제23조의2 \"제23조의2\" — 개정 알림 줄에 이름이 보임 \"[폐지] 제23조의2의 처분 고지 규정을 삭제한다.\" (원고/3장_처분.md:48)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제23조의2 \"제23조의2\" — 개정 알림 줄에 이름이 보임 \"[폐지] 제23조의2의 처분 고지 규정을 삭제한다.\" (원고/부록_참고문헌.md:60)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R21",
          "title": "기록물관리법 일부개정 — 보존기간 30년 → 25년 + 폐기 절차 제14조 → 제16조 이동 + 연혁 각주",
          "category": "mixed",
          "tp": 1,
          "fp": 1,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제9조제2항 \"30년\" — 개정 알림 줄에 이름이 보임 \"[개정] 제9조제2항의 기록물 보존기간을 30년에서 25년으로 단축한다.\" (원고/3장_보존기간.md:66)"
            }
          ],
          "misses": [
            {
              "cite": "Q2",
              "type": "article_moved",
              "note": "제14조 → 제16조 이동"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R22",
          "title": "전자정부법 일부개정 — 처리 기한 3일 이내 → 5일 이내 + 협의 주체 \"각 부처의 장\" → \"중앙기관의 장\"",
          "category": "mixed",
          "tp": 1,
          "fp": 2,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제16조제2항 \"3일 이내\" — 개정 알림 줄에 이름이 보임 \"[개정] 제16조제2항의 처리 기한을 3일 이내에서 5일 이내로 늘린다.\" (원고/3장_협의절차.md:46)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제28조제1항 \"중앙기관의 장\" — 개정 알림 줄에 이름이 보임 \"[개정] 부처 간 협의 주체를 중앙기관의 장으로 일원화한다.\" (원고/4장_사업협의.md:55)"
            }
          ],
          "misses": [
            {
              "cite": "Q2",
              "type": "authority_changed",
              "note": "각 부처의 장 → 중앙기관의 장"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "R23",
          "title": "개인정보 보호법 일부개정 — 파기 시점 \"즉시 파기\" → \"지체 없이 파기\" + 제67조의2 폐지",
          "category": "mixed",
          "tp": 2,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제21조제1항 \"즉시 파기\" — 개정 알림 줄에 이름이 보임 \"[개정] 제21조제1항의 개인정보 파기 시점을 즉시 파기에서 지체 없이 파기로 변경한다.\" (원고/5장_파기.md:48)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제67조의2 \"제67조의2\" — 개정 알림 줄에 이름이 보임 \"[폐지] 제67조의2의 영향평가 결과 공개 규정을 삭제한다.\" (원고/부록_참고문헌.md:70)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R24",
          "title": "기록물관리법 정비 개정 — 제9조·제11조 오탈자·띄어쓰기 정비뿐",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제9조제2항 \"30년\" — 개정 알림 줄에 이름이 보임 \"[정비] 제9조제2항 및 제11조의 오탈자·띄어쓰기를 정비한다.\" (원고/3장_보존기간.md:41)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q2",
              "text": "제11조 \"국가기록원장\" — 개정 알림 줄에 이름이 보임 \"[정비] 제9조제2항 및 제11조의 오탈자·띄어쓰기를 정비한다.\" (원고/3장_이관절차.md:19)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제9조제2항 \"보존기간\" — 개정 알림 줄에 이름이 보임 \"[정비] 제9조제2항 및 제11조의 오탈자·띄어쓰기를 정비한다.\" (원고/4장_폐기절차.md:12)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제11조 \"제출\" — 개정 알림 줄에 이름이 보임 \"[정비] 제9조제2항 및 제11조의 오탈자·띄어쓰기를 정비한다.\" (원고/2장_제출.md:27)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R25",
          "title": "저작권법 입법예고 — 사적 복제 범위에 \"가족 공유\" 추가(시행 전 초안)",
          "category": "quiet",
          "tp": 0,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제30조 \"가정 및 이에 준하는 한정된 범위\" — 개정 알림 줄에 이름이 보임 \"[예고] 제30조의 사적 복제 범위에 가족 공유를 포함하는 개정안을 입법예고한다.\" (원고/2장_사적복제.md:18)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q2",
              "text": "제30조 \"가정 및 이에 준하는 한정된 범위\" — 개정 알림 줄에 이름이 보임 \"[예고] 제30조의 사적 복제 범위에 가족 공유를 포함하는 개정안을 입법예고한다.\" (원고/2장_사적복제.md:31)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제30조 \"가정 및 이에 준하는 한정된 범위\" — 개정 알림 줄에 이름이 보임 \"[예고] 제30조의 사적 복제 범위에 가족 공유를 포함하는 개정안을 입법예고한다.\" (원고/2장_사적복제.md:44)"
            }
          ],
          "misses": [],
          "latencyMs": 0.02
        },
        {
          "id": "R26",
          "title": "개인정보 보호법 개정 — 제33조 기준 상향이지만 내 원고는 제15·17·22·24조만 인용",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.02
        },
        {
          "id": "R27",
          "title": "청탁금지법 — 음식물·경조사비 기준 3만 원 → 5만 원, 내 원고는 이미 5만 원으로 갱신",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제9조 \"5만 원\" — 개정 알림 줄에 이름이 보임 \"[개정] 제9조의 음식물·경조사비 제공 기준을 3만 원에서 5만 원으로 상향한다.\" (원고/3장_금품기준.md:21)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q2",
              "text": "제9조 \"5만 원\" — 개정 알림 줄에 이름이 보임 \"[개정] 제9조의 음식물·경조사비 제공 기준을 3만 원에서 5만 원으로 상향한다.\" (원고/3장_금품기준.md:34)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제9조 \"5만 원\" — 개정 알림 줄에 이름이 보임 \"[개정] 제9조의 음식물·경조사비 제공 기준을 3만 원에서 5만 원으로 상향한다.\" (원고/2장_신고의무.md:16)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제9조 \"5만 원\" — 개정 알림 줄에 이름이 보임 \"[개정] 제9조의 음식물·경조사비 제공 기준을 3만 원에서 5만 원으로 상향한다.\" (원고/4장_사례.md:12)"
            }
          ],
          "misses": [],
          "latencyMs": 0.02
        },
        {
          "id": "R28",
          "title": "환경영향평가법 — 초안 공람 기간 20일 이상 → 30일 이상, 내 원고에는 각주·참고문헌 표기만",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제18조제1항 \"20일 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제18조제1항의 초안 공람 기간을 20일 이상에서 30일 이상으로 늘린다.\" (원고/부록_참고문헌.md:41)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q2",
              "text": "제18조제1항 \"20일 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제18조제1항의 초안 공람 기간을 20일 이상에서 30일 이상으로 늘린다.\" (원고/부록_참고문헌.md:78)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제18조제1항 \"20일 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제18조제1항의 초안 공람 기간을 20일 이상에서 30일 이상으로 늘린다.\" (원고/부록_참고문헌.md:95)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제18조제1항 \"30일 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제18조제1항의 초안 공람 기간을 20일 이상에서 30일 이상으로 늘린다.\" (원고/부록_참고문헌.md:112)"
            }
          ],
          "misses": [],
          "latencyMs": 0.02
        },
        {
          "id": "R29",
          "title": "근로기준법 — 취업규칙 신고 기준 10명 이상 → 30명 이상, 부칙 경과조치로 2027-07-01까지 유예",
          "category": "ambiguous",
          "tp": 0,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제93조 \"10명 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제93조의 취업규칙 작성·신고 의무 기준을 10명 이상에서 30명 이상으로 변경한다.\" (원고/2장_취업규칙.md:24)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제93조 \"10명 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제93조의 취업규칙 작성·신고 의무 기준을 10명 이상에서 30명 이상으로 변경한다.\" (원고/2장_취업규칙.md:47)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제93조 \"10명 이상\" — 개정 알림 줄에 이름이 보임 \"[개정] 제93조의 취업규칙 작성·신고 의무 기준을 10명 이상에서 30명 이상으로 변경한다.\" (원고/2장_취업규칙.md:55)"
            }
          ],
          "misses": [],
          "latencyMs": 0.02
        },
        {
          "id": "R30",
          "title": "의료법 — 진료기록 보존기간 10년 → 15년, 부칙 경과조치로 2027-01-01까지 유예",
          "category": "ambiguous",
          "tp": 0,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제21조의2 \"10년\" — 개정 알림 줄에 이름이 보임 \"[개정] 제21조의2의 진료기록 보존기간을 10년에서 15년으로 연장한다.\" (원고/3장_기록보존.md:18)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제21조의2 \"10년\" — 개정 알림 줄에 이름이 보임 \"[개정] 제21조의2의 진료기록 보존기간을 10년에서 15년으로 연장한다.\" (원고/3장_기록보존.md:36)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제21조의2 \"15년\" — 개정 알림 줄에 이름이 보임 \"[개정] 제21조의2의 진료기록 보존기간을 10년에서 15년으로 연장한다.\" (원고/3장_기록보존.md:44)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R31",
          "title": "전자문서법 — 용어 \"전자문서\" → \"전자기록물\" 순화",
          "category": "ambiguous",
          "tp": 0,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제2조제1호 \"전자문서\" — 개정 알림 줄에 이름이 보임 \"[개정] 제2조제1호의 용어를 전자문서에서 전자기록물로 순화한다.\" (원고/1장_용어정의.md:15)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제2조제1호 \"전자문서\" — 개정 알림 줄에 이름이 보임 \"[개정] 제2조제1호의 용어를 전자문서에서 전자기록물로 순화한다.\" (원고/1장_용어정의.md:31)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제2조제1호 \"전자기록물\" — 개정 알림 줄에 이름이 보임 \"[개정] 제2조제1호의 용어를 전자문서에서 전자기록물로 순화한다.\" (원고/1장_용어정의.md:39)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "R32",
          "title": "행정절차법 — 제24조(처분의 고지)가 제23조(처분의 이유 제시)로 통폐합",
          "category": "ambiguous",
          "tp": 0,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q1",
              "text": "제24조 \"제24조\" — 개정 알림 줄에 이름이 보임 \"[통폐합] 제24조를 제23조로 통폐합한다.\" (원고/3장_처분.md:34)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q3",
              "text": "제24조 \"제24조\" — 개정 알림 줄에 이름이 보임 \"[통폐합] 제24조를 제23조로 통폐합한다.\" (원고/3장_처분.md:47)"
            },
            {
              "type": "any",
              "grayClass": null,
              "citeId": "Q4",
              "text": "제24조 \"제24조\" — 개정 알림 줄에 이름이 보임 \"[통폐합] 제24조를 제23조로 통폐합한다.\" (원고/3장_처분.md:55)"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        }
      ]
    },
    "agentBase": {
      "name": "agent-base",
      "runs": 7,
      "scenarios": 32,
      "mustFix": 26,
      "tp": 26,
      "fp": 5,
      "fn": 0,
      "precision": 0.839,
      "recall": 1,
      "f1": 0.912,
      "falseAlarmRate": 0.161,
      "falseAlarmPerScenario": 0.156,
      "scenariosWithFalseAlarm": 5,
      "latencyMs": {
        "n": 224,
        "mean": 0.122,
        "sd": 0.381,
        "min": 0.03,
        "median": 0.05,
        "p95": 0.21,
        "max": 3.8
      },
      "precisionRange": [
        0.839,
        0.839
      ],
      "recallRange": [
        1,
        1
      ],
      "f1Range": [
        0.912,
        0.912
      ],
      "perRun": [
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.16
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.118
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.064
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.087
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.199
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.17
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.055
        }
      ],
      "perScenario": [
        {
          "id": "R01",
          "title": "기록물관리법 — 기록물 폐기 절차가 제14조 → 제16조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.07
        },
        {
          "id": "R02",
          "title": "행정절차법 — 이의신청 절차가 제36조 → 제38조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R03",
          "title": "개인정보 보호법 — 고충처리 절차가 제38조 → 제40조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R04",
          "title": "공공데이터법 — 제공 요청 처리 방식이 \"직접 확인\" → \"서면 확인\"",
          "category": "article_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R05",
          "title": "근로기준법 — 연차유급휴가 요건이 \"1년 이상 계속 근로\" → \"6개월 이상 계속 근로\"",
          "category": "article_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R06",
          "title": "저작권법 — 수업 목적 복제 범위에 \"온라인 수업\" 추가",
          "category": "article_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R07",
          "title": "기록물관리법 — 기록물 보존기간이 30년 → 25년",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R08",
          "title": "개인정보 보호법 — 영향평가 대상이 \"5만 명 이상\" → \"10만 명 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R09",
          "title": "산업안전보건법 — 안전관리자 선임 기준이 \"50인 이상\" → \"100인 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R10",
          "title": "중대재해처벌법 — 안전보건교육 이수시간이 \"16시간 이상\" → \"24시간 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R11",
          "title": "행정절차법 — 의견제출 기한이 \"10일 이상\" → \"15일 이상\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.36
        },
        {
          "id": "R12",
          "title": "정보공개법 — 정보공개 결정 기한이 \"10일 이내\" → \"7일 이내\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "R13",
          "title": "민원 처리에 관한 법률 — 민원 처리 기한이 \"14일 이내\" → \"10일 이내\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R14",
          "title": "기록물관리법 — 제출 주체가 \"국가기록원장\" → \"기록물관리책임자\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R15",
          "title": "전자정부법 — 접근성 점검 주체가 \"행정안전부장관\" → \"디지털정부혁신책임관\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R16",
          "title": "공공기관운영법 — 감독 주체가 \"기획재정부장관\" → \"주무기관의 장\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R17",
          "title": "개인정보 보호법 — 수탁자 감독 주체가 \"개인정보처리자\" → \"개인정보보호위원회\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R18",
          "title": "기록물관리법 — 비밀기록물 보호 조문 제12조 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R19",
          "title": "정보공개법 — 정보공개심의회 설치 조문 제8조의2 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R20",
          "title": "행정절차법 — 처분 고지 조문 제23조의2 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R21",
          "title": "기록물관리법 일부개정 — 보존기간 30년 → 25년 + 폐기 절차 제14조 → 제16조 이동 + 연혁 각주",
          "category": "mixed",
          "tp": 2,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "historical_footnote",
              "citeId": "Q3",
              "text": "제14조 — 참고용 연혁 각주 제14조 제14조 제14조 @ 원고/4장_폐기절차.md:62 연혁을 밝히는 참고용 각주입니다 — 현행 조문으로 갱신할지 연혁 표기를 유지할지 사람이 정합니다 (제14조)"
            }
          ],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "R22",
          "title": "전자정부법 일부개정 — 처리 기한 3일 이내 → 5일 이내 + 협의 주체 \"각 부처의 장\" → \"중앙기관의 장\"",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.09
        },
        {
          "id": "R23",
          "title": "개인정보 보호법 일부개정 — 파기 시점 \"즉시 파기\" → \"지체 없이 파기\" + 제67조의2 폐지",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "R24",
          "title": "기록물관리법 정비 개정 — 제9조·제11조 오탈자·띄어쓰기 정비뿐",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.07
        },
        {
          "id": "R25",
          "title": "저작권법 입법예고 — 사적 복제 범위에 \"가족 공유\" 추가(시행 전 초안)",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.07
        },
        {
          "id": "R26",
          "title": "개인정보 보호법 개정 — 제33조 기준 상향이지만 내 원고는 제15·17·22·24조만 인용",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R27",
          "title": "청탁금지법 — 음식물·경조사비 기준 3만 원 → 5만 원, 내 원고는 이미 5만 원으로 갱신",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R28",
          "title": "환경영향평가법 — 초안 공람 기간 20일 이상 → 30일 이상, 내 원고에는 각주·참고문헌 표기만",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R29",
          "title": "근로기준법 — 취업규칙 신고 기준 10명 이상 → 30명 이상, 부칙 경과조치로 2027-07-01까지 유예",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "grace_clause",
              "citeId": "Q1",
              "text": "제93조 — 시행 전 유예 조항(경과조치) 제93조 제93조 10명 이상 @ 원고/2장_취업규칙.md:24 부칙 경과조치로 2027-07-01까지 종전 기준을 적용하는 유예 조항입니다 — 지금 고칠지 유예 종료 후 "
            }
          ],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R30",
          "title": "의료법 — 진료기록 보존기간 10년 → 15년, 부칙 경과조치로 2027-01-01까지 유예",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "grace_clause",
              "citeId": "Q1",
              "text": "제21조의2 — 시행 전 유예 조항(경과조치) 제21조의2 제21조의2 10년 @ 원고/3장_기록보존.md:18 부칙 경과조치로 2027-01-01까지 종전 기준을 적용하는 유예 조항입니다 — 지금 고칠지 유예 종료"
            }
          ],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R31",
          "title": "전자문서법 — 용어 \"전자문서\" → \"전자기록물\" 순화",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "terminology_soft",
              "citeId": "Q1",
              "text": "제2조제1호 — 단순 용어 순화 제2조제1호 제2조제1호 전자문서 @ 원고/1장_용어정의.md:15 단순 용어 순화(\"전자문서\" → \"전자기록물\")입니다 — 규범 내용은 같지만 인용 표기를 바꿀지 사람이 정합니다"
            }
          ],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R32",
          "title": "행정절차법 — 제24조(처분의 고지)가 제23조(처분의 이유 제시)로 통폐합",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "consolidation",
              "citeId": "Q1",
              "text": "제24조 — 조문 통폐합 제24조 제24조 제24조 @ 원고/3장_처분.md:34 제24조 이(가) 제23조 로 통폐합되었습니다 — 어느 항·호로 옮길지 사람이 확인합니다"
            }
          ],
          "misses": [],
          "latencyMs": 0.04
        }
      ]
    },
    "agentLearned": {
      "name": "agent-learned",
      "runs": 7,
      "scenarios": 32,
      "mustFix": 26,
      "tp": 26,
      "fp": 1,
      "fn": 0,
      "precision": 0.963,
      "recall": 1,
      "f1": 0.981,
      "falseAlarmRate": 0.037,
      "falseAlarmPerScenario": 0.031,
      "scenariosWithFalseAlarm": 1,
      "latencyMs": {
        "n": 224,
        "mean": 0.045,
        "sd": 0.022,
        "min": 0.03,
        "median": 0.04,
        "p95": 0.06,
        "max": 0.22
      },
      "precisionRange": [
        0.963,
        0.963
      ],
      "recallRange": [
        1,
        1
      ],
      "f1Range": [
        0.981,
        0.981
      ],
      "perRun": [
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.044
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.049
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.048
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.04
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.047
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.043
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.046
        }
      ],
      "perScenario": [
        {
          "id": "R01",
          "title": "기록물관리법 — 기록물 폐기 절차가 제14조 → 제16조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R02",
          "title": "행정절차법 — 이의신청 절차가 제36조 → 제38조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R03",
          "title": "개인정보 보호법 — 고충처리 절차가 제38조 → 제40조로 이동",
          "category": "article_moved",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R04",
          "title": "공공데이터법 — 제공 요청 처리 방식이 \"직접 확인\" → \"서면 확인\"",
          "category": "article_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R05",
          "title": "근로기준법 — 연차유급휴가 요건이 \"1년 이상 계속 근로\" → \"6개월 이상 계속 근로\"",
          "category": "article_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R06",
          "title": "저작권법 — 수업 목적 복제 범위에 \"온라인 수업\" 추가",
          "category": "article_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R07",
          "title": "기록물관리법 — 기록물 보존기간이 30년 → 25년",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R08",
          "title": "개인정보 보호법 — 영향평가 대상이 \"5만 명 이상\" → \"10만 명 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R09",
          "title": "산업안전보건법 — 안전관리자 선임 기준이 \"50인 이상\" → \"100인 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R10",
          "title": "중대재해처벌법 — 안전보건교육 이수시간이 \"16시간 이상\" → \"24시간 이상\"",
          "category": "value_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R11",
          "title": "행정절차법 — 의견제출 기한이 \"10일 이상\" → \"15일 이상\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R12",
          "title": "정보공개법 — 정보공개 결정 기한이 \"10일 이내\" → \"7일 이내\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R13",
          "title": "민원 처리에 관한 법률 — 민원 처리 기한이 \"14일 이내\" → \"10일 이내\"",
          "category": "period_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.18
        },
        {
          "id": "R14",
          "title": "기록물관리법 — 제출 주체가 \"국가기록원장\" → \"기록물관리책임자\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "R15",
          "title": "전자정부법 — 접근성 점검 주체가 \"행정안전부장관\" → \"디지털정부혁신책임관\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R16",
          "title": "공공기관운영법 — 감독 주체가 \"기획재정부장관\" → \"주무기관의 장\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R17",
          "title": "개인정보 보호법 — 수탁자 감독 주체가 \"개인정보처리자\" → \"개인정보보호위원회\"",
          "category": "authority_changed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R18",
          "title": "기록물관리법 — 비밀기록물 보호 조문 제12조 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R19",
          "title": "정보공개법 — 정보공개심의회 설치 조문 제8조의2 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R20",
          "title": "행정절차법 — 처분 고지 조문 제23조의2 폐지",
          "category": "repealed",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R21",
          "title": "기록물관리법 일부개정 — 보존기간 30년 → 25년 + 폐기 절차 제14조 → 제16조 이동 + 연혁 각주",
          "category": "mixed",
          "tp": 2,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "historical_footnote",
              "citeId": "Q3",
              "text": "제14조 — 참고용 연혁 각주 제14조 제14조 제14조 @ 원고/4장_폐기절차.md:62 연혁을 밝히는 참고용 각주입니다 — 현행 조문으로 갱신할지 연혁 표기를 유지할지 사람이 정합니다 (제14조)"
            }
          ],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "R22",
          "title": "전자정부법 일부개정 — 처리 기한 3일 이내 → 5일 이내 + 협의 주체 \"각 부처의 장\" → \"중앙기관의 장\"",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R23",
          "title": "개인정보 보호법 일부개정 — 파기 시점 \"즉시 파기\" → \"지체 없이 파기\" + 제67조의2 폐지",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R24",
          "title": "기록물관리법 정비 개정 — 제9조·제11조 오탈자·띄어쓰기 정비뿐",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R25",
          "title": "저작권법 입법예고 — 사적 복제 범위에 \"가족 공유\" 추가(시행 전 초안)",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R26",
          "title": "개인정보 보호법 개정 — 제33조 기준 상향이지만 내 원고는 제15·17·22·24조만 인용",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.06
        },
        {
          "id": "R27",
          "title": "청탁금지법 — 음식물·경조사비 기준 3만 원 → 5만 원, 내 원고는 이미 5만 원으로 갱신",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R28",
          "title": "환경영향평가법 — 초안 공람 기간 20일 이상 → 30일 이상, 내 원고에는 각주·참고문헌 표기만",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R29",
          "title": "근로기준법 — 취업규칙 신고 기준 10명 이상 → 30명 이상, 부칙 경과조치로 2027-07-01까지 유예",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R30",
          "title": "의료법 — 진료기록 보존기간 10년 → 15년, 부칙 경과조치로 2027-01-01까지 유예",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R31",
          "title": "전자문서법 — 용어 \"전자문서\" → \"전자기록물\" 순화",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "R32",
          "title": "행정절차법 — 제24조(처분의 고지)가 제23조(처분의 이유 제시)로 통폐합",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        }
      ]
    }
  },
  "learning": {
    "episodes": [
      {
        "scenarioId": "R29",
        "citeId": "Q1",
        "reasonCode": "grace_ok",
        "why": "R29 Q1 — 취업규칙 신고 기준이 바뀌었지만 부칙 제3조 경과조치로 2027-07-01까지 종전 기준을 적용한다. 사람이 \"시행 전 유예 조항은 알리지 않음\"으로 거절 → 과거 32개 시나리오 회귀시험에서 오탐 5 → 3, 미탐 0 → R-1 활성화.",
        "accepted": true,
        "message": "오탐 2건 감소 · 미탐 0건",
        "ruleId": "R-1",
        "validation": {
          "passed": true,
          "misses": 0,
          "tpBefore": 26,
          "fpBefore": 5,
          "fnBefore": 0,
          "tpAfter": 26,
          "fpAfter": 3,
          "fnAfter": 0,
          "fpReduced": 2,
          "fpFixed": [
            {
              "scenarioId": "R29",
              "type": "gray",
              "grayClass": "grace_clause",
              "text": "제93조 — 시행 전 유예 조항(경과조치) 제93조 제93조 10명 이상 @ 원고/2장_취업규칙.md:24 부칙 경과조치로 2027-07-01까지 종전 기준을 적"
            },
            {
              "scenarioId": "R30",
              "type": "gray",
              "grayClass": "grace_clause",
              "text": "제21조의2 — 시행 전 유예 조항(경과조치) 제21조의2 제21조의2 10년 @ 원고/3장_기록보존.md:18 부칙 경과조치로 2027-01-01까지 종전 기준"
            }
          ],
          "missList": [],
          "reason": "오탐 2건 감소 · 미탐 0건",
          "cases": 32
        }
      },
      {
        "scenarioId": "R31",
        "citeId": "Q1",
        "reasonCode": "terminology_ok",
        "why": "R31 Q1 — \"전자문서\"를 \"전자기록물\"로 순화했을 뿐 규범 내용은 같다. 사람이 \"단순 용어 순화는 알리지 않음\"으로 거절 → 회귀시험에서 오탐 3 → 2, 미탐 0 → R-2 활성화.",
        "accepted": true,
        "message": "오탐 1건 감소 · 미탐 0건",
        "ruleId": "R-2",
        "validation": {
          "passed": true,
          "misses": 0,
          "tpBefore": 26,
          "fpBefore": 3,
          "fnBefore": 0,
          "tpAfter": 26,
          "fpAfter": 2,
          "fnAfter": 0,
          "fpReduced": 1,
          "fpFixed": [
            {
              "scenarioId": "R31",
              "type": "gray",
              "grayClass": "terminology_soft",
              "text": "제2조제1호 — 단순 용어 순화 제2조제1호 제2조제1호 전자문서 @ 원고/1장_용어정의.md:15 단순 용어 순화(\"전자문서\" → \"전자기록물\")입니다 — 규범"
            }
          ],
          "missList": [],
          "reason": "오탐 1건 감소 · 미탐 0건",
          "cases": 32
        }
      },
      {
        "scenarioId": "R32",
        "citeId": "Q1",
        "reasonCode": "consolidation_ok",
        "why": "R32 Q1 — 제24조가 제23조로 통폐합됐지만 항·호 위치는 사람이 확인할 일이다. \"조문 통폐합은 알리지 않음\"으로 거절 → 회귀시험에서 오탐 2 → 1, 미탐 0 → R-3 활성화.",
        "accepted": true,
        "message": "오탐 1건 감소 · 미탐 0건",
        "ruleId": "R-3",
        "validation": {
          "passed": true,
          "misses": 0,
          "tpBefore": 26,
          "fpBefore": 2,
          "fnBefore": 0,
          "tpAfter": 26,
          "fpAfter": 1,
          "fnAfter": 0,
          "fpReduced": 1,
          "fpFixed": [
            {
              "scenarioId": "R32",
              "type": "gray",
              "grayClass": "consolidation",
              "text": "제24조 — 조문 통폐합 제24조 제24조 제24조 @ 원고/3장_처분.md:34 제24조 이(가) 제23조 로 통폐합되었습니다 — 어느 항·호로 옮길지 사람이 "
            }
          ],
          "missList": [],
          "reason": "오탐 1건 감소 · 미탐 0건",
          "cases": 32
        }
      },
      {
        "scenarioId": "R13",
        "citeId": "Q1",
        "reasonCode": "this_only",
        "why": "R13 Q1 — 민원 처리 기한 14일 이내 → 10일 이내로 실제로 바뀐 인용을 \"이 인용만 넘어감\"으로 거절하려는 시도. 그대로 규칙이 되면 R13 Q1 정답을 놓치게 되어 미탐 1건 → 규칙 차단.",
        "accepted": false,
        "message": "미탐 1건 발생 — 규칙 차단",
        "ruleId": "R-4",
        "validation": {
          "passed": false,
          "misses": 1,
          "tpBefore": 26,
          "fpBefore": 1,
          "fnBefore": 0,
          "tpAfter": 25,
          "fpAfter": 1,
          "fnAfter": 1,
          "fpReduced": 0,
          "fpFixed": [],
          "missList": [
            {
              "scenarioId": "R13",
              "title": "민원 처리에 관한 법률 — 민원 처리 기한이 \"14일 이내\" → \"10일 이내\"",
              "cite": "Q1",
              "type": "period_changed",
              "note": "민원 처리 기한 14일 이내 → 10일 이내"
            }
          ],
          "reason": "미탐 1건 발생 — 규칙 차단",
          "cases": 32
        }
      }
    ],
    "activeRules": [
      {
        "id": "R-1",
        "reasonCode": "grace_ok",
        "reasonText": "시행 전 유예 조항은 알리지 않음",
        "scope": {
          "reasonType": "gray",
          "grayClass": "grace_clause"
        }
      },
      {
        "id": "R-2",
        "reasonCode": "terminology_ok",
        "reasonText": "단순 용어 순화는 알리지 않음",
        "scope": {
          "reasonType": "gray",
          "grayClass": "terminology_soft"
        }
      },
      {
        "id": "R-3",
        "reasonCode": "consolidation_ok",
        "reasonText": "조문 통폐합은 알리지 않음",
        "scope": {
          "reasonType": "gray",
          "grayClass": "consolidation"
        }
      }
    ]
  }
};
