const TRANSLATIONS = {
  en: {
    meta: {
      title: "Nurislam Syrgabayev — CS Student at KBTU & Codeforces Master",
      description:
        "Personal academic and software engineering portfolio of Nurislam Syrgabayev — Computer Science student at KBTU, Codeforces Master (2179), ICPC Northern Eurasia Finalist."
    },
    a11y: {
      skip: "Skip to main content",
      primaryNav: "Main navigation",
      mobileNav: "Mobile navigation",
      langGroup: "Choose language",
      menu: "Open or close the navigation menu"
    },
    nav: {
      education: "Education",
      subjects: "Subjects",
      activities: "Achievements",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact"
    },
    hero: {
      badge: "Almaty, Kazakhstan · Open to SWE Internships",
      name: "Nurislam Syrgabayev",
      tagline: "CS Student at KBTU | Codeforces Master & ICPC Northern Eurasia Finalist | Algorithms & Software Engineering",
      bio: "Third-year Computer Science student at Kazakh-British Technical University with a strong foundation in algorithms, data structures, and software engineering. Proven track record in international programming competitions, bringing persistence and structured problem-solving to real-world systems.",
      cfBtn: "Codeforces (Master · 2179)",
      contactBtn: "Get in Touch",
      glance: "At a glance",
      stat1: "Codeforces max rating · Master",
      stat2: "place at ICPC Northern Eurasia Finals 2025",
      stat3: "ICPC Northern Eurasia Finals (2024, 2025)",
      stat4: "olympiad medals (IZhO, Eurasian Team Olympiad)"
    },
    activities: {
      heading: "Achievements & Activities",
      hobbiesTitle: "Mentorship & Extracurriculars",
      hobby1: "Mentorship: Helping younger students build problem-solving habits and prepare for programming olympiads.",
      hobby2: "Football: a team sport I play for fitness and teamwork.",
      hobby3: "Table tennis: a fast game that trains reaction and focus."
    },
    plans: {
      heading: "Future Plans",
      title: "Career & Academic Roadmap",
      desc:
        "Currently completing my Bachelor's degree in Computer Science / Information Technology at KBTU. My immediate focus is securing software engineering internships at world-class technology companies to apply algorithmic rigor at production scale, followed by pursuing a Master's degree in Europe."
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
      skillsLabel: "Languages & tools I use",
      skillsFamiliar: "Also used (basic level)",
      p1Desc:
        "Team project (university course): a dependency-free retail & loyalty CRM prototype built with the Python standard library and SQLite. My part was app.py: role-based login, lockout after repeated wrong passwords, session expiry, and the atomic purchase transaction that updates stock and loyalty points together.",
      p2Desc:
        "Machine learning predictor that analyzes problem attributes and metadata to estimate Codeforces problem difficulty ratings.",
      p3Desc: "Room availability checker: a small web app for checking which rooms are free, built with Bolt.new.",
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
    privacy: {
      heading: "Privacy",
      text:
        "This site publishes only public academic and professional information that I chose to share. It does not show phone numbers, grades, addresses or documents. The contact form does not send or store anything on a server: it only opens your own email app with a pre-filled draft. The only thing saved in your browser is your language choice (localStorage)."
    },
    footer: {
      copyright: "© 2026 Nurislam Syrgabayev. Built with semantic HTML, Tailwind CSS & Vanilla JS."
    }
  },

  kk: {
    meta: {
      title: "Нұрислам Сырғабаев — ҚБТУ студенті және Codeforces Master",
      description:
        "Нұрислам Сырғабаевтың жеке академиялық және бағдарламалық инженерия портфолиосы — ҚБТУ Computer Science студенті, Codeforces Master (2179), ICPC Солтүстік Еуразия финалисі."
    },
    a11y: {
      skip: "Негізгі мазмұнға өту",
      primaryNav: "Негізгі навигация",
      mobileNav: "Мобильді навигация",
      langGroup: "Тілді таңдау",
      menu: "Навигация мәзірін ашу немесе жабу"
    },
    nav: {
      education: "Білім",
      subjects: "Пәндер",
      activities: "Жетістіктер",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс"
    },
    hero: {
      badge: "Алматы, Қазақстан · SWE тағылымдамаларына ашық",
      name: "Нұрислам Сырғабаев",
      tagline: "ҚБТУ CS студенті | Codeforces Master және ICPC Солтүстік Еуразия финалисі | Алгоритмдер және бағдарламалық инженерия",
      bio: "Қазақ-Британ Техникалық Университетінің (ҚБТУ) Computer Science мамандығының 3-курс студенті. Алгоритмдер, деректер құрылымдары және бағдарламалық инженерия бойынша терең білімім бар. Халықаралық бағдарламалау олимпиадаларындағы тәжірибемді нақты жүйелерді жобалауда қолданамын.",
      cfBtn: "Codeforces (Master · 2179)",
      contactBtn: "Байланысу",
      glance: "Қысқаша",
      stat1: "Codeforces максималды рейтингі · Master",
      stat2: "ICPC Солтүстік Еуразия финалы 2025-тегі орын",
      stat3: "ICPC Солтүстік Еуразия финалы (2024, 2025)",
      stat4: "олимпиада медалі (IZhO, Еуразиялық командалық олимпиада)"
    },
    activities: {
      heading: "Жетістіктер мен белсенділік",
      hobbiesTitle: "Менторлық және бос уақыт",
      hobby1: "Менторлық: Жас оқушылар мен студенттерге алгоритмдік ойлауды дамытуға және олимпиадаларға дайындалуға көмектесу.",
      hobby2: "Футбол: денсаулық пен командалық жұмыс үшін ойнайтын командалық спорт түрі.",
      hobby3: "Үстел теннисі: реакция мен зейінді дамытатын жылдам ойын."
    },
    plans: {
      heading: "Болашақ жоспарлар",
      title: "Мансап және академиялық жоспар",
      desc:
        "Қазіргі уақытта ҚБТУ-да Computer Science / IT бакалавриатын аяқтап жатырмын. Алдағы мақсатым — әлемдік деңгейдегі технологиялық компанияларда бағдарламалық инженерия (SWE) тағылымдамасынан өту және Еуропада магистратурада білімімді жалғастыру."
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
      skillsLabel: "Қолданатын тілдер мен құралдар",
      skillsFamiliar: "Сондай-ақ қолданғанмын (бастапқы деңгей)",
      p1Desc:
        "Командалық жоба (университет курсы): Python стандартты кітапханасы мен SQLite негізінде сыртқы тәуелділіксіз жасалған бөлшек сауда және бонус бағдарламасына арналған CRM прототипі. Менің бөлігім — app.py: рөлдік кіру, бірнеше рет қате құпиясөз енгізгенде бұғаттау, сессия мерзімінің өтуі және тауар қалдығы мен бонустарды бірге жаңартатын атомарлық сатып алу транзакциясы.",
      p2Desc:
        "Есеп сипаттамалары мен метадеректерін талдау арқылы Codeforces есептерінің күрделілік рейтингін болжайтын машиналық оқыту моделі.",
      p3Desc: "Бос бөлмелерді тексеруге арналған шағын веб-қосымша, Bolt.new көмегімен жасалған.",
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
    privacy: {
      heading: "Құпиялылық",
      text:
        "Бұл сайтта тек мен бөлісуді өзім таңдаған ашық академиялық және кәсіби ақпарат жарияланады. Телефон нөмірлері, бағалар, мекенжайлар немесе құжаттар көрсетілмейді. Байланыс формасы серверге ешқандай дерек жібермейді және сақтамайды: ол тек сіздің пошта қолданбаңызды дайын хатпен ашады. Браузерде тек таңдалған тіл (localStorage) сақталады."
    },
    footer: {
      copyright: "© 2026 Нұрислам Сырғабаев. Семантикалық HTML, Tailwind CSS және Vanilla JS көмегімен жасалған."
    }
  },

  ru: {
    meta: {
      title: "Нурислам Сыргабаев — Студент КБТУ и Codeforces Master",
      description:
        "Личное академическое и инженерное портфолио Нурислама Сыргабаева — студент Computer Science в КБТУ, Codeforces Master (2179), финалист ICPC Северной Евразии."
    },
    a11y: {
      skip: "Перейти к основному содержанию",
      primaryNav: "Основная навигация",
      mobileNav: "Мобильная навигация",
      langGroup: "Выбор языка",
      menu: "Открыть или закрыть меню навигации"
    },
    nav: {
      education: "Образование",
      subjects: "Дисциплины",
      activities: "Достижения",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакт"
    },
    hero: {
      badge: "Алматы, Казахстан · Открыт к SWE-стажировкам",
      name: "Нурислам Сыргабаев",
      tagline: "Студент CS в КБТУ | Codeforces Master и финалист ICPC Северной Евразии | Алгоритмы и программная инженерия",
      bio: "Студент 3-го курса Computer Science в Казахстанско-Британском Техническом Университете (КБТУ) с сильной базой в алгоритмах, структурах данных и разработке ПО. Призёр международных олимпиад по программированию, применяющий системный подход к инженерным задачам.",
      cfBtn: "Codeforces (Master · 2179)",
      contactBtn: "Связаться",
      glance: "Коротко",
      stat1: "максимальный рейтинг Codeforces · Master",
      stat2: "место в финале ICPC Северной Евразии 2025",
      stat3: "финала ICPC Северной Евразии (2024, 2025)",
      stat4: "олимпиадные медали (IZhO, Евразийская командная олимпиада)"
    },
    activities: {
      heading: "Достижения и внеучебная деятельность",
      hobbiesTitle: "Менторство и внеучебная активность",
      hobby1: "Менторство: Помощь школьникам и студентам в освоении алгоритмов и подготовке к олимпиадам по программированию.",
      hobby2: "Футбол: командный вид спорта, который помогает держать форму и работать в команде.",
      hobby3: "Настольный теннис: быстрая игра, которая тренирует реакцию и концентрацию."
    },
    plans: {
      heading: "Планы на будущее",
      title: "Карьерный и академический вектор",
      desc:
        "Завершаю бакалавриат по направлению Computer Science / IT в КБТУ. Ближайшая цель — прохождение стажировок по программной инженерии (SWE) в ведущих мировых технологических компаниях, а затем поступление в магистратуру в Европе."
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
      c1Title: "Программная инженерия с применением ИИ (AI-Powered SWE)",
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
      skillsLabel: "Языки и инструменты, которые я использую",
      skillsFamiliar: "Также использовал (базовый уровень)",
      p1Desc:
        "Командный проект (университетский курс): прототип CRM для розничного магазина с программой лояльности на стандартной библиотеке Python и SQLite, без внешних зависимостей. Моя часть — app.py: вход с ролями, блокировка после нескольких неверных паролей, истечение сессии и атомарная транзакция покупки, которая одновременно обновляет остатки и бонусы.",
      p2Desc:
        "Модель машинного обучения, анализирующая метаданные и теги задач для предсказания их рейтинговой сложности на Codeforces.",
      p3Desc: "Небольшое веб-приложение для проверки свободных помещений, созданное с помощью Bolt.new.",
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
    privacy: {
      heading: "Конфиденциальность",
      text:
        "На сайте опубликована только публичная академическая и профессиональная информация, которой я сам решил поделиться. Здесь нет номеров телефонов, оценок, адресов или документов. Форма связи ничего не отправляет и не хранит на сервере: она лишь открывает ваше почтовое приложение с готовым черновиком. В браузере сохраняется только выбранный язык (localStorage)."
    },
    footer: {
      copyright: "© 2026 Нурислам Сыргабаев. Разработано на семантическом HTML, Tailwind CSS и Vanilla JS."
    }
  },

  tr: {
    meta: {
      title: "Nurislam Syrgabayev — KBTÜ Bilgisayar Bilimleri Öğrencisi & Codeforces Master",
      description:
        "Nurislam Syrgabayev'in kişisel akademik ve yazılım mühendisliği portfolyosu — KBTÜ Bilgisayar Bilimleri öğrencisi, Codeforces Master (2179), ICPC Kuzey Avrasya Finalisti."
    },
    a11y: {
      skip: "Ana içeriğe geç",
      primaryNav: "Ana gezinme",
      mobileNav: "Mobil gezinme",
      langGroup: "Dil seçimi",
      menu: "Gezinme menüsünü aç veya kapat"
    },
    nav: {
      education: "Eğitim",
      subjects: "Dersler",
      activities: "Başarılar",
      projects: "Projeler",
      plans: "Planlar",
      contact: "İletişim"
    },
    hero: {
      badge: "Almatı, Kazakistan · Yazılım Mühendisliği Stajlarına Açık",
      name: "Nurislam Syrgabayev",
      tagline: "KBTÜ Bilgisayar Bilimleri Öğrencisi | Codeforces Master & ICPC Kuzey Avrasya Finalisti | Algoritmalar ve Yazılım Mühendisliği",
      bio: "Kazak-İngiliz Teknik Üniversitesi'nde (KBTÜ) algoritma, veri yapıları ve yazılım mühendisliği temeline sahip 3. sınıf Bilgisayar Bilimleri öğrencisiyim. Uluslararası programlama yarışmalarındaki derecelerimi gerçek dünya yazılım sistemlerine aktarıyorum.",
      cfBtn: "Codeforces (Master · 2179)",
      contactBtn: "İletişime Geç",
      glance: "Bir bakışta",
      stat1: "Codeforces maksimum puanı · Master",
      stat2: "ICPC Kuzey Avrasya Finali 2025 sıralaması",
      stat3: "ICPC Kuzey Avrasya Finali (2024, 2025)",
      stat4: "olimpiyat madalyası (IZhO, Avrasya Takım Olimpiyatı)"
    },
    activities: {
      heading: "Başarılar ve Etkinlikler",
      hobbiesTitle: "Mentorluk ve Ders Dışı Aktiviteler",
      hobby1: "Mentorluk: Genç öğrencilere problem çözme alışkanlığı kazandırmak ve programlama olimpiyatlarına hazırlanmalarına destek olmak.",
      hobby2: "Futbol: formda kalmak ve takım çalışması için oynadığım bir takım sporu.",
      hobby3: "Masa tenisi: refleksleri ve odaklanmayı geliştiren hızlı bir oyun."
    },
    plans: {
      heading: "Gelecek Planları",
      title: "Kariyer ve Akademik Yol Haritası",
      desc:
        "KBTÜ'de Bilgisayar Bilimleri / Bilişim Teknolojileri lisans eğitimime devam ediyorum. Yakın dönem hedefim dünya çapındaki teknoloji şirketlerinde yazılım mühendisliği (SWE) stajları yapmak ve ardından Avrupa'da yüksek lisans eğitimine başlamaktır."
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
      skillsLabel: "Kullandığım diller ve araçlar",
      skillsFamiliar: "Ayrıca kullandım (temel düzey)",
      p1Desc:
        "Takım projesi (üniversite dersi): Python standart kütüphanesi ve SQLite ile harici bağımlılık olmadan geliştirilen perakende ve sadakat programı CRM prototipi. Benim kısmım app.py idi: rol tabanlı giriş, art arda yanlış şifreden sonra kilitleme, oturum zaman aşımı ve stok ile sadakat puanlarını birlikte güncelleyen atomik satın alma işlemi.",
      p2Desc:
        "Problem özelliklerini ve meta verilerini analiz ederek Codeforces problem zorluk derecelerini tahmin eden makine öğrenmesi aracı.",
      p3Desc: "Hangi odaların boş olduğunu kontrol etmek için Bolt.new ile geliştirilmiş küçük bir web uygulaması.",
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
    privacy: {
      heading: "Gizlilik",
      text:
        "Bu sitede yalnızca paylaşmayı kendim seçtiğim herkese açık akademik ve profesyonel bilgiler yer alır. Telefon numarası, not, adres veya belge yayınlanmaz. İletişim formu bir sunucuya veri göndermez ve saklamaz; yalnızca e-posta uygulamanızı hazır bir taslakla açar. Tarayıcıda yalnızca dil tercihiniz (localStorage) saklanır."
    },
    footer: {
      copyright: "© 2026 Nurislam Syrgabayev. Semantik HTML, Tailwind CSS ve Vanilla JS ile geliştirilmiştir."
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

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    const translated = getNestedValue(dict, key);
    if (translated) {
      el.setAttribute("aria-label", translated);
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