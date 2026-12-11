"""Stage the 0.1.2 update from manifest-verified live sources and notarized DMG."""
import hashlib
from pathlib import Path
import re
import shutil
import sys

source, dmg, output = map(Path, sys.argv[1:])
filename = "sub-conjurer-0.1.2-macos-universal.dmg"
with dmg.open("rb") as installer:
    checksum = hashlib.file_digest(installer, "sha256").hexdigest()
size = f"{dmg.stat().st_size / 1_000_000:.1f} MB"
release_note = ("Version 0.1.2 reduces pitch-analysis load and holds the last reliable "
                "sub pitch through noisy drum transients in Follow Pitch mode.")

for name, destination in {
    "music.live": "music/index.html",
    "tools.live": "tools/index.html",
    "suite-v1.live": "suite/v1/apps.json",
    "suite-js.live": "suite/v1/suite.js",
}.items():
    page = (source / name).read_text(encoding="utf-8")
    old_download = "sub-conjurer-0.1.1-macos-universal.dmg"
    if old_download not in page:
        sys.exit(f"Missing previous Sub Conjurer download in {name}")
    page = page.replace(old_download, filename)
    if name == "music.live":
        page = page.replace("Sub Conjurer 0.1.1", "Sub Conjurer 0.1.2")
        start = page.index('data-name="Sub Conjurer"')
        end = page.index("</a>", start)
        section = re.sub(r"Version 0\.1\.1 · [\d.]+ MB", f"Version 0.1.2 · {size}", page[start:end])
        page = page[:start] + section + page[end:]
    elif name == "tools.live":
        start = page.index('id="sub-conjurer-mac"')
        end = page.index("</section>", start)
        section = page[start:end]
        section = section.replace(">0.1.1<", ">0.1.2<")
        section = re.sub(r"[\d.]+ MB · DMG", f"{size} · DMG", section)
        section = section.replace("sub-conjurer-0.1.1-sha256.txt", "sub-conjurer-0.1.2-sha256.txt")
        note_start = section.index("Version 0.1.1 fixes")
        note_end = section.index(" It passes Apple AU validation", note_start)
        page = page[:start] + section[:note_start] + release_note + section[note_end:] + page[end:]
    else:
        start = page.index('"sub-conjurer"')
        end = page.index('"mobile"', start)
        section = page[start:end].replace("0.1.1", "0.1.2")
        old_checksum = "85eecad70c8fc0c62b82c121b5fd9012eaaf9e43a7ebfff76e77c1be1d714a9c"
        if old_checksum not in section:
            sys.exit(f"Missing previous checksum in {name}")
        page = page[:start] + section.replace(old_checksum, checksum) + page[end:]
    page = page.replace("v=20261210-sub-conjurer", "v=20261211-sub-conjurer-012")
    target = output / destination
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(page, encoding="utf-8")

downloads = output / "downloads/mac"
downloads.mkdir(parents=True, exist_ok=True)
shutil.copyfile(dmg, downloads / filename)
(downloads / "sub-conjurer-0.1.2-sha256.txt").write_text(f"{checksum}  {filename}\n", encoding="ascii")
