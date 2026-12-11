#!/usr/bin/env python3
"""Add Sub Conjurer to the main Music group on the live Tools page.

Usage: add_music_card.py LIVE_TOOLS_HTML EXPECTED_SHA1 OUTPUT_DIR
"""
import hashlib
import pathlib
import re
import shutil
import sys

live, expected, output_dir = sys.argv[1:]
raw = pathlib.Path(live).read_bytes()
actual = hashlib.sha1(raw).hexdigest()
if actual != expected:
    sys.exit(f"live page does not match the published manifest: {actual}")
page = raw.decode("utf-8")
if 'data-te-entry="sub-conjurer"' not in page or 'id="sub-conjurer-mac"' not in page:
    sys.exit("the published Sub Conjurer directory entry or download section is missing")
if 'data-catalog-id="sub-conjurer"' in page:
    sys.exit("the main Music group already contains Sub Conjurer")

start = page.index('<section data-mm-launch-group="music" aria-label="Music">')
end = page.index('</section>', start) + len('</section>')
group = page[start:end]
count_match = re.search(r'Music <span>(\d+) entries</span>', group)
if not count_match:
    sys.exit("Music group count was not found")
count = int(count_match.group(1))

card = '''<article class="mm-launch-item" data-catalog-id="sub-conjurer" data-mm-search="Sub Conjurer controlled sub bass low end AU VST3 Mac plugin music"><span class="mm-tool-dot" aria-hidden="true"></span><div><strong class="launch-app-name">Sub Conjurer</strong><p>Controlled sub bass · AU &amp; VST3 Mac plugin · Public beta</p></div><a href="/downloads/mac/sub-conjurer-0.1.1-macos-universal.dmg">Download for Mac<span class="visually-hidden">: Sub Conjurer</span></a><a href="#sub-conjurer-mac">Details<span class="visually-hidden">: Sub Conjurer</span></a></article>'''
group = group[:-len('</section>')] + card + '</section>'
group, changed = re.subn(
    rf'(Music <span>){count}( entries</span>)',
    rf'\g<1>{count + 1}\2',
    group,
    count=1,
)
if changed != 1:
    sys.exit("Music group count was not updated exactly once")
page = page[:start] + group + page[end:]

output = pathlib.Path(output_dir)
shutil.rmtree(output, ignore_errors=True)
target = output / "tools/index.html"
target.parent.mkdir(parents=True, exist_ok=True)
target.write_bytes(page.encode())
print(target.relative_to(output), target.stat().st_size)
