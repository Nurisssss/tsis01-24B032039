# Nurislam Syrgabayev — Personal Academic & Engineering Portfolio

Personal website built for **Software Engineering — Teacher-Supervised Individual Study #01 (TSIS #01)** at **Kazakh-British Technical University (KBTU)** using a traceable, AI-assisted software engineering workflow.

- **Live HTTPS URL:** `https://<your-subdomain>.freedev.app` *(update once uploaded to InfinityFree)*
- **Repository:** `https://github.com/Nurisssss/nurislam-portfolio`
- **Supported Languages:** English (`EN`), Kazakh (`ҚАЗ`), Russian (`РУС`), Turkish (`TR`)

## Repository Structure
```text
nurislam-portfolio/
├── README.md                 # Project overview, setup, deployment & license info
├── AGENTS.md                 # AI coding agent instructions, privacy rules & acceptance criteria
├── docs/
│   ├── 01_requirements.md    # Target audience, FR/NFRs, User Stories & Agile Backlog
│   ├── 02_content_ethics.md  # Multilingual content inventory, asset ownership & ethics review
│   ├── 03_design_uml.md      # Sitemap, desktop/mobile wireframes & Mermaid UML diagrams
│   ├── 04_testing_qa.md      # Traceability matrix, 13 test cases & security review
│   └── 05_ai_workflow.md     # 6+ AI exchanges & agentic code review decisions
└── src/                      # Production static files (uploaded directly to InfinityFree /htdocs)
    ├── index.html            # Semantic HTML5 + ARIA + Tailwind CSS
    ├── css/custom.css        # Custom animations & focus styling
    └── js/
        ├── i18n.js           # Complete EN, KK, RU, TR translation dictionary
        └── main.js           # Navigation, mobile drawer, clipboard & form validation
```

## Local Preview
No build step or package installation is required:
1. Clone the repository:
   ```bash
   git clone [https://github.com/Nurisssss/nurislam-portfolio.git](https://github.com/Nurisssss/nurislam-portfolio.git)
   ```
2. Open `src/index.html` directly in any modern browser (or via VS Code Live Server).

## Deployment (InfinityFree)
1. Log in to [InfinityFree](https://dash.infinityfree.com/) and create a free hosting account with a free subdomain.
2. Open the **File Manager** and navigate into the `/htdocs` directory.
3. Upload all contents of `src/` (`index.html`, `css/`, `js/`) directly into `/htdocs`.
4. Verify the public site over `https://` across desktop and mobile devices.

## Third-Party Components & Licenses
- **Project Source Code & Content:** © 2026 Nurislam Syrgabayev (MIT License)
- **Tailwind CSS (Play CDN):** Tailwind Labs — MIT License
- **Inter & JetBrains Mono Fonts:** Google Fonts — SIL Open Font License (OFL)
- **Inline SVG Icons:** Heroicons / Simple Icons paths — MIT / CC0 License