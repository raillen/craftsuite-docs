import json
import unittest
from pathlib import Path
from jsonschema import Draft202012Validator, ValidationError

CONTRACTS = Path(__file__).resolve().parents[1] / "research" / "assets" / "contracts"

def load(name):
    return json.loads((CONTRACTS / name).read_text(encoding="utf-8"))

class ContractTests(unittest.TestCase):
    def test_asset_schema(self):
        schema = load("asset-recipe.schema.json")
        Draft202012Validator.check_schema(schema)
        validator = Draft202012Validator(schema)
        sample = load("asset-example.json")
        validator.validate(sample)
        with self.assertRaises(ValidationError):
            validator.validate(dict(sample, lod=99))
        with self.assertRaises(ValidationError):
            validator.validate(dict(sample, generatorId="unknown"))

    def test_domain_research_subsets(self):
        for project in ("propcraft", "polycraft", "flora-gen", "charscraft"):
            with self.subTest(project=project):
                schema = load(project + "-research.schema.json")
                Draft202012Validator.check_schema(schema)
                validator = Draft202012Validator(schema)
                sample = load(project + "-research.example.json")
                validator.validate(sample)
                with self.assertRaises(ValidationError):
                    validator.validate(dict(sample, unexpected=True))
                required = schema["required"][0]
                invalid = dict(sample)
                del invalid[required]
                with self.assertRaises(ValidationError):
                    validator.validate(invalid)

    def test_scene_schema(self):
        schema = load("scene-recipe.schema.json")
        Draft202012Validator.check_schema(schema)
        validator = Draft202012Validator(schema)
        sample = load("scene-example.json")
        validator.validate(sample)
        ids = [i["instanceId"] for i in sample["instances"]]
        self.assertEqual(len(ids), len(set(ids)))
        for i in sample["instances"]:
            self.assertAlmostEqual(sum(x*x for x in i["rotation"]), 1)
        sample["instances"][0]["scale"] = [1, 0, 1]
        with self.assertRaises(ValidationError):
            validator.validate(sample)

if __name__ == "__main__":
    unittest.main()
