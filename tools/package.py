"""Create verifiable Studio, skill and plugin ZIPs from HEAD, never from local runs."""
import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import sys
import tarfile
import zipfile

root = Path(__file__).resolve().parents[1]


def git(*args):
    return subprocess.check_output(['git', *args], cwd=root)


def build(dest, tag):
    if not re.fullmatch(r'v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)', tag):
        raise SystemExit('Expected a stable vMAJOR.MINOR.PATCH tag')
    version = json.loads(git('show', 'HEAD:rea-math/versions.json'))[-1]
    if tag != 'v' + version:
        raise SystemExit('Tag does not match the committed package')
    if dest.exists() and any(dest.iterdir()):
        raise SystemExit('Use an empty distribution directory')
    dest.mkdir(parents=True, exist_ok=True)
    sums = []
    files = {}
    with tarfile.open(fileobj=io.BytesIO(git('archive', '--format=tar', 'HEAD'))) as source:
        for entry in source:
            if entry.isdir():
                continue
            name = entry.name
            if (not entry.isfile() or Path(name).is_absolute() or '..' in Path(name).parts
                    or name.startswith(('.work/', '.git/', 'node_modules/')) or name.endswith('.DS_Store')):
                raise ValueError(name)
            files[name] = (entry.mode & 0o111, source.extractfile(entry).read())
    required = {'rea-math/versions.json', 'rea-math/SKILL.md', 'rea-math/LICENSE', 'rea-math/scripts/cli.js',
                'rea-math/REA-math.html', 'rea-math/scripts/release.js'}
    if not required <= files.keys():
        raise ValueError(required - files.keys())
    for suffix in ('', '-skill', '-plugin'):
        path = dest / ('REA-math-' + tag + suffix + '.zip')
        with zipfile.ZipFile(path, 'x', compression=zipfile.ZIP_DEFLATED) as z:
            for name, (execute, data) in sorted(files.items()):
                plugin = name.startswith(('.agents/', '.claude-plugin/', '.codex-plugin/', 'skills/'))
                plugin = plugin or name in ('gemini-extension.json', 'LICENSE', 'THIRD-PARTY-NOTICES.md')
                if suffix and not name.startswith('rea-math/') and not (suffix == '-plugin' and plugin):
                    continue
                info = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
                info.create_system = 3
                info.external_attr = (0o100755 if execute else 0o100644) << 16
                z.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=6)
        with zipfile.ZipFile(path) as z:
            if z.testzip() or not required.issubset(z.namelist()):
                raise ValueError(path)
        sums.append(hashlib.sha256(path.read_bytes()).hexdigest() + '  ' + path.name)
    (dest / 'SHA256SUMS.txt').write_text('\n'.join(sums) + '\n', encoding='utf-8')
    print(*sums, sep='\n')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit('Usage: python3 tools/package.py OUT vMAJOR.MINOR.PATCH')
    build(Path(sys.argv[1]), sys.argv[2])
