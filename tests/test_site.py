import json
import unittest
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
from scripts.build import build, DIST, SOURCE

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = []
        self.ids = set()
        self.duplicates = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.duplicates.append(attrs["id"])
            self.ids.add(attrs["id"])
        if "href" in attrs:
            self.targets.append(attrs["href"])
        if "src" in attrs:
            self.targets.append(attrs["src"])

class SiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        build()
        cls.pages = json.loads((DIST / "manifest.json").read_text(encoding="utf-8"))["pages"]

    def test_markdown_parity(self):
        for page in self.pages:
            md = page["markdown"]
            self.assertEqual((SOURCE / md).read_bytes(), (DIST / md).read_bytes())
            self.assertIn((SOURCE / md).read_text(encoding="utf-8"), (DIST / "llms-full.txt").read_text(encoding="utf-8"))

    def test_static_navigation_and_links(self):
        for page in self.pages:
            path = DIST / page["html"]
            content = path.read_text(encoding="utf-8")
            self.assertIn('<main id="content"', content)
            self.assertIn('aria-current="page"', content)
            self.assertIn('download="' + page["markdown"] + '"', content)
            parser = Links()
            parser.feed(content)
            self.assertFalse(parser.duplicates)
            for target in parser.targets:
                url = urlsplit(target)
                if url.scheme or url.netloc:
                    continue
                resolved = path.parent / url.path if url.path else path
                self.assertTrue(resolved.is_file(), f"{path}: {target}")
                if url.fragment and resolved.suffix == ".html":
                    other = Links()
                    other.feed(resolved.read_text(encoding="utf-8"))
                    self.assertIn(url.fragment, other.ids, f"{path}: {target}")

    def test_light_default_and_backlog(self):
        css = (DIST / "style.css").read_text(encoding="utf-8")
        self.assertIn("color-scheme:light", css)
        self.assertIn(':root[data-theme="dark"]', css)
        self.assertNotIn("prefers-color-scheme", css)
        self.assertTrue((DIST / "theme.js").is_file())
        for page in self.pages:
            html = (DIST / page["html"]).read_text(encoding="utf-8")
            self.assertIn('data-theme="light"', html)
            self.assertIn('src="theme.js"', html)
            self.assertIn('id="theme-toggle"', html)
            self.assertIn('aria-pressed="false" hidden', html)
            self.assertIn('href="documentation-backlog.html"', html)
        backlog = (DIST / "documentation-backlog.md").read_text(encoding="utf-8")
        for i in range(1, 21):
            self.assertIn(f"DOC-{i:02}", backlog)

    def test_project_bundles(self):
        bundles = json.loads((DIST / "project-bundles.json").read_text(encoding="utf-8"))
        self.assertEqual({b["project"] for b in bundles}, {"propcraft", "polycraft", "flora-gen", "charscraft"})
        for b in bundles:
            text = (DIST / b["markdown"]).read_text(encoding="utf-8")
            self.assertIn(b["project"], text)
            for section in b["sections"]:
                self.assertIn((SOURCE / (section + ".md")).read_text(encoding="utf-8"), text)
            self.assertIn(b["markdown"], (DIST / "llms.txt").read_text(encoding="utf-8"))

    def test_reference_assets(self):
        data = json.loads((DIST / "assets/materials/presets.json").read_text(encoding="utf-8"))
        self.assertEqual(len(data), 32)
        self.assertEqual(len({p["id"] for p in data}), 32)
        self.assertEqual({p["family"] for p in data}, set(range(12)))
        for p in data:
            self.assertTrue(0 <= p["metallic"] <= 1 and 0 <= p["roughness"] <= 1)
            self.assertTrue(2 <= p["cells"] <= 64)
        manifest = json.loads((DIST / "assets/fixtures/manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(len(manifest["records"]), 5)
        for r in manifest["records"]:
            self.assertTrue(r["valid"])
            self.assertEqual(r["boundary"], 0)
            self.assertLess(r["roundTripMaxPositionError"], 1e-6)
            self.assertTrue((DIST / "assets/fixtures" / (r["id"] + ".glb")).is_file())
            self.assertTrue((DIST / "assets/fixtures" / (r["id"] + ".svg")).is_file())

    def test_project_first_navigation(self):
        nav = json.loads((DIST / "navigation.json").read_text(encoding="utf-8"))
        self.assertEqual([g["id"] for g in nav], ["start", "polycraft", "flora-gen", "charscraft", "propcraft", "shared", "maintenance"])
        canonical = [p["slug"] for g in nav for c in g["categories"] for p in c["pages"]]
        self.assertEqual(len(canonical), len(set(canonical)))
        self.assertEqual(set(canonical), {p["id"] for p in self.pages})
        for g in nav:
            self.assertFalse(g["label"].startswith("v"))
            for c in g["categories"]:
                for p in c.get("related", []):
                    self.assertIn(p["slug"], canonical)
        for p in self.pages:
            html = (DIST / p["html"]).read_text(encoding="utf-8")
            self.assertIn(f'data-group="{p["groupId"]}" open', html)
            self.assertIn(f'data-category="{p["categoryId"]}"', html)
            self.assertEqual(html.count('aria-current="page"'), 1)
            self.assertIn('aria-label="Localização"', html)
            if p["groupId"] in {"polycraft", "flora-gen", "charscraft", "propcraft"}:
                self.assertIn(f'download="{p["groupId"]}-full.md"', html)
        index = (DIST / "llms.txt").read_text(encoding="utf-8")
        self.assertIn("## PolyCraft", index)
        self.assertIn("### Geração procedural", index)
        self.assertNotIn("## v0.", index)

    def test_llm_index(self):
        index = (DIST / "llms.txt").read_text(encoding="utf-8")
        for page in self.pages:
            self.assertIn(page["markdown"], index)
        self.assertIn("llms-full.txt", index)

if __name__ == "__main__":
    unittest.main()
