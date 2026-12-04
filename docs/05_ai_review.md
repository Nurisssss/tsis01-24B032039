# 05. AI Workflow Log & Agentic Code Review

## 1. Tools & Models Used
- **Primary AI Engineering Assistant:** Gemini (Planning, Requirements, UML, Code Generation, Multilingual Review & QA)
- **Local IDE & Version Control:** Visual Studio Code + Git / GitHub (`https://github.com/Nurisssss/nurislam-portfolio`)
- **Hosting Platform:** InfinityFree Free Static Hosting

---

## 2. Meaningful AI Exchanges (6 Traceable Iterations)

### Exchange 1 — Requirements & Privacy Scoping (Planning)
- **Date:** November 2026 | **Tool:** Gemini
- **Prompt Summary:** Shared TSIS #01 PDF assignment brief and personal CV; requested structured planning first without jumping into code, explicitly asking what personal details were needed and excluding sensitive identifiers.
- **Output Used:** Defined 8 Functional Requirements (`FR-01`–`FR-08`), 6 Non-Functional Requirements (`NFR-01`–`NFR-06`), 6 Given/When/Then User Stories, and stripped phone number and GPA from the public content inventory (`docs/01_requirements.md`, `docs/02_content_ethics.md`).
- **Verification:** Cross-checked every data field against TSIS #01 privacy rules (Slide 10).

### Exchange 2 — Repository Verification & Factual Grounding (Context Engineering)
- **Date:** November 2026 | **Tool:** Gemini
- **Prompt Summary:** Provided actual `README.md` contents for `CRM-for-small-business` and verified descriptions for `codeforces-ml-predictor` and `room-checker` so AI would not hallucinate frameworks.
- **Output Used:** Replaced an initial AI assumption (Django) with the accurate stack (Python standard library + SQLite, role-based auth, and atomic ACID transactions in `app.py`).
- **Verification:** Confirmed directly against the `README.md` of `github.com/Nurisssss/CRM-for-small-business`.

### Exchange 3 — Software Architecture & Editable UML Modeling (Design)
- **Date:** November 2026 | **Tool:** Gemini
- **Prompt Summary:** Requested a single-page static architecture tailored for InfinityFree `/htdocs`, desktop/mobile ASCII wireframes, and editable Mermaid sequence and component diagrams (`docs/03_design_uml.md`).
- **Output Used:** Adopted the `index.html` + `i18n.js` (`localStorage` + `data-i18n`) architecture and documented three technical trade-offs.
- **Verification:** Rendered Mermaid diagrams directly on GitHub to confirm valid syntax.

### Exchange 4 — Vibe-Coded Prototype Implementation (Coding)
- **Date:** November 2026 | **Tool:** Gemini + VS Code
- **Prompt Summary:** Provided `AGENTS.md`, requirements, and design specs to generate semantic HTML5 (`src/index.html`), custom CSS (`src/css/custom.css`), and modular JS (`src/js/i18n.js`, `src/js/main.js`).
- **Output Used:** Generated complete responsive UI with sticky navigation, mobile drawer, timeline, project cards, and validated `mailto:` form.
- **Verification:** Inspected locally in browser across desktop and mobile widths.

### Exchange 5 — Multilingual Translation Review (`EN`, `KK`, `RU`, `TR`) (Refinement)
- **Date:** November 2026 | **Tool:** Gemini + Manual Native Review
- **Prompt Summary:** Reviewed Kazakh, Russian, and Turkish translations for academic and competitive programming terminology (e.g., KBTU, Qyzylorda Bilim-Innovation Lyceum, ICPC diplomas, course names).
- **Output Used:** Refined Kazakh and Russian phrasing in `src/js/i18n.js` to ensure natural academic tone and proper UTF-8 rendering.
- **Verification:** Manually read every section in all four languages in the browser.

### Exchange 6 — Agentic Code Review & Quality Hardening (Review & Debugging)
- **Date:** November 2026 | **Tool:** Gemini
- **Prompt Summary:** Requested an automated code review of `src/` against `FR`/`NFR` requirements, security (XSS/link safety), accessibility (WCAG/keyboard), and maintainability.
- **Output Used:** Applied `Escape`-key mobile drawer closing and `mailto:` URI length capping in `src/js/main.js`; documented test matrix in `docs/04_testing_qa.md`.
- **Verification:** Tested keyboard navigation and form edge cases manually in browser.

---

## 3. Agentic Code Review Decisions
| Type | Suggestion | Decision & Reasoning |
|---|---|---|
| **Accepted #1** | Add `Escape` key handler to close mobile navigation drawer and return focus to toggle button (`src/js/main.js`). | **Accepted:** Directly satisfies `NFR-03` keyboard accessibility standards. |
| **Accepted #2** | Cap encoded `mailto:` URI length (`1900` chars) in `src/js/main.js`. | **Accepted:** Prevents silent truncation when users write long messages with multi-byte Cyrillic/Kazakh characters. |
| **Accepted #3** | Enforce `rel="noopener noreferrer"` on all external `target="_blank"` links (`GitHub`, `Codeforces`, `LinkedIn`). | **Accepted:** Prevents reverse tabnabbing (`NFR-05`). |
| **Corrected #1** | Use `innerHTML` to style bold keywords inside translated `i18n.js` paragraphs. | **Corrected:** Changed to strict `.textContent` rendering so translation strings can never execute injected HTML. |
| **Rejected #1** | Add a JavaScript math CAPTCHA widget to the contact form. | **Rejected:** Since the site is static and opens the visitor's own local email client (`mailto:`) rather than posting to a server, a CAPTCHA adds UX friction without preventing server spam. |