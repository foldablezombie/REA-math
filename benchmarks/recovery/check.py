"""Offline evidence replay. No model calls, no new Lean execution."""
import itertools
import json
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
CLI = 'rea-math/scripts/cli.js'


def node(*args):
    return subprocess.check_output(['node', *args], cwd=ROOT, text=True)


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf8'))


def check(condition, message):
    if not condition:
        raise ValueError(message)


def reference(x, y, mode):
    # A lookup table indexed by the opposite block, independent of the UI formula.
    i, a = divmod(x, 4)
    j, b = divmod(y, 4)
    if i == j:
        return ((1, 2), (2, 0), (0, 1))[i][int((a ^ b) & 1 == 0)]
    if mode == 'off':
        return j
    masks = ((0, 1, 2), (2, 0, 1), (1, 2, 0))
    ma, mb = (1, 1) if mode == 'low' else (masks[i][j], masks[j][i])
    return j if bool(a & ma) == bool(b & mb) else i


def triangles():
    runs = json.loads(node('-e', "const c=require('./docs/preview/colour');"
                           "console.log(JSON.stringify(c.modes.map(c.enumerate)))"))
    summary = {}
    for mode, rows in zip(('off', 'low', 'on'), runs):
        failures = []
        triples = list(itertools.combinations(range(12), 3))
        check(len(rows) == len(triples) == 220, 'Incomplete enumeration')
        for t, row in zip(triples, rows):
            colours = [reference(a, b, mode) for a, b in itertools.combinations(t, 2)]
            bad = len(set(colours)) == 1
            check(row == dict(vertices=list(t), colours=colours, bad=bad), (mode, t))
            if bad:
                failures.append(list(t))
        summary[mode] = dict(triples=len(rows), violations=len(failures), first=next(iter(failures), None))
    check([v['violations'] for v in summary.values()] == [40, 12, 0], 'Counts changed')
    return summary


def audit(book):
    run = json.loads(node(CLI, 'audit-reverse', str(book)))
    def locations(suffix):
        index = json.loads(subprocess.check_output(
            [sys.executable, ROOT / 'docs/proof-index.py', ROOT / book / ('PROOF' + suffix + '.md')], text=True))
        return [(e['file'], e['lines'], e['path']) for e in index['entries']]
    entries = locations('')
    check(len(entries) == run['pivots'], 'Unexpected number of indexed steps')
    for lang in run['languages']:
        if lang != 'en':
            check(locations('.' + lang) == entries, 'Locations differ across languages')
    anchors = {'Example.chain': ['Example.chain', 'Example.bridge'],
               'SmallPalette.no_monochromatic': ['SmallPalette.' + k for k in
                    ['no_monochromatic', 'violations', 'edge', 'bit', 'triples']]}
    names = anchors[run['target']]
    chains = {name for _, _, path in entries for name in path}
    check(run['issues'] == len(read(book / 'open.json')), 'Unresolved count mismatch')
    result = {k: run[k] for k in ('target','basis','pivots','paths','points','issues','status','record')}
    result.update(anchorsFound=sum(n in chains for n in names), anchorsTotal=len(names))
    return result


def benchmark():
    books = [audit(Path('output/i18n-test') / (k + '-fixed')) for k in ('palette', 'chain')]
    node('benchmarks/v8/verify.js')
    archive = read('output/v8/verification.json')
    scores = {}
    for name in ['v8', 'tao', 'edited']:
        paper = read('output/v8/test-' + name + '.json')
        rows = paper['result']['reading']
        check([r['id'] for r in rows] == list(range(1,9)), name)
        ids = [r['id'] for r in rows if r['status'] == 'supported']
        check(len(ids) == paper['summary']['supported'], name)
        scores[name] = dict(supported=len(ids), total=len(rows), remaining=[r['id'] for r in rows if r['id'] not in ids])
    return dict(books=books, colour=triangles(), archivedReading=scores,
                archivedConditions=sum(s['conditions'] for s in archive['samples']),
                archivedLeanWitnesses=archive['witnesses'])


if __name__ == '__main__':
    results = benchmark()
    path = HERE / 'results.json'
    if sys.argv[1:] == ['--write']:
        path.write_text(json.dumps(results, indent=2) + '\n', encoding='utf8')
    else:
        check(not sys.argv[1:], 'Usage: python3 benchmarks/recovery/check.py [--write]')
        check(results == read(path), 'Published results differ')
    print(json.dumps(results, indent=2))
    print('Tao PDF checked' if os.getenv('TAO_PDF') else 'Saved Tao receipt only')
