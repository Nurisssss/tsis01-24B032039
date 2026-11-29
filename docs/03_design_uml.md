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
    I18N->>UI: Re-render all text nodes in Kazakh (UTF-8)

    Visitor->>UI: Submits Contact Form (Name, Subject, Message)
    UI->>Main: handleContactSubmit(event)
    Main->>Main: Validate non-empty & sanitize input
    alt Validation Fails
        Main->>UI: Display localized error message in active language
    else Validation Succeeds
        Main->>Visitor: Open pre-filled mailto:nurislamsyrgabayev@gmail.com
    end
```

### 3.2 Component Diagram — Frontend & Hosting Architecture
```mermaid
flowchart TB
    subgraph Client["Client Browser (Desktop / Mobile)"]
        HTML["index.html\n(Semantic HTML5 + ARIA)"]
        CSS["custom.css + Tailwind CDN\n(Responsive Grid & Animations)"]
        I18N["i18n.js\n(EN / KK / RU / TR Dictionary)"]
        MAIN["main.js\n(Nav, Mobile Drawer, Form Validation)"]
        LS[("Browser localStorage\n(Language Preference)")]

        HTML --> CSS
        HTML --> I18N
        HTML --> MAIN
        I18N <--> LS
        MAIN --> I18N
    end

    subgraph Hosting["InfinityFree Free Hosting (HTTPS)"]
        HTDOCS["/htdocs Static Root"]
    end

    subgraph External["External Verified Endpoints"]
        GH["GitHub (github.com/Nurisssss)"]
        CF["Codeforces Profile"]
        LI["LinkedIn Profile"]
        MAIL["User Mail Client (mailto:)"]
    end

    HTDOCS -- "Serves Static Assets over TLS" --> Client
    HTML -- "rel='noopener noreferrer'" --> GH
    HTML -- "rel='noopener noreferrer'" --> CF
    HTML -- "rel='noopener noreferrer'" --> LI
    MAIN -- "Validated URI" --> MAIL
```

---

## 4. Technical Architecture & Design Decisions

### 4.1 Language-Switching & Storage Mechanism
- Every translatable element in `index.html` is tagged with `data-i18n="section.key"` (or `data-i18n-placeholder` for form inputs).
- `src/js/i18n.js` stores a structured dictionary object `TRANSLATIONS = { en: {...}, kk: {...}, ru: {...}, tr: {...} }`.
- Switching languages updates `document.documentElement.lang`, `<title>`, `<meta name="description">`, and every tagged DOM node via `textContent` (preventing HTML injection) while saving the choice in `localStorage`.

### 4.2 Key Design Decisions & Trade-Offs
1. **Decision 1: Pure Static HTML/Tailwind/Vanilla JS vs. React/Next.js SPA**
   - *Chosen:* Static HTML5 + Tailwind CSS (CDN) + Vanilla JS.
   - *Trade-off:* Gives up component-level JSX templating, but eliminates Node.js build steps, avoids `node_modules` bloat, guarantees `< 100 KB` asset size, and deploys directly into InfinityFree's `/htdocs` folder with zero server compatibility issues.
2. **Decision 2: Client-Side `mailto:` Composer vs. Third-Party Form Backend**
   - *Chosen:* Client-side validated form that formats and triggers a `mailto:` intent alongside a one-click copy-email button.
   - *Trade-off:* Requires the visitor to have an email client configured, but avoids exposing API keys in static frontend code, requires zero backend database on InfinityFree, and prevents third-party data harvesting of visitor messages.
3. **Decision 3: Single-Page Section Navigation vs. Multi-Page HTML Files**
   - *Chosen:* Single `index.html` with smooth anchor navigation and responsive sticky header.
   - *Trade-off:* All sections load on initial request, but because the site is pure text and lightweight SVGs, initial load is nearly instantaneous and switching between English, Kazakh, Russian, and Turkish never triggers a network round-trip.