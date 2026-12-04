#!/usr/bin/env python3
"""Build submission/05_presentation.pptx (python-pptx).

Numbers are read from the repository (requirements.csv, tests.csv, 05_ai_review.md, ai/) so the
slides always match the report. Visual style follows the website: zinc greys + one blue accent.

    python3 tools/build_presentation.py
"""
import csv
import json
import pathlib
import re

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Emu, Inches, Pt

ROOT = pathlib.Path(__file__).resolve().parent.parent
SUB = json.loads((ROOT / "submission.json").read_text(encoding="utf-8"))
REQS = list(csv.DictReader((ROOT / "docs" / "requirements.csv").open(encoding="utf-8")))
TESTS = list(csv.DictReader((ROOT / "docs" / "tests.csv").open(encoding="utf-8")))
REVIEW = (ROOT / "docs" / "05_ai_review.md").read_text(encoding="utf-8")
EXCHANGES = sorted((ROOT / "ai").glob("exchange-*.md"))

count = lambda typ: sum(r["type"] == typ for r in REQS)
decisions = re.findall(r"^\| R-\d+ \|.*?\| (accepted|corrected|rejected) \|", REVIEW, flags=re.M)
N_ACC, N_COR, N_REJ = (decisions.count(d) for d in ("accepted", "corrected", "rejected"))
N_FAIL = sum(t["result"] == "FAIL" for t in TESTS)

# Palette (same as the website)
INK = RGBColor(0x09, 0x09, 0x0B)       # zinc-950
DARK = RGBColor(0x18, 0x18, 0x1B)      # zinc-900
BODY = RGBColor(0x3F, 0x3F, 0x46)      # zinc-700
MUTED = RGBColor(0x71, 0x71, 0x7A)     # zinc-500
LINE = RGBColor(0xE4, 0xE4, 0xE7)      # zinc-200
SOFT = RGBColor(0xF4, 0xF4, 0xF5)      # zinc-100
PAPER = RGBColor(0xFA, 0xFA, 0xFA)     # zinc-50
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
BLUE = RGBColor(0x25, 0x63, 0xEB)      # blue-600
BLUE_D = RGBColor(0x1D, 0x4E, 0xD8)    # blue-700
BLUE_L = RGBColor(0xDB, 0xEA, 0xFE)    # blue-100
GREEN = RGBColor(0x04, 0x78, 0x57)     # emerald-700
AMBER = RGBColor(0xB4, 0x53, 0x09)     # amber-700
RED = RGBColor(0xB9, 0x1C, 0x1C)       # red-700
HEAD = "Segoe UI Semibold"
TEXT = "Segoe UI"
MONO = "Consolas"

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
BLANK = prs.slide_layouts[6]
W, H = 13.333, 7.5


def box(slide, x, y, w, h, fill=None, line=None, radius=None, shape=MSO_SHAPE.RECTANGLE):
    shp = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else shape, Inches(x), Inches(y), Inches(w), Inches(h))
    if radius:
        shp.adjustments[0] = radius
    if fill is None:
        shp.fill.background()
    else:
        shp.fill.solid()
        shp.fill.fore_color.rgb = fill
    if line is None:
        shp.line.fill.background()
    else:
        shp.line.color.rgb = line
        shp.line.width = Pt(1)
    shp.shadow.inherit = False
    return shp


def text(slide, x, y, w, h, runs, size=16, color=BODY, font=TEXT, bold=False, align=PP_ALIGN.LEFT,
         anchor=MSO_ANCHOR.TOP, spacing=1.1, after=4):
    """runs: str, or list of paragraphs; a paragraph is str or list of (text, overrides) tuples."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    paras = [runs] if isinstance(runs, str) else runs
    for i, para in enumerate(paras):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = spacing
        p.space_after = Pt(after)
        for chunk in ([(para, {})] if isinstance(para, str) else para):
            t, o = chunk if isinstance(chunk, tuple) else (chunk, {})
            r = p.add_run()
            r.text = t
            r.font.size = Pt(o.get("size", size))
            r.font.bold = o.get("bold", bold)
            r.font.name = o.get("font", font)
            r.font.color.rgb = o.get("color", color)
    return tb


def picture(slide, rel, x, y, w=None, h=None, border=True):
    """Place an image inside the box (x, y, w, h) keeping its aspect ratio, centred."""
    path = ROOT / rel
    iw, ih = Image.open(path).size
    if w and h:
        scale = min(w / iw, h / ih)
    elif w:
        scale = w / iw
    else:
        scale = h / ih
    pw, ph = iw * scale, ih * scale
    px = x + ((w or pw) - pw) / 2
    py = y + ((h or ph) - ph) / 2
    if border:
        box(slide, px - 0.04, py - 0.04, pw + 0.08, ph + 0.08, fill=WHITE, line=LINE, radius=0.03)
    return slide.shapes.add_picture(str(path), Inches(px), Inches(py), Inches(pw), Inches(ph))


def base(title, eyebrow, dark=False, notes=None):
    s = prs.slides.add_slide(BLANK)
    box(s, 0, 0, W, H, fill=INK if dark else PAPER)
    if not dark:
        box(s, 0, 0, 0.14, H, fill=BLUE)
    num = len(prs.slides)
    text(s, 0.7, 0.45, 8, 0.3, eyebrow.upper(), size=11, color=BLUE if not dark else RGBColor(0x93, 0xC5, 0xFD), font=MONO)
    text(s, 0.7, 0.75, 11.5, 0.9, title, size=32, color=WHITE if dark else INK, font=HEAD)
    text(s, W - 1.6, H - 0.5, 1.0, 0.3, f"{num:02d}", size=10, color=MUTED, font=MONO, align=PP_ALIGN.RIGHT)
    text(s, 0.7, H - 0.5, 6, 0.3, "Nurislam Syrgabayev · TSIS #01", size=10, color=MUTED)
    if notes:
        s.notes_slide.notes_text_frame.text = notes
    return s


def stat(slide, x, y, w, h, value, label, accent=BLUE, fill=WHITE):
    box(slide, x, y, w, h, fill=fill, line=LINE, radius=0.08)
    text(slide, x + 0.3, y + 0.25, w - 0.6, 0.9, value, size=40, color=accent, font=HEAD)
    text(slide, x + 0.3, y + h - 0.75, w - 0.6, 0.6, label, size=13, color=BODY, spacing=1.0)


def card(slide, x, y, w, h, title, body, tag=None, tag_color=BLUE):
    box(slide, x, y, w, h, fill=WHITE, line=LINE, radius=0.06)
    top = y + 0.25
    if tag:
        text(slide, x + 0.3, top, w - 0.6, 0.3, tag.upper(), size=10, color=tag_color, font=MONO)
        top += 0.32
    text(slide, x + 0.3, top, w - 0.6, 0.5, title, size=16, color=INK, font=HEAD)
    text(slide, x + 0.3, top + 0.4, w - 0.6, h - (top - y) - 0.5, body, size=12, color=BODY, spacing=1.08)


# ---------------------------------------------------------------- 1 Title
s = prs.slides.add_slide(BLANK)
box(s, 0, 0, W, H, fill=INK)
box(s, 0.7, 0.9, 0.9, 0.08, fill=BLUE)
text(s, 0.7, 1.2, 7.4, 0.4, "SOFTWARE ENGINEERING · TSIS #01 · KBTU", size=12, color=RGBColor(0x93, 0xC5, 0xFD), font=MONO)
text(s, 0.7, 1.75, 7.6, 2.2, ["Vibe-coded", "personal website"], size=50, color=WHITE, font=HEAD, spacing=0.95, after=0)
text(s, 0.7, 3.95, 7.4, 1.0, "From the first prompt to a tested, trilingual site on free HTTPS hosting.",
     size=18, color=RGBColor(0xD4, 0xD4, 0xD8))
text(s, 0.7, 5.2, 7.4, 1.2, [
    [(SUB["full_name"], {"bold": True, "color": WHITE, "size": 16})],
    [(f'{SUB["student_id"]}  ·  group {SUB["group"]}', {"color": RGBColor(0xA1, 0xA1, 0xAA), "size": 13})],
], size=14)
for i, (label, value) in enumerate([("LIVE", "nurislam.free.nf"), ("REPO", "github.com/Nurisssss/tsis01-24B032039")]):
    bx = 0.7 + i * 2.75
    bw = 2.55 if i == 0 else 4.4
    box(s, bx, 6.35, bw, 0.5, fill=RGBColor(0x27, 0x27, 0x2A), radius=0.3)
    text(s, bx + 0.2, 6.35, bw - 0.3, 0.5, [[(label + "  ", {"color": RGBColor(0x93, 0xC5, 0xFD), "font": MONO, "size": 10}),
                                              (value, {"color": WHITE, "size": 12})]], anchor=MSO_ANCHOR.MIDDLE)
picture(s, "docs/evidence/hosted_desktop_en.png", 7.75, 1.05, w=5.2, h=3.0, border=False)
picture(s, "docs/evidence/hosted_mobile_en.png", 10.95, 3.2, w=1.9, h=3.75, border=False)
s.notes_slide.notes_text_frame.text = (
    "Introduce the project: a personal academic website built through a documented AI-assisted workflow, "
    "live at nurislam.free.nf, in Kazakh, Russian, English and Turkish.")

# ---------------------------------------------------------------- 2 Overview
s = base("The project in four numbers", "Overview",
         notes="Four languages, eight required sections, every automated check passing, and twelve preserved AI exchanges.")
text(s, 0.7, 1.65, 11.5, 0.8,
     "A single-page site that presents my education, subjects, competitive programming results, projects and plans "
     "to recruiters and admissions committees: in their language, on any screen, without exposing private data.",
     size=16, color=BODY)
for i, (v, l) in enumerate([("4", "languages\nkk · ru · en + tr"),
                            ("8", "required sections with\ngrader markers"),
                            ("34/34", "automated browser\nchecks passing"),
                            (str(len(EXCHANGES)), "AI exchanges preserved\nwith exact prompts")]):
    stat(s, 0.7 + i * 3.05, 3.0, 2.8, 2.35, v, l)
text(s, 0.7, 5.75, 11.8, 0.8, [[("Stack  ", {"font": MONO, "color": BLUE, "size": 11}),
                                ("static HTML · Tailwind CSS · vanilla JavaScript · InfinityFree (HTTPS) · GitHub · Gemini + Claude Code",
                                 {"size": 14})]])

# ---------------------------------------------------------------- 3 Timeline
s = base("Development history", "Three iterations",
         notes="Iteration 1 was planning and design before any code. Iteration 2 shipped the first version. "
               "Iteration 3 aligned everything with the submission guide, added tests and the redesign.")
events = [("28 Nov", "Plan first", "content collected;\nphone, GPA kept private"),
          ("29 Nov", "Requirements\n& design", "FR, NFR, user stories,\nsitemap, UML"),
          ("29 Nov", "First version", "Gemini generates\nthe site"),
          ("29 Nov", "Launch", "InfinityFree, after\na DNS error"),
          ("30 Nov", "Read the guide", "markers and template\nwere missing"),
          ("4 Dec", "Align & test", "8 sections,\n34 checks, fixes"),
          ("4 Dec", "Redesign\n& v1.0", "peer test, redesign,\nrelease")]
x0, x1, ly = 1.45, 11.9, 3.35
box(s, x0, ly - 0.015, x1 - x0, 0.03, fill=LINE)
step = (x1 - x0) / (len(events) - 1)
for i, (date, title, body) in enumerate(events):
    cx = x0 + i * step
    last = i == len(events) - 1
    box(s, cx - 0.13, ly - 0.13, 0.26, 0.26, fill=BLUE if last or i >= 5 else WHITE, line=BLUE, shape=MSO_SHAPE.OVAL)
    text(s, cx - 0.85, ly - 0.75, 1.7, 0.35, date, size=12, color=BLUE, font=MONO, align=PP_ALIGN.CENTER)
    text(s, cx - 0.85, ly + 0.35, 1.7, 0.7, title, size=14, color=INK, font=HEAD, align=PP_ALIGN.CENTER, spacing=0.95)
    text(s, cx - 0.82, ly + 1.15, 1.64, 1.3, body, size=11, color=BODY, align=PP_ALIGN.CENTER)
for i, (lbl, a, b) in enumerate([("ITERATION 1", 0, 1), ("ITERATION 2", 2, 3), ("ITERATION 3", 4, 6)]):
    xa, xb = x0 + a * step - 0.7, x0 + b * step + 0.7
    box(s, xa, 5.75, xb - xa, 0.42, fill=SOFT if i < 2 else BLUE_L, radius=0.4)
    text(s, xa, 5.75, xb - xa, 0.42, lbl, size=10, color=BLUE_D, font=MONO, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)

# ---------------------------------------------------------------- 4 Features
s = base("Key features", "What a visitor gets",
         notes="Show the live site: switch to Kazakh and Russian, open the mobile menu, try the contact form.")
feats = [("One click, four languages", "All text, the page title and <html lang> change instantly; the choice is remembered."),
         ("Works on every screen", "360–1440 px without sideways scrolling; language buttons always visible."),
         ("Accessible", "Skip link, keyboard menu with Escape, translated labels, AA contrast, 40 px targets."),
         ("Private by design", "No phone, grades or documents; the contact form only opens your own email app.")]
for i, (t, b) in enumerate(feats):
    card(s, 0.7, 1.7 + i * 1.27, 5.5, 1.17, t, b)
picture(s, "docs/evidence/hosted_desktop_ru.png", 6.55, 1.7, w=6.1, h=4.95)

# ---------------------------------------------------------------- 5 Architecture
s = base("Architecture & design decisions", "How it works",
         notes="Everything is static. i18n.js holds four dictionaries; main.js wires buttons, menu and the mailto composer.")
picture(s, "docs/diagrams/component.png", 0.7, 1.7, w=4.4, h=5.0)
decs = [("D-01", "No build step", "Static HTML + Tailwind CDN + vanilla JS, uploaded as-is.", "Trade-off: CDN console warning"),
        ("D-03", "One structure, four dictionaries", "Text only in i18n.js, bound by data-i18n keys.", "Trade-off: English only without JS"),
        ("D-04", "mailto: instead of a form service", "No API keys, no third party sees messages.", "Trade-off: long Cyrillic text is shortened"),
        ("D-06", "Cyrillic-safe fonts", "Manrope + Inter: both cover Ә Ғ Қ Ң Ө Ұ Ү Һ І.", "Rejected: Latin-only Space Grotesk")]
for i, (tag, t, b, trade) in enumerate(decs):
    y = 1.7 + i * 1.27
    box(s, 5.5, y, 7.15, 1.12, fill=WHITE, line=LINE, radius=0.06)
    text(s, 5.8, y + 0.2, 0.8, 0.4, tag, size=12, color=BLUE, font=MONO)
    text(s, 6.6, y + 0.15, 5.9, 0.4, t, size=15, color=INK, font=HEAD)
    text(s, 6.6, y + 0.5, 5.9, 0.6, [[(b + "  ", {}), (trade, {"color": MUTED, "size": 11})]], size=12)

# ---------------------------------------------------------------- 6 Requirements & testing
s = base("Requirements traced to tests", "Quality",
         notes="Every acceptance criterion has at least one executed test. Failures were kept in the log with their fix and re-test.")
for i, (v, l) in enumerate([(str(count("FR")), "functional\nrequirements"), (str(count("NFR")), "non-functional\nrequirements"),
                            (str(count("US")), "user stories"), (str(count("AC")), "acceptance\ncriteria"),
                            (str(len(TESTS)), "executed tests\nin tests.csv")]):
    stat(s, 0.7 + i * 2.45, 1.75, 2.25, 2.0, v, l, fill=WHITE)
box(s, 0.7, 4.1, 5.6, 2.55, fill=INK, radius=0.06)
text(s, 1.0, 4.3, 5.0, 0.3, "AUTOMATED BROWSER CHECKS", size=10, color=RGBColor(0x93, 0xC5, 0xFD), font=MONO)
text(s, 1.0, 4.65, 2.4, 1.0, "22/33", size=40, color=RGBColor(0xA1, 0xA1, 0xAA), font=HEAD)
text(s, 3.3, 4.85, 0.6, 0.6, "→", size=30, color=WHITE)
text(s, 3.85, 4.65, 2.4, 1.0, "34/34", size=40, color=WHITE, font=HEAD)
text(s, 1.0, 5.75, 5.1, 0.8, "first version  →  release v1.0\nPlaywright + Chromium, tests/site-check.mjs", size=12, color=RGBColor(0xD4, 0xD4, 0xD8))
box(s, 6.6, 4.1, 6.05, 2.55, fill=WHITE, line=LINE, radius=0.06)
text(s, 6.9, 4.3, 5.5, 0.3, f"{N_FAIL} FAILURES, EACH FIXED AND RE-TESTED", size=10, color=RED, font=MONO)
text(s, 6.9, 4.65, 5.6, 2.0, [
    "Grader markers missing on the first version",
    "Russian course title left in English",
    "mailto: link broken for 171 of 215 long Cyrillic messages",
    "Text contrast 2.56:1 and 3.77:1, below WCAG AA",
    "Peer test: English labels in Russian (cached old script)",
], size=12.5, color=BODY, after=3)

# ---------------------------------------------------------------- 7 AI workflow
s = base("AI workflow & agentic review", "Working with agents",
         notes="Gemini did the planning and the first version; Claude Code reviewed the repository, wrote the tests and the redesign. "
               "I verified every finding before accepting it.")
card(s, 0.7, 1.75, 4.0, 2.3, "Gemini · “Hydrogen”",
     "Planning, requirements, design, first implementation, first review, deployment debugging. Exchanges 01–09.", tag="Vibe platform")
card(s, 0.7, 4.3, 4.0, 2.35, "Claude Code",
     "Review against the guide, template alignment, automated tests, debugging, redesign with the UI/UX Pro Max skill. Exchanges 10–12.",
     tag="Agent")
text(s, 5.1, 1.75, 7.5, 0.4, f"{N_ACC + N_COR + N_REJ} verified review findings", size=18, color=INK, font=HEAD)
total = N_ACC + N_COR + N_REJ
bar_w = 7.5
xs = 5.1
for n, col, lbl in [(N_ACC, GREEN, "accepted"), (N_COR, AMBER, "corrected"), (N_REJ, RED, "rejected")]:
    w = bar_w * n / total
    box(s, xs, 2.3, w - 0.05, 0.55, fill=col)
    text(s, xs, 2.3, w - 0.05, 0.55, f"{n} {lbl}", size=12, color=WHITE, font=HEAD, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    xs += w
for i, (tag, col, t, b) in enumerate([
        ("CORRECTED", AMBER, "mailto length cap", "The AI's fix broke Cyrillic links; now the text is shortened before encoding."),
        ("CORRECTED", AMBER, "AI-written test results", "Tests marked PASS were never run; replaced by executed tests only."),
        ("REJECTED", RED, "Latin-only fonts", "Space Grotesk / Archivo have no Cyrillic; Kazakh would break."),
        ("REJECTED", RED, "Scroll-reveal animation", "Hides content in full-page screenshots, adds a library.")]):
    x = 5.1 + (i % 2) * 3.8
    y = 3.1 + (i // 2) * 1.8
    card(s, x, y, 3.6, 1.68, t, b, tag=tag, tag_color=col)

# ---------------------------------------------------------------- 8 Before / after
s = base("Before and after the redesign", "Design",
         notes="The first version used pastel cards and several badge colours. The final design is Swiss-style: numbered sections, "
               "one blue accent, key facts in an at-a-glance panel.")
text(s, 0.7, 1.7, 5.9, 0.3, "BEFORE · first deployed version", size=11, color=MUTED, font=MONO)
picture(s, "docs/evidence/hosted_desktop_ru_before_fix.png", 0.7, 2.1, w=5.9, h=3.9)
text(s, 6.75, 1.7, 5.9, 0.3, "AFTER · release v1.0", size=11, color=BLUE, font=MONO)
picture(s, "docs/evidence/hosted_desktop_en.png", 6.75, 2.1, w=5.9, h=3.9)
text(s, 0.7, 6.25, 12, 0.5, "Monochrome + one blue accent  ·  Manrope / Inter  ·  numbered sections  ·  at-a-glance panel  ·  40 px touch targets",
     size=13, color=BODY, align=PP_ALIGN.CENTER)

# ---------------------------------------------------------------- 9 Challenges
s = base("Challenges", "What was hard",
         notes="The hardest part was not writing code but catching what the AI got wrong and what the rules required.")
chal = [("01", "AI hallucinations", "Django stack, invented hobby details, test results that were never run."),
        ("02", "Privacy leaks", "The AI repeated my phone number and GPA inside the privacy rules it wrote."),
        ("03", "Late requirements", "The guide's markers and file structure were found only after launch."),
        ("04", "Free hosting", "DNS error at sign-up, a dashboard outage, browser caching."),
        ("05", "Cyrillic everywhere", "Fonts, URL encoding and tests all had to handle Kazakh letters."),
        ("06", "No teacher checkpoint", "Recorded honestly; filled with self-review as the teacher advised.")]
for i, (n, t, b) in enumerate(chal):
    x = 0.7 + (i % 3) * 4.05
    y = 1.8 + (i // 3) * 2.45
    box(s, x, y, 3.8, 2.2, fill=WHITE, line=LINE, radius=0.06)
    text(s, x + 0.3, y + 0.25, 1.0, 0.6, n, size=26, color=BLUE, font=HEAD)
    text(s, x + 0.3, y + 0.95, 3.2, 0.4, t, size=16, color=INK, font=HEAD)
    text(s, x + 0.3, y + 1.38, 3.25, 0.8, b, size=12, color=BODY)

# ---------------------------------------------------------------- 10 Summary
s = base("Summary & next steps", "Report in one slide", dark=True,
         notes="Close with the live site, the limitations I know about, and what I would do next.")
cols = [("DELIVERED", [f"Live: {SUB['site_url'].replace('https://', '')}", f"Release {SUB['release_tag']} on GitHub",
                       "Report: requirements → design → tests → launch", f"{len(EXCHANGES)} AI exchanges with evaluation"]),
        ("KNOWN LIMITATIONS", ["Tailwind from a CDN", "One URL for all languages", "mailto: length limit", "Automated tests in Chromium only"]),
        ("NEXT", ["Compiled CSS, no CDN", "/kk /ru /en pages with hreflang", "Firefox + WebKit tests in CI", "Checkpoints every iteration"])]
for i, (h, items) in enumerate(cols):
    x = 0.7 + i * 4.05
    box(s, x, 1.85, 3.8, 3.3, fill=RGBColor(0x18, 0x18, 0x1B), line=RGBColor(0x3F, 0x3F, 0x46), radius=0.06)
    text(s, x + 0.3, 2.1, 3.3, 0.3, h, size=11, color=RGBColor(0x93, 0xC5, 0xFD), font=MONO)
    text(s, x + 0.3, 2.55, 3.3, 2.8, items, size=14, color=WHITE, after=8)
box(s, 0.7, 5.55, 11.95, 0.85, fill=BLUE, radius=0.15)
text(s, 1.0, 5.55, 11.4, 0.85, "Lesson: verify every AI claim with a real source, or with a test that uses real Kazakh and Russian input.",
     size=16, color=WHITE, font=HEAD, anchor=MSO_ANCHOR.MIDDLE)

out = ROOT / "submission" / "05_presentation.pptx"
prs.save(out)
print("wrote", out.relative_to(ROOT), len(prs.slides), "slides;", f"review {N_ACC}/{N_COR}/{N_REJ}, tests {len(TESTS)}")
