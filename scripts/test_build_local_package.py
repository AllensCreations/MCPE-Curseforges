#!/usr/bin/env python3
import json
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_local_package as package


class LocalPackageTests(unittest.TestCase):
    def test_addon_has_expected_pack_roots(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "Sample-Addon"
            (root / "behavior_pack").mkdir(parents=True)
            (root / "resource_pack").mkdir()
            (root / "project.json").write_text(json.dumps({"type": "addon"}), encoding="utf-8")
            (root / "behavior_pack/manifest.json").write_text("{}", encoding="utf-8")
            (root / "resource_pack/manifest.json").write_text("{}", encoding="utf-8")
            output = Path(tmp) / "Sample-Addon V1.0.0.mcaddon"

            package.build(root, output)

            with zipfile.ZipFile(output) as archive:
                self.assertEqual(archive.namelist(), [
                    "Sample_Addon_BP/manifest.json",
                    "Sample_Addon_RP/manifest.json",
                ])
                self.assertIsNone(archive.testzip())

    def test_map_is_zipped_from_world_root(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "Sample-Map"
            (root / "world/db").mkdir(parents=True)
            (root / "project.json").write_text(json.dumps({"type": "map"}), encoding="utf-8")
            (root / "world/level.dat").write_bytes(b"world")
            output = Path(tmp) / "Sample-Map V1.mcworld"

            package.build(root, output)

            with zipfile.ZipFile(output) as archive:
                self.assertEqual(archive.namelist(), ["level.dat"])


if __name__ == "__main__":
    unittest.main()
