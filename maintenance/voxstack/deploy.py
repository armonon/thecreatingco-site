#!/usr/bin/env python3
"""Surgical Netlify release: the exact published manifest plus the files built by build.py.

    deploy.py draft BASELINE_DEPLOY_ID BUILT_DIR TITLE CHANGED_PATH...   create and verify an unpublished draft
                                                     (CHANGED_PATH: the live files expected to change)
    deploy.py publish BASELINE_DEPLOY_ID DRAFT_ID    make it live, only if BASELINE is still live

Same method as maintenance/scripts/deploy-product-stories.py, including its use of the Netlify
CLI login. Roll back with: deploy.py publish DRAFT_ID BASELINE_DEPLOY_ID
"""
import hashlib, json, pathlib, sys, time, urllib.request

SITE = '59ccf268-f99f-43ba-89b6-1117fa561e93'


def token():
    config = json.loads((pathlib.Path.home() / 'Library/Preferences/netlify/config.json').read_text())
    auth = config['users'][config['userId']]['auth']
    return auth['token'] if isinstance(auth, dict) else auth


TOKEN = token()


def request(method, route, data=None, binary=False):
    headers = {'Authorization': 'Bearer ' + TOKEN}
    if data is not None:
        headers['Content-Type'] = 'application/octet-stream' if binary else 'application/json'
        data = data if binary else json.dumps(data).encode()
    req = urllib.request.Request('https://api.netlify.com/api/v1' + route, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=180) as response:
        raw = response.read()
    return json.loads(raw) if raw else {}


def require_live(baseline):
    site = request('GET', f'/sites/{SITE}')
    live = site['published_deploy']['id']
    if site['name'] != 'momentium-creative' or live != baseline:
        sys.exit(f'live site changed: expected {baseline}, found {live}; rebuild first')


def functions(deploy):
    return {f['n']: f['d'] for f in deploy.get('available_functions') or []}


def draft(baseline, built, title, *expected):
    require_live(baseline)
    live = {f['path']: f['sha'] for f in request('GET', f'/sites/{SITE}/files')}
    funcs = functions(request('GET', f'/deploys/{baseline}'))
    if not {'/_headers', '/_redirects', '/index.html'} <= set(live) or 'community-proxy' not in funcs:
        sys.exit('incomplete live manifest')
    root = pathlib.Path(built)
    new = {'/' + p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob('*') if p.is_file()}
    files = dict(live, **{path: hashlib.sha1(data).hexdigest() for path, data in new.items()})
    changed = sorted(p for p in live if files[p] != live[p])
    added = sorted(set(files) - set(live))
    if set(changed) != set(expected) or not all('voxstack' in p for p in added):
        sys.exit(f'unexpected diff: changed={changed} added={added}')
    deploy = request('POST', f'/sites/{SITE}/deploys', {
        'files': files, 'functions': funcs, 'draft': True, 'async': True,
        'title': title})
    did = deploy['id']
    for _ in range(120):
        deploy = request('GET', f'/deploys/{did}')
        if deploy['state'] in ('prepared', 'uploading', 'uploaded', 'ready', 'error'):
            break
        time.sleep(1)
    if deploy.get('required_functions'):
        sys.exit(f'draft {did} wants function uploads; not continuing')
    by_sha = {hashlib.sha1(d).hexdigest(): (p, d) for p, d in new.items()}
    for sha in deploy.get('required') or []:
        if sha not in by_sha:
            sys.exit(f'draft {did} needs a file that is not ours: {sha}')
        path, data = by_sha[sha]
        request('PUT', f'/deploys/{did}/files{path}', data, binary=True)
        print('uploaded', path)
    for _ in range(150):
        deploy = request('GET', f'/deploys/{did}')
        if deploy['state'] in ('ready', 'error'):
            break
        time.sleep(2)
    if deploy['state'] != 'ready':
        sys.exit(f"draft {did} state {deploy['state']}: {deploy.get('error_message')}")
    if {f['path']: f['sha'] for f in request('GET', f'/deploys/{did}/files')} != files:
        sys.exit(f'draft {did} manifest differs from the intended one')
    if functions(deploy) != funcs:
        sys.exit(f'draft {did} functions differ from live')
    print(json.dumps({'draft': did, 'baseline': baseline, 'files': len(files), 'changed': changed, 'added': added,
                      'functions': sorted(funcs), 'url': f'https://{did}--momentium-creative.netlify.app'}, indent=1))


def publish(baseline, did):
    require_live(baseline)
    request('POST', f'/sites/{SITE}/deploys/{did}/restore')
    for _ in range(30):
        if request('GET', f'/sites/{SITE}')['published_deploy']['id'] == did:
            return print('published', did, '(previous:', baseline + ')')
        time.sleep(2)
    sys.exit('publish was requested but is not confirmed')


{'draft': draft, 'publish': publish}[sys.argv[1]](*sys.argv[2:])
