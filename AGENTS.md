# AGENTS.md — AI Coding & Repository Instructions

## 1. Project Scope & Goal
Build a clean, fast, responsive personal academic & engineering portfolio website for **Nurislam Syrgabayev** (CS Student at KBTU, Codeforces Master, ICPC Semifinalist).
- **Target Hosting:** InfinityFree free static hosting (`htdocs/` folder) over HTTPS.
- **Tech Stack:** Pure static HTML5, Tailwind CSS (via CDN), and modular Vanilla JavaScript (`i18n.js`, `main.js`). No Node.js build step required for deployment.
- **Design Inspiration:** Minimalist, content-first academic/engineering aesthetic inspired by Andrej Karpathy (chronological timeline), Mihail Eric (concise identity), and Lex Fridman (clean topic grouping).

## 2. Hard Constraints & Privacy Rules
- **NO Fabricated Claims:** Only use verified facts from `docs/02_content_ethics.md`. Do not invent internships, companies, grades, or metrics.
- **Strict Privacy Exclusions:** NEVER include phone numbers, GPA or any grades, home address, national ID, documents or other private identifiers anywhere in the repository (code, docs, commit messages).
- **Multilingual Parity:** Every visible text string, button, navigation label, page title, metadata description, validation message, and `alt` attribute MUST have complete, natural translations in **4 languages**:
  - `en` (English)
  - `kk` (Kazakh — verify Cyrillic/Kazakh characters `Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`)
  - `ru` (Russian)
  - `tr` (Turkish — bonus language)

## 3. Repository Conventions
- `src/` contains the exact deployable website uploaded to InfinityFree `htdocs/`.
- `docs/` contains all TSIS #01 engineering artifacts (requirements, ethics, UML, testing, AI workflow logs).
- Keep content separated from layout: store all UI and portfolio text in `src/js/i18n.js` mapped via `data-i18n` attributes.

## 4. Acceptance Criteria Checklist
- [ ] All 8 Functional Requirements (`FR-01` to `FR-08`) implemented.
- [ ] All 6 Non-Functional Requirements (`NFR-01` to `NFR-06`) verified.
- [ ] Zero broken links, zero console errors, and full mobile responsiveness (`360px` to `1440px`).
- [ ] Valid semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) with WCAG AA contrast and keyboard navigation.
