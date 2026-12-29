"""Compare two fixed proof inputs. Only --generate invokes providers."""
import argparse
import math
from pathlib import Path
import time
import json
import subprocess
from check import ROOT, CLI, audit, read, check

SAMPLES = ['chain', 'palette']


def run(case, book, generate=None):
    reference = ROOT / 'output/i18n-test' / (case + '-fixed')
    spec = read(reference / 'input.json')
    if generate:
        check(not book.exists(), 'Choose a new directory')
        book.parent.mkdir(parents=True, exist_ok=True)
        started = time.monotonic()
        subprocess.run(['node', CLI, 'decompile', reference / 'src', spec['entry'],
                        spec['target'], book, '--provider', generate, '--lang', 'en'],
                       cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
        elapsed = round(time.monotonic() - started, 3)
        (book.parent / (case + '-time.json')).write_text(json.dumps({'seconds':elapsed}))
    inp = read(book / 'input.json')
    check(inp['target'] == spec['target'] and inp['entry'] == spec['entry'], case)
    def sources(record):
        return sorted((c['file'], c['stripped']) for c in record['changes'])
    check(sources(inp) == sources(spec), 'Different Lean sources')
    metrics = audit(book)
    timing = book.parent / (case + '-time.json')
    usage = book.parent / (case + '-usage.json')
    info = read(usage) if usage.exists() else {}
    seconds = read(timing)['seconds'] if timing.exists() else None
    costs = dict(seconds=seconds, **{k:info.get(k) for k in ['inputTokens','outputTokens','usd']})
    for value in costs.values():
        check(value is None or (type(value) in (int,float) and math.isfinite(value) and value >= 0), 'Invalid usage')
    return dict(**metrics, providers=inp['providers'], model=info.get('model'),
                languages=inp.get('publication',{}).get('languages'), usage=costs)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('folders', nargs='*', type=Path, help='Each contains chain/ and palette/')
    p.add_argument('--generate', choices=['codex','claude','gemini'],
                   help='Send public Lean sources to a signed-in provider. Charges may apply.')
    args = p.parse_args()
    if args.generate and (len(args.folders) != 1 or args.folders[0].exists()):
        p.error('--generate requires one new directory')
    rows = []
    for root in args.folders or [None]:
        for case in SAMPLES:
            book = root.resolve()/case if root else ROOT/'output/i18n-test'/(case+'-fixed')
            rows.append(run(case, book, args.generate))
    print(json.dumps(rows, indent=2))
