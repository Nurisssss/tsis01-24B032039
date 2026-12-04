# Supervision checkpoints

**No teacher supervision checkpoint meeting took place during this project.** I did not present the requirements, design, prototype, quality evidence or launch to the teacher before the submission. Nothing below is a teacher's feedback; to keep the record honest, each section states what the checkpoint asks for, what existed at that point, and what I used instead of teacher feedback (self-review against the slides and the submission guide, and AI reviews, which are not a substitute for supervision).

## 01 Requirements

- **Checkpoint asks for:** scope, public/private content, stories, criteria and backlog.
- **Held with teacher:** no.
- **State at that time (28–29 Nov 2026):** `AGENTS.md`, `01_requirements.md` (8 FR, 6 NFR, 6 user stories) and `02_content_ethics.md` committed (`38c1693`, `7db61fa`).
- **Instead:** self-check against the T1/T2 slides.
- **What changed afterwards:** my own review found that the generated docs contained my phone number and GPA as "examples of what not to publish"; they were removed (`807e12b`). In iteration 3 the requirements were moved into `requirements.csv` and three user stories were added.

## 02 Design

- **Checkpoint asks for:** sitemap, wireframes, UML, architecture and multilingual plan.
- **Held with teacher:** no.
- **State at that time (29 Nov 2026):** `03_design_uml.md` with sitemap, ASCII wireframes, Mermaid sequence and component diagrams (`cd203ad`, `3fbc253`).
- **Instead:** checked that GitHub renders the Mermaid diagrams; compared with the T3 slide.
- **What changed afterwards:** sections renamed to the eight required `data-section` names; diagrams moved to `docs/diagrams/` as `.mmd` files; use-case diagram and two more design decisions added.

## 03 Prototype

- **Checkpoint asks for:** first deployed or local version, repository structure and identified risks.
- **Held with teacher:** no.
- **State at that time (29 Nov 2026):** first version of `src/` (`f176d99`) deployed to `https://nurislam.free.nf`.
- **Instead:** Gemini's review (ai/exchange-07) and later the check against the submission guide (ai/exchange-09).
- **What changed afterwards:** grader markers, privacy section, repository restructured to the template (iteration 3).

## 04 Quality

- **Checkpoint asks for:** traceability, executed tests, defects, agentic review and corrections.
- **Held with teacher:** no.
- **State at that time (4 Dec 2026):** automated test suite (33 checks), `tests.csv` with 31 tests, `05_ai_review.md` with 15 findings.
- **Instead:** Claude Code agentic review (ai/exchange-10, ai/exchange-11) and manual testing by one other person (see `04_testing.md`).
- **What changed afterwards:** see the defects log in `04_testing.md` (D-1 … D-8).

## 05 Launch

- **Checkpoint asks for:** public URL, final evidence, reflection and short demonstration.
- **Held with teacher:** no.
- **State:** release `v1.0`, evidence in `06_deployment.md`, reflection in `07_reflection.md`.
- **Instead:** none; the demonstration will happen if the teacher asks for it after submission.

## Lesson learned

The checkpoints exist to catch problems early. The biggest problem of this project (the site and repository did not follow the submission guide's markers and file structure) was only found on 30 November when I read the guide myself; a requirements or prototype checkpoint would have found it on the first day. Next time I will book the checkpoints at the start of each iteration.
