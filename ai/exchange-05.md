---
id: 5
date: 2026-11-29
tool: Gemini (gemini.google.com web chat, shared at https://share.gemini.google/FAaBZHsKllra)
model: Hydrogen (model name shown in the Gemini app)
stage: implementation
---

## Prompt summary

Vibe-coded implementation. After requirements, content and design were committed, I asked Gemini to go to the implementation step. It generated the complete first version of the website: `src/index.html`, `src/css/custom.css`, `src/js/i18n.js` (en, kk, ru, tr) and `src/js/main.js`. This is the **first usable output** saved in `docs/evidence/first-output.md`.

## Exact prompt

Copied from the Gemini chat export. The short prompt relied on the context of the earlier exchanges (AGENTS.md, requirements, content inventory and design were already in the chat).

> ok, lets go to step 4

## Complete response

Copied unchanged from the Gemini chat export (source-file chips such as "Lesson 14 ... .pdf" are part of Gemini's answer). Only private data was replaced by the marks in square brackets.

``````text
Let's move into Task #04: Vibe-Coded Implementation (building your complete, 4-language static portfolio inside src/) while also capturing the AI Workflow & Prompt Log required for Task #04 and Task #07.

Before creating the files, note two small URLs in src/index.html you should verify/adjust once pasted:

-   Codeforces handle: [https://codeforces.com/profile/](https://codeforces.com/profile/)... (I used a clean placeholder [https://codeforces.com/](https://codeforces.com/)—swap in your exact handle URL).

-   LinkedIn URL: [https://www.linkedin.com/](https://www.linkedin.com/) (swap in your exact LinkedIn profile URL).

Create the following folder structure inside your VS Code project (src/), and save each file below as a single complete block:

Plaintext

src/

├── index.html

├── css/

│ └── custom.css

└── js/

├── i18n.js

└── main.js

File 1: src/index.html

HTML

<!DOCTYPE html>

<html lang="en" class="scroll-smooth">

<head>

<meta charset="UTF-8" />

<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<title>Nurislam Syrgabayev — CS Student at KBTU &amp; Codeforces Master</title>

<meta

name="description"

content="Personal academic and software engineering portfolio of Nurislam Syrgabayev — Computer Science student at KBTU, Codeforces Master (2179), and ICPC Finalist."

/>

<link rel="preconnect" href="https://fonts.googleapis.com" />

<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

<link

href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"

rel="stylesheet"

/>

<script src="https://cdn.tailwindcss.com"></script>

<script>

tailwind.config = {

theme: {

extend: {

fontFamily: {

sans: ['Inter', 'system-ui', 'sans-serif'],

mono: ['JetBrains Mono', 'monospace'],

},

},

},

};

</script>

<link rel="stylesheet" href="css/custom.css" />

</head>

<body class="bg-slate-50 text-slate-800 antialiased selection:bg-indigo-100 selection:text-indigo-900">

<!-- Skip to main content for keyboard accessibility -->

<a

href="#main-content"

class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"

data-i18n="a11y.skip"

>

Skip to main content

</a>

<!-- Sticky Navigation -->

<header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">

<div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">

<a

href="#top"

class="font-mono text-base font-semibold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors"

>

NS<span class="text-indigo-600">.</span>

</a>

<!-- Desktop Navigation -->

<nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">

<a href="#about" class="hover:text-slate-950 transition-colors" data-i18n="nav.about">About</a>

<a href="#education" class="hover:text-slate-950 transition-colors" data-i18n="nav.education">Education</a>

<a href="#achievements" class="hover:text-slate-950 transition-colors" data-i18n="nav.achievements">Achievements</a>

<a href="#courses" class="hover:text-slate-950 transition-colors" data-i18n="nav.courses">Courses</a>

<a href="#projects" class="hover:text-slate-950 transition-colors" data-i18n="nav.projects">Projects</a>

<a href="#contact" class="hover:text-slate-950 transition-colors" data-i18n="nav.contact">Contact</a>

</nav>

<!-- Language Switcher + Mobile Toggle -->

<div class="flex items-center gap-2">

<div

role="group"

aria-label="Language selector"

class="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs font-medium"

>

<button type="button" data-lang-btn="en" class="lang-btn rounded-md px-2 py-1 transition-all">EN</button>

<button type="button" data-lang-btn="kk" class="lang-btn rounded-md px-2 py-1 transition-all">ҚАЗ</button>

<button type="button" data-lang-btn="ru" class="lang-btn rounded-md px-2 py-1 transition-all">РУС</button>

<button type="button" data-lang-btn="tr" class="lang-btn rounded-md px-2 py-1 transition-all">TR</button>

</div>

<button

id="mobile-menu-btn"

type="button"

aria-expanded="false"

aria-controls="mobile-menu"

aria-label="Toggle navigation menu"

class="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"

>

<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">

<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />

</svg>

</button>

</div>

</div>

<!-- Mobile Navigation Drawer -->

<nav

id="mobile-menu"

aria-label="Mobile Navigation"

class="hidden border-t border-slate-200 bg-white px-4 py-3 md:hidden"

>

<div class="flex flex-col space-y-2.5 text-sm font-medium text-slate-700">

<a href="#about" class="mobile-nav-link rounded-md px-2 py-1.5 hover:bg-slate-100" data-i18n="nav.about">About</a>

<a href="#education" class="mobile-nav-link rounded-md px-2 py-1.5 hover:bg-slate-100" data-i18n="nav.education">Education</a>

<a href="#achievements" class="mobile-nav-link rounded-md px-2 py-1.5 hover:bg-slate-100" data-i18n="nav.achievements">Achievements</a>

<a href="#courses" class="mobile-nav-link rounded-md px-2 py-1.5 hover:bg-slate-100" data-i18n="nav.courses">Courses</a>

<a href="#projects" class="mobile-nav-link rounded-md px-2 py-1.5 hover:bg-slate-100" data-i18n="nav.projects">Projects</a>

<a href="#contact" class="mobile-nav-link rounded-md px-2 py-1.5 hover:bg-slate-100" data-i18n="nav.contact">Contact</a>

</div>

</nav>

</header>

<main id="main-content" class="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-16">

<!-- Hero Section -->

<section id="top" class="fade-in space-y-5">

<div class="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-3 py-1 text-xs font-medium text-indigo-700">

<span class="h-1.5 w-1.5 rounded-full bg-indigo-600"></span>

<span data-i18n="hero.badge">Almaty, Kazakhstan · Open to SWE Internships</span>

</div>

<div class="space-y-3">

<h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl" data-i18n="hero.name">

Nurislam Syrgabayev

</h1>

<p class="text-base font-medium text-indigo-600 sm:text-lg" data-i18n="hero.tagline">

CS Student at KBTU | Codeforces Master &amp; ICPC Finalist | Algorithms &amp; Software Engineering

</p>

<p class="max-w-3xl text-base leading-relaxed text-slate-600" data-i18n="hero.bio">

Third-year Computer Science student at Kazakh-British Technical University with a strong foundation in algorithms, data structures, and software engineering. Proven track record in international programming competitions, bringing persistence and structured problem-solving to real-world systems.

</p>

</div>

<!-- External Verified Profile Links -->

<div class="flex flex-wrap items-center gap-3 pt-1">

<a

href="https://github.com/Nurisssss"

target="_blank"

rel="noopener noreferrer"

class="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"

>

<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">

<path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />

</svg>

<span>GitHub</span>

</a>

<a

href="https://codeforces.com/"

target="_blank"

rel="noopener noreferrer"

class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-400 hover:bg-slate-50 transition-colors"

>

<span class="font-mono text-xs font-bold text-amber-600">CF</span>

<span data-i18n="hero.cfBtn">Codeforces (Master · 2179)</span>

</a>

<a

href="https://www.linkedin.com/"

target="_blank"

rel="noopener noreferrer"

class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-400 hover:bg-slate-50 transition-colors"

>

<span>LinkedIn</span>

</a>

<a

href="#contact"

class="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"

data-i18n="hero.contactBtn"

>

Get in Touch

</a>

</div>

</section>

<hr class="border-slate-200" />

<!-- About, Interests & Future Plans -->

<section id="about" class="scroll-mt-20 space-y-6">

<h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" data-i18n="about.heading">

About, Interests &amp; Future Plans

</h2>

<div class="grid gap-6 md:grid-cols-2">

<article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">

<h3 class="text-base font-semibold text-slate-900" data-i18n="about.futureTitle">

Career &amp; Academic Roadmap

</h3>

<p class="text-sm leading-relaxed text-slate-600" data-i18n="about.futureDesc">

Currently completing my Bachelor's degree in Computer Science / Information Technology at KBTU. My immediate focus is securing software engineering internships at world-class technology companies to apply algorithmic rigor at production scale, followed by pursuing a Master's degree in Europe.

</p>

<div class="pt-1 flex flex-wrap gap-2">

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">C++</span>

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">Python</span>

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">Java</span>

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">JavaScript</span>

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">Angular</span>

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">Django</span>

<span class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">Git</span>

</div>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">

<h3 class="text-base font-semibold text-slate-900" data-i18n="about.hobbiesTitle">

Mentorship &amp; Extracurriculars

</h3>

<ul class="space-y-2.5 text-sm text-slate-600">

<li class="flex items-start gap-2.5">

<span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"></span>

<span data-i18n="about.hobby1">Mentorship: Helping younger students build problem-solving habits and prepare for programming olympiads.</span>

</li>

<li class="flex items-start gap-2.5">

<span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"></span>

<span data-i18n="about.hobby2">Football: Regular team play and campus matches for endurance and teamwork.</span>

</li>

<li class="flex items-start gap-2.5">

<span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"></span>

<span data-i18n="about.hobby3">Table Tennis: Fast-paced reaction training and friendly campus tournaments.</span>

</li>

</ul>

</article>

</div>

</section>

<!-- Education Timeline -->

<section id="education" class="scroll-mt-20 space-y-6">

<h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" data-i18n="edu.heading">

Education

</h2>

<div class="relative border-l-2 border-slate-200 pl-6 space-y-8 ml-2">

<div class="relative">

<span class="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-indigo-600 bg-white"></span>

<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<div class="flex flex-wrap items-center justify-between gap-2">

<h3 class="text-base font-semibold text-slate-900" data-i18n="edu.kbtuName">

Kazakh-British Technical University (KBTU)

</h3>

<span class="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-medium text-indigo-700" data-i18n="edu.kbtuYears">

2024 – Present

</span>

</div>

<p class="mt-1 text-sm font-medium text-slate-700" data-i18n="edu.kbtuDegree">

Bachelor of Science in Computer Science / Information Technology · Almaty, Kazakhstan

</p>

<p class="mt-2 text-sm text-slate-600" data-i18n="edu.kbtuDesc">

Focused on algorithms, software engineering, machine learning, and mathematical foundations while representing KBTU at ICPC Northern Eurasia Finals.

</p>

</div>

</div>

<div class="relative">

<span class="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-400 bg-white"></span>

<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<div class="flex flex-wrap items-center justify-between gap-2">

<h3 class="text-base font-semibold text-slate-900" data-i18n="edu.hsName">

Qyzylorda Bilim-Innovation Lyceum

</h3>

<span class="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-600" data-i18n="edu.hsYears">

High School

</span>

</div>

<p class="mt-1 text-sm text-slate-600" data-i18n="edu.hsDesc">

Built a strong foundation in mathematics, informatics, and competitive programming, earning international medals at IZhO and the Eurasian Team Olympiad.

</p>

</div>

</div>

</div>

</section>

<!-- Competitive Programming & Achievements -->

<section id="achievements" class="scroll-mt-20 space-y-6">

<h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" data-i18n="ach.heading">

Competitive Programming &amp; Achievements

</h2>

<div class="grid gap-4 sm:grid-cols-2">

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<div class="flex items-center justify-between">

<h3 class="text-base font-semibold text-slate-900">Codeforces</h3>

<span class="rounded-md bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-700" data-i18n="ach.cfBadge">

Master · Max 2179

</span>

</div>

<p class="mt-2 text-sm text-slate-600" data-i18n="ach.cfDesc">

Achieved Master rank with a peak rating of 2179 through consistent performance in rated algorithmic rounds.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<div class="flex items-center justify-between">

<h3 class="text-base font-semibold text-slate-900">ICPC Northern Eurasia Finals (2025)</h3>

<span class="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700" data-i18n="ach.icpc25Badge">

36th Place · 1st Degree

</span>

</div>

<p class="mt-2 text-sm text-slate-600" data-i18n="ach.icpc25Desc">

Awarded 1st Degree Diploma; finished just 40 penalty minutes away from World Finals qualification through the regional final.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<div class="flex items-center justify-between">

<h3 class="text-base font-semibold text-slate-900">ICPC Northern Eurasia Finals (2024)</h3>

<span class="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700" data-i18n="ach.icpc24Badge">

61st Place · 3rd Degree

</span>

</div>

<p class="mt-2 text-sm text-slate-600" data-i18n="ach.icpc24Desc">

Earned 3rd Degree Diploma competing against top university teams across Northern Eurasia.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<div class="flex items-center justify-between">

<h3 class="text-base font-semibold text-slate-900" data-i18n="ach.olympTitle">

International &amp; Team Olympiads

</h3>

<span class="rounded-md bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700" data-i18n="ach.olympBadge">

Gold, Silver &amp; Bronze

</span>

</div>

<ul class="mt-2 space-y-1 text-sm text-slate-600">

<li data-i18n="ach.izho">International Zhautykov Olympiad (IZhO): Silver Medal (2024), Bronze Medal (2023)</li>

<li data-i18n="ach.eurasian">Eurasian Team Olympiad in Informatics: Gold Medal &amp; Absolute 1st Place (2024), Silver Medal (2023)</li>

<li data-i18n="ach.vkoshp">VKOSHP (24th Iteration): 18th Place</li>

</ul>

</article>

</div>

</section>

<!-- Completed KBTU Subjects -->

<section id="courses" class="scroll-mt-20 space-y-6">

<h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" data-i18n="courses.heading">

Completed Subjects &amp; Learning Portfolio

</h2>

<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<h3 class="text-sm font-semibold text-slate-900" data-i18n="courses.c1Title">AI-Powered Software Engineering</h3>

<p class="mt-1.5 text-xs leading-relaxed text-slate-600" data-i18n="courses.c1Desc">

Requirements engineering, UML modeling, traceability, automated testing, and disciplined AI-assisted development workflows.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<h3 class="text-sm font-semibold text-slate-900" data-i18n="courses.c2Title">Introduction to Machine Learning</h3>

<p class="mt-1.5 text-xs leading-relaxed text-slate-600" data-i18n="courses.c2Desc">

Supervised and unsupervised learning, feature engineering, model evaluation, and predictive modeling pipelines.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<h3 class="text-sm font-semibold text-slate-900" data-i18n="courses.c3Title">Linear Algebra</h3>

<p class="mt-1.5 text-xs leading-relaxed text-slate-600" data-i18n="courses.c3Desc">

Vector spaces, matrix decompositions, eigenvalues, and linear transformations foundational to graphics and machine learning.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<h3 class="text-sm font-semibold text-slate-900" data-i18n="courses.c4Title">Calculus 1 &amp; 2</h3>

<p class="mt-1.5 text-xs leading-relaxed text-slate-600" data-i18n="courses.c4Desc">

Single- and multivariable differentiation, integration, series convergence, and gradient optimization fundamentals.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<h3 class="text-sm font-semibold text-slate-900" data-i18n="courses.c5Title">Statistics</h3>

<p class="mt-1.5 text-xs leading-relaxed text-slate-600" data-i18n="courses.c5Desc">

Probability distributions, hypothesis testing, statistical inference, and quantitative data analysis.

</p>

</article>

<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

<h3 class="text-sm font-semibold text-slate-900" data-i18n="courses.c6Title">Discrete Structures</h3>

<p class="mt-1.5 text-xs leading-relaxed text-slate-600" data-i18n="courses.c6Desc">

Graph theory, combinatorics, formal logic, recurrence relations, and proof techniques directly powering algorithm design.

</p>

</article>

</div>

</section>

<!-- Software Projects -->

<section id="projects" class="scroll-mt-20 space-y-6">

<h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" data-i18n="projects.heading">

Projects &amp; Engineering Work

</h2>

<div class="grid gap-5 md:grid-cols-3">

<!-- Project 1 -->

<article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-indigo-300 transition-colors">

<div class="space-y-3">

<div class="flex items-center justify-between">

<span class="font-mono text-xs font-medium text-indigo-600">Python · SQLite</span>

</div>

<h3 class="text-base font-semibold text-slate-900">CRM-for-small-business</h3>

<p class="text-sm leading-relaxed text-slate-600" data-i18n="projects.p1Desc">

Zero-dependency retail &amp; loyalty CRM prototype built with the Python standard library and SQLite. Implemented role-based authentication, brute-force lockout, session expiry, and atomic ACID purchase transactions.

</p>

</div>

<div class="pt-5">

<a

href="https://github.com/Nurisssss/CRM-for-small-business"

target="_blank"

rel="noopener noreferrer"

class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"

>

<span data-i18n="projects.viewRepo">View on GitHub</span>

<span aria-hidden="true">&rarr;</span>

</a>

</div>

</article>

<!-- Project 2 -->

<article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-indigo-300 transition-colors">

<div class="space-y-3">

<div class="flex items-center justify-between">

<span class="font-mono text-xs font-medium text-indigo-600">Python · Machine Learning</span>

</div>

<h3 class="text-base font-semibold text-slate-900">codeforces-ml-predictor</h3>

<p class="text-sm leading-relaxed text-slate-600" data-i18n="projects.p2Desc">

Machine learning predictor that analyzes problem attributes and metadata to estimate Codeforces problem difficulty ratings.

</p>

</div>

<div class="pt-5">

<a

href="https://github.com/Nurisssss/codeforces-ml-predictor"

target="_blank"

rel="noopener noreferrer"

class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"

>

<span data-i18n="projects.viewRepo">View on GitHub</span>

<span aria-hidden="true">&rarr;</span>

</a>

</div>

</article>

<!-- Project 3 -->

<article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-indigo-300 transition-colors">

<div class="space-y-3">

<div class="flex items-center justify-between">

<span class="font-mono text-xs font-medium text-indigo-600">Python · Web Platform</span>

</div>

<h3 class="text-base font-semibold text-slate-900">room-checker</h3>

<p class="text-sm leading-relaxed text-slate-600" data-i18n="projects.p3Desc">

Room availability checker platform designed to track and display open rooms cleanly and reliably.

</p>

</div>

<div class="pt-5">

<a

href="https://github.com/Nurisssss/room-checker"

target="_blank"

rel="noopener noreferrer"

class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"

>

<span data-i18n="projects.viewRepo">View on GitHub</span>

<span aria-hidden="true">&rarr;</span>

</a>

</div>

</article>

</div>

</section>

<!-- Contact Section -->

<section id="contact" class="scroll-mt-20 space-y-6">

<h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" data-i18n="contact.heading">

Contact &amp; Outreach

</h2>

<div class="grid gap-6 md:grid-cols-5">

<div class="space-y-4 md:col-span-2">

<p class="text-sm leading-relaxed text-slate-600" data-i18n="contact.intro">

Feel free to reach out regarding software engineering internships, research collaborations, or competitive programming.

</p>

<div class="rounded-xl border border-slate-200 bg-white p-4 space-y-2">

<span class="block text-xs font-medium uppercase tracking-wider text-slate-400" data-i18n="contact.emailLabel">

Direct Email

</span>

<div class="flex items-center justify-between gap-2">

<a

href="mailto:nurislamsyrgabayev@gmail.com"

class="font-mono text-xs sm:text-sm font-medium text-indigo-600 hover:underline break-all"

>

nurislamsyrgabayev@gmail.com

</a>

<button

id="copy-email-btn"

type="button"

class="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"

data-i18n="contact.copyBtn"

>

Copy

</button>

</div>

<p id="copy-feedback" class="hidden text-xs font-medium text-emerald-600" role="status"></p>

</div>

</div>

<form

id="contact-form"

novalidate

class="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-3"

>

<div>

<label for="sender-name" class="block text-xs font-medium text-slate-700" data-i18n="contact.nameLabel">

Your Name

</label>

<input

id="sender-name"

name="name"

type="text"

required

maxlength="100"

data-i18n-placeholder="contact.namePlaceholder"

placeholder="Jane Doe"

class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"

/>

</div>

<div>

<label for="email-subject" class="block text-xs font-medium text-slate-700" data-i18n="contact.subjectLabel">

Subject

</label>

<input

id="email-subject"

name="subject"

type="text"

required

maxlength="140"

data-i18n-placeholder="contact.subjectPlaceholder"

placeholder="SWE Internship Opportunity"

class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"

/>

</div>

<div>

<label for="email-message" class="block text-xs font-medium text-slate-700" data-i18n="contact.messageLabel">

Message

</label>

<textarea

id="email-message"

name="message"

rows="3"

required

maxlength="1500"

data-i18n-placeholder="contact.messagePlaceholder"

placeholder="Hello Nurislam, I would like to connect regarding..."

class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"

></textarea>

</div>

<p id="form-feedback" class="hidden text-xs font-medium" role="alert"></p>

<button

type="submit"

class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"

data-i18n="contact.submitBtn"

>

Compose Email

</button>

</form>

</div>

</section>

</main>

<!-- Footer & Privacy Statement -->

<footer class="border-t border-slate-200 bg-white">

<div class="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">

<p data-i18n="footer.copyright">

&copy; 2026 Nurislam Syrgabayev. Built with semantic HTML, Tailwind CSS &amp; Vanilla JS.

</p>

<p class="max-w-md sm:text-right" data-i18n="footer.privacy">

Privacy Notice: Only verified public academic and professional information is published. No sensitive personal identifiers, phone numbers, or grades are stored or collected.

</p>

</div>

</footer>

<script src="js/i18n.js"></script>

<script src="js/main.js"></script>

</body>

</html>

File 2: src/css/custom.css

CSS

/* Custom refinements, accessible focus states, and subtle transitions */

@media (prefers-reduced-motion: no-preference) {

.fade-in {

animation: fadeInUp 0.45s ease-out both;

}

}

@keyframes fadeInUp {

from {

opacity: 0;

transform: translateY(8px);

}

to {

opacity: 1;

transform: translateY(0);

}

}

/* Active language pill state */

.lang-btn.active {

background-color: #ffffff;

color: #4f46e5;

font-weight: 600;

box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);

}

.lang-btn:not(.active) {

color: #475569;

}

.lang-btn:not(.active):hover {

color: #0f172a;

}

/* Clear keyboard focus ring */

a:focus-visible,

button:focus-visible,

input:focus-visible,

textarea:focus-visible {

outline: 2px solid #4f46e5;

outline-offset: 2px;

}

File 3: src/js/i18n.js

JavaScript

const TRANSLATIONS = {

en: {

meta: {

title: "Nurislam Syrgabayev — CS Student at KBTU & Codeforces Master",

description:

"Personal academic and software engineering portfolio of Nurislam Syrgabayev — Computer Science student at KBTU, Codeforces Master (2179), and ICPC Finalist."

},

a11y: { skip: "Skip to main content" },

nav: {

about: "About",

education: "Education",

achievements: "Achievements",

courses: "Courses",

projects: "Projects",

contact: "Contact"

},

hero: {

badge: "Almaty, Kazakhstan · Open to SWE Internships",

name: "Nurislam Syrgabayev",

tagline: "CS Student at KBTU | Codeforces Master & ICPC Finalist | Algorithms & Software Engineering",

bio: "Third-year Computer Science student at Kazakh-British Technical University with a strong foundation in algorithms, data structures, and software engineering. Proven track record in international programming competitions, bringing persistence and structured problem-solving to real-world systems.",

cfBtn: "Codeforces (Master · 2179)",

contactBtn: "Get in Touch"

},

about: {

heading: "About, Interests & Future Plans",

futureTitle: "Career & Academic Roadmap",

futureDesc:

"Currently completing my Bachelor's degree in Computer Science / Information Technology at KBTU. My immediate focus is securing software engineering internships at world-class technology companies to apply algorithmic rigor at production scale, followed by pursuing a Master's degree in Europe.",

hobbiesTitle: "Mentorship & Extracurriculars",

hobby1: "Mentorship: Helping younger students build problem-solving habits and prepare for programming olympiads.",

hobby2: "Football: Regular team play and campus matches for endurance and teamwork.",

hobby3: "Table Tennis: Fast-paced reaction training and friendly campus tournaments."

},

edu: {

heading: "Education",

kbtuName: "Kazakh-British Technical University (KBTU)",

kbtuYears: "2024 – Present",

kbtuDegree: "Bachelor of Science in Computer Science / Information Technology · Almaty, Kazakhstan",

kbtuDesc:

"Focused on algorithms, software engineering, machine learning, and mathematical foundations while representing KBTU at ICPC Northern Eurasia Finals.",

hsName: "Qyzylorda Bilim-Innovation Lyceum",

hsYears: "High School",

hsDesc:

"Built a strong foundation in mathematics, informatics, and competitive programming, earning international medals at IZhO and the Eurasian Team Olympiad."

},

ach: {

heading: "Competitive Programming & Achievements",

cfBadge: "Master · Max 2179",

cfDesc: "Achieved Master rank with a peak rating of 2179 through consistent performance in rated algorithmic rounds.",

icpc25Badge: "36th Place · 1st Degree",

icpc25Desc:

"Awarded 1st Degree Diploma; finished just 40 penalty minutes away from World Finals qualification through the regional final.",

icpc24Badge: "61st Place · 3rd Degree",

icpc24Desc: "Earned 3rd Degree Diploma competing against top university teams across Northern Eurasia.",

olympTitle: "International & Team Olympiads",

olympBadge: "Gold, Silver & Bronze",

izho: "International Zhautykov Olympiad (IZhO): Silver Medal (2024), Bronze Medal (2023)",

eurasian: "Eurasian Team Olympiad in Informatics: Gold Medal & Absolute 1st Place (2024), Silver Medal (2023)",

vkoshp: "VKOSHP (24th Iteration): 18th Place"

},

courses: {

heading: "Completed Subjects & Learning Portfolio",

c1Title: "AI-Powered Software Engineering",

c1Desc: "Requirements engineering, UML modeling, traceability, automated testing, and disciplined AI-assisted development workflows.",

c2Title: "Introduction to Machine Learning",

c2Desc: "Supervised and unsupervised learning, feature engineering, model evaluation, and predictive modeling pipelines.",

c3Title: "Linear Algebra",

c3Desc: "Vector spaces, matrix decompositions, eigenvalues, and linear transformations foundational to graphics and machine learning.",

c4Title: "Calculus 1 & 2",

c4Desc: "Single- and multivariable differentiation, integration, series convergence, and gradient optimization fundamentals.",

c5Title: "Statistics",

c5Desc: "Probability distributions, hypothesis testing, statistical inference, and quantitative data analysis.",

c6Title: "Discrete Structures",

c6Desc: "Graph theory, combinatorics, formal logic, recurrence relations, and proof techniques directly powering algorithm design."

},

projects: {

heading: "Projects & Engineering Work",

p1Desc:

"Zero-dependency retail & loyalty CRM prototype built with the Python standard library and SQLite. Implemented role-based authentication, brute-force lockout, session expiry, and atomic ACID purchase transactions.",

p2Desc:

"Machine learning predictor that analyzes problem attributes and metadata to estimate Codeforces problem difficulty ratings.",

p3Desc: "Room availability checker platform designed to track and display open rooms cleanly and reliably.",

viewRepo: "View on GitHub"

},

contact: {

heading: "Contact & Outreach",

intro: "Feel free to reach out regarding software engineering internships, research collaborations, or competitive programming.",

emailLabel: "Direct Email",

copyBtn: "Copy",

copiedMsg: "Email copied to clipboard!",

nameLabel: "Your Name",

namePlaceholder: "Jane Doe",

subjectLabel: "Subject",

subjectPlaceholder: "SWE Internship Opportunity",

messageLabel: "Message",

messagePlaceholder: "Hello Nurislam, I would like to connect regarding...",

submitBtn: "Compose Email",

errEmpty: "Please fill in your name, subject, and message before composing.",

successMsg: "Opening your email client with a pre-filled message..."

},

footer: {

copyright: "© 2026 Nurislam Syrgabayev. Built with semantic HTML, Tailwind CSS & Vanilla JS.",

privacy:

"Privacy Notice: Only verified public academic and professional information is published. No sensitive personal identifiers, phone numbers, or grades are stored or collected."

}

},

kk: {

meta: {

title: "Нұрислам Сырғабаев — ҚБТУ студенті және Codeforces Master",

description:

"Нұрислам Сырғабаевтың жеке академиялық және бағдарламалық инженерия портфолиосы — ҚБТУ Computer Science студенті, Codeforces Master (2179), ICPC финалисі."

},

a11y: { skip: "Негізгі мазмұнға өту" },

nav: {

about: "Өзім туралы",

education: "Білім",

achievements: "Жетістіктер",

courses: "Пәндер",

projects: "Жобалар",

contact: "Байланыс"

},

hero: {

badge: "Алматы, Қазақстан · SWE тағылымдамаларына ашық",

name: "Нұрислам Сырғабаев",

tagline: "ҚБТУ CS студенті | Codeforces Master және ICPC финалисі | Алгоритмдер және бағдарламалық инженерия",

bio: "Қазақ-Британ Техникалық Университетінің (ҚБТУ) Computer Science мамандығының 3-курс студенті. Алгоритмдер, деректер құрылымдары және бағдарламалық инженерия бойынша терең білімім бар. Халықаралық бағдарламалау олимпиадаларындағы тәжірибемді нақты жүйелерді жобалауда қолданамын.",

cfBtn: "Codeforces (Master · 2179)",

contactBtn: "Байланысу"

},

about: {

heading: "Өзім туралы, қызығушылықтар және болашақ жоспарлар",

futureTitle: "Мансап және академиялық жоспар",

futureDesc:

"Қазіргі уақытта ҚБТУ-да Computer Science / IT бакалавриатын аяқтап жатырмын. Алдағы мақсатым — әлемдік деңгейдегі технологиялық компанияларда бағдарламалық инженерия (SWE) тағылымдамасынан өту және Еуропада магистратурада білімімді жалғастыру.",

hobbiesTitle: "Менторлық және бос уақыт",

hobby1: "Менторлық: Жас оқушылар мен студенттерге алгоритмдік ойлауды дамытуға және олимпиадаларға дайындалуға көмектесу.",

hobby2: "Футбол: Командалық ойын және университеттік матчтар.",

hobby3: "Үстел теннисі: Жылдам реакцияны дамыту және кампустағы жолдастық турнирлер."

},

edu: {

heading: "Білім",

kbtuName: "Қазақ-Британ Техникалық Университеті (ҚБТУ)",

kbtuYears: "2024 – Қазіргі уақыт",

kbtuDegree: "Computer Science / Ақпараттық технологиялар бакалавры · Алматы, Қазақстан",

kbtuDesc:

"Алгоритмдер, бағдарламалық инженерия, машиналық оқыту және математикалық негіздерді тереңдетіп оқу, сондай-ақ ICPC Солтүстік Еуразия финалында ҚБТУ намысын қорғау.",

hsName: "Қызылорда «Білім-Инновация» лицей-интернаты",

hsYears: "Орта білім",

hsDesc:

"Математика, информатика және спорттық бағдарламалау бойынша берік негіз қалыптастырып, IZhO және Еуразиялық командалық олимпиадаларда халықаралық медальдар иелендім."

},

ach: {

heading: "Спорттық бағдарламалау және жетістіктер",

cfBadge: "Master · Макс. 2179",

cfDesc: "Рейтингтік алгоритмдік раундтардағы тұрақты нәтижелер арқылы 2179 максималды рейтингпен Master дәрежесіне жеттім.",

icpc25Badge: "36-орын · 1-дәрежелі диплом",

icpc25Desc:

"1-дәрежелі диплом иегері; аймақтық финал арқылы Әлемдік финалға жолдама алуға небәрі 40 айып минуты жетпей қалды.",

icpc24Badge: "61-орын · 3-дәрежелі диплом",

icpc24Desc: "Солтүстік Еуразияның үздік университеттік командалары арасында 3-дәрежелі дипломға ие болдым.",

olympTitle: "Халықаралық және командалық олимпиадалар",

olympBadge: "Алтын, Күміс және Қола",

izho: "Халықаралық Жәутіков олимпиадасы (IZhO): Күміс медаль (2024), Қола медаль (2023)",

eurasian: "Информатикадан Еуразиялық командалық олимпиада: Алтын медаль және Абсолютті 1-орын (2024), Күміс медаль (2023)",

vkoshp: "ВКОШП (24-ші маусым): 18-орын"

},

courses: {

heading: "Оқылған пәндер портфолиосы",

c1Title: "ЖИ негізіндегі бағдарламалық инженерия (AI-Powered SWE)",

c1Desc: "Талаптарды талдау, UML модельдеу, бақыланушылық, автоматтандырылған тестілеу және ЖИ-көмекшімен жүйелі әзірлеу.",

c2Title: "Машиналық оқытуға кіріспе (Intro to ML)",

c2Desc: "Бақыланатын және бақыланбайтын оқыту, белгілер инженериясы, модельдерді бағалау және болжау жүйелері.",

c3Title: "Сызықтық алгебра",

c3Desc: "Векторлық кеңістіктер, матрицалық жіктеулер, меншікті мәндер және машиналық оқытудың математикалық негізі.",

c4Title: "Математикалық талдау 1 және 2 (Calculus 1 & 2)",

c4Desc: "Бір және көп айнымалылы дифференциалдау, интегралдау, қатарлар жинақтылығы және оңтайландыру негіздері.",

c5Title: "Статистика",

c5Desc: "Ықтималдық үлестірімдері, гипотезаларды тексеру, статистикалық қорытынды және деректерді талдау.",

c6Title: "Дискретті құрылымдар",

c6Desc: "Графтар теориясы, комбинаторика, формалды логика, рекурренттік қатынастар және алгоритмдерді дәлелдеу әдістері."

},

projects: {

heading: "Жобалар және инженерлік жұмыстар",

p1Desc:

"Python стандартты кітапханасы мен SQLite негізінде сыртқы тәуелділіксіз жасалған шағын бизнеске арналған CRM прототипі. Рөлдік аутентификация, қауіпсіздік құлыптауы және атомарлық ACID сатып алу транзакциялары іске асырылды.",

p2Desc:

"Есеп сипаттамалары мен метадеректерін талдау арқылы Codeforces есептерінің күрделілік рейтингін болжайтын машиналық оқыту моделі.",

p3Desc: "Бос бөлмелердің қолжетімділігін нақты уақытта бақылауға арналған веб-платформа.",

viewRepo: "GitHub-та көру"

},

contact: {

heading: "Байланыс",

intro: "Бағдарламалық инженерия тағылымдамалары, зерттеу жобалары немесе спорттық бағдарламалау бойынша хабарласуыңызға болады.",

emailLabel: "Электрондық пошта",

copyBtn: "Көшіру",

copiedMsg: "Пошта алмасу буферіне көшірілді!",

nameLabel: "Аты-жөніңіз",

namePlaceholder: "Айдос Серіков",

subjectLabel: "Тақырып",

subjectPlaceholder: "SWE тағылымдамасы бойынша",

messageLabel: "Хабарлама",

messagePlaceholder: "Сәлеметсіз бе, Нұрислам! Сізбен келесі мәселе бойынша байланысқым келеді...",

submitBtn: "Хат жазу",

errEmpty: "Хатты құрастырмас бұрын атыңызды, тақырыпты және хабарламаны толтырыңыз.",

successMsg: "Дайын мәтінмен пошта клиенті ашылуда..."

},

footer: {

copyright: "© 2026 Нұрислам Сырғабаев. Семантикалық HTML, Tailwind CSS және Vanilla JS көмегімен жасалған.",

privacy:

"Құпиялылық туралы хабарлама: Сайтта тек тексерілген ашық академиялық және кәсіби ақпарат жарияланған. Жеке сәйкестендіргіштер, телефон нөмірлері немесе бағалар сақталмайды."

}

},

ru: {

meta: {

title: "Нурислам Сыргабаев — Студент КБТУ и Codeforces Master",

description:

"Личное академическое и инженерное портфолио Нурислама Сыргабаева — студент Computer Science в КБТУ, Codeforces Master (2179) и финалист ICPC."

},

a11y: { skip: "Перейти к основному содержанию" },

nav: {

about: "Обо мне",

education: "Образование",

achievements: "Достижения",

courses: "Дисциплины",

projects: "Проекты",

contact: "Контакт"

},

hero: {

badge: "Алматы, Казахстан · Открыт к SWE-стажировкам",

name: "Нурислам Сыргабаев",

tagline: "Студент CS в КБТУ | Codeforces Master и финалист ICPC | Алгоритмы и программная инженерия",

bio: "Студент 3-го курса Computer Science в Казахстанско-Британском Техническом Университете (КБТУ) с сильной базой в алгоритмах, структурах данных и разработке ПО. Призёр международных олимпиад по программированию, применяющий системный подход к инженерным задачам.",

cfBtn: "Codeforces (Master · 2179)",

contactBtn: "Связаться"

},

about: {

heading: "Обо мне, интересы и планы",

futureTitle: "Карьерный и академический вектор",

futureDesc:

"Завершаю бакалавриат по направлению Computer Science / IT в КБТУ. Ближайшая цель — прохождение стажировок по программной инженерии (SWE) в ведущих мировых технологических компаниях, а затем поступление в магистратуру в Европе.",

hobbiesTitle: "Менторство и внеучебная активность",

hobby1: "Менторство: Помощь школьникам и студентам в освоении алгоритмов и подготовке к олимпиадам по программированию.",

hobby2: "Футбол: Командные игры и университетские матчи.",

hobby3: "Настольный теннис: Тренировка реакции и участие в кампусных турнирах."

},

edu: {

heading: "Образование",

kbtuName: "Казахстанско-Британский Технический Университет (КБТУ)",

kbtuYears: "2024 – Настоящее время",

kbtuDegree: "Бакалавр Computer Science / Информационные технологии · Алматы, Казахстан",

kbtuDesc:

"Углублённое изучение алгоритмов, программной инженерии, машинного обучения и математики; представление КБТУ в финале ICPC Северной Евразии.",

hsName: "Кызылординский лицей-интернат «Білім-Инновация»",

hsYears: "Среднее образование",

hsDesc:

"Фундаментальная подготовка по математике, информатике и олимпиадному программированию; медали международной Жаутыковской олимпиады и Евразийской командной олимпиады."

},

ach: {

heading: "Спортивное программирование и достижения",

cfBadge: "Master · Макс. 2179",

cfDesc: "Достиг звания Master с максимальным рейтингом 2179 благодаря стабильным выступлениям в рейтинговых раундах.",

icpc25Badge: "36-е место · Диплом I степени",

icpc25Desc:

"Награждён дипломом I степени; команде не хватило всего 40 штрафных минут до выхода в финал чемпионата мира ICPC.",

icpc24Badge: "61-е место · Диплом III степени",

icpc24Desc: "Завоевал диплом III степени среди сильнейших университетских команд Северной Евразии.",

olympTitle: "Международные и командные олимпиады",

olympBadge: "Золото, Серебро и Бронза",

izho: "Международная Жаутыковская олимпиада (IZhO): Серебряная медаль (2024), Бронзовая медаль (2023)",

eurasian: "Евразийская командная олимпиада по информатике: Золотая медаль и Абсолютное 1-е место (2024), Серебряная медаль (2023)",

vkoshp: "ВКОШП (24-й сезон): 18-е место"

},

courses: {

heading: "Пройденные дисциплины и учебное портфолио",

c1Title: "AI-Powered Software Engineering",

c1Desc: "Инженерия требований, UML-моделирование, трассируемость, автоматизированное тестирование и контролируемая разработка с ИИ.",

c2Title: "Введение в машинное обучение (Intro to ML)",

c2Desc: "Обучение с учителем и без учителя, конструирование признаков, оценка моделей и пайплайны прогнозирования.",

c3Title: "Линейная алгебра",

c3Desc: "Векторные пространства, матричные разложения, собственные значения и линейные преобразования для ML и графики.",

c4Title: "Математический анализ 1 и 2 (Calculus 1 & 2)",

c4Desc: "Дифференциальное и интегральное исчисление, сходимость рядов и основы градиентной оптимизации.",

c5Title: "Статистика",

c5Desc: "Распределения вероятностей, проверка статистических гипотез, статистический вывод и анализ данных.",

c6Title: "Дискретные структуры",

c6Desc: "Теория графов, комбинаторика, формальная логика, рекуррентные соотношения и методы доказательства алгоритмов."

},

projects: {

heading: "Проекты и инженерные разработки",

p1Desc:

"Прототип CRM-системы для малого бизнеса без внешних зависимостей (стандартная библиотека Python и SQLite). Реализовал ролевую аутентификацию, блокировку при подборе пароля, истечение сессий и атомарные ACID-транзакции покупок.",

p2Desc:

"Модель машинного обучения, анализирующая метаданные и теги задач для предсказания их рейтинговой сложности на Codeforces.",

p3Desc: "Веб-платформа для отслеживания и проверки доступности аудиторий в реальном времени.",

viewRepo: "Открыть на GitHub"

},

contact: {

heading: "Контакт и связь",

intro: "Буду рад предложениям о стажировках в области разработки ПО, научных коллаборациях или олимпиадном программировании.",

emailLabel: "Электронная почта",

copyBtn: "Копировать",

copiedMsg: "Адрес скопирован в буфер обмена!",

nameLabel: "Ваше имя",

namePlaceholder: "Иван Петров",

subjectLabel: "Тема",

subjectPlaceholder: "Предложение о SWE-стажировке",

messageLabel: "Сообщение",

messagePlaceholder: "Здравствуйте, Нурислам! Хотел(а) бы обсудить...",

submitBtn: "Создать письмо",

errEmpty: "Пожалуйста, заполните имя, тему и текст сообщения перед отправкой.",

successMsg: "Открывается почтовый клиент с заполненным письмом..."

},

footer: {

copyright: "© 2026 Нурислам Сыргабаев. Разработано на семантическом HTML, Tailwind CSS и Vanilla JS.",

privacy:

"Уведомление о конфиденциальности: На сайте опубликована только проверенная публичная академическая и профессиональная информация. Личные идентификаторы, номера телефонов и оценки не хранятся и не собираются."

}

},

tr: {

meta: {

title: "Nurislam Syrgabayev — KBTÜ Bilgisayar Bilimleri Öğrencisi & Codeforces Master",

description:

"Nurislam Syrgabayev'in kişisel akademik ve yazılım mühendisliği portfolyosu — KBTÜ Bilgisayar Bilimleri öğrencisi, Codeforces Master (2179) ve ICPC Finalisti."

},

a11y: { skip: "Ana içeriğe geç" },

nav: {

about: "Hakkımda",

education: "Eğitim",

achievements: "Başarılar",

courses: "Dersler",

projects: "Projeler",

contact: "İletişim"

},

hero: {

badge: "Almatı, Kazakistan · Yazılım Mühendisliği Stajlarına Açık",

name: "Nurislam Syrgabayev",

tagline: "KBTÜ Bilgisayar Bilimleri Öğrencisi | Codeforces Master & ICPC Finalisti | Algoritmalar ve Yazılım Mühendisliği",

bio: "Kazak-İngiliz Teknik Üniversitesi'nde (KBTÜ) algoritma, veri yapıları ve yazılım mühendisliği temeline sahip 3. sınıf Bilgisayar Bilimleri öğrencisiyim. Uluslararası programlama yarışmalarındaki derecelerimi gerçek dünya yazılım sistemlerine aktarıyorum.",

cfBtn: "Codeforces (Master · 2179)",

contactBtn: "İletişime Geç"

},

about: {

heading: "Hakkımda, İlgi Alanları ve Gelecek Planları",

futureTitle: "Kariyer ve Akademik Yol Haritası",

futureDesc:

"KBTÜ'de Bilgisayar Bilimleri / Bilişim Teknolojileri lisans eğitimime devam ediyorum. Yakın dönem hedefim dünya çapındaki teknoloji şirketlerinde yazılım mühendisliği (SWE) stajları yapmak ve ardından Avrupa'da yüksek lisans eğitimine başlamaktır.",

hobbiesTitle: "Mentorluk ve Ders Dışı Aktiviteler",

hobby1: "Mentorluk: Genç öğrencilere problem çözme alışkanlığı kazandırmak ve programlama olimpiyatlarına hazırlanmalarına destek olmak.",

hobby2: "Futbol: Takım çalışması ve dayanıklılık için düzenli kampüs maçları.",

hobby3: "Masa Tenisi: Hızlı refleks gelişimi ve kampüs içi turnuvalar."

},

edu: {

heading: "Eğitim",

kbtuName: "Kazak-İngiliz Teknik Üniversitesi (KBTÜ)",

kbtuYears: "2024 – Günümüz",

kbtuDegree: "Bilgisayar Bilimleri / Bilişim Teknolojileri Lisans Programı · Almatı, Kazakistan",

kbtuDesc:

"Algoritmalar, yazılım mühendisliği, makine öğrenmesi ve matematik temelleri üzerine odaklanırken ICPC Kuzey Avrasya Finalleri'nde KBTÜ'yü temsil ediyorum.",

hsName: "Kızılorda Bilim-İnovasyon Lisesi",

hsYears: "Lise",

hsDesc:

"Matematik, bilişim ve rekabetçi programlama alanında güçlü bir temel oluşturarak IZhO ve Avrasya Takım Olimpiyatı'nda uluslararası madalyalar kazandım."

},

ach: {

heading: "Rekabetçi Programlama ve Başarılar",

cfBadge: "Master · Maks. 2179",

cfDesc: "Dereceli algoritma turlarındaki istikrarlı performansla 2179 maksimum puana ulaşarak Master unvanı elde ettim.",

icpc25Badge: "36. Sıra · 1. Derece Diploma",

icpc25Desc:

"1. Derece Diploma ödülü; bölge finali üzerinden Dünya Finalleri kotasını yalnızca 40 ceza dakikası farkla tamamladım.",

icpc24Badge: "61. Sıra · 3. Derece Diploma",

icpc24Desc: "Kuzey Avrasya'nın en iyi üniversite takımları arasında 3. Derece Diploma kazandım.",

olympTitle: "Uluslararası ve Takım Olimpiyatları",

olympBadge: "Altın, Gümüş ve Bronz",

izho: "Uluslararası Zhautykov Olimpiyatı (IZhO): Gümüş Madalya (2024), Bronz Madalya (2023)",

eurasian: "Avrasya Bilişim Takım Olimpiyatı: Altın Madalya ve Mutlak 1.'lik (2024), Gümüş Madalya (2023)",

vkoshp: "VKOSHP (24. Dönem): 18. Sıra"

},

courses: {

heading: "Tamamlanan Dersler ve Öğrenim Portfolyosu",

c1Title: "Yapay Zeka Destekli Yazılım Mühendisliği",

c1Desc: "Gereksinim mühendisliği, UML modelleme, izlenebilirlik, otomatik test ve disiplinli yapay zeka destekli geliştirme süreçleri.",

c2Title: "Makine Öğrenmesine Giriş (Intro to ML)",

c2Desc: "Denetimli ve denetimsiz öğrenme, öznitelik mühendisliği, model değerlendirme ve tahminleme hatları.",

c3Title: "Lineer Cebir",

c3Desc: "Vektör uzayları, matris ayrışımları, özdeğerler ve makine öğrenmesi için temel lineer dönüşümler.",

c4Title: "Kalkülüs 1 ve 2",

c4Desc: "Tek ve çok değişkenli türev, integral, seri yakınsaklığı ve gradyan optimizasyon temelleri.",

c5Title: "İstatistik",

c5Desc: "Olasılık dağılımları, hipotez testleri, istatistiksel çıkarım ve nicel veri analizi.",

c6Title: "Ayrık Yapılar (Discrete Structures)",

c6Desc: "Çizge kuramı, kombinatorik, biçimsel mantık, yineleme bağıntıları ve algoritma ispat teknikleri."

},

projects: {

heading: "Projeler ve Mühendislik Çalışmaları",

p1Desc:

"Python standart kütüphanesi ve SQLite ile harici bağımlılık olmadan geliştirilen perakende ve sadakat CRM prototipi. Rol tabanlı kimlik doğrulama, kaba kuvvet kilitleme, oturum zaman aşımı ve atomik ACID satın alma işlemleri geliştirildi.",

p2Desc:

"Problem özelliklerini ve meta verilerini analiz ederek Codeforces problem zorluk derecelerini tahmin eden makine öğrenmesi aracı.",

p3Desc: "Odaların müsaitlik durumunu gerçek zamanlı takip etmek ve görüntülemek için geliştirilmiş web platformu.",

viewRepo: "GitHub'da Görüntüle"

},

contact: {

heading: "İletişim",

intro: "Yazılım mühendisliği stajları, araştırma iş birlikleri veya rekabetçi programlama konularında iletişime geçebilirsiniz.",

emailLabel: "Doğrudan E-posta",

copyBtn: "Kopyala",

copiedMsg: "E-posta panoya kopyalandı!",

nameLabel: "Adınız",

namePlaceholder: "Ahmet Yılmaz",

subjectLabel: "Konu",

subjectPlaceholder: "SWE Staj Fırsatı",

messageLabel: "Mesaj",

messagePlaceholder: "Merhaba Nurislam, şu konuda iletişime geçmek istiyorum...",

submitBtn: "E-posta Oluştur",

errEmpty: "Lütfen e-posta oluşturmadan önce adınızı, konuyu ve mesajınızı doldurun.",

successMsg: "Hazırlanan mesajla e-posta uygulamanız açılıyor..."

},

footer: {

copyright: "© 2026 Nurislam Syrgabayev. Semantik HTML, Tailwind CSS ve Vanilla JS ile geliştirilmiştir.",

privacy:

"Gizlilik Bildirimi: Yalnızca doğrulanmış herkese açık akademik ve profesyonel bilgiler yayınlanmaktadır. Hassas kimlik bilgileri, telefon numaraları veya notlar saklanmaz."

}

}

};

function getNestedValue(obj, path) {

return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);

}

function setLanguage(lang) {

const activeLang = TRANSLATIONS[lang] ? lang : "en";

const dict = TRANSLATIONS[activeLang];

document.documentElement.lang = activeLang;

document.title = dict.meta.title;

const metaDesc = document.querySelector('meta[name="description"]');

if (metaDesc) {

metaDesc.setAttribute("content", dict.meta.description);

}

document.querySelectorAll("[data-i18n]").forEach((el) => {

const key = el.getAttribute("data-i18n");

const translated = getNestedValue(dict, key);

if (translated) {

el.textContent = translated;

}

});

document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {

const key = el.getAttribute("data-i18n-placeholder");

const translated = getNestedValue(dict, key);

if (translated) {

el.setAttribute("placeholder", translated);

}

});

document.querySelectorAll("[data-lang-btn]").forEach((btn) => {

const isMatch = btn.getAttribute("data-lang-btn") === activeLang;

btn.classList.toggle("active", isMatch);

btn.setAttribute("aria-pressed", String(isMatch));

});

try {

localStorage.setItem("preferred_lang", activeLang);

} catch (_) {

// Ignore storage restriction errors in private browsing

}

}

function getCurrentLanguage() {

try {

const saved = localStorage.getItem("preferred_lang");

if (saved && TRANSLATIONS[saved]) return saved;

} catch (_) {

// Fallback to default

}

return "en";

}

window.PortfolioI18N = {

TRANSLATIONS,

setLanguage,

getCurrentLanguage,

getNestedValue

};

File 4: src/js/main.js

JavaScript

document.addEventListener("DOMContentLoaded", () => {

const { TRANSLATIONS, setLanguage, getCurrentLanguage, getNestedValue } = window.PortfolioI18N;

// 1. Initialize language

setLanguage(getCurrentLanguage());

document.querySelectorAll("[data-lang-btn]").forEach((btn) => {

btn.addEventListener("click", () => {

const targetLang = btn.getAttribute("data-lang-btn");

setLanguage(targetLang);

});

});

// 2. Mobile navigation drawer toggle

const mobileMenuBtn = document.getElementById("mobile-menu-btn");

const mobileMenu = document.getElementById("mobile-menu");

if (mobileMenuBtn && mobileMenu) {

mobileMenuBtn.addEventListener("click", () => {

const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";

mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));

mobileMenu.classList.toggle("hidden");

});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {

link.addEventListener("click", () => {

mobileMenu.classList.add("hidden");

mobileMenuBtn.setAttribute("aria-expanded", "false");

});

});

}

// 3. Copy email button

const copyBtn = document.getElementById("copy-email-btn");

const copyFeedback = document.getElementById("copy-feedback");

const PUBLIC_EMAIL = "nurislamsyrgabayev@gmail.com";

if (copyBtn && copyFeedback) {

copyBtn.addEventListener("click", async () => {

const lang = getCurrentLanguage();

const msg = getNestedValue(TRANSLATIONS[lang], "contact.copiedMsg") || "Copied!";

try {

await navigator.clipboard.writeText(PUBLIC_EMAIL);

copyFeedback.textContent = msg;

copyFeedback.classList.remove("hidden");

setTimeout(() => copyFeedback.classList.add("hidden"), 2500);

} catch (_) {

copyFeedback.textContent = PUBLIC_EMAIL;

copyFeedback.classList.remove("hidden");

}

});

}

// 4. Client-side validated mailto composer

const contactForm = document.getElementById("contact-form");

const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {

contactForm.addEventListener("submit", (event) => {

event.preventDefault();

const lang = getCurrentLanguage();

const dict = TRANSLATIONS[lang];

const nameVal = document.getElementById("sender-name").value.trim();

const subjectVal = document.getElementById("email-subject").value.trim();

const messageVal = document.getElementById("email-message").value.trim();

if (!nameVal || !subjectVal || !messageVal) {

formFeedback.textContent = getNestedValue(dict, "contact.errEmpty");

formFeedback.className = "text-xs font-medium text-rose-600";

formFeedback.classList.remove("hidden");

return;

}

formFeedback.textContent = getNestedValue(dict, "contact.successMsg");

formFeedback.className = "text-xs font-medium text-emerald-600";

formFeedback.classList.remove("hidden");

const encodedSubject = encodeURIComponent(`[Portfolio] ${subjectVal} — ${nameVal}`);

const encodedBody = encodeURIComponent(`From: ${nameVal}\n\n${messageVal}`);

window.location.href = `mailto:${PUBLIC_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

});

}

});

Your Next Action in VS Code (Commit #3 — Prototype Implementation)

1.  Create src/index.html, src/css/custom.css, src/js/i18n.js, and src/js/main.js in VS Code using the code blocks above (and swap in your exact Codeforces & LinkedIn URLs in src/index.html).

2.  Preview src/index.html locally in your browser (using VS Code Live Server or double-clicking index.html) to test switching between EN / ҚАЗ / РУС / TR and resizing down to mobile width.

3.  Commit and push to GitHub:

Bash

git add src/

git commit -m "feat: implement responsive 4-language portfolio website (EN, KK, RU, TR)"

git push

Let me know once you've pushed src/ and checked it locally—next we will run Step 5 & 6: Agentic Code Review, 12+ QA Tests (docs/04_testing_qa.md), AI Workflow Log (docs/05_ai_workflow.md), README.md, and InfinityFree HTTPS Deployment!
``````

## Output used

- All four files were used as the first version of `src/` (commit `f176d99`): sticky header, language buttons, mobile drawer, timeline, achievement and subject cards, project cards, copy-email button, mailto composer, footer privacy notice.
- The `data-i18n` + `TRANSLATIONS` + `textContent` mechanism and `localStorage` persistence, which are still the core of the site.

## Problems found

- Placeholders instead of real links: Codeforces pointed to `https://codeforces.com/` and LinkedIn to `https://www.linkedin.com/`.
- No markers required by the automated grader (`data-testid`, `data-section`) because the submission guide was not yet known; plans and activities were merged into one "About" block and privacy was only in the footer.
- Some invented details in the text: "campus matches", "friendly campus tournaments", "Almaty" badge wording and a confident marketing tone.
- One Russian course title ("AI-Powered Software Engineering") was left untranslated (found by the automated test in exchange 11).
- At 768 px the navigation did not fit in Russian (found in exchange 11).
- `aria-label`s were English only.

## Changes made

- I replaced the placeholder links with my real Codeforces (`/profile/Nuris`) and LinkedIn (`/in/nuriss/`) URLs before committing `f176d99`.
- The remaining problems were fixed in iteration 3 (commits after `807e12b`, see `05_ai_review.md`).

## Verification sources

- Local preview of `src/index.html` in the browser.
- My real profile URLs.
- Later: `tests/site-check.mjs` (exchange 11).
