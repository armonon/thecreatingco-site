#!/usr/bin/env python3
"""Add VOXSTACK to the product list on a verified copy of the live /testing/ page.

    python3 -I maintenance/voxstack/add-feedback-option.py LIVE_TESTING_HTML EXPECTED_SHA1 OUTPUT_DIR
"""
import hashlib, pathlib, shutil, sys

live, expected, out = sys.argv[1:]
raw = pathlib.Path(live).read_bytes()
if hashlib.sha1(raw).hexdigest() != expected:
    sys.exit('live page does not match the published manifest')
after = b'<option value="sattari-audio">Sattari Audio native suite</option>'
if raw.count(after) != 1 or b'value="voxstack"' in raw:
    sys.exit('unexpected product list')
shutil.rmtree(out, ignore_errors=True)
target = pathlib.Path(out) / 'testing/index.html'
target.parent.mkdir(parents=True)
target.write_bytes(raw.replace(after, after + b'<option value="voxstack">VOXSTACK (Mac plugin)</option>'))
