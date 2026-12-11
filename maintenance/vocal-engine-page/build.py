#!/usr/bin/env python3
"""Publish /vocal-engine/ and link to it. Usage: build.py <audit.json> <stage dir>.
New files come from commit 47a5ff9; edited pages are exact live bytes, checked against the manifest."""
import hashlib, json, subprocess, sys
from pathlib import Path
COMMIT = '47a5ff9'
audit = json.loads(Path(sys.argv[1]).read_text()); stage = Path(sys.argv[2])
live = {e['path']: e['sha'] for e in audit['manifest']}

def put(path, data):
    out = stage / path.lstrip('/'); out.parent.mkdir(parents=True, exist_ok=True); out.write_bytes(data)

def page(route, key):
    data = subprocess.run(['curl', '-sSfL', audit['immutable_deploy_url'] + route], check=True, capture_output=True).stdout
    if hashlib.sha1(data).hexdigest() != live[key]: raise SystemExit(f'{key}: bytes do not match the live manifest')
    return data.decode()

def once(s, old, new):
    if s.count(old) != 1: raise SystemExit(f'expected one match, found {s.count(old)}: {old[:80]}')
    return s.replace(old, new)

for f in ('vocal-engine/index.html', 'assets/vocal-engine/editor.jpg', 'assets/vocal-engine/scope.jpg'):
    if '/' + f in live: raise SystemExit(f'/{f} is already live')
    put(f, subprocess.run(['git', 'show', f'{COMMIT}:{f}'], check=True, capture_output=True).stdout)

s = page('/music/', '/music/index.html')
a = s.index('<a class="slot" href="/tools/#vocal-engine-mac" data-code="B2"'); b = s.index('</a>', a)
slot = once(s[a:b], 'href="/tools/#vocal-engine-mac" data-code', 'href="/vocal-engine/" data-code')
slot = once(slot, 'data-more="/tools/#vocal-engine-mac" data-more-label="Install notes"', 'data-more="/vocal-engine/" data-more-label="Details"')
put('music/index.html', (s[:a] + slot + s[b:]).encode())

s = page('/tools/', '/tools/index.html')
a = s.index('id="vocal-engine-mac"'); b = s.index('</section>', a)
sec = once(s[a:b], '</svg></a><p class="dl-trust">', '</svg></a><a href="/vocal-engine/" aria-label="Vocal Engine details" '
           'style="display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:3px">Details</a><p class="dl-trust">')
put('tools/index.html', (s[:a] + sec + s[b:]).encode())

s = page('/sitemaps/pages.xml', '/sitemaps/pages.xml')
put('sitemaps/pages.xml', once(s, '<url><loc>https://thecreatingco.com/music/</loc></url>', '<url><loc>https://thecreatingco.com/music/</loc></url><url><loc>https://thecreatingco.com/vocal-engine/</loc><lastmod>2026-12-11</lastmod></url>').encode())
print('staged on', audit['published_deploy'])
