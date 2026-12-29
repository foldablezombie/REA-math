"""Publish the web-readable subset of the pinned REA-math 0.2.3 comparison."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / 'output/REA-math-RH-0.2.3-comparison.zip'
SHA = 'e2d8b6afd757c98a100782bcb596145f8ac0364cb20c5e2062f03b5c29002fed'
CURRENT = 'rh-0.2.3-auto'
OLDER = ['rh-0.2.2-auto', 'rh-0.2.2-ko']
RESULTS = 'rh-0.2.3-comparison'
DEST = Path(sys.argv[1]) / 'riemann-hypothesis'


def check(condition, message):
    if not condition:
        raise ValueError(message)


def write(name, data):
    file = DEST / name
    file.parent.mkdir(parents=True, exist_ok=True)
    with file.open('xb') as stream:
        stream.write(data)


check(ARCHIVE.is_file(), f'Download the v0.2.3 comparison archive to {ARCHIVE}. See docs/preview/README.md.')
check(hashlib.sha256(ARCHIVE.read_bytes()).hexdigest() == SHA, 'Unexpected comparison archive')
with zipfile.ZipFile(ARCHIVE) as archive:
    def read(book, name):
        return archive.read(f'output/{book}/{name}')

    summary = read(RESULTS, 'comparison.json')
    check(summary == (ROOT / 'output' / RESULTS / 'comparison.json').read_bytes(), 'Stale scores')
    records = {b['name']: b['record'] for b in json.loads(summary)['books']}
    for book in [*OLDER, CURRENT]:
        base = '' if book == CURRENT else book + '/'
        audit = json.loads(read(book, 'audit.json'))
        check(audit['record'] == records[book], 'Unexpected audit receipt')
        for name, key in [('paper.html', 'paper'), ('report.html', 'page')]:
            data = read(book, name)
            check(hashlib.sha256(data).hexdigest() == audit[key], f'Changed {book}/{name}')
            write(base + name, data)
        write(base + 'audit.json', read(book, 'audit.json'))
        for stage in ['grade', 'read0', 'read1', 'read2']:
            name = f'{book}-{stage}.json'
            write(name, read(RESULTS, name))
    for name in ['control-0.json', 'control-1.json', 'comparison.json']:
        write(name, read(RESULTS, name))
    for name in ['PROOF.md', 'explanation-plan.json', 'open.json', 'paragraph-map.json',
                 'review-log.json', 'rounds.json']:
        write(name, read(CURRENT, name))
    for name in ['LICENSE', 'NOTICE', 'ATTRIBUTION.md', 'Mathlib-LICENSE']:
        write('upstream/' + name, archive.read('upstream/' + name))

    # Only rebase the comparison's local links. All six audited HTML files
    # remain identical to the published release, including their fragments.
    html = read(RESULTS, 'comparison.html').decode()
    for book in [*OLDER, CURRENT]:
        prefix = '' if book == CURRENT else book + '/'
        html = html.replace(f'href="../{book}/', f'href="{prefix}')
    check('href="../' not in html, 'Unmapped comparison link')
    write('comparison.html', html.encode())
