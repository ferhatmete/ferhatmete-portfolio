export type Lang = "tr" | "en";

export const contact = {
  email: "ferhatmete9224@gmail.com",
  phone: "+905340152462",
  phoneLabel: { tr: "0534 015 24 62", en: "+90 534 015 24 62" },
  github: "https://github.com/ferhatmete",
  linkedin: "https://www.linkedin.com/in/fmete34/",
  cv: { tr: "/Ferhat_Mete_CV_TR.pdf", en: "/Ferhat_Mete_CV_EN.pdf" },
};

type Job = {
  role: string;
  company: string;
  period: string;
  start: string; // ISO month, for <time>
  summary: string;
  points: string[];
  stack: string[];
};

type Project = {
  name: string;
  tagline: string;
  url: string;
  facts: string[];
  description: string;
  points: string[];
  stack: string[];
};

type ShipLogItem = { date: string; iso: string; text: string; href?: string };

type Copy = {
  nav: { experience: string; projects: string; contact: string; cv: string; langSwitch: string };
  hero: { greeting: string; headline: string; body: string; ctaCv: string; ctaMail: string; open: string };
  log: { title: string; items: ShipLogItem[] };
  experience: { title: string; intro: string; jobs: Job[] };
  projects: { title: string; intro: string; items: Project[]; store: string };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: { title: string; items: { school: string; detail: string; period: string }[] };
  contact: { title: string; body: string; mail: string; call: string };
  footer: string;
  stats: { value: number; decimals?: number; suffix: string; label: string }[];
  ui: { delivered: string; inTransit: string; tracking: string; stackLabel: string; scanning: string; kcal: string; macros: [string, string, string]; daily: string; card: string; skip: string };
};

export const copy: Record<Lang, Copy> = {
  tr: {
    nav: { experience: "Deneyim", projects: "Projeler", contact: "İletişim", cv: "CV indir", langSwitch: "English" },
    hero: {
      greeting: "Merhaba, ben Ferhat.",
      headline: "Arayüz geliştiriyorum. Gerektiğinde uygulamanın tamamını da.",
      body:
        "İstanbul'da yaşayan Frontend Developer'ım. 4,5 yılı aşkın süredir React, TypeScript ve React Native ile lojistik panelleri, cihaz takip ekranları ve kurumsal web siteleri geliştiriyorum. İki mobil uygulamamı da baştan sona kendim yazıp Google Play'de yayına aldım.",
      ctaCv: "CV'yi indir",
      ctaMail: "E-posta gönder",
      open: "Yeni bir frontend pozisyonu arıyorum",
    },
    log: {
      title: "Yayına aldıklarım",
      items: [
        { date: "Ağustos 2026", iso: "2026-08", text: "CalorieSignal Google Play'de yayında", href: "#calorie-signal" },
        { date: "2025", iso: "2025-12", text: "Asteria Google Play'de yayına çıktı, bugün 100'ü aşkın indirmesi var", href: "#asteria" },
        { date: "2023 – 2026", iso: "2023-08", text: "iyziShip mobil uygulaması React Native ile sıfırdan yazıldı", href: "#iyziship" },
        { date: "2023", iso: "2023-11", text: "Sayfa tasarımlarını yaptığım emaayakkabi.com, Altın Örümcek'te kategori ikincisi oldu", href: "#igo" },
      ],
    },
    experience: {
      title: "Deneyim",
      intro: "Ajansta başladım, Ar-Ge'den geçip bir lojistik ürününde 3 yılı aşkın süre çalıştım.",
      jobs: [
        {
          role: "Frontend Developer",
          company: "iyziShip",
          period: "Ağustos 2023 – Ekim 2026",
          start: "2023-08",
          summary: "E-ticaret gönderilerinin yönetildiği kargo platformu.",
          points: [
            "Platformun web arayüzlerini React, TypeScript ve SCSS ile geliştirdim.",
            "Şirketin mobil uygulamasını React Native (Expo) ile sıfırdan yazdım: kimlik doğrulama, gönderi ve finans istatistiklerini gösteren kontrol paneli, profil ekranları.",
            "REST API servis katmanını ve EAS derleme yapılandırmasını kurdum.",
          ],
          stack: ["React", "TypeScript", "React Native", "Expo", "SCSS"],
        },
        {
          role: "Frontend Developer",
          company: "Sercair",
          period: "Ocak 2023 – Ağustos 2023",
          start: "2023-01",
          summary: "Hava temizleme cihazları üreten Ar-Ge şirketi.",
          points: [
            "Ar-Ge ekibi için cihazların uzaktan takip edildiği yönetim panellerini geliştirdim.",
            "Panelleri REST API'lerle entegre ederek cihaz verilerinin arayüzde izlenmesini sağladım.",
          ],
          stack: ["React", "Next.js", "SCSS", "REST API"],
        },
        {
          role: "Junior Frontend Developer",
          company: "iGOA İmalathane",
          period: "Mart 2022 – Ocak 2023",
          start: "2022-03",
          summary: "İstanbul merkezli dijital ajans.",
          points: [
            "Halk Yatırım kurumsal web sitesinin frontend geliştirmesini yaptım.",
            "EMA Safety Shoes (emaayakkabi.com) web sitesinin sayfa tasarımlarını yaptım; proje 21. Altın Örümcek Ödülleri'nde Üretim ve Sanayi kategorisinde ikinci oldu.",
            "Ajansın müşteri projelerinde duyarlı ve tarayıcılar arası uyumlu arayüzler geliştirdim.",
          ],
          stack: ["HTML", "CSS", "SCSS", "JavaScript", "Bootstrap"],
        },
      ],
    },
    projects: {
      title: "Kendi uygulamalarım",
      intro: "İşten bağımsız, tasarımdan backend'e ve mağaza sürecine kadar tek başıma geliştirdiğim iki uygulama.",
      store: "Google Play'de aç",
      items: [
        {
          name: "CalorieSignal",
          tagline: "Yemeğin fotoğrafını çek, kalorisini ve makrolarını gör.",
          url: "https://play.google.com/store/apps/details?id=com.caloriesignal.app",
          facts: ["Sağlık ve Fitness", "Türkçe ve İngilizce", "Premium abonelik"],
          description:
            "Yapay zekâ destekli kalori ve makro takibi. Fotoğraftan tahmin edilen değerler kaydedilmeden önce düzenlenebiliyor; öğün planlama, hatırlatıcılar ve haftalık ilerleme özeti de uygulamada.",
          points: [
            "Mobil uygulama: Expo, React Native ve TypeScript",
            "API: Node.js, Express, PostgreSQL ve Prisma",
            "Abonelik altyapısı, mağaza gizlilik beyanları ve mağaza optimizasyonu",
          ],
          stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
        },
        {
          name: "Asteria",
          tagline: "Günlük burç yorumları, doğum haritası ve tarot.",
          url: "https://play.google.com/store/apps/details?id=com.ferhatmete.asteria",
          facts: ["100+ indirme", "Türkçe ve İngilizce"],
          description:
            "İlk mobil uygulamam. Burç yorumlarını uygulama için geliştirdiğim kendi dil modeli üretiyor. Kapalı test, sürüm yönetimi ve mağaza onay süreçlerini burada öğrendim.",
          points: [
            "React Native ve Expo ile mobil uygulama, Node.js ile backend",
            "AdMob reklam entegrasyonu, R8 ile derleme optimizasyonu",
          ],
          stack: ["React Native", "Expo", "TypeScript", "Node.js"],
        },
      ],
    },
    skills: {
      title: "Kullandığım teknolojiler",
      groups: [
        { name: "Diller", items: ["TypeScript", "JavaScript", "HTML", "CSS", "SCSS"] },
        { name: "Web", items: ["React", "Next.js", "Redux", "Tailwind CSS", "Bootstrap"] },
        { name: "Mobil", items: ["React Native", "Expo", "EAS", "Google Play Console"] },
        { name: "Backend ve araçlar", items: ["Node.js", "Express", "PostgreSQL", "Prisma", "Git", "Figma"] },
      ],
    },
    education: {
      title: "Eğitim",
      items: [
        { school: "Hitit Üniversitesi", detail: "Maliye, lisans", period: "2016 – 2021" },
        { school: "Technical University of Košice", detail: "Finans, Erasmus+ değişim programı, Slovakya", period: "2019 – 2020" },
        { school: "Kodluyoruz", detail: "Frontend Web Development Bootcamp, Patika.dev", period: "2022" },
      ],
    },
    contact: {
      title: "Birlikte çalışalım",
      body: "Frontend ya da React Native pozisyonları için görüşmeye hazırım. En hızlı e-postayla ulaşırsınız.",
      mail: "E-posta",
      call: "Telefon",
    },
    footer: "Bu siteyi React, TypeScript ve Vite ile kendim geliştirdim.",
    stats: [
      { value: 4.5, decimals: 1, suffix: "+", label: "yıl deneyim" },
      { value: 3, suffix: "", label: "şirket" },
      { value: 2, suffix: "", label: "yayındaki uygulama" },
      { value: 100, suffix: "+", label: "Asteria indirmesi" },
    ],
    ui: {
      delivered: "Teslim edildi",
      inTransit: "Yolda",
      tracking: "Takip no: FM-2026",
      stackLabel: "Her gün kullandığım teknolojiler",
      scanning: "Taranıyor",
      kcal: "kcal",
      macros: ["Protein", "Karbonhidrat", "Yağ"],
      daily: "Günün yorumu",
      card: "Yıldız",
      skip: "İçeriğe geç",
    },
  },
  en: {
    nav: { experience: "Experience", projects: "Projects", contact: "Contact", cv: "Download CV", langSwitch: "Türkçe" },
    hero: {
      greeting: "Hi, I'm Ferhat.",
      headline: "I build interfaces. And, when needed, the whole app.",
      body:
        "I'm a Frontend Developer based in Istanbul. For 4.5+ years I've built logistics dashboards, device monitoring screens and corporate websites with React, TypeScript and React Native. I also wrote and shipped two mobile apps of my own to Google Play.",
      ctaCv: "Download CV",
      ctaMail: "Send an email",
      open: "Open to new frontend roles",
    },
    log: {
      title: "Things I've shipped",
      items: [
        { date: "Aug 2026", iso: "2026-08", text: "CalorieSignal went live on Google Play", href: "#calorie-signal" },
        { date: "2025", iso: "2025-12", text: "Asteria launched on Google Play and now has 100+ downloads", href: "#asteria" },
        { date: "2023 – 2026", iso: "2023-08", text: "Built the iyziShip mobile app from scratch in React Native", href: "#iyziship" },
        { date: "2023", iso: "2023-11", text: "emaayakkabi.com, which I designed pages for, took second place at the Golden Spider Awards", href: "#igo" },
      ],
    },
    experience: {
      title: "Experience",
      intro: "Started at an agency, moved through R&D, then spent 3+ years on a logistics product.",
      jobs: [
        {
          role: "Frontend Developer",
          company: "iyziShip",
          period: "Aug 2023 – Oct 2026",
          start: "2023-08",
          summary: "A shipping platform for e-commerce sellers.",
          points: [
            "Built the platform's web interfaces with React, TypeScript and SCSS.",
            "Wrote the company's mobile app from scratch with React Native (Expo): authentication, a dashboard with shipment and financial statistics, and profile screens.",
            "Set up the REST API service layer and EAS build configuration.",
          ],
          stack: ["React", "TypeScript", "React Native", "Expo", "SCSS"],
        },
        {
          role: "Frontend Developer",
          company: "Sercair",
          period: "Jan 2023 – Aug 2023",
          start: "2023-01",
          summary: "An R&D company building air purification devices.",
          points: [
            "Built admin dashboards for the R&D team to monitor devices remotely.",
            "Integrated the dashboards with REST APIs to display live device data.",
          ],
          stack: ["React", "Next.js", "SCSS", "REST API"],
        },
        {
          role: "Junior Frontend Developer",
          company: "iGOA İmalathane",
          period: "Mar 2022 – Jan 2023",
          start: "2022-03",
          summary: "A digital agency based in Istanbul.",
          points: [
            "Built the frontend of Halk Yatırım's corporate website.",
            "Designed the page layouts of the EMA Safety Shoes website (emaayakkabi.com), which won second place in Manufacturing & Industry at the 21st Golden Spider Awards.",
            "Built responsive, cross-browser interfaces for client projects.",
          ],
          stack: ["HTML", "CSS", "SCSS", "JavaScript", "Bootstrap"],
        },
      ],
    },
    projects: {
      title: "My own apps",
      intro: "Two apps I built on my own, from design and backend to the store release.",
      store: "Open on Google Play",
      items: [
        {
          name: "CalorieSignal",
          tagline: "Snap your meal, see its calories and macros.",
          url: "https://play.google.com/store/apps/details?id=com.caloriesignal.app",
          facts: ["Health & Fitness", "Turkish and English", "Premium subscription"],
          description:
            "AI-assisted calorie and macro tracking. Estimates from a photo can be edited before saving, with meal planning, reminders and a weekly progress review.",
          points: [
            "Mobile app: Expo, React Native and TypeScript",
            "API: Node.js, Express, PostgreSQL and Prisma",
            "Subscriptions, store privacy declarations and store optimization",
          ],
          stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
        },
        {
          name: "Asteria",
          tagline: "Daily horoscopes, birth charts and tarot.",
          url: "https://play.google.com/store/apps/details?id=com.ferhatmete.asteria",
          facts: ["100+ downloads", "Turkish and English"],
          description:
            "My first mobile app. Horoscopes are generated by a language model I built for the app. It's where I learned closed testing, release management and store reviews.",
          points: [
            "Mobile app with React Native and Expo, backend with Node.js",
            "AdMob integration and R8 build optimization",
          ],
          stack: ["React Native", "Expo", "TypeScript", "Node.js"],
        },
      ],
    },
    skills: {
      title: "What I work with",
      groups: [
        { name: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS", "SCSS"] },
        { name: "Web", items: ["React", "Next.js", "Redux", "Tailwind CSS", "Bootstrap"] },
        { name: "Mobile", items: ["React Native", "Expo", "EAS", "Google Play Console"] },
        { name: "Backend & tools", items: ["Node.js", "Express", "PostgreSQL", "Prisma", "Git", "Figma"] },
      ],
    },
    education: {
      title: "Education",
      items: [
        { school: "Hitit University", detail: "B.Sc. in Public Finance", period: "2016 – 2021" },
        { school: "Technical University of Košice", detail: "Finance, Erasmus+ exchange, Slovakia", period: "2019 – 2020" },
        { school: "Kodluyoruz", detail: "Frontend Web Development Bootcamp, Patika.dev", period: "2022" },
      ],
    },
    contact: {
      title: "Let's work together",
      body: "I'm available for frontend and React Native roles. Email is the fastest way to reach me.",
      mail: "Email",
      call: "Phone",
    },
    footer: "I built this site myself with React, TypeScript and Vite.",
    stats: [
      { value: 4.5, decimals: 1, suffix: "+", label: "years of experience" },
      { value: 3, suffix: "", label: "companies" },
      { value: 2, suffix: "", label: "apps live" },
      { value: 100, suffix: "+", label: "Asteria downloads" },
    ],
    ui: {
      delivered: "Delivered",
      inTransit: "In transit",
      tracking: "Tracking no: FM-2026",
      stackLabel: "Tools I use every day",
      scanning: "Scanning",
      kcal: "kcal",
      macros: ["Protein", "Carbs", "Fat"],
      daily: "Today's reading",
      card: "The Star",
      skip: "Skip to content",
    },
  },
};
