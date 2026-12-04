# AI workflow and agentic review

Tools used during the project:

| Tool | Used for | Exchanges |
| --- | --- | --- |
| Gemini (gemini.google.com web chat, model "Hydrogen"; shared chat: https://share.gemini.google/FAaBZHsKllra) | planning, requirements, content, design, first implementation, first review, deployment debugging, check against the submission guide | `ai/exchange-01.md` … `ai/exchange-09.md` |
| Claude Code (cloud session with repository access) | agentic review of the repository against the submission guide, template alignment, automated tests, debugging, redesign with the UI/UX Pro Max skill | `ai/exchange-10.md`, `ai/exchange-11.md`, `ai/exchange-12.md` |
| VS Code + Git / GitHub | editing, commits, publishing the repository | |

Bolt.new was considered (free tokens) but not used: Gemini's output was pasted into VS Code instead, so the repository stayed organized from the first commit.

## Context given to the agent

Prompts were built from files, not from vague requests (context engineering):

- **To Gemini:** the TSIS #01 lesson slides (PDF), my CV (PDF; private parts excluded from the site), my answers about content, the real README of the CRM project, the generated `AGENTS.md`, `01_requirements.md`, `02_content_ethics.md` and `03_design_uml.md` as they were created, later the Submission Guide and the template ZIP.
- **To Claude Code:** the whole repository (it can read and run every file), `AGENTS.md` (loaded automatically as project instructions), the lesson slides, the Submission Guide, the template ZIP and the full Gemini chat export. Constraints given: ask before committing anything that needs personal information, push in steps at least 5 minutes apart, keep commits under my name, do not invent tests, exchanges or checkpoints.
- **Review request (Claude Code, exchange 10):** review the repository and the website against the submission guide, the template, the requirements, security, accessibility and maintainability; verify findings by running the site in a real browser.

## Review findings

Every finding below was checked by me: by reading the code, re-running `tests/site-check.mjs`, or computing the value. Suggestions the agents wrote about themselves without a real finding (for example Gemini's "initially considered innerHTML, corrected to textContent") are not counted.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add the grader markers (`data-testid="lang-kk/ru/en"`, `menu`) and split the page into the 8 required `data-section` blocks; move plans and activities out of "About" and give privacy its own section (Gemini exchange 9, Claude exchange 10) | accepted | Required by the submission guide; without them the automated check cannot even click the language buttons | commit `26c85c6`; `src/index.html`; T-23 (FAIL before), T-24 (PASS) |
| R-02 | Compare every translated string with English automatically; the Russian title "AI-Powered Software Engineering" was untranslated (Claude) | accepted | An untranslated string counts as an incomplete requirement; verified by reading the RU dictionary | `26c85c6`; `src/js/i18n.js`; T-02 → T-03 |
| R-03 | Translate `aria-label`s (menu button, language group, navs) instead of hard-coding English (Claude) | accepted | Screen-reader users in KK/RU/TR heard English labels; `AGENTS.md` requires all labels in 4 languages | `26c85c6`; `data-i18n-aria-label` in `i18n.js`; T-01..T-04 |
| R-04 | Gemini's accepted suggestion "cap the mailto URL length" was implemented as `mailtoUrl.slice(0, 1900)`; Claude pointed out that slicing an encoded URL can cut a `%D0%B0` escape | corrected | The idea (stay under URL limits) was right, the implementation broke links: I reproduced it, 171 of 215 Cyrillic message lengths gave an undecodable URL. Now the message is shortened before encoding | old: `4048493`; fix: `1b9ef8b`; `src/js/main.js` `buildMailtoUrl()`; T-15 (FAIL), T-16 (PASS) |
| R-05 | Raise low-contrast text: "Direct Email" label (slate-400, 2.56:1) and success message (emerald-600, 3.77:1) (Claude) | accepted | Below WCAG AA 4.5:1 (NFR-03); ratios recomputed myself | `26c85c6`, `1b9ef8b`; T-21 → T-22 |
| R-06 | Close the mobile menu with Escape and return focus to the menu button (Gemini, exchange 7) | accepted | Keyboard users could not leave the open menu easily (NFR-03) | `4048493`; `src/js/main.js`; T-13 |
| R-07 | Replace the Tailwind Play CDN with a compiled, committed CSS file to remove the "should not be used in production" console warning and the third-party script (Claude) | rejected | It would add a build step every time a class changes, which `AGENTS.md` and design decision D-01 exclude; the warning is not an error (0 console errors, T-27). Kept as a documented limitation | `docs/03_design.md` D-01; `submission/04_Demo.txt` known limitations |
| R-08 | Add a `<noscript>` notice and a JavaScript-generated footer year (Gemini, exchange 7) | rejected | The English content is already in the HTML, so the page works without JavaScript (T-28); a JS-generated year would not appear without JS either | T-28; `src/index.html` |
| R-09 | Gemini's QA document listed TC-01..TC-11 as PASS (including Firefox/Safari "identical rendering") before any test was run; replace them with executed tests only (Claude) | corrected | Integrity rule: report only real tests. The table structure was kept, the results were replaced by a real automated run plus clearly marked pending manual tests | `ai/exchange-07.md`; commit `8a52ee9`; `docs/tests.csv`, `docs/04_testing.md` |
| R-10 | Add a favicon so the host does not answer every visit with a 404 for `/favicon.ico` (Claude) | accepted | "No missing files" rule of the guide; zero cost | `26c85c6`; `src/favicon.svg`; T-27 |
| R-11 | Show the inline navigation only from 1024 px because the Russian labels overflow at 768 px (Claude, found by its own test after restructuring) | accepted | NFR-01 forbids horizontal scrolling | `26c85c6`; T-11 → T-12 |
| R-12 | The tagline "ICPC Finalist" (Gemini, exchange 2) can be read as ICPC *World* Finals; name the contest exactly (Claude) | corrected | My results are from the ICPC Northern Eurasia Finals (NERC). I confirmed it; the wording is now "ICPC Northern Eurasia Finalist" in all four languages, in the title description and tagline | commit `36429fd`; `src/js/i18n.js` `hero.tagline`, `meta.description` |
| R-13 | Project texts written by Gemini presented the CRM as a solo project and guessed room-checker's stack ("Python · Web Platform") (Claude) | corrected | CRM is a team course project: the card now says so and names only my part (`app.py` security and the purchase transaction). room-checker was built with Bolt.new (JavaScript), confirmed by me | `36429fd`; `src/index.html`, `src/js/i18n.js` `projects.p1Desc`, `projects.p3Desc`; T-08, T-09 |
| R-14 | Remove details Gemini invented in the hobbies ("campus matches", "friendly campus tournaments") (Claude) | accepted | Not true as written; replaced with neutral descriptions | `36429fd`; `activities.hobby2`, `activities.hobby3` |
| R-15 | Remove Angular and Django from the skills because I am not confident in them (Claude asked whether they were accurate) | corrected | I did use both, so removing them would also be inaccurate; they are now listed separately under "Also used (basic level)" | `36429fd`; `projects.skillsFamiliar` |
| R-16 | Use a Swiss / minimal style with a monochrome palette and one blue accent instead of several pastel badge colours (UI/UX Pro Max skill via Claude Code, exchange 12) | accepted | Fits a content-first academic portfolio and the course's design references; one accent colour also makes contrast easier to keep at AA | `319c7a6`; `src/index.html`; `docs/03_design.md` D-07 |
| R-17 | Use the skill's "Minimalist Portfolio" font pairing Archivo + Space Grotesk | rejected | I checked Google Fonts: both fonts have only latin, latin-ext and vietnamese subsets, no Cyrillic, so Kazakh and Russian text would fall back to another font. Used Manrope + Inter instead (both have cyrillic-ext) | `docs/03_design.md` D-06; T-30 (Kazakh letters render) |
| R-18 | Add GSAP scroll-triggered reveal animations (skill's motion preset) | rejected | Content hidden until scrolled into view breaks full-page screenshots used for grading and adds a third-party library; kept only one reduced-motion-aware fade-in | `docs/03_design.md` D-07; `src/css/custom.css` |
| R-19 | Touch targets of at least 44 px and visible feedback on all controls (skill checklist) | corrected | Applied 40–44 px heights to buttons, links and fields; the four language buttons are 36 px inside a 44 px group so they still fit on a 360 px screen. A new check found the email link was only 20 px tall and it was fixed | `319c7a6`; test A-17; T-37 → T-38 |
| R-20 | Show which section is being read in the navigation (scroll-spy) | accepted | Helps orientation on a long single page; implemented with `IntersectionObserver` and `aria-current`, no library | `319c7a6`; `src/js/main.js` |

Summary: **10 accepted** (R-01, R-02, R-03, R-05, R-06, R-10, R-11, R-14, R-16, R-20), **6 corrected** (R-04, R-09, R-12, R-13, R-15, R-19), **4 rejected** (R-07, R-08, R-17, R-18).
