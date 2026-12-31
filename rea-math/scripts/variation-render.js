'use strict';
// Only explanatory prose enters translation. Keep sample values, ranks and
// the one-based indices of the failed test identical across editions.
const labels = {
  en: {
    title: 'What does the next step really need?', method: 'Construction requirement', hypothesis: 'Hypothesis',
    retained: 'What stays fixed', effect: 'Effect on the proof step', survives: 'How the goal still follows',
    fails: 'Counterexample to the weakened claim', unresolved: 'Unresolved',
    common: 'What both routes establish', lean: 'Lean proof', forecast: 'Predicted route',
    leanOnly: 'Used by the Lean route alone', forecastOnly: 'Used by the predicted route alone',
    bridge: 'Why the common steps suffice', searches: 'Finite tests',
    order: 'Distinct ranks, shortest length first, then lexicographic order',
    grid: 'Defined grid points by sum of absolute numerators and denominators, then lexicographic order',
    examined: 'Examined', undefined: 'Undefined', counts: 'Failures / eligible inputs',
    before: 'Before removal', after: 'After removal', minimum: 'First failure in this domain',
    addedFailure: 'Newly admitted failure', addedSuccess: 'Newly admitted success',
    none: 'No failure found among the tested eligible inputs. This does not prove the claim.',
    empty: 'No eligible input in this domain.', keep: 'Retain', drop: 'Remove', target: 'Test',
    rise: 'growth across rises', fall: 'growth across falls', distinct: 'distinct pairs', attained: 'attainable lengths',
    up: 'longest increasing length', down: 'longest decreasing length', runUp: 'increasing run', runDown: 'decreasing run',
    countUp: 'one plus earlier smaller terms', countDown: 'one plus earlier larger terms', group: 'ordinal in the group',
    positions: 'Positions', removal: 'Removing a condition',
  },
  ko: {
    title: '다음 단계에는 어떤 조건이 필요한가', method: '구성에서 제거할 조건', hypothesis: '제거할 가정',
    retained: '유지하는 조건', effect: '원래 증명 단계에 미치는 영향', survives: '같은 결론을 얻는 방법',
    fails: '조건을 뺀 주장에 대한 반례', unresolved: '판단 유보',
    common: '두 경로가 공통으로 보이는 것', lean: 'Lean 원문', forecast: '사전 예상 경로',
    leanOnly: '원문 경로에서만 사용한 성질', forecastOnly: '사전 예상 경로에서만 사용한 성질',
    bridge: '공통 성질로 결론을 얻는 이유', searches: '유한 범위 검사',
    order: '서로 다른 순위로 된 수열을 길이순으로, 같은 길이에서는 사전순으로 탐색',
    grid: '값이 정의된 격자점을 기약분수의 분자 절댓값과 분모의 총합 순으로, 동률이면 사전순으로 탐색',
    examined: '검사한 입력', undefined: '미정의', counts: '실패 수 / 조건을 만족하는 입력 수',
    before: '제거 전', after: '제거 후', minimum: '이 범위의 첫 반례',
    addedFailure: '새로 허용된 입력 중 첫 실패', addedSuccess: '새로 허용된 입력 중 첫 성공',
    none: '검사한 범위에서 반례를 찾지 못했습니다. 일반적인 성립 여부는 별도 논증이 필요합니다.',
    empty: '이 범위에서 조건을 만족하는 입력이 없습니다.', keep: '유지', drop: '제거', target: '검사 대상',
    rise: '증가할 때 첫 좌표 상승', fall: '감소할 때 둘째 좌표 상승', distinct: '좌표쌍의 단사성', attained: '길이의 실현 가능성',
    up: '최장 증가 길이', down: '최장 감소 길이', runUp: '연속 증가 길이', runDown: '연속 감소 길이',
    countUp: '앞선 작은 원소 수에 1을 더한 값', countDown: '앞선 큰 원소 수에 1을 더한 값', group: '그룹 내 등장 순서',
    positions: '위치', removal: '조건 제거',
  },
  ja: {
    title: '次の段階には何が必要か', method: '構成から外す条件', hypothesis: '外す仮定',
    retained: '残す条件', effect: '証明への影響', survives: '同じ結論を得る方法',
    fails: '条件を外した主張への反例', unresolved: '判断保留',
    common: '両方の方針が示すこと', lean: 'Lean の証明', forecast: '事前の予想',
    leanOnly: 'Lean の証明だけで使う性質', forecastOnly: '予想した方針だけで使う性質',
    bridge: '共通の性質で十分な理由', searches: '有限範囲の検査',
    order: '異なる順位の列を長さ順、同じ長さでは辞書順に探索',
    grid: '定義された格子点を既約分数の分子の絶対値と分母の総和順、同値なら辞書順に探索',
    examined: '検査数', undefined: '未定義', counts: '失敗数 / 条件を満たす入力数',
    before: '除去前', after: '除去後', minimum: 'この範囲で最初の反例',
    addedFailure: '新たに許された入力での最初の失敗', addedSuccess: '新たに許された入力での最初の成功',
    none: '検査範囲で反例は見つかりません。一般の証明にはなりません。',
    empty: 'この範囲で条件を満たす入力はありません。', keep: '維持', drop: '除去', target: '検査対象',
    rise: '上昇時の第1成分の増加', fall: '下降時の第2成分の増加', distinct: '対の単射性', attained: '長さの実現可能性',
    up: '最長増加部分列の長さ', down: '最長減少部分列の長さ', runUp: '連続増加の長さ', runDown: '連続減少の長さ',
    countUp: '前の小さい項の数に1を加えた値', countDown: '前の大きい項の数に1を加えた値', group: 'グループ内の出現順',
    positions: '位置', removal: '条件の除去',
  },
  zh: {
    title: '下一步需要什么条件', method: '去掉的构造条件', hypothesis: '去掉的假设',
    retained: '保留的条件', effect: '对原证明步骤的影响', survives: '如何仍然得到同一结论',
    fails: '去掉条件后命题的反例', unresolved: '尚无定论',
    common: '两条路径共同建立的性质', lean: 'Lean 原证明', forecast: '事先预想的路径',
    leanOnly: '仅原证明使用的性质', forecastOnly: '仅预想路径使用的性质',
    bridge: '为什么共同性质已经足够', searches: '有限范围检验',
    order: '不同排名的序列先按长度再按字典序搜索',
    grid: '有定义的格点按最简分数的分子绝对值与分母的总和排序，相同则按字典序排列',
    examined: '已检验', undefined: '未定义', counts: '失败数 / 符合条件的输入数',
    before: '去掉前', after: '去掉后', minimum: '此范围内的首个反例',
    addedFailure: '新增输入中的首次失败', addedSuccess: '新增输入中的首次成功',
    none: '在检验范围内未发现反例。一般情形仍需证明。',
    empty: '此范围内没有符合条件的输入。', keep: '保留', drop: '去掉', target: '检验目标',
    rise: '上升时第一坐标递增', fall: '下降时第二坐标递增', distinct: '坐标对的单射性', attained: '长度可实现性',
    up: '最长递增子序列长度', down: '最长递减子序列长度', runUp: '连续递增长度', runDown: '连续递减长度',
    countUp: '前面较小项的个数加一', countDown: '前面较大项的个数加一', group: '组内出现次序',
    positions: '位置', removal: '去掉条件',
  },
};

function finite({query: q, result: r}, trials, L, row, paragraph) {
  const order = q.kind === 'order';
  const candidate = !order && trials.findLast(t => t.id === q.trial).results[q.candidate-1];
  const test = k => order ? L[k] : '#' + k + ' ' + candidate.conditions[k-1].label;
  const description = order ? L[q.first] + ', ' + L[q.second] + ' · 1 ≤ n ≤ ' + q.limit : candidate.label;
  paragraph(q.bridge);
  paragraph([description, L[q.kind], L.examined + ' ' + r.examined, L.undefined + ' ' + r.undefined].join(' · '));
  paragraph([q.keep.length && L.keep + ' ' + q.keep.map(test).join(', '),
    q.drop.length && L.drop + ' ' + q.drop.map(test).join(', '), L.target + ' ' + test(q.target)].filter(Boolean).join(' · '));
  const counts = sample => sample.failures + '/' + sample.eligible;
  row(L.counts, q.drop.length ? L.before + ' ' + counts(r.before) + ' → ' + L.after + ' ' + counts(r.after) : counts(r.after));
  function witness(w) {
    if (!order) return Object.entries(w.point).map(([key,v]) => key + ' = ' + v).join(', ') + ' → ' +
      w.comparisons.map(([id,l,op,h,ok]) => '#' + id + ' ' + l + ' ' + op + ' ' + h + (ok ? ' ✓' : ' ×')).join(' · ');
    const pairs = w.labels.map(pair => '(' + pair.join(', ') + ')').join(', ');
    return '[' + w.point.join(', ') + '] → ' + pairs + [q.target, ...w.violated].filter(key => w.failed[key])
      .map(key => ' · ' + test(key) + ' × (' + L.positions + ' ' + w.failed[key].join(', ') + ')').join('');
  }
  if (r.minimum) row(L.minimum, witness(r.minimum));
  else paragraph(r.after.eligible ? L.none : L.empty);
  if (r.addedFailure && !r.minimum.violated.length) row(L.addedFailure, witness(r.addedFailure));
  if (r.addedSuccess) row(L.addedSuccess, witness(r.addedSuccess));
}

module.exports = function render(data, lang, t, ui) {
  const { goal, status, removal, common, searches } = data.variation;
  const L = labels[lang], md = ['## ' + L.title];
  let html = '';
  function heading(s) { html += ui.H(s); md.push('### ' + s); }
  function row(label, text) { html += ui.label(label,text); md.push('**' + label + '**', text); }
  function paragraph(text) { html += ui.P(text); md.push(text); }
  function review(key) {
    const c = data.critique[key];
    if (status[key] === 'unresolved' && c.status === 'supported' && key === 'common') return;
    html += ui.inspect(key);
    md.push(t.dReview + ' · ' + ui.verdict(c.status), c.reason, c.next);
  }
  paragraph(goal);
  if (status.removal) {
    if (removal) {
      row(L[removal.scope], removal.condition);
      if (removal.quote) paragraph(removal.quote);
      row(L.retained, removal.retained);
      row(L.effect, removal.effect);
      row(L[removal.status], removal.argument ?? removal.refutation ?? removal.gap);
    } else heading(L.removal + ' · ' + L.unresolved);
    review('removal');
  }
  if (status.common) {
    heading(L.common + (common ? '' : ' · ' + L.unresolved));
    if (common) {
      for (const item of common.shared) {
        paragraph(item.need);
        row(L.lean, item.lean);
        row(L.forecast, item.forecast);
      }
      row(L.bridge, common.bridge);
      for (const key of ['leanOnly','forecastOnly']) for (const item of common[key])
        row(L[key], item.need + ' · ' + item.reason);
    }
    review('common');
  }
  if (status.searches) {
    heading(L.searches + (searches.length ? '' : ' · ' + L.unresolved));
    for (const item of searches) finite(item, data.all, L, row, paragraph);
    review('searches');
  }
  return { html: ui.section('variation', L.title, html), md };
};
