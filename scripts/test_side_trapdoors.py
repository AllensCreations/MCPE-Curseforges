#!/usr/bin/env python3
"""Regression check for ALN:SideTrapdoors block collision and recipe definitions."""
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACK = ROOT / "MCPEDL" / "Addons" / "ALNSideTrapdoors"
BLOCKS = PACK / "behavior_pack" / "blocks"
RECIPES = PACK / "behavior_pack" / "recipes"


class SideTrapdoorTests(unittest.TestCase):
    def test_all_collision_shapes_use_bounded_boxes(self):
        files = sorted(BLOCKS.glob("*.json"))
        self.assertEqual(len(files), 13)

        for path in files:
            data = json.loads(path.read_text(encoding="utf-8"))
            block = data["minecraft:block"]
            components = [block["components"]]
            components.extend(permutation["components"] for permutation in block["permutations"])
            for component_set in components:
                collision = component_set["minecraft:collision_box"]
                self.assertIsInstance(collision, list, path.name)
                self.assertEqual(len(collision), 1, path.name)
                box = collision[0]
                self.assertEqual(set(box), {"min", "max"}, path.name)
                for axis, lower, upper in zip("xyz", box["min"], box["max"]):
                    limit = 24 if axis == "y" else 16
                    self.assertGreaterEqual(lower, 0, path.name)
                    self.assertLessEqual(upper, limit, path.name)
                    self.assertGreater(upper, lower, path.name)

    def test_each_recipe_result_is_a_defined_custom_block(self):
        block_ids = {
            json.loads(path.read_text(encoding="utf-8"))["minecraft:block"]["description"]["identifier"]
            for path in BLOCKS.glob("*.json")
        }
        recipes = sorted(RECIPES.glob("*.json"))
        self.assertEqual(len(recipes), len(block_ids))
        for path in recipes:
            recipe = json.loads(path.read_text(encoding="utf-8"))["minecraft:recipe_shaped"]
            self.assertIn(recipe["result"]["item"], block_ids, path.name)


if __name__ == "__main__":
    unittest.main()
