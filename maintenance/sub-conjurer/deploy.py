#!/usr/bin/env python3
"""Surgical Netlify release using the exact live manifest plus built files.

  deploy.py draft BASELINE_ID BUILT_DIR TITLE CHANGED_PATH...
  deploy.py publish BASELINE_ID DRAFT_ID
"""
import hashlib
import json
import pathlib
import sys
import time
import urllib.request

SITE = "59ccf268-f99f-43ba-89b6-1117fa561e93"


def token():
    config = json.loads((pathlib.Path.home() / "Library/Preferences/netlify/config.json").read_text())
    auth = config["users"][config["userId"]]["auth"]
    return auth["token"] if isinstance(auth, dict) else auth


TOKEN = token()


def request(method, route, data=None, binary=False):
    headers = {"Authorization": "Bearer " + TOKEN}
    if data is not None:
        headers["Content-Type"] = "application/octet-stream" if binary else "application/json"
        data = data if binary else json.dumps(data).encode()
    req = urllib.request.Request("https://api.netlify.com/api/v1" + route, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=180) as response:
        raw = response.read()
    return json.loads(raw) if raw else {}


def require_live(baseline):
    site = request("GET", f"/sites/{SITE}")
    current = site["published_deploy"]["id"]
    if site["name"] != "momentium-creative" or current != baseline:
        sys.exit(f"live site changed: expected {baseline}, found {current}; rebuild first")


def functions(deploy):
    return {item["n"]: item["d"] for item in deploy.get("available_functions") or []}


def draft(baseline, built, title, *expected):
    require_live(baseline)
    live = {item["path"]: item["sha"] for item in request("GET", f"/sites/{SITE}/files")}
    funcs = functions(request("GET", f"/deploys/{baseline}"))
    if not {"/_headers", "/_redirects", "/index.html"} <= set(live) or "community-proxy" not in funcs:
        sys.exit("incomplete live manifest")
    root = pathlib.Path(built)
    new = {"/" + path.relative_to(root).as_posix(): path.read_bytes() for path in root.rglob("*") if path.is_file()}
    files = dict(live, **{path: hashlib.sha1(data).hexdigest() for path, data in new.items()})
    changed = sorted(path for path in live if files[path] != live[path])
    added = sorted(set(files) - set(live))
    if set(changed) != set(expected) or not all("sub-conjurer" in path for path in added):
        sys.exit(f"unexpected diff: changed={changed} added={added}")
    deploy = request("POST", f"/sites/{SITE}/deploys", {
        "files": files, "functions": funcs, "draft": True, "async": True, "title": title,
    })
    deploy_id = deploy["id"]
    for _ in range(120):
        deploy = request("GET", f"/deploys/{deploy_id}")
        if deploy["state"] in ("prepared", "uploading", "uploaded", "ready", "error"):
            break
        time.sleep(1)
    if deploy.get("required_functions"):
        sys.exit(f"draft {deploy_id} wants function uploads")
    by_sha = {hashlib.sha1(data).hexdigest(): (path, data) for path, data in new.items()}
    for sha in deploy.get("required") or []:
        if sha not in by_sha:
            sys.exit(f"draft {deploy_id} needs a file that is not ours: {sha}")
        path, data = by_sha[sha]
        request("PUT", f"/deploys/{deploy_id}/files{path}", data, binary=True)
        print("uploaded", path)
    for _ in range(150):
        deploy = request("GET", f"/deploys/{deploy_id}")
        if deploy["state"] in ("ready", "error"):
            break
        time.sleep(2)
    if deploy["state"] != "ready":
        sys.exit(f"draft {deploy_id} state {deploy['state']}: {deploy.get('error_message')}")
    if {item["path"]: item["sha"] for item in request("GET", f"/deploys/{deploy_id}/files")} != files:
        sys.exit("draft manifest differs from the intended manifest")
    if functions(deploy) != funcs:
        sys.exit("draft functions differ from live")
    print(json.dumps({"draft": deploy_id, "baseline": baseline, "files": len(files), "changed": changed,
                      "added": added, "functions": sorted(funcs),
                      "url": f"https://{deploy_id}--momentium-creative.netlify.app"}, indent=1))


def publish(baseline, deploy_id):
    require_live(baseline)
    request("POST", f"/sites/{SITE}/deploys/{deploy_id}/restore")
    for _ in range(30):
        if request("GET", f"/sites/{SITE}")["published_deploy"]["id"] == deploy_id:
            print("published", deploy_id, "(previous:", baseline + ")")
            return
        time.sleep(2)
    sys.exit("publish was requested but is not confirmed")


{"draft": draft, "publish": publish}[sys.argv[1]](*sys.argv[2:])
