---
id: 12
date: 2026-12-04
tool: Claude Code (cloud session) with the UI/UX Pro Max skill (github.com/nextlevelbuilder/ui-ux-pro-max-skill, MIT)
model: Claude (exact model name not recorded here)
stage: refactoring
---
## Prompt summary

Visual redesign. I felt the design was weak and asked Claude Code to download the UI/UX Pro Max skill and use it to improve the site. Claude Code cloned the skill into a separate folder, read its instructions, checked its scripts before running them (standard-library Python only, no network or shell calls), ran its design-system search for a content-first developer portfolio, verified the font recommendation against Google Fonts, then rebuilt `src/index.html` with the result, re-ran all tests and updated the docs.

## Exact prompt

> Also, I feel like the design kinda sucks. What improvements we can do to make it better.
>
> https://github.com/nextlevelbuilder/ui-ux-pro-max-skill  download this skill and try to make it better

(In the same message I shared the teacher's answer about `08_checkpoints.md`, handled separately.)

## Complete response

Claude Code's messages, and the outputs of the tool it ran, in order:

``````text
First I'm pausing the release tag, since a redesign means v1.0 must point to a later commit.
[tag job stopped; no tag had been created yet]

Now I'll download the design skill you linked, into its own folder so it's treated as reference material only.
[git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill]

The skill is a local search tool over CSV design data (Python, no network, according to its docs). Let me make sure the script doesn't do anything unexpected before running it.
[grep of imports: csv, difflib, re, pathlib, math, json, os, tempfile ... no subprocess/urllib/socket]

$ python3 search.py "developer portfolio personal academic minimal content-first" --design-system --variance 3 --motion 3 --density 4 -p "Student Portfolio"
TARGET: Student Portfolio - RECOMMENDED DESIGN SYSTEM
  Pattern: Scroll-Triggered Storytelling
  Style:   Minimalism & Swiss Style — clean, spacious, functional, high contrast, grid-based
  Colors:  Primary #18181B · Accent/CTA #2563EB · Background #FAFAFA · Muted foreground #475569
           Notes: Monochrome + blue accent
  Typography: Archivo / Space Grotesk ("Minimalist Portfolio")
  Key effects: subtle hover (200-250ms), clear type hierarchy, fast loading
  Motion: Scroll Reveal (Subtle) — GSAP ScrollTrigger, 300-400ms, respect prefers-reduced-motion
  Avoid: corporate templates + generic layouts
  Pre-delivery checklist: no emoji icons, cursor-pointer on clickables, hover transitions 150-300ms,
  contrast 4.5:1, visible focus, prefers-reduced-motion, responsive 375/768/1024/1440

Useful direction: Swiss minimalism, a monochrome palette with one blue accent, subtle motion. One important catch: the recommended fonts (Archivo / Space Grotesk) don't cover Cyrillic, so Kazakh and Russian would fall back to another font. I'll ask the skill for Cyrillic-capable alternatives.

$ python3 search.py "cyrillic sans serif modern portfolio" --domain typography -n 4
[returned Archivo/Space Grotesk again, Playfair/Source Serif, Noto JP, Outfit/Work Sans]
$ grep google-fonts.csv: Space Grotesk "english western european extended"; Manrope, Onest, Golos Text, Unbounded "russian cyrillic"

The data confirms Space Grotesk is Latin-only. Kazakh letters (Ә Ғ Қ Ң Ө Ұ Ү Һ І) need Google's "cyrillic-ext" subset, so I'll check which candidates actually ship it.
Onest: cyrillic cyrillic-ext latin latin-ext math symbols vietnamese
Manrope: cyrillic cyrillic-ext greek latin latin-ext vietnamese
Golos+Text: cyrillic cyrillic-ext latin latin-ext
Unbounded: cyrillic cyrillic-ext latin latin-ext vietnamese
Space+Grotesk: latin latin-ext vietnamese
Archivo: latin latin-ext vietnamese
Inter: cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese
JetBrains+Mono: cyrillic cyrillic-ext greek latin latin-ext vietnamese

Verified: Space Grotesk and Archivo lack Cyrillic, so they'd break Kazakh and Russian. Manrope (headings) and Inter (body) both ship cyrillic-ext, which covers every Kazakh letter.

Here's the redesign plan, using the skill's recommendations adapted to the trilingual requirement:
- Swiss/minimal layout: a numbered label column next to each section's content.
- Monochrome palette with one blue accent, replacing today's mix of pastel indigo, amber and emerald badges.
- An "at a glance" stats panel in the hero: 2179 rating, 36th place, 2× ICPC NERC finals, 4 olympiad medals. These are existing facts only.
- Bigger touch targets (≥40px), and the menu highlights the section you're currently reading (scroll-spy).
- No scroll-reveal animation. It hides content in full-page screenshots, which the grader takes.

[new index.html generated from a template that takes every English default from the en dictionary;
 new keys hero.glance, hero.stat1-4 added in en/kk/ru/tr; custom.css and main.js updated]

$ node tests/site-check.mjs
FAIL  C-02  Six subject cards; ... -- 0 cards     (test still looked for <article>; subjects are list items now)
33/33 checks passed   (after updating the selector)

[screenshot review] The language pill highlights ҚАЗ while the page is in English. ... Not a bug, just timing. The pill animates its colour over 150 ms, and my screenshot was taken mid-animation. I'll make the test wait for the animation before taking screenshots.

One more refinement from the skill's touch-target rule: I'll make the language buttons 36px tall, and add a test check that every control meets the WCAG 2.2 minimum target size (24px).
FAIL  A-17  375 px: every visible control is at least 24x24 px ... -- [{"t":"nurislamsyrgabayev@g","h":20,"w":235.2}]
A real finding: the email link is only 20px tall on a phone. I'll make it a proper 40px tap target.
34/34 checks passed
``````

## Output used

- The design direction: Swiss / minimal style, zinc palette with the single accent `#2563EB`, clear type hierarchy, subtle hover transitions, the pre-delivery checklist (focus states, contrast, `cursor-pointer`, reduced motion, 375–1440 px).
- New layout in `src/index.html` (commit `319c7a6`): numbered section labels, "at a glance" panel, results as rows, subjects as a two-column list, larger touch targets, scroll-spy.
- New test A-17 (target size) and the fix it led to.

## Problems found

- **The recommended font pairing would have broken Kazakh and Russian**: Archivo and Space Grotesk have no Cyrillic glyphs. The skill's typography search did not filter by script even when asked for "cyrillic". Rejected (R-17) after checking Google Fonts' subsets.
- The recommended "scroll-triggered storytelling" pattern and GSAP reveal animation do not fit a one-page CV-like site and would hide content from full-page screenshots; rejected (R-18).
- The 44 px touch-target rule does not fit four language buttons plus a menu button on a 360 px header; adapted to 36 px buttons inside a 44 px group (R-19, still above the 24 px WCAG 2.2 AA minimum).
- One screenshot showed the wrong active language because it was captured during a 150 ms colour transition; the test now waits before screenshots.

## Changes made

- Accepted R-16 and R-20, corrected R-19, rejected R-17 and R-18 (`docs/05_ai_review.md`).
- Added design decisions D-06 (fonts) and D-07 (layout and palette) to `docs/03_design.md`, updated the wireframes and `LICENSES.md` (Manrope, shield icon, the skill).
- The site has to be uploaded again and the hosted screenshots retaken, because the release must show the final design.

## Verification sources

- Google Fonts CSS API subsets for each candidate font (listed above).
- The skill's own data (`google-fonts.csv`) and documentation (`SKILL.md`).
- `tests/site-check.mjs`: 34 / 34 after the redesign (`docs/evidence/site-check-local-2026-12-04.txt`), new screenshots in `docs/evidence/`.
- WCAG 2.2 success criterion 2.5.8 (target size, minimum 24 × 24 CSS px).
