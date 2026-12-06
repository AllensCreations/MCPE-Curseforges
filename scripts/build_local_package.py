#!/usr/bin/env python3
"""Build an importable Minecraft package locally from an imported project."""
import argparse
import json
import sys
import zipfile
from pathlib import Path


def add_tree(archive, folder, prefix=""):
    for path in sorted(folder.rglob("*")):
        if path.is_file():
            relative = path.relative_to(folder).as_posix()
            name = f"{prefix}/{relative}" if prefix else relative
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, path.read_bytes(), compresslevel=9)


def build(project: Path, output: Path):
    config = json.loads((project / "project.json").read_text(encoding="utf-8"))
    kind = config["type"]
    bp, rp, world = (project / "behavior_pack", project / "resource_pack", project / "world")
    output.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as archive:
        if kind in {"addon", "minigame"}:
            for folder, suffix in ((bp, "_BP"), (rp, "_RP")):
                if folder.is_dir():
                    add_tree(archive, folder, project.name.replace("-", "_") + suffix)
            extension = ".mcaddon"
        elif kind == "script" and bp.is_dir() and not rp.exists():
            add_tree(archive, bp)
            extension = ".mcpack"
        elif kind == "map" and world.is_dir():
            add_tree(archive, world)
            extension = ".mcworld"
        else:
            raise ValueError(f"Project type '{kind}' has no importable package layout.")
    if output.suffix.lower() != extension:
        output.unlink(missing_ok=True)
        raise ValueError(f"{kind} projects require the {extension} extension.")
    if not zipfile.is_zipfile(output):
        output.unlink(missing_ok=True)
        raise ValueError(f"Package was empty or invalid: {output}")
    with zipfile.ZipFile(output) as archive:
        if not archive.namelist():
            output.unlink(missing_ok=True)
            raise ValueError(f"Package was empty or invalid: {output}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", required=True, type=Path)
    parser.add_argument("--out", required=True, type=Path)
    args = parser.parse_args()
    try:
        build(args.project, args.out)
    except (OSError, ValueError, KeyError, json.JSONDecodeError) as exc:
        print(f"ERROR: could not build local Minecraft package: {exc}", file=sys.stderr)
        return 1
    print(f"Package ready: {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
