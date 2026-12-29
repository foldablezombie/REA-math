"""Extract source locations from the v0.2.1 Markdown index. Standard library only."""
from pathlib import Path
import json
import re
import sys


def inspect(file):
    source = (file.parent / 'src').resolve()
    sections = file.read_text(encoding='utf8').split('\n## ')
    title = sections[0].splitlines()[0]
    if not title.startswith('# ') or len(sections) < 2:
        raise ValueError('Expected a v0.2.1 proof index')
    target = title[2:].strip()
    entries = []
    for section in sections[1:]:
        heading, _, body = section.partition('\n')
        location = re.search(r'^(.+\.lean) · (\d+)–(\d+)\n\n([^\n]+)$', body, re.M)
        if not location:
            continue
        path, first, last, trail = location.groups()
        file_path = (source / path).resolve()
        if source not in file_path.parents or Path(path).is_absolute():
            raise ValueError('Source outside the book')
        first, last = int(first), int(last)
        lines = file_path.read_text(encoding='utf8').splitlines()
        names = trail.split(' → ')
        if names[0] != target or not (1 <= first <= last <= len(lines)):
            raise ValueError(heading)
        entries.append(dict(heading=heading, file=path, lines=[first, last], path=names))
    if not entries:
        raise ValueError('No recognized source locations')
    return dict(target=target, entries=entries)


if __name__ == '__main__':
    print(json.dumps(inspect(Path(sys.argv[1])), ensure_ascii=False, indent=2))
