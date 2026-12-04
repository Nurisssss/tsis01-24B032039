# Supervision checkpoints

**How this file was filled.** No individual checkpoint meeting with the teacher took place. On 4 December 2026 I asked the teacher in MS Teams what to write here, and the answer was: *"Yes, you should fill this with ideas, architectural solutions, and thoughts that, in your view, are best suited to your particular situation."* So each checkpoint below is a **self-review**: what the checkpoint asks for, the state of the work at that time, the ideas and architectural decisions I settled on, and what changed afterwards. No teacher feedback is invented.

## 01 Requirements

- **Checkpoint asks for:** scope, public/private content, stories, criteria and backlog.
- **State (28–29 Nov 2026):** `AGENTS.md`, requirements (8 FR, 6 NFR, 6 user stories), content inventory (`38c1693`, `7db61fa`).
- **Ideas and decisions:**
  - *Audience first.* The site serves three readers (recruiters, Master's admissions, CP peers) who need the same facts in different languages, so **FR-02 (language switching) is the core requirement** and every other FR is content.
  - *Privacy by classification, not by memory.* Every personal detail is classified public / private / omitted before any text is generated; the CV stays outside the repository because it contains the phone number and GPA.
  - *Truth over polish.* Facts come only from the CV, my answers and the real READMEs; the AI writes wording, not facts.
  - *No login.* There is nothing private to protect, so authentication would only add risk (and a cosmetic login earns nothing).
- **What changed afterwards:** the generated docs contained my phone number and GPA as "examples of what not to publish", so they were removed (`807e12b`); in iteration 3 the requirements moved into `requirements.csv` with 3 more user stories (mobile menu, keyboard, privacy statement).

## 02 Design

- **Checkpoint asks for:** sitemap, wireframes, UML, architecture and multilingual plan.
- **State (29 Nov 2026):** `03_design_uml.md` with sitemap, ASCII wireframes, Mermaid sequence and component diagrams (`cd203ad`, `3fbc253`).
- **Architectural solutions:**
  - *Static single page on free hosting.* InfinityFree serves files reliably but anything dynamic is a liability, so the whole site is HTML + CSS + JS with no build step (D-01, D-02).
  - *One structure, four dictionaries.* Text lives only in `i18n.js` and is bound by `data-i18n` keys, so the layout cannot drift between languages and a test can prove that every key exists in every language (D-03).
  - *Language switch always visible*, also on phones, because changing language is the main task (D-05).
  - *Contact without a backend.* A `mailto:` composer keeps visitors' data away from third parties and avoids API keys in public code (D-04).
- **What changed afterwards:** sections were renamed to the eight `data-section` names required by the guide, diagrams moved to `docs/diagrams/*.mmd`, a use-case diagram was added; in the final iteration the visual design was reworked (D-06, D-07).

## 03 Prototype

- **Checkpoint asks for:** first deployed or local version, repository structure and identified risks.
- **State (29 Nov 2026):** first `src/` (`f176d99`) live at `https://nurislam.free.nf`.
- **Thoughts and risks I identified:**
  - The prototype worked, but nothing proved it: Gemini had written a test table with "PASS" results that were never executed. Risk: false evidence. Decision: only executed tests count.
  - The grader checks markers (`data-testid`, `data-section`) that the prototype did not have. Risk: a working site failing the automated check. Decision: the markers are part of the contract in `AGENTS.md`.
  - InfinityFree had already failed once (DNS error at sign-up). Decision: GitHub is the source of truth and the host can be re-created from `src/` at any time.
- **What changed afterwards:** markers, privacy section and template structure added in iteration 3.

## 04 Quality

- **Checkpoint asks for:** traceability, executed tests, defects, agentic review and corrections.
- **State (4 Dec 2026):** `tests/site-check.mjs` (34 automated checks), `tests.csv`, `05_ai_review.md`, one manual peer test.
- **Ideas and decisions:**
  - *Test the risky part with real data.* The mailto "fix" accepted in iteration 2 broke for Kazakh/Russian text; only a test with real Cyrillic input showed it. Every multilingual feature is now tested in all languages.
  - *Make the test compare languages automatically*: any tagged string still identical to English after switching is a failure. This found an untranslated Russian title.
  - *Review the AI's review.* Each agent suggestion is accepted, corrected or rejected with evidence; suggestions an agent narrated about itself are not counted.
  - *A human tester finds what automation cannot*: the peer test exposed a browser-cache problem that no local test could show, which led to versioned script URLs (`?v=`).
- **What changed afterwards:** defects D-1 … D-9 fixed and re-tested (`04_testing.md`).

## 05 Launch

- **Checkpoint asks for:** public URL, final evidence, reflection and short demonstration.
- **State:** release `v1.0`, evidence in `06_deployment.md`, reflection in `07_reflection.md`.
- **Thoughts:**
  - A launch is a release, not an upload: the repository is tagged, the hosted files are identical to `src/` at that tag, and the cache version in `index.html` changes with every release so returning visitors get the new files.
  - The redesign happened before the tag, so the screenshots and hosted checks in `06_deployment.md` must be of the final design.
  - For the demonstration I will show: switching ҚАЗ / РУС / EN on the live site, the mobile menu, the contact form's validation, `i18n.js` and `buildMailtoUrl()`, the automated test run, and the review table.

## Lesson learned

The checkpoints exist to catch problems early. The biggest problem of this project (missing grader markers and the wrong file structure) was found only when I read the submission guide on 30 November; an early requirements or prototype review would have found it on the first day. Next time I will hold these reviews at the start of each iteration, with the teacher where possible and as a written self-review otherwise.
