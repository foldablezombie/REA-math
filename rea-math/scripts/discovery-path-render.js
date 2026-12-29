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

module.exports = function render(data, lang, t, ui) {
  const { E, P, H, label, source, inspect, section } = ui;
  const { lesson: { turn }, strategy, supplement } = data;
  const initial = strategy.routes.find(r => r.id === turn.route);
  const condition = supplement.clauses.find(c => c.id === turn.clause);
  const claim = supplement.spine.find(c => c.id === turn.claimId);
  const L = labels[lang];
  const selection = L[turn.selectedBeforeProof ? 2 : 3] + ' · ' + initial.title;
  const status = L[9 + ['aligned', 'refined', 'redirected', 'unresolved'].indexOf(turn.status)];
  const html = section('discovery-path', L[0],
    '<small>' + E(L[1]) + '</small>' + H(selection) +
    label(L[4], initial.basis) + P(initial.construction) + label(L[5], initial.prediction) +
    H(status) + label(L[6], turn.constraint) + label(L[7], turn.retained) +
    (turn.obstacle ? label(t.dBarrier, turn.obstacle) : '') +
    label(L[8], turn.idea) + (turn.cost ? label(t.dCost, turn.cost) : '') +
    label(t.dUse, claim.use) + P(condition.condition) +
    source({ ...condition, name: condition.source }, condition.quote) +
    (turn.action ? source(turn.action, turn.action.quote) : '') +
    '<a href="#unit-' + E(claim.id) + '">' + E(condition.id + ' · ' + claim.statement) + '</a>' +
    inspect('turn'));
  const md = ['## ' + L[0], L[1], selection, initial.basis, initial.prediction, '### ' + status,
    turn.constraint, turn.retained, turn.obstacle, turn.idea, turn.cost, claim.use,
    condition.id + ' · ' + condition.source + ' · ' + condition.quote,
    turn.action && (turn.action.name + ' · ' + turn.action.quote),
    data.critique.turn.reason].filter(Boolean);
  return { html, md };
};
