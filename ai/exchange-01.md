---
id: 1
date: 2026-11-28
tool: Gemini (gemini.google.com web chat, shared at https://share.gemini.google/FAaBZHsKllra)
model: Hydrogen (model name shown in the Gemini app)
stage: planning
---

## Prompt summary

First prompt of the project (this is also the **exact initial prompt** saved in `docs/evidence/initial-prompt.md`). I attached the TSIS #01 lesson slides (Lesson 14 PDF) and asked Gemini not to start coding yet: first get an overview, plan the work step by step so the GitHub history stays organized, and ask me for the personal information it needs.

## Exact prompt

Copied from the Gemini chat export. Redactions are marked in square brackets.

> we have full permission to use ai, help me complete this task, first lets not start, but get an idea and only after that lets start implementation step by step, so that github will be organized. Ask me some personal information you need and i will share it(lets do this first)

Attachment: `Lesson 14 - Software Engineering - TSIS 01.pdf` (course slides).

## Complete response

Copied unchanged from the Gemini chat export (source-file chips such as "Lesson 14 ... .pdf" are part of Gemini's answer). Only private data was replaced by the marks in square brackets.

``````text
This is a solid approach. Looking at your TSIS #01 guidelines, the core objective isn't just building a website—it's documenting a traceable engineering workflow from requirements to launch (plus an AI prompt log, UML diagrams, and a 3-language deployment on InfinityFree) before the December 6, 2026 deadline.

Lesson 14 - Software Engineering - TSIS 01.pdf

To keep your GitHub repository clean and trace every requirement back to real, accurate data (without fabricating anything, which is penalized), let's start by gathering your content and preferences.

Lesson 14 - Software Engineering - TSIS 01.pdf

1. Personal & Academic Details (Public Content Only)

Reminder: Do not share private identifiers, home addresses, phone numbers, or actual grades.

Lesson 14 - Software Engineering - TSIS 01.pdf

-   Name & Tagline: How would you like your name displayed, and what is your short one-line identity (e.g., "Software Engineering Student at KBTU | Backend & AI Enthusiast")?

-   Education: What is your exact major and current year/status at KBTU, and which high school did you graduate from?

-   Completed Subjects / Learning Portfolio: Which 3–5 completed university courses or key technical topics would you like to highlight, along with a brief note on what you learned?

-   Projects & Skills: What are your main programming languages/tools, and do you have 1–3 projects (with safe-to-publish GitHub links or descriptions) to showcase?

-   Achievements, Hobbies & Extracurriculars: Any olympiads, hackathons, student clubs, sports, or personal interests you want included?

-   Future Plans: What are your short- or long-term study/career goals (e.g., internships, research areas, master's degree, target roles)?

-   Safe Contact Links: Which public links do you want to expose (e.g., GitHub, LinkedIn, Telegram handle, or a public email)?

Lesson 14 - Software Engineering - TSIS 01.pdf

2. Technical & Design Preferences

-   Languages: The site must support Kazakh, Russian, and English. Do you want to include any bonus fourth language (e.g., Turkish, Japanese, Chinese), or stick to the core three?

-   Visual Vibe: The slides reference minimalist, content-first sites like Andrej Karpathy (chronological timeline), Mihail Eric (concise identity + projects), and Lex Fridman (clean topic grouping). Which style appeals to you most, and do you prefer a static HTML/CSS/JS setup (fastest and easiest to host on InfinityFree) or a lightweight framework/PHP backend?

-   Tools You Plan to Use: Which vibe-coding platform or AI assistant (e.g., Bolt.new, Cursor, v0, Claude, ChatGPT, Gemini) and GitHub setup will you be using so we can tailor AGENTS.md and your prompt logs accordingly?

Lesson 14 - Software Engineering - TSIS 01.pdf

Once you share these details, we will lock in Task #01 & #02 (Requirements, Backlog, Content Inventory & Ethics) first, set up your GitHub folder structure, and move step-by-step from there.

Lesson 14 - Software Engineering - TSIS 01.pdf
``````

## Output used

- The list of content to collect (name, tagline, education, subjects, projects, achievements, hobbies, plans, safe contact links) became the skeleton of the content inventory (`docs/02_content_privacy.md`) and of FR-01..FR-08.
- The reminder not to publish private identifiers, address, phone number or grades became NFR-04 and the "omitted" classification.
- The idea of finishing requirements and content (Tasks 1–2) before any code became iteration 1 of the backlog.

## Problems found

- The answer is generic: it repeats the slide text and proposes a fixed order but no concrete repository structure yet.
- It suggested "Telegram handle" as a possible contact link; publishing a messenger account was not needed and was not used.

## Changes made

- Nothing was taken over verbatim. I answered the questions in the next exchange and decided to work with Gemini as the coding assistant and VS Code + GitHub as the repository.

## Verification sources

- TSIS #01 lesson slides: "Project brief and boundaries" (privacy rules) and "Eight assessed tasks".
- My own decision about which details I am comfortable publishing.
