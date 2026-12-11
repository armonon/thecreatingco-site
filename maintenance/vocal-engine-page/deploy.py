#!/usr/bin/env python3
"""Netlify preview of the staged overlay over the exact published manifest (method: deploy-product-stories.py).

Usage: deploy.py <stage dir> <expected live deploy id>
Always a draft. Publishing is a separate, owner-approved step. Stops if the live site has moved.
"""
import hashlib, json, sys, time, urllib.parse, urllib.request
from pathlib import Path

SITE = '59ccf268-f99f-43ba-89b6-1117fa561e93'
CHANGED = {'/music/index.html', '/tools/index.html', '/sitemaps/pages.xml'}
ADDED = {'/vocal-engine/index.html', '/assets/vocal-engine/editor.jpg', '/assets/vocal-engine/scope.jpg'}
stage, expected = Path(sys.argv[1]), sys.argv[2]
cfg = json.loads((Path.home() / 'Library/Preferences/netlify/config.json').read_text())
TOKEN = cfg['users'][cfg['userId']]['auth']['token']

def request(method, route, data=None, raw=False):
    body = data if raw else (json.dumps(data).encode() if data is not None else None)
    req = urllib.request.Request('https://api.netlify.com/api/v1' + route, data=body, method=method, headers={
        'Authorization': 'Bearer ' + TOKEN, 'Content-Type': 'application/octet-stream' if raw else 'application/json'})
    with urllib.request.urlopen(req, timeout=120) as r:
        out = r.read(); return json.loads(out) if out else {}

if request('GET', f'/sites/{SITE}')['published_deploy']['id'] != expected: raise SystemExit('Live site changed: stop and rebase')
live = {f['path']: f['sha'] for f in request('GET', f'/sites/{SITE}/files')}
staged = {'/' + p.relative_to(stage).as_posix(): p.read_bytes() for p in stage.rglob('*') if p.is_file()}
files = dict(live) | {k: hashlib.sha1(v).hexdigest() for k, v in staged.items()}
changed = {k for k in live if files[k] != live[k]}; added = set(files) - set(live)
if changed != CHANGED or added != ADDED: raise SystemExit(f'Unexpected diff: changed={changed} added={added}')
if not {'/_headers', '/_redirects'} <= set(files): raise SystemExit('headers or redirects missing')
functions = {f['n']: f['d'] for f in request('GET', f'/sites/{SITE}/functions')['functions']}
if set(functions) != {'community-proxy', 'weblab-audit'}: raise SystemExit(f'Unexpected functions: {sorted(functions)}')
draft = request('POST', f'/sites/{SITE}/deploys', {'files': files, 'functions': functions, 'draft': True, 'async': True,
                                                   'title': 'Vocal Engine by Prem: product page'})
did = draft['id']
for _ in range(60):
    state = request('GET', f'/deploys/{did}')
    if state['state'] not in ('new', 'pending', 'preparing'): break
    time.sleep(2)
if state.get('required_functions'): raise SystemExit(f'Functions would need re-uploading: stop. Draft {did}')
for sha in state.get('required') or []:
    rel = next((k for k, v in staged.items() if files[k] == sha), None)
    if rel is None: raise SystemExit(f'Required upload has no staged bytes: {sha}')
    request('PUT', f'/deploys/{did}/files{urllib.parse.quote(rel)}', staged[rel], raw=True); print('uploaded', rel)
for _ in range(120):
    state = request('GET', f'/deploys/{did}')
    if state['state'] in ('ready', 'error'): break
    time.sleep(2)
if state['state'] != 'ready': raise SystemExit(f"Draft {did}: {state['state']} {state.get('error_message')}")
if {f['path']: f['sha'] for f in request('GET', f'/deploys/{did}/files')} != files: raise SystemExit('Draft manifest differs from the intended overlay')
if request('GET', f'/sites/{SITE}')['published_deploy']['id'] != expected: raise SystemExit('WARNING: production changed during the draft')
receipt = {'baseline': expected, 'draft': did, 'url': f'https://{did}--momentium-creative.netlify.app', 'files': len(files),
           'changed': sorted(changed), 'added': sorted(added), 'removed': [], 'functions': functions}
(Path(__file__).parent / 'draft.json').write_text(json.dumps(receipt, indent=2) + '\n'); print(json.dumps(receipt, indent=1))
