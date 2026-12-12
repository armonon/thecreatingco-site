"""Stage the 0.1.4 website release from verified live files and a notarized DMG."""
import hashlib
from pathlib import Path
import re
import shutil
import sys

source, dmg, output = map(Path, sys.argv[1:])
with dmg.open("rb") as file:
    checksum = hashlib.file_digest(file, "sha256").hexdigest()
size = f"{dmg.stat().st_size / 1_000_000:.1f} MB"
filename = "sub-conjurer-0.1.4-macos-universal.dmg"
summary = ("Add body, warmth, and definition to drums and instruments with Enhance. "
           "Choose a sub-synthesis character when you want a separate bass layer.")


def replace_once(text, pattern, value):
    result, count = re.subn(pattern, lambda _: value, text)
    if count != 1:
        sys.exit(f"Expected one match for {pattern!r}, found {count}")
    return result


for name, destination in {
    "music": "music/index.html",
    "tools": "tools/index.html",
    "catalog": "suite/v1/apps.json",
    "suite": "suite/v1/suite.js",
}.items():
    page = (source / (name + ".live")).read_text(encoding="utf-8")
    page = re.sub(r"sub-conjurer-0\.1\.[23]-macos-universal\.dmg", filename, page)
    page = re.sub(r"Sub Conjurer 0\.1\.[23]", "Sub Conjurer 0.1.4", page)
    page = re.sub(r"v=(?:20261211-sub-conjurer-012|sub-conjurer-013)", "v=sub-conjurer-014", page)
    if name == "music":
        start = page.index('data-name="Sub Conjurer"')
        end = page.index("</a>", start)
        card = replace_once(page[start:end], r'data-line="[^"]+"', f'data-line="{summary}"')
        card = replace_once(card, r"Version 0\.1\.3 · [\d.]+ MB", f"Version 0.1.4 · {size}")
        page = page[:start] + card.replace("Sub synthesis and low-end control", "Instrument enhancement and sub synthesis") + page[end:]
    elif name == "tools":
        start = page.index('id="sub-conjurer-mac"')
        end = page.index("</section>", start)
        section = page[start:end].replace(">0.1.3<", ">0.1.4<")
        section = section.replace("sub-conjurer-0.1.3-sha256.txt", "sub-conjurer-0.1.4-sha256.txt")
        section = replace_once(section, r"[\d.]+ MB · DMG", f"{size} · DMG")
        section = replace_once(section, r"(?<=Sub Conjurer for Mac</p><p>)[^<]+", summary)
        section = replace_once(section, r"Version 0\.1\.3 reworks[^<]+?(?= <a )",
            "Version 0.1.4 adds key-free Enhance, the default for new instances. "
            "Body / Sub amount adds weight, Saturation adds warmth, and Richness adds definition. "
            "Existing sub modes keep the drum and automatic-note improvements. AU and VST3 validation passed.")
        page = page[:start] + section + page[end:]
    else:
        start = page.index('"sub-conjurer"')
        end = page.index('"mobile"', start)
        entry = page[start:end].replace('"0.1.3"', '"0.1.4"')
        entry = entry.replace("Controlled sub bass", "Key-free enhancement and controlled sub bass")
        entry = entry.replace("189c9ae7d61fffc01b2837ccb1751bbcd9b056ad2f3f9211bb4936fd98508a08", checksum)
        entry = entry.replace("Strict VST3 validation passed; AU validation of this version, physical Intel hardware and every music app remain untested.",
                              "AU and strict VST3 validation passed. Physical Intel hardware and individual DAW workflows remain untested.")
        if checksum not in entry:
            sys.exit(f"Expected release checksum in {name}")
        page = page[:start] + entry + page[end:]
    target = output / destination
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(page, encoding="utf-8")

downloads = output / "downloads/mac"
downloads.mkdir(parents=True, exist_ok=True)
shutil.copyfile(dmg, downloads / filename)
(downloads / "sub-conjurer-0.1.4-sha256.txt").write_text(f"{checksum}  {filename}\n", encoding="ascii")
