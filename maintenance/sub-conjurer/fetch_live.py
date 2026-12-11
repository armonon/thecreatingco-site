#!/usr/bin/env python3
"""Fetch one exact file from the current production Netlify manifest.

Usage: fetch_live.py /tools/index.html OUTPUT_FILE
Credentials stay in the user's Netlify configuration and are never printed.
"""
import hashlib
import json
import pathlib
import sys
import urllib.request

SITE = "59ccf268-f99f-43ba-89b6-1117fa561e93"


def token():
    config = json.loads((pathlib.Path.home() / "Library/Preferences/netlify/config.json").read_text())
    auth = config["users"][config["userId"]]["auth"]
    return auth["token"] if isinstance(auth, dict) else auth


def request(route, raw=False):
    headers = {"Authorization": "Bearer " + token()}
    if raw:
        headers["Content-Type"] = "application/vnd.bitballoon.v1.raw"
    req = urllib.request.Request(
        "https://api.netlify.com/api/v1" + route,
        headers=headers,
    )
    with urllib.request.urlopen(req, timeout=180) as response:
        return response.read(), dict(response.headers)


path, output = sys.argv[1:]
if not path.startswith("/") or ".." in pathlib.PurePosixPath(path).parts:
    sys.exit("path must be an absolute safe site path")
site = json.loads(request(f"/sites/{SITE}")[0])
deploy = site["published_deploy"]["id"]
manifest = {entry["path"]: entry["sha"] for entry in json.loads(request(f"/deploys/{deploy}/files")[0])}
if path not in manifest:
    sys.exit(f"not in live manifest: {path}")
raw, headers = request(f"/sites/{SITE}/files{path}", raw=True)
actual = hashlib.sha1(raw).hexdigest()
if actual != manifest[path]:
    try:
        response_keys = sorted(json.loads(raw))
    except Exception:
        response_keys = []
    detail = {"expected": manifest[path], "actual": actual, "bytes": len(raw),
              "content_type": headers.get("Content-Type"), "content_encoding": headers.get("Content-Encoding"),
              "response_keys": response_keys}
    sys.exit("download hash mismatch: " + json.dumps(detail))
pathlib.Path(output).write_bytes(raw)
print(json.dumps({"deploy": deploy, "path": path, "sha1": actual, "bytes": len(raw)}))
