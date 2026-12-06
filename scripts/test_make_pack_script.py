#!/usr/bin/env python3
"""Pack script: one .sh carries the project; the importer reads it; nothing else is written."""
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
REPO = SCRIPTS.parent
sys.path.insert(0, str(SCRIPTS))
import import_project_payload as ipp  # noqa: E402
import selftest_project_types as st  # noqa: E402


def run(root, *args):
    env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
    r = subprocess.run([sys.executable, *args], cwd=root, capture_output=True, text=True, env=env)
    return r.returncode, r.stdout + r.stderr


class PackScriptTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        shutil.copytree(SCRIPTS, self.root / "scripts", ignore=shutil.ignore_patterns("__pycache__"))
        if (REPO / "assets").is_dir():
            shutil.copytree(REPO / "assets", self.root / "assets")
        st.sample(self.root, "addon", "Sample-Addon", with_rp=True)

    def tearDown(self):
        self.tmp.cleanup()

    def build(self):
        code, log = run(self.root, "scripts/make_pack_script.py", "build/Sample-Addon", "--rand", "abc12", "--out-dir", "out")
        self.assertEqual(code, 0, log)
        return self.root / "out" / "Sample-Addon_1.0.0_abc12.sh"

    def test_only_one_sh_is_written(self):
        sh = self.build()
        self.assertEqual([p.name for p in (self.root / "out").iterdir()], [sh.name])
        self.assertFalse(list(self.root.glob("*.b64")) + list(self.root.glob("*.zip")))
        self.assertNotIn("MCPEDL/incoming", sh.read_text(encoding="utf-8"))
        self.assertIn("scripts/build_local_package.py", sh.read_text(encoding="utf-8"))
        self.assertIn("termux-open \"$PACKAGE_PATH\"", sh.read_text(encoding="utf-8"))
        self.assertEqual(subprocess.run(["bash", "-n", str(sh)]).returncode, 0)

    def test_importer_reads_the_sh_and_never_runs_it(self):
        sh = self.build()
        code, log = run(self.root, "scripts/import_project_payload.py", "--mode", "create",
                        "--payload-file", str(sh.relative_to(self.root)))
        self.assertEqual(code, 0, log)
        dest = self.root / "MCPEDL/Addons/Sample-Addon"
        self.assertTrue((dest / "project.json").is_file())
        self.assertFalse((self.root / "MCPEDL/incoming").exists())
        for kind in ("snapshots", "recipes", "items"):
            self.assertTrue((dest / "assets" / kind / ".gitkeep").is_file(), kind)
        self.assertNotIn("has_test_world", log)

    def test_ensure_assets_is_safe_to_repeat(self):
        dest = self.root / "MCPEDL/Addons/Plain"
        dest.mkdir(parents=True)
        self.assertEqual(ipp.ensure_assets(dest), ["assets/snapshots", "assets/recipes", "assets/items"])
        self.assertEqual(ipp.ensure_assets(dest), [])
        shot = dest / "assets/snapshots/01-Hero.png"
        shot.write_bytes(b"png")
        (dest / "assets/snapshots/.gitkeep").unlink()
        self.assertEqual(ipp.ensure_assets(dest), [])
        self.assertEqual(shot.read_bytes(), b"png")
        self.assertFalse((dest / "assets/snapshots/.gitkeep").exists())

    def test_sh_without_payload_is_rejected(self):
        with self.assertRaises(SystemExit):
            ipp.payload_from_text("echo hi\n", "x.sh")
        self.assertEqual(ipp.payload_from_text("QUJD", "x.b64"), "QUJD")

    def test_bad_rand_is_refused(self):
        code, _ = run(self.root, "scripts/make_pack_script.py", "build/Sample-Addon", "--rand", "AB")
        self.assertNotEqual(code, 0)

    def test_mcstructure_allowed(self):
        import build_payload as bp
        st_file = self.root / "build/Sample-Addon/behavior_pack/structures/sample.mcstructure"
        st_file.parent.mkdir(parents=True, exist_ok=True)
        st_file.write_bytes(bp.make_valid_mcstructure())
        sh = self.build()
        self.assertTrue(sh.is_file())


if __name__ == "__main__":
    unittest.main()
