#!/usr/bin/env bash
set -euo pipefail

python3 - "$@" <<'PY'
import argparse
import sys
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import PurePosixPath

parser = argparse.ArgumentParser(
    description="Download exact repository files and bundle them for an AI review attachment."
)
parser.add_argument("-o", "--output", default="ai-review-needed-files.zip")
parser.add_argument("paths", nargs="+", help="repository-relative file paths")
args = parser.parse_args()

files = []
seen = set()
for value in args.paths:
    path = PurePosixPath(value)
    if not value or path.is_absolute() or "\\" in value or any(part in ("", ".", "..") for part in value.split("/")):
        parser.error(f"unsafe repository path: {value}")
    rel = path.as_posix()
    if rel in seen:
        parser.error(f"duplicate path: {rel}")
    seen.add(rel)
    url = "https://raw.githubusercontent.com/AllensCreations/MCPE-Curseforges/main/" + urllib.parse.quote(rel, safe="/")
    try:
        with urllib.request.urlopen(url, timeout=60) as response:
            files.append((rel, response.read()))
    except (OSError, urllib.error.URLError) as exc:
        parser.error(f"could not download {rel}: {exc}")

try:
    with zipfile.ZipFile(args.output, "x", compression=zipfile.ZIP_DEFLATED) as bundle:
        for rel, content in files:
            bundle.writestr(rel, content)
except (OSError, zipfile.BadZipFile) as exc:
    print(f"ERROR: could not create {args.output}: {exc}", file=sys.stderr)
    sys.exit(1)

print(f"Created {args.output} with {len(files)} file(s). Attach that ZIP to the AI review.")
PY
