"""Build a static, accessible documentation site from canonical Markdown."""
from pathlib import Path
from html import escape
import json
import re
import shutil
import subprocess
import unicodedata
from urllib.parse import urlsplit
from xml.sax.saxutils import escape as xml_escape
from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "research"
DIST = ROOT / "dist"
BASE = "https://raillen.github.io/craftsuite-docs/"
CSS = ROOT / "site" / "style.css"

def slugify(text):
    value = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-") or "secao"

def render_markdown(source, pages):
    parser = MarkdownIt("commonmark", {"html": False}).enable("table")
    env = {}
    tokens = parser.parse(source, env)
    seen = {}
    headings = []
    for i, token in enumerate(tokens):
        if token.type == "heading_open":
            title = tokens[i + 1].content
            base = slugify(title)
            seen[base] = seen.get(base, 0) + 1
            ident = base if seen[base] == 1 else f"{base}-{seen[base]}"
            token.attrSet("id", ident)
            if token.tag in ("h2", "h3"):
                headings.append((token.tag, ident, title))
        for child in token.children or []:
            if child.type == "link_open":
                href = child.attrGet("href") or ""
                parts = urlsplit(href)
                if not parts.scheme and not parts.netloc and parts.path.endswith(".md"):
                    target = parts.path.removesuffix(".md")
                    if target not in pages:
                        raise ValueError(f"Unknown Markdown page: {href}")
                    child.attrSet("href", target + ".html" + ("#" + parts.fragment if parts.fragment else ""))
            if child.type == "image":
                src = child.attrGet("src") or ""
                if not urlsplit(src).scheme and not (DIST / src).is_file():
                    raise ValueError(f"Missing image: {src}")
                child.attrSet("loading", "lazy")
    return parser.renderer.render(tokens, parser.options, env), headings

def build():
    groups = json.loads((ROOT / "navigation.json").read_text(encoding="utf-8"))
    pages = [{**p, "groupId": group["id"], "groupLabel": group["label"], "categoryId": category["id"], "categoryLabel": category["label"]} for group in groups for category in group["categories"] for p in category["pages"]]
    locations = {p["slug"]: p for p in pages}
    assert len({g["id"] for g in groups}) == len(groups)
    for group in groups:
        assert len({c["id"] for c in group["categories"]}) == len(group["categories"])
        for category in group["categories"]:
            assert all(p["slug"] in locations for p in category.get("related", []))
    slugs = [p["slug"] for p in pages]
    assert len(set(slugs)) == len(slugs) and slugs[0] == "index"
    assert {p.stem for p in SOURCE.glob("*.md")} == set(slugs), "Navigation and source mismatch"
    docs = {slug: (SOURCE / f"{slug}.md").read_text(encoding="utf-8") for slug in slugs}
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    shutil.copytree(SOURCE / "assets", DIST / "assets")
    shutil.copyfile(CSS, DIST / "style.css")
    shutil.copyfile(ROOT / "site" / "theme.js", DIST / "theme.js")
    subprocess.run(["node", str(ROOT / "scripts" / "generate-fixtures.mjs"), str(DIST / "assets" / "fixtures")], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
    (DIST / "assets" / "fixtures" / "validation.json").write_text(json.dumps({"status": "not-run", "note": "Run the independent validator step to generate results."}), encoding="utf-8")
    project_groups = {g["id"]: g for g in groups if g.get("project")}
    project_sections = {key: [p["slug"] for c in group["categories"] for p in c["pages"]] for key, group in project_groups.items()}
    own_sections = {s for sections in project_sections.values() for s in sections}
    common = [s for s in slugs if s not in own_sections and s != "index"]
    bundle_index = []
    for project, own in project_sections.items():
        filename = f"{project}-full.md"
        related = [p["slug"] for c in project_groups[project]["categories"] for p in c.get("related", [])]
        sections = list(dict.fromkeys(own + related + common))
        prefix = f"# CraftSuite Docs — contexto de {project}\n\nPacote gerado; inclui capítulos do projeto e pesquisa transversal. Propostas não equivalem a implementação.\n\n"
        (DIST / filename).write_text(prefix + "\n\n---\n\n".join(docs[s] for s in sections), encoding="utf-8")
        bundle_index.append({"project": project, "markdown": filename, "sections": sections, "projectSections": own, "relatedSections": list(dict.fromkeys(related))})
    (DIST / "project-bundles.json").write_text(json.dumps(bundle_index, ensure_ascii=False, indent=2), encoding="utf-8")
    index = ["# CraftSuite Docs", "", "> Pesquisa procedural 3D em português. Markdown canônico; propostas não são implementações.", ""]
    for group in groups:
        index += ["## " + group["label"], ""]
        for category in group["categories"]:
            index += ["### " + category["label"], ""]
            for item in category["pages"]:
                index.append(f'- [{item["label"]}]({BASE}{item["slug"]}.md)')
            for item in category.get("related", []):
                index.append(f'- [{item["label"]}]({BASE}{item["slug"]}.md): referência compartilhada')
            index.append("")
    index += ["## Contexto por projeto", ""]
    for item in bundle_index:
        index.append(f'- [{item["project"]}]({BASE}{item["markdown"]})')
    index += ["", f"- [Manifesto de pacotes]({BASE}project-bundles.json)", ""]
    index += ["## Contexto integral", "", f"- [Todos os documentos]({BASE}llms-full.txt)", ""]
    (DIST / "llms.txt").write_text("\n".join(index), encoding="utf-8")
    (DIST / "llms-full.txt").write_text("\n\n---\n\n".join(docs.values()), encoding="utf-8")
    manifest = []
    for page in pages:
        slug, label = page["slug"], page["label"]
        source = docs[slug]
        (DIST / f"{slug}.md").write_bytes((SOURCE / f"{slug}.md").read_bytes())
        article, headings = render_markdown(source, slugs)
        nav = []
        for group in groups:
            opened = " open" if group["id"] in ("start", page["groupId"]) else ""
            nav.append(f'<details class="nav-group" data-group="{escape(group["id"])}"{opened}><summary>{escape(group["label"])}</summary>')
            for category in group["categories"]:
                nav.append(f'<section class="nav-category" data-category="{escape(category["id"])}"><p class="nav-label">{escape(category["label"])}</p><ul>')
                for entry in category["pages"]:
                    active = ' aria-current="page"' if entry["slug"] == slug else ""
                    nav.append(f'<li><a href="{entry["slug"]}.html"{active}>{escape(entry["label"])}</a></li>')
                for entry in category.get("related", []):
                    nav.append(f'<li><a class="nav-related" href="{entry["slug"]}.html" title="Referência compartilhada">{escape(entry["label"])}<span aria-hidden="true" class="related-mark">↗</span></a></li>')
                nav.append("</ul></section>")
            if group.get("project"):
                project = group["id"]
                nav.append(f'<a class="nav-bundle" href="{project}-full.md" download="{project}-full.md">Baixar pesquisa completa ↓</a>')
            nav.append("</details>")
        breadcrumb = f'<nav class="breadcrumb" aria-label="Localização"><a href="index.html">Início</a> / {escape(page["groupLabel"])} / {escape(page["categoryLabel"])}</nav>'
        toc = "".join(f'<li class="{level}"><a href="#{ident}">{escape(title)}</a></li>' for level, ident, title in headings)
        pos = slugs.index(slug)
        pager = []
        if pos:
            pager.append(f'<a href="{slugs[pos-1]}.html" rel="prev">← {escape(pages[pos-1]["label"])}</a>')
        if pos + 1 < len(slugs):
            pager.append(f'<a href="{slugs[pos+1]}.html" rel="next">{escape(pages[pos+1]["label"])} →</a>')
        title = source.splitlines()[0].removeprefix("# ")
        bundle_link = f'<a class="download" href="{page["groupId"]}-full.md" download="{page["groupId"]}-full.md">Pesquisa completa do projeto ↓</a>' if page["groupId"] in project_sections else ""
        html = f"""<!doctype html>
<html lang="pt-BR" data-theme="light">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} | CraftSuite Docs</title>
<meta name="description" content="{escape(label)} — pesquisa técnica de geração procedural 3D">
<script src="theme.js"></script>
<link rel="stylesheet" href="style.css">
<link rel="canonical" href="{BASE}{slug}.html">
<link rel="alternate" type="text/markdown" href="{slug}.md">
<link rel="describedby" href="llms.txt">
</head><body>
<a class="skip" href="#content">Pular para o conteúdo</a>
<header class="top"><a href="index.html" class="brand">CraftSuite <span>Docs</span></a>
<nav aria-label="Recursos"><a href="llms.txt">LLMs</a><a href="llms-full.txt">Contexto integral</a><a href="https://github.com/raillen/craftsuite-docs">GitHub</a><button type="button" id="theme-toggle" class="theme-toggle" aria-pressed="false" hidden>Tema escuro</button></nav></header>
<div class="layout">
<aside class="sidebar"><nav aria-label="Documentação">{''.join(nav)}</nav></aside>
<main id="content" tabindex="-1">
{breadcrumb}
<div class="toolbar"><span>Pesquisa técnica</span><a class="download" href="{slug}.md" download="{slug}.md">Baixar Markdown ↓</a>{bundle_link}<a href="{slug}.md">Ler fonte</a></div>
<nav class="toc" aria-label="Nesta página"><strong>Nesta página</strong><ul>{toc}</ul></nav>
<article>{article}</article>
<nav class="pager" aria-label="Páginas adjacentes">{''.join(pager)}</nav>
<footer>CraftSuite Docs · Base de conhecimento versionada · <a href="https://github.com/raillen/craftsuite-docs/blob/main/research/{slug}.md">Editar no GitHub</a></footer>
</main></div></body></html>"""
        (DIST / f"{slug}.html").write_text(html, encoding="utf-8")
        manifest.append({"id": slug, "title": title, "html": f"{slug}.html", "markdown": f"{slug}.md", "groupId": page["groupId"], "groupLabel": page["groupLabel"], "categoryId": page["categoryId"], "categoryLabel": page["categoryLabel"], "headings": [{"id": i, "title": t} for _, i, t in headings]})
    (DIST / "manifest.json").write_text(json.dumps({"schemaVersion": 1, "language": "pt-BR", "pages": manifest, "projectBundles": bundle_index, "navigation": groups}, ensure_ascii=False, indent=2), encoding="utf-8")
    (DIST / "navigation.json").write_text(json.dumps(groups, ensure_ascii=False, indent=2), encoding="utf-8")
    urls = "".join(f"<url><loc>{xml_escape(BASE + slug + '.html')}</loc></url>" for slug in slugs)
    (DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', encoding="utf-8")
    (DIST / ".nojekyll").touch()
    print(f"Built {len(pages)} pages in {DIST}")

if __name__ == "__main__":
    build()
