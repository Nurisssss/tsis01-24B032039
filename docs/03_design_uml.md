# 03. Software Design & UML Models

## 1. Site Architecture & Sitemap
The application follows a **Single-Page Sectioned Portfolio Architecture** (`index.html`) paired with client-side internationalization (`i18n.js`). This ensures instant navigation, zero page-reload flicker when switching between 4 languages (`EN`, `KK`, `RU`, `TR`), and seamless deployment on InfinityFree static hosting.

```text
https://<subdomain>.freedev.app/ (index.html)
├── Header & Sticky Navigation
│   ├── Brand Logo / Home Anchor (#top)
│   ├── Section Links (#about, #education, #achievements, #courses, #projects, #contact)
│   └── Language Switcher [EN | ҚАЗ | РУС | TR] + Mobile Drawer Toggle
├── Hero Section (#top)
│   └── Name, Tagline, Concise Bio & Verified Profile Links (GitHub, Codeforces, LinkedIn)
├── About & Future Plans (#about)
│   └── Background Summary, Hobbies (Mentorship, Football, Table Tennis) & Career Roadmap
├── Education Timeline (#education)
│   ├── Kazakh-British Technical University (KBTU) — BSc CS/IT (2024–Present)
│   └── Qyzylorda Bilim-Innovation Lyceum
├── Competitive Programming & Honors (#achievements)
│   └── Codeforces Master (2179), ICPC NERC Diplomas, IZhO, Eurasian Olympiad, VKOSHP
├── Completed Subjects Portfolio (#courses)
│   └── AI-Powered SWE, Intro to ML, Linear Algebra, Calculus 1&2, Statistics, Discrete Structures
├── Software Engineering Projects (#projects)
│   ├── CRM-for-small-business (Python Stdlib, SQLite, ACID Transactions & Auth)
│   ├── codeforces-ml-predictor (Python, Machine Learning)
│   └── room-checker (Python, Web Platform)
├── Contact & Safe Outreach (#contact)
│   └── Direct Email (nurislamsyrgabayev@gmail.com) + Client-Side Validated Mailto Composer
└── Footer & Privacy Notice
    └── Copyright, Third-Party Licenses & Privacy Statement
```

---

## 2. Low-Fidelity Wireframes (Desktop & Mobile)

### Desktop Layout (`>= 1024px`)
```text
+----------------------------------------------------------------------------------+
| [NS.]        About | Education | Achievements | Courses | Projects | [EN|ҚАЗ|РУС|TR] |
+----------------------------------------------------------------------------------+
|                                                                                  |
|  Nurislam Syrgabayev                                                             |
|  CS Student at KBTU | Codeforces Master & ICPC Finalist | Algorithms & SWE       |
|  [Concise 3-line bio paragraph...]                                               |
|  [ GitHub ]  [ Codeforces ]  [ LinkedIn ]  [ Email ]                             |
|                                                                                  |
+----------------------------------------------------------------------------------+
|  ABOUT & FUTURE PLANS                        |  INTERESTS & HOBBIES              |
|  - SWE Internships at global tech companies  |  - Mentorship                     |
|  - Master's degree in Europe                 |  - Football & Table Tennis        |
+----------------------------------------------------------------------------------+
|  EDUCATION (Chronological Timeline)                                              |
|  ● 2024–Present | KBTU — BSc in Computer Science / Information Technology          |
|  ● Graduated    | Qyzylorda Bilim-Innovation Lyceum                              |
+----------------------------------------------------------------------------------+
|  COMPETITIVE PROGRAMMING & ACHIEVEMENTS                                          |
|  +----------------------------------+  +----------------------------------+      |
|  | Codeforces Master (Max: 2179)    |  | ICPC NERC 2025 (36th, 1st Dip.)  |      |
|  +----------------------------------+  +----------------------------------+      |
|  +----------------------------------+  +----------------------------------+      |
|  | ICPC NERC 2024 (61st, 3rd Dip.)  |  | IZhO & Eurasian Olympiad Medals   |      |
|  +----------------------------------+  +----------------------------------+      |
+----------------------------------------------------------------------------------+
|  COMPLETED SUBJECTS (2x3 Grid)                                                   |
|  [AI-Powered SWE]   [Intro to ML]      [Linear Algebra]                          |
|  [Calculus 1 & 2]   [Statistics]       [Discrete Structures]                     |
+----------------------------------------------------------------------------------+
|  PROJECTS (3-Column Cards)                                                       |
|  +----------------------+  +----------------------+  +----------------------+    |
|  | CRM-for-small-biz    |  | cf-ml-predictor      |  | room-checker         |    |
|  | Python Stdlib/SQLite |  | Python / ML          |  | Python / Web         |    |
|  | [View on GitHub ->]  |  | [View on GitHub ->]  |  | [View on GitHub ->]  |    |
|  +----------------------+  +----------------------+  +----------------------+    |
+----------------------------------------------------------------------------------+
|  CONTACT & PRIVACY NOTICE                                                        |
|  [Name Input] [Subject Input] [Message Textarea] -> [Compose Email]              |
|  Privacy Statement: No sensitive identifiers, grades, or phone numbers stored.   |
+----------------------------------------------------------------------------------+
```

### Mobile Layout (`360px - 428px`)
```text
+-----------------------------------+
| [NS.]            [EN v]  [= Menu] |
+-----------------------------------+
| Nurislam Syrgabayev               |
| CS Student at KBTU | CF Master... |
| [Concise bio...]                  |
| [GitHub] [Codeforces] [LinkedIn]  |
+-----------------------------------+
| ABOUT & FUTURE PLANS              |
| (Single-column stacked cards)     |
+-----------------------------------+
| EDUCATION                         |
| ● KBTU (2024–Present)             |
| ● Qyzylorda BIL                   |
+-----------------------------------+
| ACHIEVEMENTS (1-col stack)        |
| [Codeforces Master 2179]          |
| [ICPC NERC 2025 & 2024]           |
| [IZhO / Eurasian / VKOSHP]        |
+-----------------------------------+
| COURSES (1-col stack)             |
+-----------------------------------+
| PROJECTS (1-col stack)            |
+-----------------------------------+
| CONTACT & PRIVACY                 |
| [Full-width inputs & button]      |
+-----------------------------------+
```

---

## 3. UML Models (Editable Mermaid Source)

### 3.1 Sequence Diagram — Multilingual Switching & Contact Flow
```mermaid
sequenceDiagram
    actor Visitor
    participant UI as index.html (DOM)
    participant I18N as i18n.js (Translation Engine)
    participant Storage as localStorage
    participant Main as main.js (Controller)

    Visitor->>UI: Opens portfolio URL (HTTPS)
    UI->>I18N: DOMContentLoaded -> initLanguage()
    I18N->>Storage: getItem("preferred_lang")
    alt Saved language exists (en/kk/ru/tr)
        Storage-->>I18N: Return saved lang code
    else First visit
        I18N-->>I18N: Default to "en"
    end
    I18N->>UI: Update [data-i18n], [data-i18n-placeholder], document.title & <html lang>

    Visitor->>UI: Clicks Language Button ("ҚАЗ")
    UI->>I18N: setLanguage("kk")
    I18N->>Storage: setItem("preferred_lang", "kk")
    I1