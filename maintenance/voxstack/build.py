#!/usr/bin/env python3
"""Add the VOXSTACK download to a verified copy of the live /tools/ page.

    python3 -I maintenance/voxstack/build.py LIVE_TOOLS_HTML EXPECTED_SHA1 DMG SCREENSHOT OUTPUT_DIR

LIVE_TOOLS_HTML must hash to the tools/index.html entry in the published Netlify manifest
(maintenance/scripts/audit-live-source.py). Writes only the new and changed files.
"""
import hashlib, pathlib, re, shutil, sys

live, expected, dmg, shot, out = sys.argv[1:]
VERSION = re.search(r'VOXSTACK-([\d.]+)-macOS', dmg).group(1)
raw = pathlib.Path(live).read_bytes()
if hashlib.sha1(raw).hexdigest() != expected:
    sys.exit('live page does not match the published manifest')
page = raw.decode('utf-8')
if 'voxstack' in page.lower():
    sys.exit('page already lists VOXSTACK')
dmg_bytes = pathlib.Path(dmg).read_bytes()
sha = hashlib.sha256(dmg_bytes).hexdigest()
name = f'voxstack-{VERSION}-macos-universal.dmg'
url, sums = f'/downloads/mac/{name}', f'/downloads/mac/voxstack-{VERSION}-sha256.txt'
size = f'{len(dmg_bytes) / 1e6:.1f} MB'
PREM = 'https://www.premenission.com/'


def once(old, new):
    global page
    if page.count(old) != 1:
        sys.exit(f'expected exactly one match, found {page.count(old)}: {old[:80]}')
    page = page.replace(old, new)


section = f'''
<section aria-labelledby="voxstack-mac-title" class="dl-native" id="voxstack-mac" style="margin-top:32px"><div class="dl-native-copy"><div class="dl-native-label"><img alt="" height="52" src="/assets/app-logos/voxstack.svg" width="52"><span class="dl-eyebrow">FREE MAC PLUGIN</span><span class="dl-status">Public beta</span></div><h2 id="voxstack-mac-title">One voice.<br>A whole stack.</h2><p class="dl-product-name">VOXSTACK for Mac</p><p>Turn one vocal into up to 16 harmony voices that stay in key or follow your chords, with built-in pitch correction. For Logic, Ableton Live and other apps that load Audio Unit or VST3 plugins.</p><dl class="dl-specs"><div><dt>Version</dt><dd>{VERSION}</dd></div><div><dt>Requires</dt><dd>macOS 11+ and a music app</dd></div><div><dt>Works on</dt><dd>Apple Silicon &amp; Intel</dd></div><div><dt>Download</dt><dd>{size} · DMG</dd></div></dl><a class="dl-download" href="{url}">Download VOXSTACK for Mac <svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"></path></svg></a><p class="dl-trust">Free · No account required<br>Developer ID signed &amp; Apple-notarized · <a href="{sums}">SHA-256 checksum</a></p><p class="dl-alpha-note">To install, quit your music app, open the DMG and double-click Install VOXSTACK. This is a beta, and it has not been tested on an Intel Mac yet, so save a copy of important sessions first. <a href="/testing/">Send feedback</a></p></div><figure class="dl-native-art"><div class="dl-art-heading"><span aria-hidden="true" class="dl-window-dots">● ● ●</span><span>HARMONY &amp; PITCH CORRECTION</span></div><img alt="VOXSTACK plugin window with key, pitch correction, chord and harmony voice controls" height="1280" loading="lazy" src="/assets/voxstack/plugin-window.png" width="1800"><figcaption>Inside the plugin · Dark theme.</figcaption><a href="{PREM}" rel="noopener" target="_blank">Visit Premenission <span aria-hidden="true">↗</span></a></figure></section>
'''
tail = 'Explore the Mac app <span aria-hidden="true">↗</span></a></figure></section>'
once(tail, tail + section)

entry = ('<details class="te-entry" data-category="music" data-search="voxstack vocal harmony harmonies harmonizer '
         'harmoniser pitch correction tune choir stack voices chords mac plugin daw audio unit au vst3 logic ableton '
         'premenission" data-te-entry="voxstack"><summary><span aria-hidden="true" class="te-icon"><img alt="" '
         'loading="lazy" src="/assets/app-logos/voxstack.svg"></span><span class="te-title"><h3>VOXSTACK</h3>'
         '<span class="te-subtitle">Vocal harmonies and pitch correction</span></span><span aria-hidden="true" '
         'class="te-plus">+</span></summary><div class="te-detail"><p class="te-description">Build up to 16 harmony '
         'voices from one vocal. They stay in key or follow your chords.</p><dl><dt>Category</dt><dd>Music &amp; audio</dd>'
         '<dt>Opens in</dt><dd>Mac music apps</dd><dt>Availability</dt><dd>Public beta</dd></dl><div class="te-access">'
         '<p class="dl-edition">Mac plugin, beta</p><p class="dl-access-note">Audio Unit and VST3 for Logic, Ableton Live '
         'and other music apps. macOS 11 or newer, Apple silicon and Intel.</p></div><div class="te-actions">'
         f'<a href="#voxstack-mac">Get the Mac plugin</a><a href="{PREM}" rel="noopener" target="_blank">Visit Premenission '
         '<span aria-hidden="true">↗</span></a></div></div></details>')
start = page.index('data-te-group="music"')
end = page.index('data-te-group="', start + 20)
group = page[start:end]
n = group.count('data-te-entry=')
close = group.rindex('</div></details></div></details>') + len('</div></details>')
new = group[:close] + entry + group[close:]
new, k = re.subn(rf'(class="te-group-count">){n}(<)', rf'\g<1>{n + 1}\2', new)
assert k == 1, 'music group count'
page = page[:start] + new + page[end:]
total = page.count('data-te-entry=')
once(f'role="status">{total - 1} destinations', f'role="status">{total} destinations')

out = pathlib.Path(out)
shutil.rmtree(out, ignore_errors=True)
here = pathlib.Path(__file__).parent
for path, data in {'tools/index.html': page.encode(), url[1:]: dmg_bytes, sums[1:]: f'{sha}  {name}\n'.encode(),
                   'assets/app-logos/voxstack.svg': (here / 'voxstack.svg').read_bytes(),
                   'assets/voxstack/plugin-window.png': pathlib.Path(shot).read_bytes()}.items():
    target = out / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    print(path, len(data))
