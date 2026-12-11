#!/usr/bin/env python3
"""Add Sub Conjurer to the dedicated Music page vending machine.

Usage: add_music_page_plugin.py MUSIC_HTML HTML_SHA1 MUSIC_JS JS_SHA1 OUTPUT_DIR
"""
import hashlib
import pathlib
import sys


html_path, html_sha, js_path, js_sha, output_dir = sys.argv[1:]


def verified(path, expected):
    raw = pathlib.Path(path).read_bytes()
    actual = hashlib.sha1(raw).hexdigest()
    if actual != expected:
        sys.exit(f"live asset does not match the published manifest: {path}: {actual}")
    return raw.decode("utf-8")


page = verified(html_path, html_sha)
script = verified(js_path, js_sha)
if 'data-name="Sub Conjurer"' in page:
    sys.exit("Music page already contains Sub Conjurer")

slot = '''      <a class="slot" href="/tools/#sub-conjurer-mac" data-code="D1" data-name="Sub Conjurer"
         data-line="Build a clean, focused sub layer from the audio already in your track, lock it to a note, or play it from MIDI."
         data-meta="Version 0.1.1 · 26.6 MB · AU and VST3 · macOS 13.3 or newer, Apple silicon and Intel"
         data-dl="/downloads/mac/sub-conjurer-0.1.1-macos-universal.dmg" data-dl-label="Download .dmg"
         data-more="/tools/#sub-conjurer-mac" data-more-label="Install notes" style="--h:#6ee7c7">
        <span class="im"><img src="/assets/sub-conjurer/plugin-window.png" alt="" loading="lazy"></span>
        <span class="tx"><b>Sub Conjurer</b><small>Sub synthesis and low-end control</small><span class="tag tag-new">Beta</span></span><span class="code">D1</span></a>
'''
marker = '    </div>\n    <div class="vm-panel">'
if page.count(marker) != 1:
    sys.exit("plugin-grid insertion point was not found exactly once")
page = page.replace(marker, slot + marker)

keys = '        <button type="button" data-k="A">A</button><button type="button" data-k="B">B</button><button type="button" data-k="C">C</button>'
new_keys = keys + '<button type="button" data-k="D">D</button>'
if page.count(keys) != 1:
    sys.exit("vending keypad letters were not found exactly once")
page = page.replace(keys, new_keys)

replacements = {
    '/music/music.js?v=3': '/music/music.js?v=4',
    'Download Life 1.0.0 and explore free Mac audio plugins': 'Download Sub Conjurer 0.1.1, Life 1.0.0 and other free Mac audio plugins',
}
for old, new in replacements.items():
    if old not in page:
        sys.exit(f"page text was not found: {old}")
    page = page.replace(old, new)

if script.count('/[ABC]/.test(k)') != 1 or script.count('Try A1 to C2.') != 1:
    sys.exit("vending code range was not found exactly once")
script = script.replace('/[ABC]/.test(k)', '/[ABCD]/.test(k)')
script = script.replace('Try A1 to C2.', 'Try A1 to D2.')

root = pathlib.Path(output_dir) / "music"
root.mkdir(parents=True, exist_ok=True)
(root / "index.html").write_text(page, encoding="utf-8")
(root / "music.js").write_text(script, encoding="utf-8")
print(f"built {root / 'index.html'} ({len(page.encode('utf-8'))} bytes)")
print(f"built {root / 'music.js'} ({len(script.encode('utf-8'))} bytes)")
