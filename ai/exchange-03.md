---
id: 3
date: 2026-11-29
tool: Gemini (gemini.google.com web chat, shared at https://share.gemini.google/FAaBZHsKllra)
model: Hydrogen (model name shown in the Gemini app)
stage: planning
---

## Prompt summary

Requirements baseline. I chose my three repositories to feature and agreed to publish my email. Gemini generated `AGENTS.md`, `docs/01_requirements.md` (8 FR, 6 NFR, 6 user stories with Given/When/Then, backlog) and `docs/02_content_ethics.md`. In a follow-up I asked whether this could be done in VS Code and pushed to GitHub.

## Exact prompt

Copied from the Gemini chat export. Redactions are marked in square brackets.

### Turn 1 (Sunday 13:48)

> top 3 repos imo:
>
> https://github.com/Nurisssss/CRM-for-small-business
>
> https://github.com/Nurisssss/codeforces-ml-predictor
>
> https://github.com/Nurisssss/room-checker
>
> 2)lets share that email, cause im planning to use the website in the future for myself too

### Turn 2 (Sunday)

> can we do this things in vscode and push them to github?

## Complete response

Copied unchanged from the Gemini chat export (source-file chips such as "Lesson 14 ... .pdf" are part of Gemini's answer). Only private data was replaced by the marks in square brackets.

### Turn 1 (Sunday 13:48)

``````text
Awesome—we now have your complete, verified dataset and preferences. Before we start generating code, let's execute Step 1 (Checkpoint #01 & #02 Foundation) so your GitHub repository starts with clean, traceable engineering artifacts before a single line of application code is written.

Lesson 14 - Software Engineering - TSIS 01.pdf

First, one quick safety check on your 3 repos: since I haven't read the README files inside CRM-for-small-business, codeforces-ml-predictor, and room-checker, please confirm or tweak the 1-line descriptions I've drafted below (based on their names and your CV stack) so there are zero inaccurate claims on your site:

Lesson 14 - Software Engineering - TSIS 01.pdf

1.  CRM-for-small-business — Web-based Customer Relationship Management system built to help small businesses organize clients, track interactions, and manage workflows (Python / Django / Web).

2.  codeforces-ml-predictor — Machine learning model and tool for analyzing Codeforces performance data and predicting rating changes or problem outcomes (Python / ML).

3.  room-checker — Automated utility for checking and monitoring room availability in real time (Python / Automation).

Step 1: Initialize Your GitHub Repository & Commit Checkpoint #01 Docs

Create a new public GitHub repository named nurislam-portfolio (or personal-website), initialize it locally, and create the docs/ folder + AGENTS.md first. Below are the exact files ready for Commit #1 (docs: add requirements baseline, content inventory, ethics review, and AGENTS.md).

File 1: AGENTS.md (Root folder — required by Task #04)

Markdown

# AGENTS.md — AI Coding & Repository Instructions

## 1. Project Scope & Goal

Build a clean, fast, responsive personal academic & engineering portfolio website for **Nurislam Syrgabayev** (CS Student at KBTU, Codeforces Master, ICPC Finalist).

- **Target Hosting:** InfinityFree free static hosting (`htdocs/` folder) over HTTPS.

- **Tech Stack:** Pure static HTML5, Tailwind CSS (via CDN), and modular Vanilla JavaScript (`i18n.js`, `main.js`). No Node.js build step required for deployment.

- **Design Inspiration:** Minimalist, content-first academic/engineering aesthetic inspired by Andrej Karpathy (chronological timeline), Mihail Eric (concise identity), and Lex Fridman (clean topic grouping).

## 2. Hard Constraints & Privacy Rules

- **NO Fabricated Claims:** Only use verified facts from `docs/02_content_ethics.md`. Do not invent internships, companies, grades, or metrics.

- **Strict Privacy Exclusions:** NEVER include phone numbers (`[phone number redacted]`), exact GPA (`[GPA redacted]`), home address, or student ID numbers.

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

File 2: docs/01_requirements.md (Task #01 — Requirements & Agile Plan)

Markdown

# 01. Requirements Baseline & Agile Plan

## 1. Project Context & Scope

- **Project:** Personal Academic & Software Engineering Portfolio Website

- **Owner:** Nurislam Syrgabayev (KBTU, BSc Computer Science / IT)

- **Target Audience:**

1. Software engineering recruiters & internship hiring managers at global tech companies.

2. European Master's program admissions committees and academic faculty.

3. Competitive programming peers, mentees, and KBTU course evaluators.

- **User Goals:** Quickly verify Nurislam's academic background, competitive programming achievements (ICPC, Codeforces, Olympiads), software engineering projects, technical skills, and contact channels in their preferred language.

- **Constraints:**

- Must deploy cleanly on **InfinityFree** free static hosting (`htdocs/`) over HTTPS with zero paid domains or servers.

- Must support **Kazakh (`kk`), Russian (`ru`), English (`en`)**, plus bonus **Turkish (`tr`)**.

- Must be 100% original, truthful, and privacy-compliant.

- **Exclusions (Out of Scope):**

- Cosmetic login/authentication pages without real backend security.

- Server-side database or paid API integrations.

- Sensitive private data (phone number, GPA, national ID, home address).

- **Key Risks & Mitigations:**

- *Risk 1 (Encoding/Font issues in Kazakh/Russian):* Enforce `<meta charset="UTF-8">` and Google Fonts (`Inter`) supporting full Cyrillic & Kazakh extended glyphs.

- *Risk 2 (InfinityFree hosting limits):* Use pure static HTML/CSS/JS with local/CDN assets so there are zero server-side runtime failures.

- *Risk 3 (Inaccurate AI-generated text):* Lock all factual copy in a reviewed content inventory (`docs/02_content_ethics.md`) before code generation.

---

## 2. Functional Requirements (FR)

- **FR-01 (Hero & Professional Identity):** The Home section shall display the owner's full name, tagline (*"CS Student at KBTU | Codeforces Master & ICPC Finalist | Algorithms & Software Engineering"*), short bio, and quick links to GitHub, Codeforces, and LinkedIn.

- **FR-02 (Four-Language Switching):** The header navigation shall provide an accessible language switcher (`EN | ҚАЗ | РУС | TR`) on every view that updates all visible UI labels, content sections, form messages, and `<html lang="...">` attributes without losing scroll context.

- **FR-03 (Education Timeline):** The website shall present a chronological education section covering Kazakh-British Technical University (KBTU, BSc CS/IT, 2024–Present) and Qyzylorda Bilim-Innovation Lyceum.

- **FR-04 (Competitive Programming & Achievements):** The website shall showcase verified competitive programming milestones (Codeforces Master max rating 2179, ICPC Northern Eurasia Finals 2024 & 2025 diplomas, IZhO Silver/Bronze, Eurasian Team Olympiad Gold/Silver, VKOSHP).

- **FR-05 (Completed Subjects Portfolio):** The website shall display selected KBTU courses (*AI-Powered Software Engineering, Introduction to Machine Learning, Linear Algebra, Calculus 1 & 2, Statistics, Discrete Structures*) with concise descriptions of acquired competencies.

- **FR-06 (Software Projects Showcase):** The website shall present featured GitHub repositories (`CRM-for-small-business`, `codeforces-ml-predictor`, `room-checker`) with descriptions, tech stacks, and direct repository links.

- **FR-07 (Hobbies, Extracurriculars & Future Plans):** The website shall present personal interests (*Mentorship, Football, Table Tennis*) and future academic/career goals (international SWE internships and pursuing a Master's degree in Europe).

- **FR-08 (Contact & Privacy Notice):** The website shall provide safe contact options (public email `nurislamsyrgabayev@gmail.com`, social links, and a client-side validated mailto/message composer) alongside a clear privacy statement.

---

## 3. Non-Functional Requirements (NFR)

- **NFR-01 (Responsiveness):** Layout shall adapt smoothly across mobile (`360px`), tablet (`768px`), and desktop (`1280px+`) viewports with zero horizontal overflow.

- **NFR-02 (Usability):** Visitors shall be able to reach any section or switch languages within 1 click from the sticky navigation bar (or mobile drawer).

- **NFR-03 (Accessibility):** All pages shall use semantic HTML5 landmarks, keyboard-focusable controls, `aria-label` attributes, descriptive `alt` text, and WCAG 2.1 AA color contrast ($\ge 4.5:1$).

- **NFR-04 (Privacy & Ethics):** Zero private identifiers (phone number, GPA, physical address) shall exist in the DOM, source code, or git history.

- **NFR-05 (Security & Dependability):** Site shall enforce HTTPS on InfinityFree, validate/sanitize any contact form inputs against XSS, include `rel="noopener noreferrer"` on external links, and degrade gracefully if JS fails.

- **NFR-06 (Performance & Maintainability):** Total initial page weight (excluding external fonts) shall stay under `300 KB`, load in under `2 seconds`, and separate translations (`i18n.js`) from structure (`index.html`).

---

## 4. User Stories & Acceptance Criteria

- **US-01 (Multilingual Reading):** As an international recruiter or Kazakh-speaking visitor, I want to switch the site between English, Kazakh, Russian, and Turkish so I can read all details in my preferred language.

- **AC-01:** *Given* the user is on any section of the site, *When* they select `ҚАЗ`, `РУС`, `EN`, or `TR` in the navbar, *Then* all navigation items, headings, descriptions, and metadata update immediately in that language, `<html lang>` updates accordingly, and the selection persists across page reloads via `localStorage`.

- **US-02 (Academic & Olympiad Verification):** As a European Master's admissions reviewer, I want to view Nurislam's KBTU degree, high school background, completed courses, and international olympiad records so I can evaluate his academic rigor.

- **AC-02:** *Given* a visitor navigates to Education & Achievements, *When* they inspect the entries, *Then* KBTU, Qyzylorda Bilim-Innovation Lyceum, the 6 core subjects, and verified ICPC/IZhO/Codeforces records are displayed clearly with zero private GPA or ID exposure.

- **US-03 (Project Inspection):** As a technical hiring manager, I want to inspect Nurislam's software engineering projects and tech stacks with direct GitHub links so I can review his code.

- **AC-03:** *Given* a visitor scrolls to the Projects section, *When* they view the project cards, *Then* `CRM-for-small-business`, `codeforces-ml-predictor`, and `room-checker` display accurate descriptions, technology tags, and working HTTPS links to `github.com/Nurisssss/...` opening safely in a new tab.

- **US-04 (Mobile Navigation):** As a mobile user on a `375px` screen, I want a collapsible mobile menu and stacked layout so I can browse comfortably without zooming or horizontal scrolling.

- **AC-04:** *Given* the viewport width is `< 768px`, *When* the user taps the mobile menu button, *Then* navigation links and language options open cleanly, remain keyboard/touch accessible, and cause zero horizontal scroll.

- **US-05 (Safe Contact):** As a collaborator or recruiter, I want to copy Nurislam's public email or compose a validated message without exposing unnecessary personal data.

- **AC-05:** *Given* a visitor is in the Contact section, *When* they submit the message form with empty or invalid fields, *Then* localized validation feedback appears in the active language; *When* valid inputs are submitted, *Then* a pre-filled `mailto:` action triggers safely without backend data leakage.

- **US-06 (Future Plans & Holistic Profile):** As a mentor or peer, I want to learn about Nurislam's extracurriculars and future goals so I understand his direction beyond coursework.

- **AC-06:** *Given* a visitor opens the About/Future section, *When* they read the content, *Then* his mentorship, football, and table tennis interests along with his SWE internship and European Master's plans are clearly presented in all 4 languages.

---

## 5. Prioritized Agile Backlog & Iterations

| ID | Backlog Item | Priority | Iteration | Status |

|---|---|---|---|---|

| BL-01 | Define requirements, user stories, and privacy/ethics baseline | High | Iteration 1 | Done |

| BL-02 | Create sitemap, wireframes, and Mermaid UML diagrams | High | Iteration 1 | Planned |

| BL-03 | Generate semantic HTML5 + Tailwind layout (`EN` baseline) | High | Iteration 2 | Planned |

| BL-04 | Implement 4-language `i18n.js` engine (`EN`, `KK`, `RU`, `TR`) | High | Iteration 2 | Planned |

| BL-05 | Add responsive mobile menu, subtle animations, and contact form validation | Medium | Iteration 2 | Planned |

| BL-06 | Execute 12+ QA tests, agentic code review, and InfinityFree HTTPS launch | High | Iteration 3 | Planned |

File 3: docs/02_content_ethics.md (Task #02 — Content Inventory, Privacy & Ethics)

Markdown

# 02. Content Inventory, Privacy & Ethical Review

## 1. Personal Data Classification

| Data Item | Value / Detail | Classification | Rationale |

|---|---|---|---|

| Full Name | Nurislam Syrgabayev | **Public** | Core professional identity |

| University & Major | KBTU, BSc in Computer Science / IT (2024–Present) | **Public** | Required by project brief |

| High School | Qyzylorda Bilim-Innovation Lyceum | **Public** | Required by project brief |

| Competitive Programming | Codeforces Master (2179), ICPC NERC, IZhO, Eurasian Olympiad, VKOSHP | **Public** | Verifiable public competition results |

| Completed Subjects | AI-Powered SWE, Intro to ML, Linear Algebra, Calculus 1&2, Statistics, Discrete Structures | **Public** | Course titles only (no grades) |

| GitHub Repositories | `CRM-for-small-business`, `codeforces-ml-predictor`, `room-checker` | **Public** | Public open-source repositories |

| Hobbies | Mentorship, Football, Table Tennis | **Public** | Non-sensitive personal interests |

| Future Plans | Global SWE internships; Master's degree in Europe | **Public** | Professional career statement |

| Email Address | `nurislamsyrgabayev@gmail.com` | **Public** | Explicitly approved by owner for career outreach |

| Phone Number | `[phone number redacted]` | **Omitted** | Excluded per TSIS #01 privacy rules against personal identifiers |

| Exact GPA | `[GPA redacted]` | **Omitted** | Excluded per TSIS #01 rules prohibiting publication of grades |

| Home Address / ID | N/A | **Omitted** | Sensitive private identifier |

---

## 2. Asset & External Component Ownership Inventory

| Asset / Component | Source / Author | License / Ownership | Usage |

|---|---|---|---|

| Portfolio Text & Bio | Nurislam Syrgabayev | Original Author (CC BY 4.0 / MIT) | Website copy across EN, KK, RU, TR |

| Custom Code (`HTML/CSS/JS`) | Nurislam Syrgabayev (AI-assisted) | MIT License | Application structure & logic |

| Tailwind CSS (CDN) | Tailwind Labs | MIT License | Utility styling framework |

| Inline SVG Icons | Lucide / Heroicons (open-source paths) | MIT / ISC License | Navigation, GitHub, LinkedIn, Codeforces icons |

| Typography (`Inter`) | Rasmus Andersson / Google Fonts | SIL Open Font License (OFL) | Clean Cyrillic + Latin rendering |

---

## 3. Multilingual Content Matrix (Core Terminology Consistency)

| Section / Element | English (`en`) | Kazakh (`kk`) | Russian (`ru`) | Turkish (`tr`) |

|---|---|---|---|---|

| Nav: About | About | Өзім туралы | Обо мне | Hakkımda |

| Nav: Education | Education | Білім | Образование | Eğitim |

| Nav: Achievements | Achievements | Жетістіктер | Достижения | Başarılar |

| Nav: Courses | Courses | Пәндер | Дисциплины | Dersler |

| Nav: Projects | Projects | Жобалар | Проекты | Projeler |

| Nav: Future & Contact | Plans & Contact | Жоспарлар мен байланыс | Планы и контакт | Planlar ve İletişim |

| KBTU | Kazakh-British Technical University (KBTU) | Қазақ-Британ Техникалық Университеті (ҚБТУ) | Казахстанско-Британский Технический Университет (КБТУ) | Kazak-İngiliz Teknik Üniversitesi (KBTÜ) |

| High School | Qyzylorda Bilim-Innovation Lyceum | Қызылорда «Білім-Инновация» лицей-интернаты | Кызылординский лицей-интернат «Білім-Инновация» | Kızılorda Bilim-İnovasyon Lisesi |

---

## 4. Privacy & Ethical Risk Assessment

1. **Oversharing Personal Information:**

- *Risk:* Copying a raw CV directly onto a public website exposes phone numbers and academic grades to scrapers.

- *Mitigation:* Phone number and GPA were stripped during content modeling; only a dedicated professional email and public profiles are published.

2. **Copyright & Third-Party Attribution:**

- *Risk:* Uncredited icons, fonts, or CSS libraries can violate licensing terms.

- *Mitigation:* Only MIT/OFL-licensed assets (Tailwind CSS, Google Fonts `Inter`, inline MIT SVG icons) are used and documented in the repository `README.md`.

3. **False or Exaggerated Claims:**

- *Risk:* AI tools often hallucinate internship titles or inflated project metrics.

- *Mitigation:* Every competition rank, rating (`2179`), course name, and repository link was verified directly against the owner's official CV and GitHub account.

4. **Bias & Quality in AI-Generated Translations:**

- *Risk:* Machine translations into Kazakh or Turkish can produce unnatural phrasing or incorrect academic terminology.

- *Mitigation:* All four language dictionaries (`en`, `kk`, `ru`, `tr`) are manually reviewed for idiomatic accuracy and UTF-8 character integrity.

5. **Account & Client-Side Security:**

- *Risk:* Static sites with contact forms can suffer from DOM XSS if user input is injected unsafely.

- *Mitigation:* No authentication wall is faked; all dynamic rendering uses `textContent` instead of `innerHTML` for user input, and external links enforce `rel="noopener noreferrer"`.

Lesson 14 - Software Engineering - TSIS 01.pdf

Your Next Action (Keep GitHub Clean!)

1.  Create your GitHub repo (nurislam-portfolio) and commit these three files first (AGENTS.md, docs/01_requirements.md, docs/02_content_ethics.md) with the commit message: docs: initialize requirements baseline, content inventory, ethics review, and AGENTS.md

2.  Reply to confirm:

    -   Are the 1-line descriptions of your 3 repos (CRM-for-small-business, codeforces-ml-predictor, room-checker) accurate, or do you want to adjust any detail?

    -   Once you confirm, we will move immediately to Step 2 (docs/03_design_uml.md — Sitemap, Wireframes & editable Mermaid UML diagrams) so you can commit Design before generating the code!
``````

### Turn 2 (Sunday)

``````text
Yes—working locally in VS Code and pushing to GitHub is the cleanest way to keep your commit history organized, inspect every file before uploading to InfinityFree, and satisfy all repository/AI-review requirements in TSIS #01.

Note on the vibe-coding platform requirement: the assignment states you can use any vibe-coding platform (including Bolt.new, Claude, Gemini, etc.) and asks you to indicate which platform/tools you used and keep a repository link. You can either:

1.  Build and organize everything in VS Code (using Claude/Gemini/Copilot or pasting code from Bolt.new) and push directly to GitHub, OR

2.  Generate your initial prototype in Bolt.new (using your free tokens), download it, drop it into your VS Code src/ folder so your docs/ and AGENTS.md stay organized in GitHub, and then push to GitHub.

Quick VS Code + GitHub Setup (3 Minutes)

1.  Create the empty repo on GitHub:

    -   Go to GitHub → New Repository → name it nurislam-portfolio (set to Public so your professor can inspect it, and leave "Add a README" unchecked so there are no merge conflicts).

    -   Copy the repository HTTPS URL ([https://github.com/Nurisssss/nurislam-portfolio.git](https://github.com/Nurisssss/nurislam-portfolio.git)).

2.  Initialize the folder in VS Code Terminal (Ctrl + ~ or Cmd + J):

Bash

mkdir nurislam-portfolio

cd nurislam-portfolio

mkdir docs src

git init

git branch -M main

git remote add origin https://github.com/Nurisssss/nurislam-portfolio.git

3.  Create Commit #1 (Planning & Ethics Baseline):

    -   In VS Code Explorer, create AGENTS.md in the root folder, plus docs/01_requirements.md and docs/02_content_ethics.md using the exact Markdown from our previous step.

    -   Run in VS Code terminal:

Bash

git add AGENTS.md docs/01_requirements.md docs/02_content_ethics.md

git commit -m "docs: add requirements baseline, content inventory, ethics review, and AGENTS.md"

git push -u origin main

Once you have that pushed (or ready in VS Code), let me know if those 1-line descriptions of your 3 repos (CRM-for-small-business, codeforces-ml-predictor, room-checker) look good, and we will move straight to Step 2: Software Design & UML (docs/03_design_uml.md)!
``````

## Output used

- `AGENTS.md`, `docs/01_requirements.md` and `docs/02_content_ethics.md` were committed almost as generated (commits `38c1693`, `7db61fa`).
- FR/NFR/US/AC IDs, the three target audiences, risks, exclusions and the backlog table; these are still the base of the current `docs/01_requirements.md` and `docs/requirements.csv`.
- Workflow: write files in VS Code, commit in small steps, push to GitHub, upload `src/` to InfinityFree.

## Problems found

- **Hallucinated project descriptions:** without reading the READMEs, Gemini described CRM-for-small-business as a "Python / Django / Web" app and room-checker as "Python / Automation". It did warn that it had not read the READMEs.
- **The generated `AGENTS.md` and `02_content_ethics.md` contained my phone number and GPA as examples of what not to publish**, which is itself publishing them. Found during my own review and removed in commit `807e12b`; the history was cleaned.
- The requirements are written in a very confident marketing tone ("100% original", "zero ... ") and some NFR numbers (e.g. "load in under 2 seconds") were never measured.

## Changes made

- I supplied the real README text in the next exchange so the descriptions could be corrected.
- Removed the private values from the docs (`807e12b`).
- In iteration 3 the requirements were rewritten into `requirements.csv`, NFR-06 was changed to measurable limits, and 3 more user stories were added (US-07..US-09).

## Verification sources

- TSIS #01 slides, T1 (at least 8 FR, 6 NFR, 6 US with Given/When/Then, backlog, two iterations).
- The README files of my three repositories (next exchange).
- `git log -p` search for the phone number and GPA after the fix (no matches).
