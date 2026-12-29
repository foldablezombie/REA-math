"""Offline release tests. No GitHub calls or real tags."""
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import json
import os
import publish as p

with TemporaryDirectory() as temp:
    root = Path(temp)
    os.chdir(root)
    (root / 'rea-math').mkdir()
    (root / 'rea-math/versions.json').write_text('["0.2.5", "0.2.6-dev", "0.2.6"]')
    (root / 'CHANGELOG.md').write_text('## [0.2.6](url)\nNotes\n\n## Previous\n')
    dist = root / 'dist'
    dist.mkdir()
    for suffix in ('', '-skill', '-plugin'):
        (dist / ('REA-math-v0.2.6' + suffix + '.zip')).write_bytes(b'archive')
    (dist / 'SHA256SUMS.txt').write_text('sums')
    os.environ['GITHUB_REPOSITORY'] = 'local/test'
    tag = 'v0.2.6'
    state = dict(latest='v0.2.5', draft=True, assets={}, created=False, mode='incomplete')
    edits = []

    def fake(*args):
        if args[0] == 'api':
            if args[1].endswith('/commits/' + tag):
                return 'abc'
            if args[1].endswith('/latest'):
                return state['latest']
            return json.dumps([dict(tag_name=tag)] if state['created'] else [])
        assert args[0]=='release'
        if args[1]=='view':
            return json.dumps(dict(tagName=tag,isDraft=state['draft'],assets=list(state['assets'].values())))
        edits.append(args[1])
        if args[1]=='create':
            assert '--draft' in args and '--verify-tag' in args
            state['created']=True
        elif args[1]=='upload':
            for filename in args[3:]:
                f=Path(filename)
                assert f.name not in state['assets']
                if state['mode']=='incomplete' and f.name=='SHA256SUMS.txt':
                    continue
                state['assets'][f.name]=dict(name=f.name,state='uploaded',
                    digest='sha256:'+sha256(f.read_bytes()).hexdigest())
        elif args[1]=='edit':
            assert len(state['assets'])==4
            state.update(latest=tag,draft=False)
        else:
            raise AssertionError(args)

    def blocked():
        try:
            p.publish(dist,tag)
        except SystemExit:
            assert state['draft'] and 'edit' not in edits
            return
        raise AssertionError('Unexpected publication')

    with patch.object(p,'gh',fake), patch.object(p.subprocess,'check_output',return_value='abc'):
        blocked()
        state['mode']='complete'
        asset=next(iter(state['assets'].values()))
        digest=asset['digest']
        asset['digest']='bad'
        blocked()
        asset['digest']=digest
        p.publish(dist,tag)
        p.publish(dist,tag)
        assert edits==['create','upload','upload','edit']
        assert not state['draft']
print('Incomplete assets, digest conflicts, retry and idempotent publication OK')
