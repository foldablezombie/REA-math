"""Publish an already tested distribution. Allow safe retries after a partial upload."""
from hashlib import sha256
from pathlib import Path
import json
import os
import re
import subprocess
import sys


def gh(*args):
    return subprocess.check_output(['gh', *args], text=True)


def require(ok, msg):
    if not ok:
        raise SystemExit(msg)


def parse(tag):
    require(re.fullmatch(r'v\d+\.\d+\.\d+', tag), 'Expected a stable tag')
    return tuple(map(int, tag[1:].split('.')))


def publish(dest, tag):
    requested = parse(tag)
    repo = 'repos/' + os.environ['GITHUB_REPOSITORY']
    require(tag == 'v' + json.loads(Path('rea-math/versions.json').read_text())[-1],
            'Source version mismatch')
    commit = gh('api', repo + '/commits/' + tag, '--jq', '.sha').strip()
    require(commit == subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(),
            'Tag moved since validation')
    latest = gh('api', repo + '/releases/latest', '--jq', '.tag_name').strip()
    require(requested >= parse(latest), 'Refusing to replace a newer release')
    files = {p.name: p for p in dest.iterdir()}
    expected = {'REA-math-' + tag + s + '.zip' for s in ('', '-skill', '-plugin')}
    require(files.keys() == expected | {'SHA256SUMS.txt'}, 'Unexpected distribution')
    hashes = {k: 'sha256:' + sha256(p.read_bytes()).hexdigest() for k,p in files.items()}
    heading = '## [' + tag[1:] + ']('
    text = Path('CHANGELOG.md').read_text(encoding='utf-8')
    require(text.count(heading) == 1, 'Expected one changelog entry')
    notes = text.split(heading)[1].split('\n', 1)[1].split('\n## ')[0].strip()
    require(notes, 'Empty release notes')
    releases = json.loads(gh('api', repo + '/releases?per_page=100'))
    if not any(r['tag_name'] == tag for r in releases):
        gh('release', 'create', tag, '--draft', '--verify-tag', '--title', 'REA-math ' + tag,
           '--notes', notes)

    def inspect():
        release = json.loads(gh('release', 'view', tag, '--json', 'assets,isDraft,tagName'))
        require(release['tagName'] == tag, 'Unexpected release')
        for asset in release['assets']:
            name = asset['name']
            require(name in hashes and hashes[name] == asset['digest'] and asset['state']=='uploaded',
                    'Inspect conflicting upload ' + name)
        return release['isDraft'], files.keys() - {a['name'] for a in release['assets']}

    draft, missing = inspect()
    if missing:
        require(draft, 'Never change public assets')
        gh('release', 'upload', tag, *(str(files[n]) for n in sorted(missing)))
    draft, missing = inspect()
    require(not missing, 'Incomplete remote distribution')
    if draft:
        gh('release', 'edit', tag, '--draft=false', '--latest')
    require(gh('api', repo + '/releases/latest', '--jq', '.tag_name').strip() == tag,
            'Check the latest release before updating Pages')


if __name__ == '__main__':
    publish(Path(sys.argv[1]), sys.argv[2])
