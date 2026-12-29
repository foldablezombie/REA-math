'use strict';
// Project the supplied reference map before computing reverse edges and anchors.
const path = require('node:path');
const { input, read, json } = require('../writer');
const { digest } = require('../lean');
const { check } = require('../arithmetic');
const { experiments } = require('../trials');
const normalize = (s) => s.replace(/\s+/g, ' ').trim();
const text = (v, name, min = 1) =>
  check(typeof v === 'string' && v.trim().length >= min && v.length <= 32000, '필드 확인 ' + name);
function context(dir, trials, prepared = input(dir)) {
  const { graph, meta } = prepared;
  const { g, proof } = require('../proof-index').load(dir, meta, graph);
  check([6, 7, 8].includes(meta.version), '6.0 입력이 필요합니다.');
  const get = (k) => read(path.join(dir, k));
  const by = new Map(g.nodes.map((n) => [n.name, n]));
  const lines = new Map(g.modules.map((m) => [m.file, get('src/' + m.file).split(/\r\n?|\n/)]));
  const routes = Object.fromEntries(Object.keys(g.routes).map((name) => [name, []]));
  for (const n of g.nodes)
    if (Object.hasOwn(routes, n.name)) for (const d of n.deps) routes[d].push(n.name);
  const anchor = (name) => {
    const n = by.get(name);
    check(n, '미등록 선언 ' + name);
    const code = lines
      .get(n.file)
      .slice(n.start - 1, n.end)
      .join('\n');
    return { name, file: n.file, start: n.start, end: n.end, sha256: digest(code), code };
  };
  return { dir, g, meta, get, by, routes, anchor, lines, proof, trials: trials || experiments(dir, g) };
}
function mapUnits(ctx, items) {
  const { g, routes, anchor, trials } = ctx;
  const seen = new Set(),
    anchors = new Set(),
    pending = new Set(trials.spec.map((x) => x.id));
  check(Array.isArray(items) && items.length >= 1 && items.length <= 150, '해설 단위 1–150개 필요');
  for (const item of items) {
    const { id, title, key, anchor: a, quote, consumer: c, refs, trials: ids } = item;
    check(
      typeof id === 'string' && /^[a-zA-Z][a-zA-Z0-9_-]{0,49}$/.test(id) && !seen.has(id),
      '중복 또는 잘못된 ID ' + id,
    );
    seen.add(id);
    text(title, id + '.title');
    text(key, id + '.key', 8);
    check(Object.hasOwn(routes, a) && !anchors.has(a), '경로에 없는 선언 또는 중복 ' + a);
    anchors.add(a);
    check(
      a === g.target ? c === a : routes[a].includes(c),
      id + ' 도입과 사용처가 연결되지 않습니다. ' + a + ' → ' + c + ' 선택지 ' + json(routes[a]),
    );
    text(quote, id + '.quote', 3);
    check(quote.length <= 500, id + ' 인용 길이 제한');
    const raw = normalize(anchor(a).code);
    check(
      raw.includes(normalize(quote)),
      id + ' 원문 인용 오류 ' + quote + ' 실제 선언 ' + raw.slice(0, 650),
    );
    check(Array.isArray(refs) && Array.isArray(ids), id + ' refs, trials 배열 필요');
    refs.forEach(anchor);
    for (const t of ids) {
      const x = trials.spec.find((h) => h.id === t);
      check(
        pending.delete(t) && x.refs.some((r) => [a, c, ...refs].includes(r)),
        id + ' 실험 중복 또는 근거 불일치 ' + t,
      );
    }
  }
  check(items.at(-1).anchor === g.target, '마지막 단위에서 목표 정리를 다루세요.');
  check(!pending.size, '실험 연결 누락 ' + [...pending]);
  return items;
}
const own = (obj, k) => (Object.hasOwn(obj, k) ? obj[k] : []);
function pathTo(edges, from, to) {
  const queue = new Map([[from, [from]]]);
  for (const [n, p] of queue) {
    if (n === to) return p;
    for (const d of own(edges, n)) if (!queue.has(d)) queue.set(d, [...p, d]);
  }
  return null;
}
module.exports = { context, mapUnits, pathTo, normalize, text };
