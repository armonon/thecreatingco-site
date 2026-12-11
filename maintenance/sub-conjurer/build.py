#!/usr/bin/env python3
"""Add Sub Conjurer to verified production copies of Tools and Feedback.

Usage:
  build.py LIVE_TOOLS TOOLS_SHA1 LIVE_TESTING TESTING_SHA1 DMG SCREENSHOT OUTPUT_DIR

Only the changed and newly added files are written to OUTPUT_DIR.
"""
import hashlib
import pathlib
import re
import shutil
import sys

tools_path, tools_sha, testing_path, testing_sha, dmg_path, shot_path, output_path = sys.argv[1:]
here = pathlib.Path(__file__).parent


def verified(path, expected):
    raw = pathlib.Path(path).read_bytes()
    actual = hashlib.sha1(raw).hexdigest()
    if actual != expected:
        sys.exit(f"{path} does not match the published manifest: {actual}")
    return raw


tools_raw = verified(tools_path, tools_sha)
testing_raw = verified(testing_path, testing_sha)
page = tools_raw.decode("utf-8")
testing = testing_raw.decode("utf-8")
if "sub-conjurer" in page.lower() or 'value="sub-conjurer"' in testing:
    sys.exit("Sub Conjurer is already present")

dmg = pathlib.Path(dmg_path).read_bytes()
version_match = re.search(r"Sub-Conjurer-([\d.]+)-macOS", pathlib.Path(dmg_path).name)
if not version_match:
    sys.exit("DMG filename must contain the Sub Conjurer version")
version = version_match.group(1)
digest = hashlib.sha256(dmg).hexdigest()
name = f"sub-conjurer-{version}-macos-universal.dmg"
download = f"/downloads/mac/{name}"
checksums = f"/downloads/mac/sub-conjurer-{version}-sha256.txt"
size = f"{len(dmg) / 1e6:.1f} MB"

entry = (
    '<details class="te-entry" data-category="music" data-search="sub conjurer sub bass low end '
    'synthesizer synth 808 kick pitch tracking midi note mac plugin daw audio unit au vst3 logic ableton '
    'sattari" data-te-entry="sub-conjurer"><summary><span aria-hidden="true" class="te-icon">'
    '<img alt="" loading="lazy" src="/assets/app-logos/sub-conjurer.svg"></span><span class="te-title">'
    '<h3>Sub Conjurer</h3><span class="te-subtitle">Controlled sub bass that follows your track</span></span>'
    '<span aria-hidden="true" class="te-plus">+</span></summary><div class="te-detail">'
    '<p class="te-description">Generate a focused sub layer that follows pitch, a locked note or incoming MIDI.</p>'
    '<dl><dt>Category</dt><dd>Music &amp; audio</dd><dt>Opens in</dt><dd>Mac music apps</dd>'
    '<dt>Availability</dt><dd>Public beta</dd></dl><div class="te-access"><p class="dl-edition">'
    'Mac plugin, beta</p><p class="dl-access-note">Audio Unit and VST3 for Logic, Ableton Live and other '
    'music apps. macOS 13.3 or newer, Apple silicon and Intel.</p></div><div class="te-actions">'
    '<a href="#sub-conjurer-mac">Get the Mac plugin</a><a href="/testing/?product=sub-conjurer#feedback">'
    'Send feedback</a></div></div></details>'
)

group_start = page.index('data-te-group="music"')
group_end = page.index('data-te-group="', group_start + 20)
group = page[group_start:group_end]
old_group_count = group.count('data-te-entry=')
group_close = group.rindex('</div></details></div></details>') + len('</div></details>')
new_group = group[:group_close] + entry + group[group_close:]
new_group, changed = re.subn(
    rf'(class="te-group-count">){old_group_count}(<)',
    rf'\g<1>{old_group_count + 1}\2',
    new_group,
)
if changed != 1:
    sys.exit("music group count was not updated exactly once")
page = page[:group_start] + new_group + page[group_end:]

old_total = page.count('data-te-entry=') - 1
count_marker = f'role="status">{old_total} destinations'
if page.count(count_marker) != 1:
    sys.exit("directory total marker is not unique")
page = page.replace(count_marker, f'role="status">{old_total + 1} destinations')

section = f'''
<section aria-labelledby="sub-conjurer-mac-title" class="dl-native" id="sub-conjurer-mac" style="margin-top:32px"><div class="dl-native-copy"><div class="dl-native-label"><img alt="" height="52" src="/assets/app-logos/sub-conjurer.svg" width="52"><span class="dl-eyebrow">FREE MAC PLUGIN</span><span class="dl-status">Public beta</span></div><h2 id="sub-conjurer-mac-title">Low end.<br>Under control.</h2><p class="dl-product-name">Sub Conjurer for Mac</p><p>Build a clean, focused sub layer from the audio already in your track, lock it to a note, or play it from MIDI. Shape the attack, harmonics, glide and saturation without losing control of the final level.</p><dl class="dl-specs"><div><dt>Version</dt><dd>{version}</dd></div><div><dt>Requires</dt><dd>macOS 13.3+ and a music app</dd></div><div><dt>Works on</dt><dd>Apple Silicon &amp; Intel</dd></div><div><dt>Download</dt><dd>{size} · DMG</dd></div></dl><a class="dl-download" href="{download}">Download Sub Conjurer for Mac <svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"></path></svg></a><p class="dl-trust">Free · No account required<br>Developer ID signed &amp; Apple-notarized · <a href="{checksums}">SHA-256 checksum</a></p><p class="dl-alpha-note">To install, quit your music app, open the DMG and double-click Install Sub Conjurer. Version {version} fixes MIDI-note tracking and replaces the static-like hard-clipping path with final-mix limiting and gentler parallel saturation. It passes Apple AU validation and strict VST3 plugin validation; Intel hardware and every music app have not been tested yet, so save a copy of important sessions first. <a href="/testing/?product=sub-conjurer#feedback">Send feedback</a></p></div><figure class="dl-native-art"><div class="dl-art-heading"><span aria-hidden="true" class="dl-window-dots">● ● ●</span><span>SUB SYNTHESIS &amp; LOW-END CONTROL</span></div><img alt="Sub Conjurer plugin window with sub amount, dry blend, harmonics, saturation and pitch-tracking controls" height="650" loading="lazy" src="/assets/sub-conjurer/plugin-window.png" width="1020"><figcaption>Inside the plugin · Dark theme.</figcaption><a href="/testing/?product=sub-conjurer#feedback">Send Sub Conjurer feedback</a></figure></section>
'''
native_start = page.index('id="vocal-engine-mac"')
native_end = page.index('</section>', native_start) + len('</section>')
page = page[:native_end] + section + page[native_end:]

option_marker = '<option value="vocal-engine">Vocal Engine by Prem (Mac plugin)</option>'
if testing.count(option_marker) != 1:
    sys.exit("feedback product marker is not unique")
testing = testing.replace(
    option_marker,
    option_marker + '<option value="sub-conjurer">Sub Conjurer (Mac plugin)</option>',
)

output = pathlib.Path(output_path)
shutil.rmtree(output, ignore_errors=True)
files = {
    "tools/index.html": page.encode(),
    "testing/index.html": testing.encode(),
    download[1:]: dmg,
    checksums[1:]: f"{digest}  {name}\n".encode(),
    "assets/app-logos/sub-conjurer.svg": (here / "sub-conjurer.svg").read_bytes(),
    "assets/sub-conjurer/plugin-window.png": pathlib.Path(shot_path).read_bytes(),
}
for relative, data in files.items():
    target = output / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    print(relative, len(data))
