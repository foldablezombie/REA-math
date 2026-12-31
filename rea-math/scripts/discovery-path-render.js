'use strict';
const labels = {
  en: ['From a prediction to the proof', 'Plausible reconstruction. The author’s intentions are unknown.',
    'Selected before seeing the proof', 'Selected for comparison after seeing the proof',
    'Starting point', 'Prediction', 'What the next step requires', 'What carries over', 'How the construction helps',
    'Direct match', 'Refinement', 'Change of direction', 'Unresolved'],
  ko: ['예상에서 실제 증명까지', '수학적으로 가능한 발견 과정을 재구성했습니다. 저자의 실제 의도는 알 수 없습니다.',
    '증명 공개 전에 선택한 경로', '증명 공개 후 비교를 위해 고른 경로',
    '출발점', '사전 예상', '다음 단계에 필요한 조건', '초기 접근에서 살릴 수 있는 부분', '증명에서 이 구성의 역할',
    '직접 일치', '접근 보완', '방향 전환', '판단 유보'],
  ja: ['予想から実際の証明へ', '考えられる発見の過程を再構成しました。著者の意図は不明です。',
    '証明を見る前に選んだ方針', '証明を見た後で比較のために選んだ方針',
    '出発点', '事前の予想', '次の段階に必要な条件', '活かせる部分', 'この構成が役立つ理由',
    '一致', '改良', '方針転換', '判断保留'],
  zh: ['从预想到实际证明', '这里重构了一种可能的发现过程。作者的真实意图未知。',
    '查看证明前选定的思路', '查看证明后选作比较的思路',
    '出发点', '事先预想', '下一步所需的条件', '可保留的部分', '此构造如何满足条件',
    '直接吻合', '改进', '改变方向', '尚无定论'],
};

const judgments = {
  en: { validity: 'Mathematical validity of the prediction', alignment: 'Alignment with the Lean proof',
    valid: 'Valid within scope', invalid: 'Refuted', different: 'Different route',
    note: 'These are model judgments. Lean has not verified the prediction.' },
  ko: { validity: '사전 예상의 수학적 타당성', alignment: 'Lean 원문과의 일치도',
    valid: '해당 범위에서 타당함', invalid: '반박됨', different: '다른 경로',
    note: '두 평가는 모델의 판단입니다. Lean으로 사전 예상을 검증하지 않았습니다.' },
  ja: { validity: '予想の数学的妥当性', alignment: 'Lean 証明との一致度',
    valid: '対象範囲で妥当', invalid: '反証あり', different: '別の方針',
    note: 'いずれもモデルによる判断です。予想は Lean で検証していません。' },
  zh: { validity: '预想在数学上是否成立', alignment: '与 Lean 原证明的一致性',
    valid: '在所述范围内成立', invalid: '已被反驳', different: '不同思路',
    note: '两项评估均为模型判断。预想未经 Lean 验证。' },
};

function comparison(data, lang, t, ui) {
  const { assessment, lesson: { turn }, critique } = data;
  const { H, P, inspect, verdict } = ui;
  const L = labels[lang];
  if (!assessment) {
    const status = L[9 + ['aligned', 'refined', 'redirected', 'unresolved'].indexOf(turn.status)];
    return { html: H(status), md: ['### ' + status], tail: inspect('turn'), end: [critique.turn.reason] };
  }
  const text = { ...judgments[lang], aligned: L[9], refined: L[10], unresolved: L[12] };
  const { argument, refutation, gap } = turn.validity;
  const rows = [['validity', argument ?? refutation ?? gap], ['alignment', turn.alignment.reason]];
  const title = key => text[key] + ' · ' + text[assessment[key]];
  return {
    html: P(text.note) + rows.map(([key, reason]) => H(title(key)) + P(reason) + inspect(key)).join(''),
    md: [text.note, ...rows.flatMap(([key, reason]) => ['### ' + title(key), reason,
      t.dReview + ' · ' + verdict(critique[key].status), critique[key].reason, critique[key].next])],
    tail: '', end: [],
  };
}

module.exports = function render(data, lang, t, ui) {
  const { E, P, H, label, source, section } = ui;
  const { lesson: { turn }, strategy, supplement } = data;
  const initial = strategy.routes.find(r => r.id === turn.route);
  const condition = supplement.clauses.find(c => c.id === turn.clause);
  const claim = supplement.spine.find(c => c.id === turn.claimId);
  const L = labels[lang];
  const selection = L[turn.selectedBeforeProof ? 2 : 3] + ' · ' + initial.title;
  const result = comparison(data, lang, t, ui);
  const html = section('discovery-path', L[0],
    '<small>' + E(L[1]) + '</small>' + H(selection) +
    label(L[4], initial.basis) + P(initial.construction) + label(L[5], initial.prediction) +
    result.html + label(L[6], turn.constraint) + label(L[7], turn.retained) +
    (turn.obstacle ? label(t.dBarrier, turn.obstacle) : '') +
    label(L[8], turn.idea) + (turn.cost ? label(t.dCost, turn.cost) : '') +
    label(t.dUse, claim.use) + P(condition.condition) +
    source({ ...condition, name: condition.source }, condition.quote) +
    (turn.action ? source(turn.action, turn.action.quote) : '') +
    '<a href="#unit-' + E(claim.id) + '">' + E(condition.id + ' · ' + claim.statement) + '</a>' +
    result.tail);
  const md = ['## ' + L[0], L[1], selection, initial.basis, initial.prediction, ...result.md,
    turn.constraint, turn.retained, turn.obstacle, turn.idea, turn.cost, claim.use,
    condition.id + ' · ' + condition.source + ' · ' + condition.quote,
    turn.action && (turn.action.name + ' · ' + turn.action.quote),
    ...result.end].filter(Boolean);
  if (!data.variation) return { html, md };
  const variation = require('./variation-render')(data, lang, t, ui);
  return { html: html + variation.html, md: [...md, ...variation.md] };
};
