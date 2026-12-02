#!/usr/bin/env python3
"""Automated daily pack updater powered by Google AI Studio (Gemini API)."""

from __future__ import annotations

import argparse
import datetime
import json
import os
import random
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATEGORIES = ("Addons", "Script", "Maps", "Minigame")
API_BASE = "https://generativelanguage.googleapis.com/v1beta"
SKIP_MODEL_SUBSTRINGS = (
    "embedding",
    "imagen",
    "veo",
    "tts",
    "audio",
    "robotics",
    "computer-use",
    "aqa",
    "bisect",
    "gemma",
)
PREFERRED_MODELS = (
    "gemini-2.5-flash",
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-1.5-flash",
    "gemini-1.5-pro",
)


def parse_api_keys() -> list[str]:
    raw = os.environ.get("GEMINI_API_KEYS", "") or os.environ.get("GEMINI_API_KEY", "")
    keys = [k.strip() for k in raw.replace("\n", ",").split(",") if k.strip()]
    if not keys:
        raise RuntimeError("Missing GEMINI_API_KEYS or GEMINI_API_KEY environment variable.")
    return keys


def http_json(url: str, payload: dict | None = None, timeout: int = 90) -> dict:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Content-Type": "application/json"} if payload is not None else {}
    req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def discover_models(keys: list[str]) -> list[str]:
    for key in keys:
        try:
            data = http_json(f"{API_BASE}/models?key={key}", timeout=30)
        except Exception:
            continue
        usable: list[str] = []
        for m in data.get("models", []):
            name = m.get("name", "").removeprefix("models/")
            methods = m.get("supportedGenerationMethods", [])
            if "generateContent" not in methods:
                continue
            if any(bad in name.lower() for bad in SKIP_MODEL_SUBSTRINGS):
                continue
            usable.append(name)
        if usable:
            ranked = [m for pref in PREFERRED_MODELS for m in usable if m == pref]
            rest = [m for m in usable if m not in ranked and "gemini" in m.lower()]
            return ranked + rest
    return list(PREFERRED_MODELS)


def call_gemini(keys: list[str], models: list[str], prompt: str) -> dict:
    last_err: Exception | None = None
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.2,
            "maxOutputTokens": 8192,
            "responseMimeType": "application/json",
        },
    }
    for model in models:
        for idx, key in enumerate(keys):
            url = f"{API_BASE}/models/{model}:generateContent?key={key}"
            try:
                res = http_json(url, payload=payload, timeout=120)
                cand = res["candidates"][0]
                if cand.get("finishReason") not in (None, "STOP"):
                    raise RuntimeError(f"Incomplete response: finishReason={cand.get('finishReason')}")
                text = cand["content"]["parts"][0]["text"]
                return json.loads(text)
            except urllib.error.HTTPError as exc:
                last_err = exc
                print(f"[warn] model={model} key#{idx+1} HTTP {exc.code}", file=sys.stderr)
                if exc.code in (400, 404):
                    break  # bad model/request for this model; try next model
            except Exception as exc:
                last_err = exc
                print(f"[warn] model={model} key#{idx+1} err={exc}", file=sys.stderr)
    raise RuntimeError(f"All Gemini keys/models failed: {last_err}")


def list_packs() -> list[Path]:
    packs: list[Path] = []
    for cat in CATEGORIES:
        cat_dir = ROOT / "MCPEDL" / cat
        if not cat_dir.is_dir():
            continue
        for entry in sorted(cat_dir.iterdir()):
            if entry.is_dir() and not entry.name.startswith("."):
                packs.append(entry)
    return packs


def git_last_ts(path: Path) -> int:
    rel = path.relative_to(ROOT).as_posix()
    out = subprocess.check_output(
        ["git", "-C", str(ROOT), "log", "-1", "--format=%ct", "--", rel],
        text=True,
    ).strip()
    return int(out) if out.isdigit() else 0


def select_candidates(target: str | None) -> list[Path]:
    packs = list_packs()
    if target:
        matches = [p for p in packs if p.name.lower() == target.lower() or p.relative_to(ROOT).as_posix().lower() == target.lower()]
        if not matches:
            raise RuntimeError(f"Pack not found: {target}")
        return matches
    scored = [(git_last_ts(p), random.random(), p) for p in packs]
    scored.sort(key=lambda item: (item[0], item[1]))
    return [item[2] for item in scored]


def collect_pack_context(pack_dir: Path, max_bytes: int = 45000) -> str:
    priority_globs = [
        "behavior_pack/manifest.json",
        "resource_pack/manifest.json",
        "manifest.json",
        "behavior_pack/scripts/*.ts",
        "behavior_pack/scripts/*.js",
        "behavior_pack/scripts/**/*.ts",
        "CHANGELOG.md",
        "README.md",
        "behavior_pack/recipes/*.json",
        "behavior_pack/loot_tables/**/*.json",
        "behavior_pack/items/*.json",
    ]
    seen: set[Path] = set()
    chunks: list[str] = []
    total = 0

    for pattern in priority_globs:
        for fpath in sorted(pack_dir.glob(pattern)):
            if fpath in seen or not fpath.is_file():
                continue
            seen.add(fpath)
            try:
                content = fpath.read_text(encoding="utf-8")
            except Exception:
                continue
            if len(content) > 12000:
                content = content[:12000] + "\n...[truncated]"
            rel = fpath.relative_to(pack_dir).as_posix()
            block = f"=== FILE: {rel} ===\n{content}\n"
            if total + len(block) > max_bytes:
                return "\n".join(chunks)
            chunks.append(block)
            total += len(block)
    return "\n".join(chunks)


def collect_api_reference(pack_dir: Path) -> str:
    has_scripts = any(pack_dir.glob("behavior_pack/scripts/*.ts")) or any(pack_dir.glob("behavior_pack/scripts/*.js"))
    if not has_scripts:
        return ""
    parts: list[str] = []
    llms_path = ROOT / "llms.txt"
    if llms_path.is_file():
        parts.append("=== llms.txt ===\n" + llms_path.read_text(encoding="utf-8")[:4000])
    for pkg in ("@minecraft/server", "@minecraft/server-ui"):
        dts = ROOT / "node_modules" / pkg / "index.d.ts"
        if dts.is_file():
            sig_lines = [
                line for line in dts.read_text(encoding="utf-8").splitlines()
                if line.startswith(("export declare ", "export class ", "export interface ", "export enum ", "export type "))
            ]
            parts.append(f"=== {pkg}/index.d.ts (exports) ===\n" + "\n".join(sig_lines)[:4000])
    return "\n\n".join(parts)


def fetch_bedrock_search_notes(keys: list[str], models: list[str]) -> str:
    payload = {
        "contents": [{"parts": [{"text": "List the latest Minecraft Bedrock Edition stable version and any recent @minecraft/server / @minecraft/server-ui API breaking changes or deprecations. Be concise."}]}],
        "tools": [{"google_search": {}}],
        "generationConfig": {"temperature": 0.1, "maxOutputTokens": 600},
    }
    for model in models[:2]:
        for key in keys[:2]:
            try:
                res = http_json(f"{API_BASE}/models/{model}:generateContent?key={key}", payload=payload, timeout=30)
                return res["candidates"][0]["content"]["parts"][0]["text"].strip()
            except Exception:
                continue
    return ""


def build_prompt(pack_dir: Path, search_notes: str = "") -> str:
    pkg_json = (ROOT / "package.json").read_text(encoding="utf-8")
    pack_rel = pack_dir.relative_to(ROOT).as_posix()
    context = collect_pack_context(pack_dir)
    api_ref = collect_api_reference(pack_dir)
    extra = ""
    if search_notes:
        extra += f"\nLatest Bedrock Web Notes:\n{search_notes}\n"
    if api_ref:
        extra += f"\nInstalled @minecraft API Reference:\n{api_ref}\n"
    return f"""You are maintaining the Minecraft Bedrock pack `{pack_rel}` in MCPE-Curseforges.
Repo package.json (reference @minecraft/server versions):
{pkg_json}
{extra}

Rules:
1. Propose ONE small, safe, high-value improvement in priority order:
   (a) Bedrock API / manifest compatibility (min_engine_version, @minecraft/server dependency or deprecated API fixes)
   (b) Bug fix or validation fix (TS compile, null/edge-case guard, recipe unlock, manifest consistency)
   (c) Small QoL / polish (feedback, sound/particle, recipe/loot polish)
   (d) README/CHANGELOG accuracy sync (keep "Yes, achievement-friendly." intact)
2. NEVER write comments in `.js`, `.mcfunction`, or `.json` files. TypeScript (`.ts`) is compiled automatically.
3. NEVER invent features or fake compatibility. Only modify files inside `{pack_rel}`.
4. Do NOT bump manifest `version` numbers (auto_bump_and_build.py handles version bumping).
5. Do NOT include `CHANGELOG.md` in `edits`. Instead provide player-first changelog fields (no developer jargon like "manifest", "API", "null check", "script"):
   - `changelog_section`: one of `"Added"`, `"Fixed"`, `"Improved & Balanced"`
   - `changelog_title`: short 2-5 word title (e.g. `"Smoother Gameplay Compatibility"`)
   - `changelog_body`: 1 concise player-friendly sentence describing the benefit.
6. If no safe, meaningful improvement is needed, return {{"skip": true, "reason": "..."}}.

Return ONLY valid JSON matching this schema:
{{
  "skip": false,
  "reason": "optional if skip=true",
  "summary": "short 1-line commit summary",
  "commit_type": "fix",
  "changelog_section": "Improved & Balanced",
  "changelog_title": "Short Title",
  "changelog_body": "One player-friendly sentence.",
  "edits": [
    {{"path": "relative/path/inside/pack", "content": "full new file content"}}
  ]
}}

Pack files:
{context}
"""


def run_cmd(cmd: list[str]) -> tuple[int, str]:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    return proc.returncode, (proc.stdout + "\n" + proc.stderr).strip()


def revert_repo() -> None:
    subprocess.run(["git", "-C", str(ROOT), "checkout", "--", "."], check=False)
    subprocess.run(["git", "-C", str(ROOT), "clean", "-fd"], check=False)


def detect_next_major(pack_dir: Path, dry_run: bool) -> int:
    for rel in ("behavior_pack/manifest.json", "resource_pack/manifest.json", "manifest.json"):
        mpath = pack_dir / rel
        if mpath.is_file():
            try:
                ver = json.loads(mpath.read_text(encoding="utf-8")).get("header", {}).get("version", [1, 0, 0])
                major = int(ver[0]) if isinstance(ver, list) and ver else 1
                return major if dry_run else major + 1
            except Exception:
                pass
    return 1


def prepend_changelog(pack_dir: Path, plan: dict, dry_run: bool) -> None:
    title = str(plan.get("changelog_title", "")).strip()
    body = str(plan.get("changelog_body", "")).strip()
    if not title or not body:
        fallback = str(plan.get("changelog_entry", "")).strip().lstrip("- ").strip()
        if not fallback:
            return
        title = title or "General Update"
        body = body or fallback
    section_name = str(plan.get("changelog_section", "Improved & Balanced")).strip()
    if section_name not in ("Added", "Fixed", "Improved & Balanced"):
        section_name = "Improved & Balanced"
    version_num = detect_next_major(pack_dir, dry_run=dry_run)
    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
    changelog_path = pack_dir / "CHANGELOG.md"
    existing = changelog_path.read_text(encoding="utf-8") if changelog_path.is_file() else f"# Changelog — {pack_dir.name}\n\n---\n"
    section = f"## [v{version_num}] - {today}\n\n### {section_name}\n\n- **{title}**: {body}\n\n"
    lines = existing.splitlines(keepends=True)
    for idx, line in enumerate(lines):
        if line.startswith("## "):
            updated = "".join(lines[:idx]) + section + "".join(lines[idx:])
            changelog_path.write_text(updated, encoding="utf-8")
            return
    sep = "\n\n" if existing and not existing.endswith("\n\n") else ""
    changelog_path.write_text(existing + sep + section, encoding="utf-8")


def is_curseforge_registered(pack_rel: str) -> bool:
    cf_path = ROOT / "builds" / "Curseforge_IDs.json"
    if not cf_path.is_file():
        return False
    try:
        data = json.loads(cf_path.read_text(encoding="utf-8"))
        return pack_rel in data or any(
            isinstance(v, dict) and v.get("path") == pack_rel for v in (data.values() if isinstance(data, dict) else [])
        )
    except Exception:
        return False


def apply_and_verify(pack_dir: Path, plan: dict, dry_run: bool) -> bool:
    edits = plan.get("edits") or []
    if not edits:
        return False

    pack_rel = pack_dir.relative_to(ROOT).as_posix().rstrip("/")
    touched_ts = False
    for edit in edits:
        raw_path = str(edit["path"]).replace("\\", "/").lstrip("/")
        if raw_path.startswith(pack_rel + "/"):
            raw_path = raw_path[len(pack_rel) + 1 :]
        rel_path = Path(raw_path)
        if rel_path.is_absolute() or ".." in rel_path.parts or (rel_path.parts and rel_path.parts[0].upper() == "MCPEDL"):
            print(f"[reject] unsafe or nested path: {edit['path']}", file=sys.stderr)
            return False
        if rel_path.name.upper() == "CHANGELOG.MD":
            continue
        target = (pack_dir / rel_path).resolve()
        if not str(target).startswith(str(pack_dir.resolve())):
            print(f"[reject] path escapes pack: {rel_path}", file=sys.stderr)
            return False
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(edit["content"], encoding="utf-8")
        if target.suffix == ".ts":
            touched_ts = True

    prepend_changelog(pack_dir, plan, dry_run=dry_run)

    if touched_ts:
        code, out = run_cmd([sys.executable, "scripts/compile_typescript.py"])
        if code != 0:
            print(f"[fail] compile_typescript.py:\n{out}", file=sys.stderr)
            return False

    code, out = run_cmd([
        sys.executable,
        "scripts/run_repo_tests.py",
        "--project",
        pack_dir.name,
        "--only",
        "checks,content",
    ])
    if code != 0:
        print(f"[fail] run_repo_tests.py:\n{out}", file=sys.stderr)
        return False

    if not dry_run:
        code, out = run_cmd([
            sys.executable,
            "scripts/auto_bump_and_build.py",
            "--project",
            pack_dir.name,
            "--bump",
        ])
        if code != 0:
            print(f"[fail] auto_bump_and_build.py:\n{out}", file=sys.stderr)
            return False

    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="AI Studio Gemini automated pack updater.")
    parser.add_argument("--project", default="", help="Optional pack folder name to target.")
    parser.add_argument("--max-candidates", type=int, default=3, help="Max packs to inspect before stopping.")
    parser.add_argument("--dry-run", action="store_true", help="Skip auto_bump_and_build.py.")
    args = parser.parse_args()

    keys = parse_api_keys()
    models = discover_models(keys)
    print(f"[info] Discovered models (top 5): {models[:5]}")

    search_notes = fetch_bedrock_search_notes(keys, models)
    if search_notes:
        print("[info] Fetched Bedrock web search notes.")

    candidates = select_candidates(args.project or None)[: max(1, args.max_candidates)]
    for pack_dir in candidates:
        print(f"[info] Inspecting {pack_dir.relative_to(ROOT)}")
        prompt = build_prompt(pack_dir, search_notes=search_notes)
        plan = call_gemini(keys, models, prompt)
        if plan.get("skip"):
            print(f"[skip] {pack_dir.name}: {plan.get('reason', 'no reason')}")
            continue

        if apply_and_verify(pack_dir, plan, dry_run=args.dry_run):
            commit_type = plan.get("commit_type", "chore")
            summary = plan.get("summary", f"update {pack_dir.name}")
            msg = f"{commit_type}({pack_dir.name}): {summary}"
            print(f"[ok] {msg}")
            gh_out = os.environ.get("GITHUB_OUTPUT")
            if gh_out:
                pack_rel = pack_dir.relative_to(ROOT).as_posix()
                registered = "true" if is_curseforge_registered(pack_rel) else "false"
                with open(gh_out, "a", encoding="utf-8") as fh:
                    fh.write("updated=true\n")
                    fh.write(f"commit_message={msg}\n")
                    fh.write(f"pack={pack_dir.name}\n")
                    fh.write(f"pack_rel={pack_rel}\n")
                    fh.write(f"curseforge_registered={registered}\n")
            return 0

        print(f"[revert] Verification failed for {pack_dir.name}; reverting.")
        revert_repo()

    print("[info] No pack updated this run.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
