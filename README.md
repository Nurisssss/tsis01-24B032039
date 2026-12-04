# TSIS #01 personal website

Personal academic and engineering website built for **Software Engineering, TSIS #01** at Kazakh-British Technical University (KBTU) through a documented, AI-assisted ("vibe-coding") workflow: requirements → design → code → testing → review → launch.

## Student

- **Name:** Nurislam Syrgabayev
- **Student ID:** 24B032039
- **University:** Kazakh-British Technical University (KBTU)

## Links

- **Website (HTTPS):** https://nurislam.free.nf
- **Repository:** https://github.com/Nurisssss/tsis01-24B032039
- **Release tag:** `v1.0`
- **Vibe-coding / AI tool:** Gemini (model "Hydrogen"), shared chat https://share.gemini.google/FAaBZHsKllra; later Claude Code for the template alignment, see `ai/`

## Scope

A single-page static website in **Kazakh, Russian, English** and bonus **Turkish** with these sections (each marked with `data-section`):

| Section | Content |
| --- | --- |
| `intro` | name, one-line identity, short bio, GitHub / Codeforces / LinkedIn links |
| `education` | KBTU (BSc Computer Science / IT, 2024–present), Qyzylorda Bilim-Innovation Lyceum |
| `subjects` | six completed KBTU subjects with short descriptions |
| `activities` | competitive programming results, mentorship, football, table tennis |
| `projects` | three public GitHub projects |
| `plans` | internships and a Master's degree in Europe |
| `contact` | public email, copy button, client-side `mailto:` composer |
| `privacy` | what is and is not published or stored |

Not in scope: login, backend, database, analytics. No phone number, grades, address or documents are published.

## How to run

No build step and no dependencies are needed for the website itself.

```bash
git clone https://github.com/Nurisssss/tsis01-24B032039.git
cd tsis01-24B032039
python3 -m http.server 8000 --directory src   # then open http://localhost:8000
```

Opening `src/index.html` directly in a browser also works.

Automated browser checks (Playwright + Chromium):

```bash
npm install --no-save playwright && npx playwright install chromium
node tests/site-check.mjs                            # local copy of src/
node tests/site-check.mjs https://nurislam.free.nf/  # deployed site
```

**Rebuild the submission files** from the Markdown/CSV sources: `python3 tools/build_submission.py && python3 tools/build_presentation.py` (needs pandoc, python-pptx and Playwright).

**Deploy:** log in to InfinityFree, open the File Manager of the account for `nurislam.free.nf`, and upload the contents of `src/` (`index.html`, `favicon.svg`, `css/`, `js/`) into `htdocs/`. Then re-run the checks against the HTTPS URL.

## Repository map

```text
README.md            project overview (this file)
AGENTS.md            instructions for AI agents: scope, commands, conventions, acceptance criteria
LICENSES.md          sources, owners and licenses of reused components
submission.json      machine-readable submission data
src/                 the website, uploaded unchanged to InfinityFree htdocs/
  index.html         semantic HTML, data-i18n / data-section / data-testid markers
  favicon.svg
  css/custom.css     focus styles, active language pill, animation
  js/i18n.js         all text in en / kk / ru / tr + language switching
  js/main.js         language buttons, mobile menu, copy email, mailto composer
tests/site-check.mjs automated browser checks (Playwright)
tools/               build_submission.py (report + AI evidence PDFs), build_presentation.py (pptx)
docs/
  01_requirements.md   T1 audience, goals, scope, risks, backlog
  02_content_privacy.md T2 content inventory, classification, risks
  03_design.md         T3 architecture, decisions, diagrams
  04_testing.md        T6 automated, manual and security testing
  05_ai_review.md      T7 agentic code review
  06_deployment.md     T8 launch evidence
  07_reflection.md     reflection (400–600 words)
  08_checkpoints.md    supervision checkpoints
  requirements.csv     FR / NFR / US / AC
  tests.csv            executed tests
  diagrams/            Mermaid sources, sitemap, wireframes
  evidence/            screenshots, initial prompt, first output
ai/exchange-NN.md    preserved AI exchanges
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
