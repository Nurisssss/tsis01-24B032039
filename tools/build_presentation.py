#!/usr/bin/env python3
"""Build submission/05_presentation.pptx (python-pptx). Facts come from the docs; keep them in sync.

    python3 tools/build_presentation.py
"""
import csv
import json
import pathlib

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.util import Emu, Inches, Pt

ROOT = pathlib.Path(__file__).resolve().parent.parent
SUB = json.loads((ROOT / "submission.json").read_text(encoding="utf-8"))
TESTS = list(csv.DictReader((ROOT / "docs" / "tests.csv").open(encoding="utf-8")))
REQS = list(csv.DictReader((ROOT / "docs" / "requirements.csv").open(encoding="utf-8")))

INDIGO = RGBColor(0x43, 0x38, 0xCA)
DARK = RGBColor(0x0F, 0x17, 0x2A)
GREY = RGBColor(0x47, 0x55, 0x69)

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
BLANK = prs.slide_layouts[6]


def text(slide, x, y, w, h, lines, size=18, color=DARK, bold_first=False):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line
        p.font.size = Pt(size)
        p.font.color.rgb = color
        p.font.bold = bold_first and i == 0
        p.space_after = Pt(6)
    return box


def slide(title, bullets=None, image=None, img_w=5.6, notes=None):
    s = prs.slides.add_slide(BLANK)
    bar = s.shapes.add_shape(1, 0, 0, prs.slide_width, Inches(0.12))
    bar.fill.solid()
    bar.fill.fore_color.rgb = INDIGO
    bar.line.fill.background()
    text(s, 0.6, 0.35, 12, 0.9, [title], size=30, bold_first=True)
    if bullets:
        text(s, 0.6, 1.4, 12.1 - (img_w + 0.3 if image else 0), 5.6, ["• " + b for b in bullets], size=17, color=GREY)
    if image:
        p = ROOT / image
        pic = s.shapes.add_picture(str(p), Inches(13.333 - img_w - 0.5), Inches(1.4), width=Inches(img_w))
        if pic.height > Inches(5.7):  # keep inside the slide
            ratio = Inches(5.7) / pic.height
            pic.height = Inches(5.7)
            pic.width = Emu(int(pic.width * ratio))
    if notes:
        s.notes_slide.notes_text_frame.text = notes
    return s


n_fail = sum(t["result"] == "FAIL" for t in TESTS)
count = lambda typ: sum(r["type"] == typ for r in REQS)

# 1 Title
s = prs.slides.add_slide(BLANK)
text(s, 0.8, 2.0, 11.5, 1.2, ["Vibe-coded personal website"], size=44, bold_first=True)
text(s, 0.8, 3.2, 11.5, 2.5, [
    f'{SUB["full_name"]} · {SUB["student_id"]} · group {SUB["group"]}',
    "Software Engineering · TSIS #01 · KBTU",
    f'{SUB["site_url"]}   ·   {SUB["repo_url"]}   ·   release {SUB["release_tag"]}',
], size=20, color=GREY)

# 2 Development history
slide("Development history", [
    "28 Nov · Planning with Gemini: no code first; personal data classified (phone, GPA omitted)",
    "29 Nov · Requirements, content inventory, design (sitemap, wireframes, Mermaid UML)",
    "29 Nov · First implementation by Gemini (\"Hydrogen\"), real links added, Turkish kept as bonus language",
    "29 Nov · Gemini review applied, launch on InfinityFree after a DNS error with .freedev.app",
    "30 Nov · Read the submission guide: markers and template structure were missing",
    "4 Dec · Claude Code review: 8 sections + markers, template, 33 automated checks, fixes",
    "4 Dec · Peer test on the hosted site, cache issue fixed",
    "4 Dec · Redesign with the UI/UX Pro Max skill (Swiss style, Cyrillic-safe fonts), release v1.0",
], notes="Three iterations: plan/design/prototype, scope and launch, alignment with the guide.")

# 3 Key features
slide("Key features", [
    "Kazakh, Russian, English + Turkish; one click switches all text, title and <html lang>",
    "Language buttons always visible, also on a 360 px phone; choice remembered",
    "8 sections: intro, education, subjects, activities, projects, plans, contact, privacy",
    "Contact without third parties: copy email or a validated mailto: draft",
    "Accessible: landmarks, skip link, keyboard menu (Escape), translated aria-labels, AA contrast, 40 px targets",
    "No personal identifiers: no phone, grades, address or documents",
], image="docs/evidence/hosted_desktop_ru.png", img_w=6.2)

# 4 Architecture
slide("Architecture and design decisions", [
    "Static HTML + Tailwind CDN + vanilla JS, uploaded unchanged to InfinityFree htdocs/",
    "i18n.js holds all text in 4 dictionaries; main.js wires buttons, menu, form",
    "D-01 no build step (trade-off: CDN warning)",
    "D-03 one structure, four dictionaries (trade-off: English only without JS)",
    "D-04 mailto: instead of a form service (trade-off: needs an email app, long Cyrillic text shortened)",
], image="docs/diagrams/component.png", img_w=4.6)

# 5 Requirements and traceability
slide("Requirements and traceability", [
    f'{count("FR")} functional and {count("NFR")} non-functional requirements',
    f'{count("US")} user stories with {count("AC")} Given/When/Then acceptance criteria, 3 iterations',
    f"{len(TESTS)} executed tests in tests.csv; every acceptance criterion is covered",
    f"{n_fail} tests failed first; each failure has a fix and a passing re-test",
    "Automated: tests/site-check.mjs, 34 Playwright checks (22/33 on the old version, 34/34 now)",
])

# 6 Testing results
slide("What the tests found", [
    "Grader markers (data-testid, data-section) missing on the first version",
    "Russian course title left in English",
    "Russian menu overflowed at 768 px (caught before commit)",
    "Text contrast 2.56:1 and 3.77:1, below WCAG AA",
    "mailto: link broken for 171 of 215 long Cyrillic messages (AI's \"fix\")",
    "Peer test: English labels in Russian on a laptop with a cached old script → ?v=1.0",
], image="docs/evidence/hosted_mobile_en.png", img_w=2.6)

# 7 AI workflow
slide("AI workflow and agentic review", [
    "12 preserved exchanges: planning, implementation, testing, debugging, refactoring, review",
    "Context engineering: slides, CV (private parts excluded), real README, AGENTS.md, guide, template",
    "20 verified findings: 10 accepted, 6 corrected, 4 rejected",
    "Corrected: mailto length cap, AI-written test results, ICPC wording, project texts, skills level",
    "Rejected: compiled Tailwind build, <noscript> notice, Latin-only fonts, scroll-reveal animation",
    "Private data in saved chats redacted (phone, GPA, demo logins, teammates' names)",
])

# 8 Challenges
slide("Challenges", [
    "AI hallucinations: Django stack, invented hobby details, AI-reported test passes never run",
    "AI repeated my phone number and GPA inside the privacy rules it wrote",
    "Late discovery of the submission guide's markers and file structure",
    "InfinityFree: DNS error at sign-up, dashboard 504 outage, browser caching",
    "No teacher checkpoint was held; recorded honestly in 08_checkpoints.md",
])

# 9 Summary of the report
slide("Summary and next steps", [
    "Live: " + SUB["site_url"] + " · repository tagged " + SUB["release_tag"],
    "Report: requirements, ethics, design, diagrams, traceability, tests, launch, reflection",
    "Limitations: Tailwind CDN, one URL for all languages, mailto: length, Chromium-only automation",
    "Next: compiled CSS, /kk /ru /en URLs with hreflang, cross-browser tests in CI",
    "Lesson: verify every AI claim with a real source or a test using real Kazakh/Russian input",
])

out = ROOT / "submission" / "05_presentation.pptx"
prs.save(out)
print("wrote", out.relative_to(ROOT), len(prs.slides), "slides")
