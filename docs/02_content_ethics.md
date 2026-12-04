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
| Phone Number | Not published | **Omitted** | Excluded per TSIS #01 privacy rules against personal identifiers |
| GPA / grades | Not published | **Omitted** | Excluded per TSIS #01 rules prohibiting publication of grades |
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