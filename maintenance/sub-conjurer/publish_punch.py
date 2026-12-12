"""Stage Sub Conjurer 0.1.5 from manifest-verified live pages and its notarized DMG."""
import hashlib
from pathlib import Path
import re
import shutil
import sys

source, dmg, output = map(Path, sys.argv[1:])
with dmg.open("rb") as file:
    checksum = hashlib.file_digest(file, "sha256").hexdigest()
size = f"{dmg.stat().st_size / 1_000_000:.1f} MB"
filename = "sub-conjurer-0.1.5-macos-universal.dmg"
old_checksum = "fcb961da401983a9fed7c84f262293ac1d92aa4d1a26ce77bde144ab8d3e59e5"

for name, path in {
    "music": "music/index.html", "tools": "tools/index.html",
    "catalog": "suite/v1/apps.json", "suite": "suite/v1/suite.js",
}.items():
    page = (source / f"{name}.live").read_text(encoding="utf-8")
    old_name = "sub-conjurer-0.1.4-macos-universal.dmg"
    if old_name not in page:
        sys.exit(f"Missing previous download in {name}")
    page = page.replace(old_name, filename)
    page = page.replace("Sub Conjurer 0.1.4", "Sub Conjurer 0.1.5")
    page = page.replace("v=sub-conjurer-014", "v=sub-conjurer-015")
    if name == "music":
        page = re.sub(r"Version 0\.1\.4 · [\d.]+ MB", f"Version 0.1.5 · {size}", page)
        page = page.replace("definition to drums and instruments with Enhance.",
                            "definition to drums and instruments with Enhance. Use Punch to bring out the attack.")
    elif name == "tools":
        start = page.index('id="sub-conjurer-mac"')
        end = page.index("</section>", start)
        section = page[start:end].replace(">0.1.4<", ">0.1.5<")
        section = re.sub(r"[\d.]+ MB · DMG", f"{size} · DMG", section)
        section = section.replace("sub-conjurer-0.1.4-sha256.txt", "sub-conjurer-0.1.5-sha256.txt")
        section = section.replace("Version 0.1.4 adds key-free Enhance, the default for new instances.",
                                  "Version 0.1.5 adds Punch to key-free Enhance. Turn it up to bring out the attack on kicks, bass, or plucked instruments.")
        if "Version 0.1.5 adds Punch" not in section:
            sys.exit("Tools release note could not be updated")
        page = page[:start] + section + page[end:]
    else:
        if old_checksum not in page:
            sys.exit(f"Missing previous checksum in {name}")
        start = page.index('"sub-conjurer"')
        end = page.index('"mobile"', start)
        entry = page[start:end].replace('"0.1.4"', '"0.1.5"').replace(old_checksum, checksum)
        page = page[:start] + entry + page[end:]
    target = output / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(page, encoding="utf-8")

downloads = output / "downloads/mac"
downloads.mkdir(parents=True, exist_ok=True)
shutil.copyfile(dmg, downloads / filename)
(downloads / "sub-conjurer-0.1.5-sha256.txt").write_text(f"{checksum}  {filename}\n", encoding="ascii")
