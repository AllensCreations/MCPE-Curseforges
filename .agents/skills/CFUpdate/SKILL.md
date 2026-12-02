---
name: CFUpdate
description: Automated Minecraft Bedrock pack updater for MCPE-Curseforges. Picks the oldest-updated (or specified) pack across MCPEDL/Addons, Script, Maps, and Minigame, checks Bedrock API/compatibility and pack health, applies one small high-value update, runs tests, bumps/builds, and commits + pushes.
---

# CFUpdate: Automated Pack Update Pipeline

## Repository
Work in `/root/MCPE-Curseforges`. Always `git pull --rebase` before starting.

## Step 1: Select Target Pack
- If the user named a pack (e.g. `/CFUpdate ALNSpiritSphere`), use that matching folder under `MCPEDL/{Addons,Script,Maps,Minigame}/`.
- Otherwise, pick **1** pack automatically: find the pack in `MCPEDL/{Addons,Script,Maps,Minigame}/` with the oldest last commit timestamp (`git log -1 --format=%ct -- <dir>`), breaking ties randomly.

## Step 2: Inspect Source & Search for Update
1. Read the pack's real source before proposing or editing anything:
   - `behavior_pack/manifest.json` and `resource_pack/manifest.json` (or root `manifest.json` / `world_behavior_packs.json` for Maps)
   - Scripts: `behavior_pack/scripts/main.ts` (or `main.js` and `lib/`)
   - `recipes/`, `loot_tables/`, `items/`, `entities/`, `functions/`, `texts/`
   - `README.md`, `CHANGELOG.md`, `DESCRIPTION.md`
2. Web-check latest Minecraft Bedrock Edition stable version and `@minecraft/server` / `@minecraft/server-ui` stable API changes when the pack uses Scripting APIs or outdated `min_engine_version`.
3. Choose **one small, safe, high-value update** in priority order:
   1. **Bedrock API & manifest compatibility**: `min_engine_version` bump, `@minecraft/server` module version update, deprecated API fixes.
   2. **Bug fixes & validation**: TypeScript compile issues, null/undefined edge cases, broken JSON/loot/recipe unlocks, manifest mismatches.
   3. **Small QoL / polish**: recipe or loot balance, sound/particle feedback, clean UX/actionbar/chat feedback.
   4. **Docs & catalog sync**: keep `README.md`, `CHANGELOG.md`, and `DESCRIPTION.md` accurate to actual source (`DOCS_RULES.md`, `Yes, achievement-friendly.`).

If the chosen pack needs no meaningful update, log why and pick the next oldest pack (up to 3 candidates before stopping).

## Step 3: Apply Update
- Edit source files directly in `/root/MCPE-Curseforges`.
- If TypeScript (`.ts`) is edited, compile it with:
  ```bash
  python3 scripts/compile_typescript.py
  ```
- Never leave comments in shipped `.js`, `.mcfunction`, or `.json` files.
- Update the pack's `CHANGELOG.md` (and `README.md` if behavior changed) using player-first language.
- Do not manually edit `builds/` or root `README.md` — `auto_bump_and_build.py` handles them.

## Step 4: Validate, Bump, Build
1. Run targeted repo tests:
   ```bash
   python3 scripts/run_repo_tests.py --project <PackFolder> --only checks,content
   ```
   If any check fails, fix the issue or revert (`git checkout -- .`) and abort without pushing.
2. Bump manifest patch version, rebuild `.mcaddon`/`.mcworld`, and sync catalogs:
   ```bash
   python3 scripts/auto_bump_and_build.py --project <PackFolder> --bump
   ```

## Step 5: Commit & Push
1. Stage all changes (pack source, `builds/`, synced catalogs), commit with Conventional Commits (`fix(<pack>): ...` or `feat(<pack>): ...`), and push:
   ```bash
   git add -A && git commit -m "<type>(<pack>): <short summary>" && python3 scripts/git_push_retry.py
   ```
   (Fallback to `git push` if `git_push_retry.py` is unavailable.)
2. Report: selected pack, what changed, new version, test result, and commit hash.

## Headless / Cron Mode (AI Studio API)
For unattended daily runs via GitHub Actions (`.github/workflows/cfupdate.yml`):
```bash
GEMINI_API_KEYS="key1,key2" python3 scripts/cfupdate_ai.py
```
Auto-discovers available free-tier Gemini models, rotates keys on 429/quota errors, validates with `compile_typescript.py` + `run_repo_tests.py`, runs `auto_bump_and_build.py --bump`, and commits + pushes only on pass.
