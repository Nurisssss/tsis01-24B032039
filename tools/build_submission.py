#!/usr/bin/env python3
"""Build submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown and CSV sources.

The Markdown and CSV files are the working sources; the PDFs are only a printable copy of them.
Requires: pandoc, Node.js with Playwright + Chromium.

    python3 tools/build_submission.py
"""
import csv
import html
import json
import pathlib
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "submission"
SUB = json.loads((ROOT / "submission.json").read_text(encoding="utf-8"))

CSS = """
@page { size: A4; margin: 16mm 14mm; }
body { font-family: 'Inter', 'DejaVu Sans', Arial, sans-serif; font-size: 10pt; line-height: 1.45; color: #1e293b; }
h1 { font-size: 18pt; border-bottom: 2px solid #4f46e5; padding-bottom: 4px; margin-top: 0; }
h2 { font-size: 13pt; color: #312e81; margin-top: 18px; }
h3 { font-size: 11pt; }
.doc { page-break-before: always; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
.cover h1 { font-size: 26pt; border: none; }
.cover table td { padding: 3px 10px 3px 0; border: none; }
table { border-collapse: collapse; width: 100%; margin: 8px 0; font-size: 8.3pt; }
th, td { border: 1px solid #cbd5e1; padding: 3px 5px; vertical-align: top; text-align: left; }
th { background: #eef2ff; }
code { font-family: 'DejaVu Sans Mono', monospace; font-size: 8.5pt; background: #f1f5f9; padding: 0 2px; }
pre { background: #f8fafc; border: 1px solid #e2e8f0; padding: 6px; font-size: 7.6pt; white-space: pre-wrap; word-break: break-word; }
pre code { background: none; }
blockquote { border-left: 3px solid #a5b4fc; margin: 6px 0; padding: 2px 10px; color: #334155; }
img { max-width: 100%; max-height: 225mm; object-fit: contain; border: 1px solid #e2e8f0; margin: 6px 0; page-break-inside: avoid; }
img.half { max-width: 48%; }
.small { font-size: 8pt; color: #64748b; }
"""


def md_to_html(path: pathlib.Path) -> str:
    text = path.read_text(encoding="utf-8")
    # YAML front matter of ai/exchange-NN.md -> a small table
    if text.startswith("---\n"):
        _, fm, rest = text.split("---\n", 2)
        rows = "".join(
            f"<tr><th>{html.escape(k.strip())}</th><td>{html.escape(v.strip())}</td></tr>"
            for k, v in (line.split(":", 1) for line in fm.strip().splitlines())
        )
        text = rest
        prefix = f"<table>{rows}</table>"
    else:
        prefix = ""
    res = subprocess.run(
        ["pandoc", "-f", "gfm", "-t", "html5"], input=text, capture_output=True, text=True, check=True
    )
    return prefix + res.stdout


def csv_table(path: pathlib.Path, title: str) -> str:
    rows = list(csv.reader(path.open(encoding="utf-8")))
    head = "".join(f"<th>{html.escape(c)}</th>" for c in rows[0])
    body = "".join("<tr>" + "".join(f"<td>{html.escape(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
    return f'<section class="doc"><h1>{title}</h1><p class="small">Source: <code>docs/{path.name}</code></p><table><tr>{head}</tr>{body}</table></section>'


def img(rel: str, cls: str = "") -> str:
    p = (ROOT / rel).resolve()
    return f'<img class="{cls}" src="{p.as_uri()}" alt="{html.escape(rel)}">'


def cover(title: str, subtitle: str) -> str:
    rows = [
        ("Student", SUB["full_name"]),
        ("Student ID", SUB["student_id"]),
        ("Group", SUB["group"]),
        ("Website", SUB["site_url"]),
        ("Repository", SUB["repo_url"]),
        ("Release", SUB["release_tag"]),
        ("Vibe platform", f'{SUB["vibe_platform"]} ({SUB["vibe_project_url"]})'),
        ("Languages", ", ".join(SUB["languages"])),
    ]
    t = "".join(f"<tr><td><b>{k}</b></td><td>{html.escape(v)}</td></tr>" for k, v in rows)
    return f'<section class="cover"><p class="small">Software Engineering · TSIS #01 · Kazakh-British Technical University</p><h1>{title}</h1><p>{subtitle}</p><table>{t}</table></section>'


def section(path: pathlib.Path, extra: str = "") -> str:
    rel = path.relative_to(ROOT)
    return f'<section class="doc"><p class="small">Source: <code>{rel}</code></p>{md_to_html(path)}{extra}</section>'


def to_pdf(body: str, out: pathlib.Path) -> None:
    doc = f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>'
    with tempfile.TemporaryDirectory() as tmp:
        src = pathlib.Path(tmp) / "doc.html"
        src.write_text(doc, encoding="utf-8")
        js = (
            "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();"
            "const p=await b.newPage();await p.goto(process.argv[1]);"
            "await p.pdf({path:process.argv[2],format:'A4',printBackground:true,displayHeaderFooter:true,"
            "headerTemplate:'<span></span>',footerTemplate:'<div style=\"font-size:7pt;width:100%;text-align:center;color:#64748b\">"
            "<span class=pageNumber></span> / <span class=totalPages></span></div>',margin:{top:'14mm',bottom:'16mm',left:'12mm',right:'12mm'}});"
            "await b.close();})();"
        )
        subprocess.run(["node", "-e", js, src.as_uri(), str(out)], check=True)
    print("wrote", out.relative_to(ROOT))


def report() -> None:
    parts = [cover("Report: vibe-coded personal website", "Requirements, backlog, ethics, design, diagrams, traceability, test evidence, launch evidence and reflection. Built from the Markdown and CSV files in <code>docs/</code>.")]
    parts.append(section(DOCS / "01_requirements.md"))
    parts.append(csv_table(DOCS / "requirements.csv", "Requirements, user stories and acceptance criteria"))
    parts.append(section(DOCS / "02_content_privacy.md"))
    diagrams = (
        "<h2>Rendered diagrams (sources in docs/diagrams/*.mmd)</h2>"
        "<h3>Sitemap</h3>" + img("docs/diagrams/sitemap.png")
        + "<h3>Use-case diagram</h3>" + img("docs/diagrams/use-case.png")
        + "<h3>Sequence diagram</h3>" + img("docs/diagrams/sequence-language-contact.png")
        + "<h3>Component diagram</h3>" + img("docs/diagrams/component.png")
    )
    parts.append(section(DOCS / "03_design.md", diagrams))
    parts.append(section(DOCS / "diagrams" / "wireframe-desktop.md"))
    parts.append(section(DOCS / "diagrams" / "wireframe-mobile.md"))
    shots_local = (
        "<h2>Screenshots of the local automated run</h2>"
        + img("docs/evidence/local_desktop_kk.png", "half") + " " + img("docs/evidence/local_mobile_375_menu.png", "half")
    )
    parts.append(section(DOCS / "04_testing.md", shots_local))
    parts.append(csv_table(DOCS / "tests.csv", "Executed tests"))
    parts.append(section(DOCS / "05_ai_review.md"))
    shots = (
        "<h2>Screenshots of the hosted site</h2>"
        + img("docs/evidence/hosted_desktop_en.png") + img("docs/evidence/hosted_desktop_ru.png")
        + img("docs/evidence/hosted_mobile_en.png", "half") + " " + img("docs/evidence/hosted_desktop_ru_before_fix.png", "half")
    )
    parts.append(section(DOCS / "06_deployment.md", shots))
    parts.append(section(DOCS / "07_reflection.md"))
    parts.append(section(DOCS / "08_checkpoints.md"))
    to_pdf("".join(parts), OUT / "01_Report.pdf")


def ai_evidence() -> None:
    parts = [cover("AI evidence", "Exact prompts and complete responses of every meaningful AI exchange, with my evaluation (output used, problems found, changes made, verification). Built from <code>ai/exchange-NN.md</code> and <code>docs/05_ai_review.md</code>. Private data in the chat copies is redacted and marked in square brackets.")]
    parts.append(section(DOCS / "05_ai_review.md"))
    parts.append(section(DOCS / "evidence" / "initial-prompt.md"))
    for p in sorted((ROOT / "ai").glob("exchange-*.md")):
        parts.append(section(p))
    to_pdf("".join(parts), OUT / "03_AI_Evidence.pdf")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    report()
    ai_evidence()
