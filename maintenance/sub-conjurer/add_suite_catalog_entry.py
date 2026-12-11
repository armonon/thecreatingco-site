#!/usr/bin/env python3
"""Add Sub Conjurer to the canonical Suite catalog and JS fallback.

Usage: add_suite_catalog_entry.py APPS_JSON APPS_SHA1 SUITE_JS SUITE_SHA1 TOOLS_HTML TOOLS_SHA1 OUTPUT_DIR
"""
import hashlib
import json
import pathlib
import re
import sys


apps_path, apps_sha, suite_path, suite_sha, tools_path, tools_sha, output_dir = sys.argv[1:]


def verified(path, expected):
    raw = pathlib.Path(path).read_bytes()
    actual = hashlib.sha1(raw).hexdigest()
    if actual != expected:
        sys.exit(f"live asset does not match the published manifest: {path}: {actual}")
    return raw


apps_raw = verified(apps_path, apps_sha)
suite_raw = verified(suite_path, suite_sha)
tools_raw = verified(tools_path, tools_sha)
catalog = json.loads(apps_raw)

if any(app.get("id") == "sub-conjurer" for app in catalog["apps"]):
    sys.exit("Suite catalog already contains Sub Conjurer")

entry = {
    "id": "sub-conjurer",
    "disciplines": ["Sound"],
    "name": "Sub Conjurer",
    "group": "music",
    "blurb": "Controlled sub bass",
    "url": "https://thecreatingco.com/downloads/mac/sub-conjurer-0.1.1-macos-universal.dmg",
    "openUrl": "https://thecreatingco.com/downloads/mac/sub-conjurer-0.1.1-macos-universal.dmg",
    "page": "https://thecreatingco.com/tools/#sub-conjurer-mac",
    "accepts": ["audio/*", "audio/midi", ".mid", ".midi"],
    "kind": "app",
    "status": "beta",
    "counted": True,
    "family": "other",
    "handoff": {
        "state": "unavailable",
        "qualification": "AU validation and strict VST3 validation passed; physical Intel hardware and every music app remain untested.",
    },
    "opens": False,
    "native": {
        "mac": {
            "status": "beta",
            "version": "0.1.1",
            "architectures": ["arm64", "x86_64"],
            "minimumOS": "13.3",
            "downloadUrl": "https://thecreatingco.com/downloads/mac/sub-conjurer-0.1.1-macos-universal.dmg",
            "sha256": "85eecad70c8fc0c62b82c121b5fd9012eaaf9e43a7ebfff76e77c1be1d714a9c",
        }
    },
    "downloadUrl": "https://thecreatingco.com/downloads/mac/sub-conjurer-0.1.1-macos-universal.dmg",
    "primaryLabel": "Download for Mac",
    "edition": "AU & VST3 Mac plugin",
    "icon": "/assets/app-logos/sub-conjurer.svg",
    "screenshot": "/assets/sub-conjurer/plugin-window.png",
    "entryHint": "Public beta · macOS 13.3+ · Apple Silicon & Intel.",
    "downloadStatus": "Sub Conjurer 0.1.1 is available as a signed and Apple-notarized universal Mac plugin.",
    "availability": {
        "web": "not-applicable",
        "desktop": "beta",
        "mobile": "not-published",
    },
}

press_index = next(i for i, app in enumerate(catalog["apps"]) if app.get("id") == "press")
catalog["apps"].insert(press_index + 1, entry)
catalog["updated"] = "2026-12-10"
catalog["summary"]["experiences"] += 1
catalog["summary"]["apps"] += 1

pretty = json.dumps(catalog, ensure_ascii=False, indent=2) + "\n"
compact = json.dumps(catalog, ensure_ascii=False, separators=(",", ":"))
suite = suite_raw.decode("utf-8")
suite, changed = re.subn(
    r"(?<=/\*@REGISTRY\*/).*?(?=/\*@END\*/)\s*",
    compact,
    suite,
    count=1,
    flags=re.S,
)
if changed != 1:
    sys.exit("Suite fallback registry marker was not found exactly once")
suite, changed = re.subn(
    r"BASE \+ '/suite/v1/apps\.json(?:\?v=[^']*)?'",
    "BASE + '/suite/v1/apps.json?v=20261210-sub-conjurer'",
    suite,
    count=1,
)
if changed != 1:
    sys.exit("Suite catalog request was not found exactly once")

tools = tools_raw.decode("utf-8")
tools, changed = re.subn(
    r'src="/suite/v1/suite\.js(?:\?v=[^"]*)?"',
    'src="/suite/v1/suite.js?v=20261210-sub-conjurer"',
    tools,
    count=1,
)
if changed != 1:
    sys.exit("Tools page Suite script was not found exactly once")

output = pathlib.Path(output_dir)
root = output / "suite" / "v1"
root.mkdir(parents=True, exist_ok=True)
(root / "apps.json").write_text(pretty, encoding="utf-8")
(root / "suite.js").write_text(suite, encoding="utf-8")
(output / "tools").mkdir(parents=True, exist_ok=True)
(output / "tools" / "index.html").write_text(tools, encoding="utf-8")

print(f"built {root / 'apps.json'} ({len(pretty.encode('utf-8'))} bytes)")
print(f"built {root / 'suite.js'} ({len(suite.encode('utf-8'))} bytes)")
print(f"built {output / 'tools' / 'index.html'} ({len(tools.encode('utf-8'))} bytes)")
