"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const languages = [
  ["en", "English"], ["zh", "中文"], ["fr", "Français"], ["it", "Italiano"],
  ["pt", "Português"], ["vi", "Tiếng Việt"], ["no", "Norsk"], ["ar", "العربية"],
  ["fa", "فارسی"], ["he", "עברית"],
] as const;

const copy = {
  en: { nav1: "Power stations", nav2: "Use cases", nav3: "Why Bossom", nav4: "Contact", eyebrow: "Portable energy, thoughtfully designed", hero: "Power what matters. Wherever life goes.", sub: "China's First-Tier Distributor | BOSSOM\nFrom peaceful nights in the great outdoors to reliable backup power at home, BOSSOM provides flexible, dependable energy to keep you powered through every important moment.", shop: "Explore power", talk: "Talk to us", featured: "Built for real life", featuredSub: "A focused range for travel, work, home and beyond.", use: "One power ecosystem. Every possibility.", why: "Energy that feels effortless", contact: "Let’s build your power solution", contactSub: "Tell us what you need to run, where you use it and how long you need it powered.", email: "Email sales", wechat: "Connect on WeChat" },
  zh: { nav1: "移动电源", nav2: "使用场景", nav3: "品牌优势", nav4: "联系我们", eyebrow: "便携能源，精心设计", hero: "为重要的一切供电，生活走到哪里都从容。", sub: "从静谧户外到安心家庭备电，Bossom 以清洁、灵活的能源，让生活持续向前。", shop: "探索产品", talk: "咨询我们", featured: "为真实生活而生", featuredSub: "聚焦旅行、工作、家庭与更多场景的能源产品矩阵。", use: "一套能源生态，无限使用可能", why: "让用电轻松无感", contact: "一起打造你的能源方案", contactSub: "告诉我们你要为哪些设备供电、在哪里使用，以及需要多长续航。", email: "邮件咨询", wechat: "微信联系" },
  fr: { nav1: "Stations d’énergie", nav2: "Usages", nav3: "Pourquoi Bossom", nav4: "Contact", eyebrow: "L’énergie portable, bien pensée", hero: "L’énergie essentielle, partout avec vous.", sub: "Du plein air à l’alimentation de secours, Bossom offre une énergie propre et flexible.", shop: "Découvrir", talk: "Nous contacter", featured: "Conçu pour la vraie vie", featuredSub: "Une gamme ciblée pour le voyage, le travail et la maison.", use: "Une énergie. Toutes les possibilités.", why: "L’énergie en toute simplicité", contact: "Créons votre solution", contactSub: "Dites-nous quoi alimenter, où et pendant combien de temps.", email: "E-mail", wechat: "WeChat" },
  it: { nav1: "Power station", nav2: "Utilizzi", nav3: "Perché Bossom", nav4: "Contatti", eyebrow: "Energia portatile, ben progettata", hero: "Energia per ciò che conta, ovunque.", sub: "Dall’outdoor al backup domestico, energia pulita e flessibile.", shop: "Scopri", talk: "Contattaci", featured: "Pensata per la vita reale", featuredSub: "Una gamma per viaggio, lavoro e casa.", use: "Un ecosistema. Infinite possibilità.", why: "Energia senza pensieri", contact: "Creiamo la tua soluzione", contactSub: "Dicci cosa devi alimentare, dove e per quanto tempo.", email: "Email", wechat: "WeChat" },
  pt: { nav1: "Estações de energia", nav2: "Aplicações", nav3: "Por que Bossom", nav4: "Contato", eyebrow: "Energia portátil, bem pensada", hero: "Energia para o que importa, onde for.", sub: "Do ar livre ao backup residencial, energia limpa e flexível.", shop: "Explorar", talk: "Fale conosco", featured: "Feita para a vida real", featuredSub: "Uma linha para viagem, trabalho e casa.", use: "Um ecossistema. Toda possibilidade.", why: "Energia sem esforço", contact: "Vamos criar sua solução", contactSub: "Conte o que precisa alimentar, onde e por quanto tempo.", email: "E-mail", wechat: "WeChat" },
  vi: { nav1: "Trạm điện", nav2: "Ứng dụng", nav3: "Vì sao Bossom", nav4: "Liên hệ", eyebrow: "Năng lượng di động, thiết kế tinh tế", hero: "Cấp điện cho điều quan trọng, ở mọi nơi.", sub: "Từ dã ngoại đến dự phòng tại nhà, Bossom mang đến nguồn điện sạch, linh hoạt.", shop: "Khám phá", talk: "Liên hệ", featured: "Cho cuộc sống thực", featuredSub: "Dải sản phẩm cho du lịch, công việc và gia đình.", use: "Một hệ sinh thái. Mọi khả năng.", why: "Năng lượng thật dễ dàng", contact: "Cùng tạo giải pháp của bạn", contactSub: "Cho chúng tôi biết thiết bị, địa điểm và thời gian sử dụng.", email: "Email", wechat: "WeChat" },
  no: { nav1: "Kraftstasjoner", nav2: "Bruksområder", nav3: "Hvorfor Bossom", nav4: "Kontakt", eyebrow: "Bærbar energi, gjennomtenkt design", hero: "Kraft til det som betyr noe. Overalt.", sub: "Fra friluftsliv til reservekraft hjemme – ren og fleksibel energi.", shop: "Utforsk", talk: "Kontakt oss", featured: "Bygget for virkeligheten", featuredSub: "Et sortiment for reise, arbeid og hjem.", use: "Ett energisystem. Alle muligheter.", why: "Uanstrengt energi", contact: "La oss bygge løsningen", contactSub: "Fortell hva du vil drive, hvor og hvor lenge.", email: "E-post", wechat: "WeChat" },
  ar: { nav1: "محطات الطاقة", nav2: "الاستخدامات", nav3: "لماذا Bossom", nav4: "اتصل بنا", eyebrow: "طاقة محمولة بتصميم مدروس", hero: "طاقة لما يهمك، أينما ذهبت.", sub: "من الرحلات إلى الطاقة الاحتياطية للمنزل، طاقة نظيفة ومرنة.", shop: "استكشف", talk: "تحدث معنا", featured: "مصممة للحياة الواقعية", featuredSub: "مجموعة للسفر والعمل والمنزل.", use: "نظام واحد. إمكانيات بلا حدود.", why: "طاقة بكل سهولة", contact: "لنصمم حل الطاقة الخاص بك", contactSub: "أخبرنا ماذا تريد تشغيله وأين وكم من الوقت.", email: "البريد الإلكتروني", wechat: "WeChat" },
  fa: { nav1: "نیروگاه‌ها", nav2: "کاربردها", nav3: "چرا Bossom", nav4: "تماس", eyebrow: "انرژی قابل حمل با طراحی هوشمند", hero: "انرژی برای آنچه مهم است، همه جا.", sub: "از طبیعت تا برق پشتیبان خانه، انرژی پاک و انعطاف‌پذیر.", shop: "مشاهده", talk: "تماس", featured: "برای زندگی واقعی", featuredSub: "مجموعه‌ای برای سفر، کار و خانه.", use: "یک اکوسیستم، بی‌نهایت امکان.", why: "انرژی آسان", contact: "راهکار شما را بسازیم", contactSub: "بگویید چه چیزی، کجا و چه مدت باید روشن بماند.", email: "ایمیل", wechat: "WeChat" },
  he: { nav1: "תחנות כוח", nav2: "שימושים", nav3: "למה Bossom", nav4: "יצירת קשר", eyebrow: "אנרגיה ניידת, בעיצוב חכם", hero: "כוח למה שחשוב, בכל מקום.", sub: "מהשטח ועד גיבוי ביתי — אנרגיה נקייה וגמישה.", shop: "לגלות", talk: "דברו איתנו", featured: "נבנה לחיים עצמם", featuredSub: "מגוון לנסיעות, עבודה ובית.", use: "מערכת אחת. כל האפשרויות.", why: "אנרגיה ללא מאמץ", contact: "נבנה את הפתרון שלכם", contactSub: "ספרו לנו מה להפעיל, היכן ולכמה זמן.", email: "אימייל", wechat: "WeChat" },
};

type Lang = keyof typeof copy;
const imgs = {
  hero: "/images/hero-campaign-logo.jpg", bottomVisual: "/images/contact-power-solution-v3.png", flagship: "/images/flagship-bossom.png", wild: "/images/wild-bossom-v2.png",
  compact: "/images/compact-range-bossom-v2.png", camp: "/images/camp-bossom.png", night: "/images/night-bossom.png",
  home: "/images/home-bossom.png", tech: "/images/energy-effortless-left-v3.png", studio: "/images/studio.jpg",
  commercial: "/images/commercial-bossom.png", utility: "/images/utility-bossom.jpg", field: "/images/field-bossom.png",
  rv: "/images/rv-bossom.png", jungle: "/images/jungle-bossom.png", workshop: "/images/night-bossom.png",
  solarRv: "/images/solar-rv-bossom.png", alpine: "/images/alpine-bossom.png", atlasBlack: "/images/flagship-bossom.png",
  atlasNeon: "/images/performance-personality-1.png", atlasRed: "/images/performance-personality-2.png", compactRange: "/images/compact-range-bossom-v2.png",
};

const heroSlides = [
  { image: imgs.hero, label: "Outdoor freedom", position: "center" },
  { image: "/images/hero-slide-2-v2.png", label: "Smart home energy", position: "center" },
  { image: "/images/hero-kitchen-backup.png", label: "Whole-home backup", position: "center" },
  { image: "/images/hero-ev-home.png", label: "Home and EV power", position: "center" },
  { image: "/images/hero-rv-desert.png", label: "Road-trip independence", position: "center" },
];

const gfCatalog = [
  [
    "LFP Prismatic Cells",
    [
      {
        "name": "100 Ah · 120.3 mm",
        "image": "/images/gf-7-100-ah-120-3-mm.webp",
        "specs": [
          [
            "Application",
            "Energy storage systems"
          ],
          [
            "Cell type",
            "LFP, prismatic aluminum case"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "100"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "47.8 × 174.2 × 120.3"
          ],
          [
            "Weight (kg)",
            "≤2.15"
          ],
          [
            "Energy density (Wh/kg)",
            "155"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0P"
          ],
          [
            "Cycle life (cycles)",
            "≥3000 @ 25°C, 1C/1C, 100% DOD, 80% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "100 Ah · 132.3 mm",
        "image": "/images/gf-7-100-ah-132-3-mm.webp",
        "specs": [
          [
            "Application",
            "Energy storage systems"
          ],
          [
            "Cell type",
            "LFP, prismatic aluminum case"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "100"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "47.8 × 174.2 × 132.3"
          ],
          [
            "Weight (kg)",
            "≤2.25"
          ],
          [
            "Energy density (Wh/kg)",
            "160"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0C"
          ],
          [
            "Cycle life (cycles)",
            "≥3000 @ 25°C, 1C/1C, 100% DOD, 80% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "206 Ah",
        "image": "/images/gf-8-206-ah.webp",
        "specs": [
          [
            "Application",
            "Energy storage systems"
          ],
          [
            "Cell type",
            "LFP, prismatic aluminum case"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "206"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "53.8 × 174.2 × 207.1"
          ],
          [
            "Weight (kg)",
            "≤4.20"
          ],
          [
            "Energy density (Wh/kg)",
            "160"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0P"
          ],
          [
            "Cycle life (cycles)",
            "≥3000 @ 25°C, 1.0C/1.0C, 100% DOD, 70% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "314 Ah",
        "image": "/images/gf-8-314-ah.webp",
        "specs": [
          [
            "Application",
            "Energy storage systems"
          ],
          [
            "Cell type",
            "LFP, prismatic aluminum case"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "314"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "71.8 × 174.2 × 207.1"
          ],
          [
            "Weight (kg)",
            "≤5.80"
          ],
          [
            "Energy density (Wh/kg)",
            "173"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0P"
          ],
          [
            "Cycle life (cycles)",
            "≥12000 @ 25°C, 0.5P/0.5P, 100% DOD, 70% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "392 Ah",
        "image": "/images/gf-9-392-ah.webp",
        "specs": [
          [
            "Application",
            "Energy storage systems"
          ],
          [
            "Cell type",
            "LFP, prismatic aluminum case"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "392"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "75.0 × 182.0 × 224.5"
          ],
          [
            "Weight (kg)",
            "≤7.0"
          ],
          [
            "Energy density (Wh/kg)",
            "184"
          ],
          [
            "Continuous charge / discharge rate",
            "0.5P / 0.5P"
          ],
          [
            "Cycle life (cycles)",
            "≥8000 @ 25°C, 0.5C/0.5P, 100% DOD, 70% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "588 Ah",
        "image": "/images/gf-9-588-ah.webp",
        "specs": [
          [
            "Application",
            "Energy storage systems"
          ],
          [
            "Cell type",
            "LFP, prismatic aluminum case"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "588"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "72.5 × 288.0 × 216.3"
          ],
          [
            "Weight (kg)",
            "<10"
          ],
          [
            "Energy density (Wh/kg)",
            "187"
          ],
          [
            "Continuous charge / discharge rate",
            "0.5C / 0.5P"
          ],
          [
            "Cycle life (cycles)",
            "≥12000 @ 25°C, 0.5P/0.5P, 100% DOD, 70% retention"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "LFP Pouch Cells",
    [
      {
        "name": "24 Ah",
        "image": "/images/gf-10-24-ah.webp",
        "specs": [
          [
            "Application",
            "Two- and three-wheelers"
          ],
          [
            "Cell type",
            "LFP pouch"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "24"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "9.6 × 119 × 194"
          ],
          [
            "Weight (kg)",
            "≤0.45"
          ],
          [
            "Energy density (Wh/kg)",
            "170–180"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0C"
          ],
          [
            "Cycle life (cycles)",
            "≥2500 @ 25°C, 0.5C/1.0C, 100% DOD, 80% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "30 Ah",
        "image": "/images/gf-10-30-ah.webp",
        "specs": [
          [
            "Application",
            "Two- and three-wheelers"
          ],
          [
            "Cell type",
            "LFP pouch"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "30"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "7.5 × 158 × 240"
          ],
          [
            "Weight (kg)",
            "≤0.56"
          ],
          [
            "Energy density (Wh/kg)",
            "171"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0P"
          ],
          [
            "Cycle life (cycles)",
            "≥2000 @ 25°C, 1.0C/1.0P, 100% DOD, 70% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "40 Ah",
        "image": "/images/gf-11-40-ah.webp",
        "specs": [
          [
            "Application",
            "Two- and three-wheelers"
          ],
          [
            "Cell type",
            "LFP pouch"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "40"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "11.0 × 162 × 227"
          ],
          [
            "Weight (kg)",
            "≤0.56"
          ],
          [
            "Energy density (Wh/kg)",
            "170–180"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0C"
          ],
          [
            "Cycle life (cycles)",
            "≥2000 @ 25°C, 1.0C/1.0C, 100% DOD, 80% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "45 Ah",
        "image": "/images/gf-11-45-ah.webp",
        "specs": [
          [
            "Application",
            "Two- and three-wheelers"
          ],
          [
            "Cell type",
            "LFP pouch"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "45"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "9.7 × 165 × 260"
          ],
          [
            "Weight (kg)",
            "≤0.84"
          ],
          [
            "Energy density (Wh/kg)",
            "175"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0P"
          ],
          [
            "Cycle life (cycles)",
            "≥2000 @ 25°C, 0.5C/1.0P, 100% DOD, 70% retention"
          ]
        ],
        "price": null
      },
      {
        "name": "50 Ah",
        "image": "/images/gf-12-50-ah.webp",
        "specs": [
          [
            "Application",
            "Two- and three-wheelers"
          ],
          [
            "Cell type",
            "LFP pouch"
          ],
          [
            "Nominal voltage",
            "3.20 V"
          ],
          [
            "Capacity (Ah)",
            "50"
          ],
          [
            "Dimensions incl. terminals (mm)",
            "10.6 × 148 × 266"
          ],
          [
            "Weight (kg)",
            "≤0.95"
          ],
          [
            "Energy density (Wh/kg)",
            "175"
          ],
          [
            "Continuous charge / discharge rate",
            "1.0C / 1.0C"
          ],
          [
            "Cycle life (cycles)",
            "≥2500 @ 25°C, 0.5C/1.0C, 100% DOD, 80% retention"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "C10 Series",
    [
      {
        "name": "C10H6",
        "image": "/images/gf-13-c10h6.webp",
        "specs": [
          [
            "Cell type",
            "LFP 79130198"
          ],
          [
            "Nominal voltage (V)",
            "48"
          ],
          [
            "Nominal capacity (Ah)",
            "20"
          ],
          [
            "Configuration",
            "15S1P"
          ],
          [
            "Continuous charge (A)",
            "10"
          ],
          [
            "Continuous discharge (A)",
            "35"
          ],
          [
            "Cycle life (cycles)",
            "≥800"
          ],
          [
            "Dimensions (mm)",
            "184 × 156 × 260"
          ],
          [
            "Net weight (kg)",
            "≤8.5"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "C09 Series",
    [
      {
        "name": "C09A0",
        "image": "/images/gf-13-c09a0.webp",
        "specs": [
          [
            "Cell type",
            "LFP 10119194"
          ],
          [
            "Nominal voltage (V)",
            "48"
          ],
          [
            "Nominal capacity (Ah)",
            "25"
          ],
          [
            "Configuration",
            "15S1P"
          ],
          [
            "Continuous charge (A)",
            "12.5"
          ],
          [
            "Continuous discharge (A)",
            "35"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "184 × 156 × 285"
          ],
          [
            "Net weight (kg)",
            "≤9.5"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "L01 Series",
    [
      {
        "name": "L01A0",
        "image": "/images/gf-14-l01a0.webp",
        "specs": [
          [
            "Cell type",
            "LFP 10119194"
          ],
          [
            "Nominal voltage (V)",
            "48"
          ],
          [
            "Nominal capacity (Ah)",
            "25"
          ],
          [
            "Configuration",
            "15S1P"
          ],
          [
            "Continuous charge (A)",
            "12.5"
          ],
          [
            "Continuous discharge (A)",
            "35"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "180 × 130 × 283"
          ],
          [
            "Net weight (kg)",
            "≤9.5"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "C13 Series",
    [
      {
        "name": "C13K4",
        "image": "/images/gf-14-c13k4.webp",
        "specs": [
          [
            "Cell type",
            "LFP 76158240"
          ],
          [
            "Nominal voltage (V)",
            "48"
          ],
          [
            "Nominal capacity (Ah)",
            "30"
          ],
          [
            "Configuration",
            "16S1P"
          ],
          [
            "Continuous charge (A)",
            "15"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "155 × 175 × 310"
          ],
          [
            "Net weight (kg)",
            "≤13"
          ],
          [
            "Product status",
            "Sample"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "T10 Series",
    [
      {
        "name": "T10K4",
        "image": "/images/gf-15-t10k4.webp",
        "specs": [
          [
            "Cell type",
            "LFP 76158240"
          ],
          [
            "Nominal voltage (V)",
            "51"
          ],
          [
            "Nominal capacity (Ah)",
            "30"
          ],
          [
            "Configuration",
            "16S1P"
          ],
          [
            "Continuous charge (A)",
            "15"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "155 × 170 × 315"
          ],
          [
            "Net weight (kg)",
            "≤15"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H10 Series",
    [
      {
        "name": "H10F3",
        "image": "/images/gf-15-h10f3.webp",
        "specs": [
          [
            "Cell type",
            "LFP 97165260"
          ],
          [
            "Nominal voltage (V)",
            "51.2"
          ],
          [
            "Nominal capacity (Ah)",
            "45"
          ],
          [
            "Configuration",
            "16S1P"
          ],
          [
            "Continuous charge (A)",
            "30"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "180 × 185 × 325"
          ],
          [
            "Net weight (kg)",
            "≤18"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H11 Series",
    [
      {
        "name": "H11M6",
        "image": "/images/gf-16-h11m6.webp",
        "specs": [
          [
            "Cell type",
            "LFP 11158240"
          ],
          [
            "Nominal voltage (V)",
            "55"
          ],
          [
            "Nominal capacity (Ah)",
            "45"
          ],
          [
            "Configuration",
            "17S1P"
          ],
          [
            "Continuous charge (A)",
            "22.5"
          ],
          [
            "Continuous discharge (A)",
            "45"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "170 × 210 × 310"
          ],
          [
            "Net weight (kg)",
            "≤19"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      },
      {
        "name": "H11L6",
        "image": "/images/gf-19-h11l6.webp",
        "specs": [
          [
            "Cell type",
            "Semi-solid 82158240"
          ],
          [
            "Nominal voltage (V)",
            "73"
          ],
          [
            "Nominal capacity (Ah)",
            "45"
          ],
          [
            "Configuration",
            "20S1P"
          ],
          [
            "Continuous charge (A)",
            "22.5"
          ],
          [
            "Continuous discharge (A)",
            "80"
          ],
          [
            "Cycle life (cycles)",
            "≥1000"
          ],
          [
            "Dimensions (mm)",
            "170 × 210 × 310"
          ],
          [
            "Net weight (kg)",
            "≤20"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H28 Series",
    [
      {
        "name": "H28S4",
        "image": "/images/gf-16-h28s4.webp",
        "specs": [
          [
            "Cell type",
            "LFP 81141242"
          ],
          [
            "Nominal voltage (V)",
            "64"
          ],
          [
            "Nominal capacity (Ah)",
            "30"
          ],
          [
            "Configuration",
            "20S1P"
          ],
          [
            "Continuous charge (A)",
            "15"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "151 × 184 × 312"
          ],
          [
            "Net weight (kg)",
            "≤16.5"
          ],
          [
            "Product status",
            "Pilot production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "TT Series",
    [
      {
        "name": "HC6040",
        "image": "/images/gf-17-hc6040.webp",
        "specs": [
          [
            "Cell type",
            "LFP 97165260"
          ],
          [
            "Nominal voltage (V)",
            "60"
          ],
          [
            "Nominal capacity (Ah)",
            "40"
          ],
          [
            "Configuration",
            "20S1P"
          ],
          [
            "Continuous charge (A)",
            "20"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "170 × 180 × 325"
          ],
          [
            "Net weight (kg)",
            "≤20"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H22 Series",
    [
      {
        "name": "H22E1",
        "image": "/images/gf-17-h22e1.webp",
        "specs": [
          [
            "Cell type",
            "LFP 97165260"
          ],
          [
            "Nominal voltage (V)",
            "64"
          ],
          [
            "Nominal capacity (Ah)",
            "45"
          ],
          [
            "Configuration",
            "20S1P"
          ],
          [
            "Continuous charge (A)",
            "22.5"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "185 × 220 × 325"
          ],
          [
            "Net weight (kg)",
            "≤22"
          ],
          [
            "Product status",
            "Sample"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "T11 Series",
    [
      {
        "name": "T11P5",
        "image": "/images/gf-18-t11p5.webp",
        "specs": [
          [
            "Cell type",
            "LFP 77158255"
          ],
          [
            "Nominal voltage (V)",
            "64"
          ],
          [
            "Nominal capacity (Ah)",
            "38"
          ],
          [
            "Configuration",
            "20S1P"
          ],
          [
            "Continuous charge (A)",
            "19"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "170 × 180 × 325"
          ],
          [
            "Net weight (kg)",
            "≤18"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H27 Series",
    [
      {
        "name": "H27E1",
        "image": "/images/gf-18-h27e1.webp",
        "specs": [
          [
            "Cell type",
            "LFP 97165260"
          ],
          [
            "Nominal voltage (V)",
            "64"
          ],
          [
            "Nominal capacity (Ah)",
            "45"
          ],
          [
            "Configuration",
            "20S1P"
          ],
          [
            "Continuous charge (A)",
            "22.5"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "212 × 175 × 325"
          ],
          [
            "Net weight (kg)",
            "≤23"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H23 Series",
    [
      {
        "name": "H23S3",
        "image": "/images/gf-19-h23s3.webp",
        "specs": [
          [
            "Cell type",
            "LFP 93158255"
          ],
          [
            "Nominal voltage (V)",
            "73.6"
          ],
          [
            "Nominal capacity (Ah)",
            "45"
          ],
          [
            "Configuration",
            "23S1P"
          ],
          [
            "Continuous charge (A)",
            "22.5"
          ],
          [
            "Continuous discharge (A)",
            "90"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "170 × 230 × 325"
          ],
          [
            "Net weight (kg)",
            "≤21"
          ],
          [
            "Product status",
            "Sample"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H32 Series",
    [
      {
        "name": "H32V5",
        "image": "/images/gf-20-h32v5.webp",
        "specs": [
          [
            "Cell type",
            "LFP 81141242"
          ],
          [
            "Nominal voltage (V)",
            "76.8"
          ],
          [
            "Nominal capacity (Ah)",
            "30"
          ],
          [
            "Configuration",
            "24S1P"
          ],
          [
            "Continuous charge (A)",
            "22.5"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "151 × 218 × 315"
          ],
          [
            "Net weight (kg)",
            "≤21"
          ],
          [
            "Product status",
            "Sample"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H13 Series",
    [
      {
        "name": "H13L8",
        "image": "/images/gf-20-h13l8.webp",
        "specs": [
          [
            "Cell type",
            "LFP 77158255"
          ],
          [
            "Nominal voltage (V)",
            "76"
          ],
          [
            "Nominal capacity (Ah)",
            "40"
          ],
          [
            "Configuration",
            "24S1P"
          ],
          [
            "Continuous charge (A)",
            "20"
          ],
          [
            "Continuous discharge (A)",
            "60"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "225 × 170 × 320"
          ],
          [
            "Net weight (kg)",
            "≤21"
          ],
          [
            "Product status",
            "In production"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "H31 Series",
    [
      {
        "name": "H31V4",
        "image": "/images/gf-21-h31v4.webp",
        "specs": [
          [
            "Cell type",
            "LFP 83158255"
          ],
          [
            "Nominal voltage (V)",
            "76.8"
          ],
          [
            "Nominal capacity (Ah)",
            "40"
          ],
          [
            "Configuration",
            "24S1P"
          ],
          [
            "Continuous charge (A)",
            "20"
          ],
          [
            "Continuous discharge (A)",
            "60/80"
          ],
          [
            "Cycle life (cycles)",
            "≥1200"
          ],
          [
            "Dimensions (mm)",
            "170 × 217 × 335"
          ],
          [
            "Net weight (kg)",
            "≤21"
          ],
          [
            "Product status",
            "Sample"
          ],
          [
            "IP rating",
            "IP67"
          ],
          [
            "Color / logo",
            "Customizable"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "Commercial & Industrial Storage",
    [
      {
        "name": "RFE-59KM12-001",
        "image": "/images/gf-22-rfe-59km12-001.webp",
        "specs": [
          [
            "Type",
            "All-in-one solar storage"
          ],
          [
            "Energy",
            "118 kWh"
          ],
          [
            "Capacity",
            "206 Ah"
          ],
          [
            null,
            "576 V"
          ],
          [
            null,
            "504–648 V"
          ],
          [
            null,
            "29.9–50 kW"
          ],
          [
            null,
            "380/400 V AC, 50/60 Hz"
          ],
          [
            null,
            "CAN / RS485 / wireless"
          ],
          [
            null,
            "Forced-air cooling"
          ],
          [
            null,
            "4 MPPT inputs, 3 battery inputs"
          ],
          [
            null,
            "180–1000 V MPPT, 200–900 V battery input"
          ],
          [
            null,
            "AC input up to 2× rated power"
          ],
          [
            null,
            "AC output up to 110% rated power"
          ],
          [
            null,
            "Off-grid output up to 150% for 10 s"
          ],
          [
            null,
            "3P3W+PE or 3P4W+PE"
          ]
        ],
        "price": null
      },
      {
        "name": "GF125KW 261kWh 02A S",
        "image": "/images/gf-23-gf125kw-261kwh-02a-s.webp",
        "specs": [
          [
            "Type",
            "Distribution-area storage"
          ],
          [
            "Energy",
            "261 kWh"
          ],
          [
            "Capacity",
            "314 Ah"
          ],
          [
            null,
            "832 V"
          ],
          [
            null,
            "702–936 V"
          ],
          [
            null,
            "125 kW"
          ],
          [
            null,
            "230/400 V AC, 50/60 Hz"
          ],
          [
            null,
            "LAN / RS485 / CAN"
          ],
          [
            null,
            "Liquid cooling"
          ],
          [
            null,
            "157 A nominal charge and discharge"
          ],
          [
            null,
            "−30 to +45°C storage, −20 to +60°C operation"
          ],
          [
            null,
            "5–95% RH, ≤2000 m"
          ],
          [
            null,
            "IP54"
          ],
          [
            null,
            "1400 × 1000 × 2399 mm, approx. 2.4 t"
          ],
          [
            null,
            "8000 cycles, 15-year calendar life"
          ],
          [
            null,
            "216 A maximum AC current, <3% AC voltage harmonics"
          ]
        ],
        "price": null
      },
      {
        "name": "GF100KW261kWh 01A S",
        "image": "/images/gf-24-gf100kw261kwh-01a-s.webp",
        "specs": [
          [
            "Type",
            "Liquid-cooled microgrid storage"
          ],
          [
            "Energy",
            "261 kWh"
          ],
          [
            "Capacity",
            "314 Ah"
          ],
          [
            null,
            "832 V"
          ],
          [
            null,
            "702–936 V"
          ],
          [
            null,
            "100 kW"
          ],
          [
            null,
            "On-grid 380/400 V AC, 50/60 Hz"
          ],
          [
            null,
            "LAN / RS485 / CAN"
          ],
          [
            null,
            "Liquid cooling"
          ],
          [
            null,
            "157 A nominal charge and discharge"
          ],
          [
            null,
            "−30 to +45°C storage, −20 to +60°C operation"
          ],
          [
            null,
            "5–95% RH, ≤2000 m"
          ],
          [
            null,
            "IP54"
          ],
          [
            null,
            "1400 × 1000 × 2399 mm, approx. 2.4 t"
          ],
          [
            null,
            "8000 cycles, 15-year calendar life"
          ],
          [
            null,
            "Optional PCS"
          ],
          [
            null,
            "167/159 A rated AC current, <3% AC voltage harmonics"
          ],
          [
            null,
            "Off-grid 220/230/380/400 V, 50/60 Hz, 100% unbalance"
          ],
          [
            null,
            "PV 156 kW (2 channels), 1100 V max DC, 550 V max PV, 195 V startup, 180–800 V MPPT"
          ],
          [
            null,
            "20 ms STS handover, diesel generator compatible"
          ]
        ],
        "price": null
      },
      {
        "name": "GF-8-02B",
        "image": "/images/gf-25-gf-8-02b.webp",
        "specs": [
          [
            "Type",
            "DC-side storage system"
          ],
          [
            "Energy",
            "418 kWh"
          ],
          [
            "Capacity",
            "314 Ah"
          ],
          [
            null,
            "1331.2 V"
          ],
          [
            null,
            "1248–1497.6 V"
          ],
          [
            null,
            "157 A nominal charge and discharge"
          ],
          [
            null,
            "−30 to +45°C storage, −20 to +60°C operation"
          ],
          [
            null,
            "5–95% RH, ≤3000 m"
          ],
          [
            null,
            "IEC 104 / Modbus RTU"
          ],
          [
            null,
            "IP54, liquid cooling"
          ],
          [
            null,
            "1400 × 1385 × 2400 mm, approx. 3.7 t"
          ],
          [
            null,
            "5500 cycles, 10-year calendar life"
          ]
        ],
        "price": null
      }
    ]
  ],
  [
    "Residential Energy Storage",
    [
      {
        "name": "GF-HS-S-307-100-30K-S-HC",
        "image": "/images/gf-26-gf-hs-s-307-100-30k-s-hc.webp",
        "specs": [
          [
            "Type",
            "High-voltage stacked storage"
          ],
          [
            "Energy",
            "5.12 kWh"
          ],
          [
            "Capacity",
            "100 Ah"
          ],
          [
            null,
            "307.2 V"
          ],
          [
            null,
            "259.2–345.6 V DC"
          ],
          [
            null,
            "CAN"
          ],
          [
            null,
            "Vehicle-grade BMS, compact installation, Wi-Fi remote control"
          ]
        ],
        "price": null
      },
      {
        "name": "HRW5K-100FS",
        "image": "/images/gf-27-hrw5k-100fs.webp",
        "specs": [
          [
            "Type",
            "Wall-mounted storage"
          ],
          [
            "Energy",
            "5.12 kWh"
          ],
          [
            "Capacity",
            "100 Ah"
          ],
          [
            null,
            "51.2 V DC"
          ],
          [
            null,
            "58.4 V charge cutoff, 43.2 V discharge cutoff"
          ],
          [
            null,
            "50 A standard / 100 A maximum charge"
          ],
          [
            null,
            "2 A charge cutoff current, 50 A standard continuous discharge"
          ],
          [
            null,
            "Vehicle-grade BMS and LED screen"
          ],
          [
            null,
            "Up to 10 batteries in parallel"
          ]
        ],
        "price": null
      },
      {
        "name": "GF-HS-P-52-100-05K-S-HC",
        "image": "/images/gf-28-gf-hs-p-52-100-05k-s-hc.webp",
        "specs": [
          [
            "Type",
            "Stackable LFP storage"
          ],
          [
            "Energy",
            "5.12 kWh"
          ],
          [
            "Capacity",
            "100 Ah"
          ],
          [
            null,
            "51.2 V DC"
          ],
          [
            null,
            "43.2–58.4 V"
          ],
          [
            null,
            "CAN"
          ],
          [
            null,
            "Vehicle-grade BMS, compact installation, Wi-Fi remote control"
          ]
        ],
        "price": null
      },
      {
        "name": "314 Ah Module",
        "image": "/images/gf-29-314-ah-module.webp",
        "specs": [
          [
            "Type",
            "Home energy storage module"
          ],
          [
            "Capacity",
            "314 Ah cell capacity"
          ],
          [
            null,
            "21.6–29.2 V operating voltage"
          ],
          [
            null,
            "<15 mΩ internal resistance"
          ],
          [
            null,
            "−20 to 60°C operating temperature"
          ],
          [
            null,
            "100 A recommended current"
          ],
          [
            null,
            "1C maximum current"
          ]
        ],
        "price": null
      },
      {
        "name": "Vertical Integrated Storage",
        "image": "/images/gf-30-vertical-integrated-storage.webp",
        "specs": [
          [
            "Type",
            "Floor-standing or wall-mounted LFP system"
          ],
          [
            "Energy",
            "16,588 Wh"
          ],
          [
            "Capacity",
            "324 Ah"
          ],
          [
            null,
            "51.2 V"
          ],
          [
            null,
            "58.4 V charge, 43.2 V discharge cutoff"
          ],
          [
            null,
            "70–100 A nominal charge/discharge, 200 A max"
          ],
          [
            null,
            "3.5–5.2 kW nominal, 10 kW max"
          ],
          [
            null,
            "SOC and LED indicators"
          ],
          [
            null,
            "RS232 / RS485 / CAN"
          ],
          [
            null,
            "871 × 510 × 260 mm, 118 ± 2 kg"
          ],
          [
            null,
            "0 to 55°C operation, −20 to 35°C storage"
          ],
          [
            null,
            "5–85% RH, ≤2000 m"
          ],
          [
            null,
            "IP65"
          ],
          [
            null,
            "≤6000 cycles at 90% DOD, 25°C, 1C, 60% EOL (as printed)"
          ],
          [
            null,
            "Up to 15 batteries in parallel"
          ],
          [
            null,
            "Intelligent BMS, compatible with 90% of mainstream inverters per catalog"
          ]
        ],
        "price": null
      }
    ]
  ]
] as const;

const portableStations = [
  { name: "PS1000 Red", price: 438, image: "station-1000-red.png", specs: [["Rated power", "1000W"], ["Electric quantity", "1000Wh"], ["AC output", "110V/60Hz or 220V/50Hz"], ["DC output", "13.6V/10A"], ["Cigarette lighter output", "13.6V/10A"], ["USB output", "5V/2.4A; 9V/2A; 12V/1.5A"], ["Type-C", "5–20V/5A (max. 100W)"], ["Net product weight", "9.8kg"], ["Size", "400 × 190 × 260mm"], ["Class of protection", "IP20"]] },
  { name: "PS1280", price: 560, image: "station-1280.png", specs: [["Rated power", "1500W"], ["Electric quantity", "1280Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "12V/10A"], ["Cigarette lighter output", "12V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "19kg"], ["Size", "440 × 270 × 300mm"], ["Class of protection", "IP20"]] },
  { name: "PS1008", price: 445, image: "station-1008.png", specs: [["Rated power", "1000W"], ["Electric quantity", "1008Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "12V/7A"], ["Cigarette lighter output", "12V/7A"], ["USB output", "5–9V/2A"], ["Type-C", "5–9V/2A; 5–20V/3A (max. 60W)"], ["Net product weight", "13.2kg"], ["Size", "394 × 213 × 287mm"], ["Class of protection", "IP20"]] },
  { name: "PS2016", price: 885, image: "station-2016.png", specs: [["Rated power", "2400W"], ["Electric quantity", "2016Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "13.5V/10A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "26.5kg"], ["Size", "470 × 290 × 325mm"], ["Class of protection", "IP32"]] },
  { name: "PS2688", price: 1140, image: "station-2688.png", specs: [["Rated power", "3000W"], ["Electric quantity", "2688Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "13.5V/10A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "33kg"], ["Size", "470 × 335 × 415mm"], ["Class of protection", "IP32"]] },
  { name: "PS5376", price: 2360, image: "station-5376.png", specs: [["Rated power", "3000W"], ["Electric quantity", "5376Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "13.5V/10A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "56kg"], ["Size", "470 × 335 × 545mm"], ["Class of protection", "IP32"]] },
  { name: "PS145", price: 68, image: "station-145.png", specs: [["Rated power", "200W"], ["Electric quantity", "145Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "9–12.6V/10A"], ["USB output", "5V/2A; 5V/1A"], ["Net product weight", "1.5kg"], ["Size", "198 × 108 × 126mm"], ["Class of protection", "IP20"]] },
  { name: "PS320", price: 140, image: "station-320.png", specs: [["Rated power", "300W"], ["Electric quantity", "320Wh"], ["AC output", "110V/60Hz or 220V/50Hz"], ["DC output", "12V/10A"], ["Cigarette lighter output", "12V/10A"], ["USB output", "5V/2A; 9V/2A (max. 18W)"], ["Type-C", "PD30W; PD60W"], ["Net product weight", "3.8kg"], ["Size", "255 × 180 × 206mm"], ["Class of protection", "IP20"]] },
  { name: "PS520", price: 228, image: "station-520.png", specs: [["Rated power", "600W"], ["Electric quantity", "520Wh"], ["AC output", "110V/60Hz or 220V/50Hz"], ["DC output", "13.5V/6A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–12V/2A (max. 24W)"], ["Type-C", "5–20V/3A (max. 60W)"], ["Net product weight", "5.9kg"], ["Size", "288 × 189 × 166mm"], ["Class of protection", "IP20"]] },];

const gfCatalogDisplay = (() => {
  const display = gfCatalog.slice();
  const c10 = display.findIndex(([series]) => series === "C10 Series");
  const c09 = display.findIndex(([series]) => series === "C09 Series");
  const commercial = display.findIndex(([series]) => series === "Commercial & Industrial Storage");
  const residential = display.findIndex(([series]) => series === "Residential Energy Storage");
  if (c10 >= 0 && c09 >= 0 && commercial >= 0 && residential >= 0) {
    [display[c10], display[commercial]] = [display[commercial], display[c10]];
    [display[c09], display[residential]] = [display[residential], display[c09]];
  }
  return display;
})();

const perfectFitProducts = [
  { category: "SWAPPABLE BATTERY", name: "48V20Ah", image: "battery-48v20ah.png", specs: [["Cell type", "Ternary / lithium iron phosphate"], ["Nominal capacity", "20Ah"], ["Operating voltage range", "35.75V–54.6V"], ["Standard charging current", "5A"], ["Standard discharge current", "15A"], ["Operating temperature", "-20°C–60°C"], ["Size", "160 × 160 × 210mm"], ["Customization", "Available to customer needs"]] },
  { category: "SWAPPABLE BATTERY", name: "48V30Ah", image: "battery-48v30ah.png", specs: [["Cell type", "Ternary / lithium iron phosphate"], ["Nominal capacity", "30Ah"], ["Operating voltage range", "35.75V–54.6V"], ["Standard charging current", "5A"], ["Standard discharge current", "20A"], ["Operating temperature", "-20°C–60°C"], ["Size", "160 × 180 × 280mm"], ["Customization", "Available to customer needs"]] },
  { category: "SWAPPABLE BATTERY", name: "60V30Ah", image: "battery-60v30ah.png", specs: [["Cell type", "Ternary / lithium iron phosphate"], ["Nominal capacity", "30Ah"], ["Operating voltage range", "46.75V–71.4V"], ["Standard charging current", "10A"], ["Standard discharge current", "30A"], ["Operating temperature", "-20°C–60°C"], ["Size", "190 × 160 × 320mm"], ["Customization", "Available to customer needs"]] },
  { category: "SWAPPABLE BATTERY", name: "60V40Ah", image: "battery-60v40ah.png", specs: [["Cell type", "Ternary / lithium iron phosphate"], ["Nominal capacity", "40Ah"], ["Operating voltage range", "46.75V–71.4V"], ["Standard charging current", "10A"], ["Standard discharge current", "40A"], ["Operating temperature", "-20°C–60°C"], ["Size", "215 × 165 × 320mm"], ["Customization", "Available to customer needs"]] },
  { category: "POWER BATTERY", name: "72V100Ah", image: "battery-72v100ah.png", specs: [["Cell type", "Lithium iron phosphate"], ["Nominal capacity", "100Ah"], ["Operating voltage range", "57.5V–82.8V"], ["Standard charging current", "20A"], ["Standard discharge current", "50A"], ["Operating temperature", "-20°C–60°C"], ["Size", "300 × 360 × 250mm"], ["Customization", "Available to customer needs"]] },
  { category: "POWER BATTERY", name: "72V120Ah", image: "battery-72v120ah.png", specs: [["Cell type", "Lithium iron phosphate"], ["Nominal capacity", "120Ah"], ["Operating voltage range", "57.5V–82.8V"], ["Standard charging current", "20A"], ["Standard discharge current", "50A"], ["Operating temperature", "-20°C–60°C"], ["Size", "580 × 215 × 165mm"], ["Customization", "Available to customer needs"]] },
  { category: "STARTING POWER SUPPLY", name: "Truck 24V Starting Power", image: "truck-starting-24v.png", specs: [["Specifications", "24V20Ah / 24V30Ah / 24V40Ah"], ["Nominal voltage", "25.6V"], ["Class of protection", "IP67"], ["SOC operating range", "35%–100%"], ["Operating temperature range", "-40°C–70°C"], ["Charging reception at -18°C", "≥70%"], ["Charging reception at -29°C", "≥60%"], ["-18°C cold start", "500A / 500A / 900A"], ["-29°C cold start", "300A"], ["Cycle life", "≥3000 times"]] },
  { category: "TRUCK POWER", name: "Stationary Integrated Power Supply", image: "truck-stationary-integrated.png", specs: [["Specifications", "24V150Ah / 24V180Ah / 24V200Ah"], ["Weight", "53kg / 63kg / 70kg"], ["Electric quantity", "3.6kWh / 4.32kWh / 4.8kWh"], ["Maximum continuous current", "150A / 180A / 200A"], ["-18°C starting current", "1000A / 1100A / 1100A"], ["-29°C starting current", "900A"], ["Maximum starting current", "1000A / 1100A / 1100A"], ["Cycle life", "≥3000 times"]] },
  { category: "GOLF CART BATTERY", name: "Integrated Series", image: "golf-cart-integrated.png", specs: [["Specifications", "36V56Ah / 36V80Ah / 48V105Ah"], ["Nominal voltage", "38.4V / 38.4V / 51.2V"], ["Capacity", "56Ah / 80Ah / 105Ah"], ["Energy storage capacity", "2.15kWh / 3.07kWh / 5.37kWh"], ["Size", "385 × 338 × 245mm / 385 × 338 × 245mm / 454 × 334 × 232mm"], ["Weight", "27.5kg / 31kg / 43.5kg"], ["Full battery range", "25–32km / 38–50km / 65–80km"]] },
  { category: "GOLF CART BATTERY", name: "Monocoque Series", image: "golf-cart-monocoque.png", specs: [["Specifications", "24V50Ah / 36V30Ah / 48V30Ah"], ["Nominal voltage", "25.6V / 38.4V / 51.2V"], ["Capacity", "50Ah / 30Ah / 30Ah"], ["Size", "260 × 180 × 278mm"], ["Weight", "12.8kg / 13.6kg / 16.8kg"], ["Stored energy", "1.28kWh / 1.152kWh / 1.536kWh"]] },
  { category: "LOW-SPEED CAR BATTERY", name: "72V50Ah", image: "low-speed-car-72v50ah.png", specs: [["Electric quantity", "3680Wh"], ["Operating temperature", "-40°C–70°C"], ["Charge operating temperature", "0°C–45°C"], ["Continuous / maximum charging current", "25A / 50A"], ["Continuous / maximum discharge current (<180s)", "50A / 100A"], ["CAN communication", "Communicates with the meter and charger"], ["Class of protection", "IP67"], ["Cooling mode", "Natural cooling"]] },
  { category: "HEAVY DUTY TRUCK BATTERY", name: "73.6V 554Ah", image: "heavy-duty-truck-battery.png", specs: [["Nominal voltage", "73.6V"], ["Rated capacity", "554Ah"], ["Cell group mode", "23S2P"], ["Voltage range", "62.1V–82.8V"], ["Maximum continuous discharge current", "200A"], ["Maximum charging current", "75A"], ["Waterproof class", "IP55"], ["Operating temperature range", "Charging: -20°C–55°C; discharging: 0°C–50°C"], ["Storage temperature range", "-20°C–55°C"], ["Storage ambient humidity", "25%–80%"]] },
];


const quickLinks = [
  ["Whole-Home Backup", "#why"], ["Hassle-Free Home Improvement", "#products"],
  ["Outdoor Comfort", "#use-cases"], ["Quick Getaways", "#worlds"], ["New Subscriber Offer", "#newsletter"],
] as const;

const footerGroups = [
  { title: "Products", links: [["Portable Power Station", "#products"], ["Solar Panels", "#use-cases"], ["Solar Generator", "#products"], ["Solar Battery", "#why"], ["Whole Home Generator", "#why"], ["Inverter Generator", "#products"], ["Home Solar System", "#contact"], ["Power Bank", "#products"]] },
  { title: "Support", links: [["Where to buy", "#contact"], ["FAQs", "mailto:ellenstxui@gmail.com?subject=Bossom%20FAQ"], ["Contact Us", "#contact"], ["Order Tracking", "mailto:ellenstxui@gmail.com?subject=Bossom%20Order%20Tracking"], ["Activate Warranty", "mailto:ellenstxui@gmail.com?subject=Bossom%20Warranty"], ["Fraud Alert", "mailto:ellenstxui@gmail.com?subject=Bossom%20Fraud%20Alert"]] },
  { title: "Explore", links: [["Ecosystem", "#why"], ["Power Outages", "#use-cases"], ["Whole Home Generator", "#why"], ["Sitemap", "#top"], ["Corporate Purchase", "#contact"]] },
  { title: "Company", links: [["Blog", "#worlds"], ["Forum", "#contact"], ["About Us", "#why"], ["User Manual", "mailto:ellenstxui@gmail.com?subject=Bossom%20User%20Manual"], ["App Download", "#contact"]] },
  { title: "Programs", links: [["Affiliates", "#contact"], ["Bossom Credits", "#newsletter"], ["Refer a Friend", "#newsletter"], ["Trade In", "#contact"], ["Refurbished", "#products"], ["Discount Program", "#newsletter"]] },
  { title: "Privacy & Terms", links: [["Terms of Use", "mailto:ellenstxui@gmail.com?subject=Bossom%20Terms"], ["Privacy Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Privacy"], ["Return & Refund Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Returns"], ["Warranty Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Warranty"], ["Compliance Statement", "mailto:ellenstxui@gmail.com?subject=Bossom%20Compliance"], ["Accessibility Statement", "mailto:ellenstxui@gmail.com?subject=Bossom%20Accessibility"], ["Shipping Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Shipping"], ["Payment Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Payment"], ["Data Security and Privacy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Data%20Security"]] },
];

const paymentMethods = [
  { name: "American Express", mark: "AMEX", className: "amex" },
  { name: "Diners Club", mark: "D◐", className: "diners" },
  { name: "Discover", mark: "DISCOVER", className: "discover" },
  { name: "Google Pay", mark: "G Pay", className: "gpay" },
  { name: "Mastercard", mark: "●●", className: "mastercard" },
  { name: "PayPal", mark: "P PayPal", className: "paypal" },
  { name: "Shop Pay", mark: "shop Pay", className: "shoppay" },
  { name: "Venmo", mark: "venmo", className: "venmo" },
  { name: "Visa", mark: "VISA", className: "visa" },
  { name: "Affirm", mark: "affirm", className: "affirm" },
  { name: "Elo", mark: "elo", className: "elo" },
  { name: "JCB", mark: "JCB", className: "jcb" },
  { name: "UnionPay", mark: "UnionPay 银联", className: "unionpay" },
];

const catalogEntries = [
  ...portableStations.map(product => ({ ...product, category: "PORTABLE POWER", section: "products" })),
  ...perfectFitProducts.map(product => ({ ...product, price: null, section: "perfect-fit" })),
];

function productAnchor(section: string, name: string) {
  return `${section}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}
function productUrl(section: string, name: string) {
  return "/?product=" + encodeURIComponent(section + ":" + name) + "&return=" + encodeURIComponent(productAnchor(section, name));
}

function CatalogProduct({ product, onBack }: { product: (typeof catalogEntries)[number]; onBack: () => void }) {
  return <main className="catalog-detail">
    <a href={"/#" + product.section} onClick={event => { event.preventDefault(); onBack(); }}>Back to product collection</a>
    <div className="catalog-detail-hero">
      <img src={`/images/${product.image}`} alt={product.name} />
      <div><span className="pill">{product.category}</span><h1>{product.name}</h1>
        {product.price !== null ? <p className="catalog-detail-price">${product.price.toLocaleString("en-US")}</p> : <p className="catalog-detail-price"><a href="/#contact">Price: Contact us</a></p>}
        <a className="btn primary" href="/#contact">Request details</a>
      </div>
    </div>
    <section aria-labelledby="product-specifications"><h2 id="product-specifications">Technical specifications</h2>
      <dl>{product.specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  </main>;
}

export default function Home() {
  const [catalogKey, setCatalogKey] = useState<string | null>(null);
  useEffect(() => {
    setCatalogKey(new URLSearchParams(window.location.search).get("product"));
  }, []);

  const [lang, setLang] = useState<Lang>("en");
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [query, setQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const touchStart = useRef<number | null>(null);
  const t = copy[lang];
  const rtl = useMemo(() => ["ar", "fa", "he"].includes(lang), [lang]);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(current => (current + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const changeSlide = (next: number) => setSlide((next + heroSlides.length) % heroSlides.length);
  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim().toLowerCase();
    const match = [
      { words: ["home", "backup", "house", "家庭", "备电"], id: "why" },
      { words: ["outdoor", "camp", "travel", "rv", "户外", "露营", "房车"], id: "worlds" },
      { words: ["solar", "panel", "太阳能"], id: "use-cases" },
      { words: ["product", "station", "power", "产品", "电源"], id: "products" },
      { words: ["contact", "support", "email", "联系", "服务"], id: "contact" },
    ].find(item => item.words.some(word => term.includes(word)));
    if (match) {
      document.getElementById(match.id)?.scrollIntoView({ behavior: "smooth" });
      setSearchMessage("");
    } else {
      setSearchMessage(term ? "Try: home backup, outdoor, solar, products or contact." : "Enter a search term.");
    }
  };

  const handleSubscribe = (event: FormEvent) => {
    event.preventDefault();
    if (subscribeEmail.trim()) setSubscribed(true);
  };
  const catalogEntry = catalogEntries.find(product => product.section + ":" + product.name === catalogKey);
  const openCatalogProduct = (event: React.MouseEvent<HTMLAnchorElement>, section: string, name: string) => {
    event.preventDefault();
    window.history.pushState({}, "", productUrl(section, name));
    setCatalogKey(section + ":" + name);
  };
  const returnToCollection = () => {
    const target = new URLSearchParams(window.location.search).get("return") || catalogEntry?.section || "products";
    setCatalogKey(null);
    window.history.pushState({}, "", "/#" + target);
    window.requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: "instant", block: "start" }));
  };
  if (catalogEntry) return <CatalogProduct product={catalogEntry} onBack={returnToCollection} />;

  return <main dir={rtl ? "rtl" : "ltr"}>
    <div className="announcement">Free global product consultation · Clean power for every horizon</div>
    <header className="nav-shell">
      <a className="brand" href="#top" aria-label="Bossom home"><span className="brand-mark">B</span>bossom</a>
      <button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? "×" : "☰"}</button>
      <nav className={menu ? "nav-links open" : "nav-links"}>
        <a href="#products">{t.nav1}</a><a href="#use-cases">{t.nav2}</a><a href="#why">{t.nav3}</a><a href="#contact">{t.nav4}</a>
      </nav>
      <form className="site-search" onSubmit={handleSearch} role="search"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" aria-label="Search Bossom site"/><button aria-label="Submit search">⌕</button>{searchMessage && <span>{searchMessage}</span>}</form>
      <label className="lang"><span>◉</span><select aria-label="Choose language" value={lang} onChange={e => setLang(e.target.value as Lang)}>{languages.map(([v,n]) => <option value={v} key={v}>{n}</option>)}</select></label>
    </header>

    <section className="hero hero-carousel" id="top" aria-roledescription="carousel" aria-label="Bossom energy use cases" onTouchStart={e => { touchStart.current = e.touches[0].clientX; }} onTouchEnd={e => { if (touchStart.current === null) return; const distance = e.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 45) changeSlide(slide + (distance < 0 ? 1 : -1)); touchStart.current = null; }}>
      {heroSlides.map((item, index) => <div key={item.image} className={index === slide ? "hero-slide active" : "hero-slide"} aria-hidden={index !== slide} style={{backgroundImage:`linear-gradient(90deg,rgba(6,14,16,.93) 0%,rgba(6,14,16,.72) 34%,rgba(6,14,16,.12) 72%),url('${item.image}')`,backgroundPosition:item.position}}></div>)}
      <div className="hero-copy"><span className="eyebrow">{t.eyebrow}</span><h1>{t.hero}</h1><p>{t.sub}</p><div className="actions"><a className="btn primary" href="#products">{t.shop} <b>→</b></a><a className="btn glass" href="#contact">{t.talk}</a></div></div>
      <div className="hero-stats"><div><b>Outdoor</b><span>Adventure ready</span></div><div><b>Home</b><span>Backup confidence</span></div><div><b>Mobile</b><span>Power on demand</span></div></div>
      <button className="carousel-arrow prev" onClick={() => changeSlide(slide - 1)} aria-label="Previous image">‹</button><button className="carousel-arrow next" onClick={() => changeSlide(slide + 1)} aria-label="Next image">›</button>
      <div className="carousel-dots">{heroSlides.map((item,index) => <button key={item.image} className={index === slide ? "active" : ""} onClick={() => changeSlide(index)} aria-label={`Show ${item.label}`} aria-current={index === slide ? "true" : undefined}></button>)}</div>
    </section>

    <nav className="quick-search" aria-label="Popular searches"><button onClick={() => document.querySelector('.quick-track')?.scrollBy({left:-320,behavior:'smooth'})} aria-label="Scroll popular searches left">‹</button><div className="quick-track">{quickLinks.map(([label,href]) => <a key={label} href={href}>{label}</a>)}</div><button onClick={() => document.querySelector('.quick-track')?.scrollBy({left:320,behavior:'smooth'})} aria-label="Scroll popular searches right">›</button></nav>

    <section className="trust"><span>POWER YOUR</span><b>HOME</b><b>JOURNEY</b><b>WORK</b><b>FREEDOM</b></section>

    <section className="section products portable-products" id="products"><div className="section-head"><div><span className="kicker">PORTABLE POWER STATION</span><h2>{t.featured}</h2></div><p>Choose a model to view its technical specifications.</p></div>
      <figure className="product-banner"><img src="/images/outdoor-drone-banner.jpg" alt="Outdoor power in desert and mountain environments" loading="lazy" /><figcaption>Portable power for every adventure</figcaption></figure>
      <div className="product-spec-grid">
        {portableStations.map(product => <article className="product-spec-card" id={productAnchor("products", product.name)} key={product.name}>
          <a className="catalog-card-link" href={productUrl("products", product.name)} onClick={event => openCatalogProduct(event, "products", product.name)}>
            <div className="product-spec-image"><img src={`/images/${product.image}`} alt="" loading="lazy" /></div>
            <div className="product-spec-copy"><span className="pill">PORTABLE POWER</span><h3>{product.name}</h3><p><strong>${product.price.toLocaleString("en-US")}</strong></p><span className="catalog-card-action">View specifications</span></div>
          </a>
        </article>)}
      </div>
    </section>

    <section className="colorways" id="performance">
      <div className="colorways-copy"><span className="kicker">ATLAS SIGNATURE</span><h2>Performance with personality.</h2><p>Compare two portable power stations for camping and everyday use.</p><a href="#contact">Discuss custom configurations →</a></div>
      <div className="colorway-gallery"><figure><a href="/performance/portable-power.html" aria-label="Explore Portable Power"><img src="/performance/portable-power.jpg" alt="Portable power station at a desert campsite"/><figcaption>Portable Power · Explore product</figcaption></a></figure><figure><a href="/performance/versatile-output.html" aria-label="Explore Versatile Output"><img src="/performance/versatile-output.png" alt="Portable power station at a forest campsite"/><figcaption>Versatile Output · Explore product</figcaption></a></figure></div>
    </section>

    <section className="fit-catalog-section" id="perfect-fit">
      <div className="fit-catalog-head"><span className="kicker">POWER BATTERY COLLECTION</span><h2>Find your<br/><i>perfect fit.</i></h2><p>Purpose-built battery systems for swapping, starting, commercial vehicles, golf carts and low-speed mobility.</p></div>
      <div className="fit-animation"><video autoPlay muted loop playsInline preload="metadata" aria-label="Battery products in use"><source src="/images/perfect-fit-animation.mp4" type="video/mp4" /></video></div>
      <div className="fit-catalog-grid">
        {perfectFitProducts.map(product => <article className="fit-product-card" id={productAnchor("perfect-fit", product.name)} key={product.name}>
          <a className="catalog-card-link" href={productUrl("perfect-fit", product.name)} onClick={event => openCatalogProduct(event, "perfect-fit", product.name)}>
            <div className="fit-product-image"><img src={`/images/${product.image}`} alt="" loading="lazy" /></div>
            <div className="fit-product-copy"><span className="pill">{product.category}</span><h3>{product.name}</h3><span className="catalog-card-action">View specifications</span></div>
          </a>
        </article>)}
      </div>
    </section>


      <section className="gf-catalog" id="power-week" aria-labelledby="gf-title">
        <div className="gf-heading"><h2 id="gf-title">Battery &amp; Energy Storage Catalog</h2><p>Select a series to view its models and technical specifications.</p></div>
        <div className="energy-storage-banner"><video autoPlay muted loop playsInline preload="metadata" aria-label="Battery and energy storage animation"><source src="/images/energy-storage-animation.mp4" type="video/mp4" /></video></div>
        <div className="gf-series-grid">
          {gfCatalogDisplay.map(([series, models]) => (
            <details className="gf-series" key={series}>
              <summary>
                <img src={models[0].image} alt="" loading="lazy" />
                <strong>{series}</strong>
                <span>{models.length} {models.length === 1 ? "model" : "models"} · {models[0].name}</span>
              </summary>
              <div className="gf-models">
                {models.map(model => (
                  <article className="gf-model" key={model.name}>
                    <img src={model.image} alt={model.name} loading="lazy" />
                    <h3>{model.name}</h3>
                    <p className="gf-price">Price <span>{model.price ?? "Contact us for pricing"}</span></p>
                    <dl>{model.specs.filter(([label]) => label !== null).map(([label, value]) => (
                      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                    ))}</dl>
                    {model.specs.some(([label]) => label === null) && <ul>{model.specs.filter(([label]) => label === null).map(([, value]) => <li key={value}>{value}</li>)}</ul>}
                  </article>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="statement"><span>DESIGNED AROUND YOU</span><h2>Quiet energy.<br/><i>Bold possibilities.</i></h2><p>Portable power should be simple to choose, effortless to live with and ready before you need it.</p></section>



    <section className="use-section" id="use-cases"><div className="section-head light"><div><span className="kicker">FROM SUNRISE TO AFTER DARK</span><h2>{t.use}</h2></div><p>One adaptable range, shaped for the places life takes you.</p></div>
      <div className="use-grid"><article className="use-card large"><img src={imgs.camp} alt="Family camping with Bossom portable power"/><div><span>01</span><h3>Camp further</h3><p>Keep the lights warm and the essentials running.</p></div></article><article className="use-card"><img src={imgs.home} alt="Bossom home backup power during an outdoor dinner"/><div><span>02</span><h3>Live uninterrupted</h3><p>Comfort and connection when the grid steps away.</p></div></article><article className="use-card"><img src={imgs.night} alt="Community gathering powered by portable energy"/><div><span>03</span><h3>Power community</h3><p>Light, learning and connection beyond the grid.</p></div></article></div>
    </section>

    <section className="why" id="why"><div className="why-image"><a href="/performance/portable-power.html" aria-label="View Portable Power product details"><img src={imgs.tech} alt="Portable power station at a campsite"/><span>Engineered inside out</span></a></div><div className="why-copy"><span className="kicker">BOSSOM BY DESIGN</span><h2>{t.why}</h2><div className="benefits"><div><b>01</b><h3>Easy to understand</h3><p>Clear interfaces and thoughtful controls put power at your fingertips.</p></div><div><b>02</b><h3>Ready to move</h3><p>Purposeful handles, balanced forms and durable enclosures go wherever you do.</p></div><div><b>03</b><h3>Made to fit life</h3><p>From personal devices to demanding environments, choose the right scale with confidence.</p></div></div></div></section>

    <section className="contact" id="contact"><div className="contact-bg" style={{backgroundImage:`linear-gradient(90deg,rgba(7,18,17,.93),rgba(7,18,17,.64),rgba(7,18,17,.18)),url('${imgs.bottomVisual}')`}}><span className="kicker">GLOBAL SALES & PARTNERSHIPS</span><h2>{t.contact}</h2><p>{t.contactSub}</p><div className="actions"><a className="btn primary" href="mailto:ellenstxui@gmail.com?subject=Bossom%20Power%20Inquiry">{t.email} ↗</a><button className="btn glass" onClick={() => navigator.clipboard?.writeText("blossomstxui")}>{t.wechat}: blossomstxui</button></div><small>ellenstxui@gmail.com · WeChat APP: blossomstxui</small></div></section>

    <footer className="service-footer">
      <section className="newsletter" id="newsletter"><div><h2>Get 5% Off Your First Order</h2><p>Subscribe for exclusive Bossom offers, product launches and energy updates.</p></div><form onSubmit={handleSubscribe}>{subscribed ? <strong>Thank you — you’re on the Bossom list.</strong> : <><div className="subscribe-row"><input type="email" required value={subscribeEmail} onChange={e => setSubscribeEmail(e.target.value)} placeholder="Enter your email for special deals." aria-label="Email for Bossom offers"/><button>Subscribe Now</button></div><label><input type="checkbox" required/> I agree to Bossom’s <a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Terms">Terms of Use</a> and <a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Privacy">Privacy Policy</a>.</label></>}</form><div className="social"><h2>Follow us</h2><div><a href="https://www.facebook.com/profile.php?id=61594399661484&locale=zh_CN" target="_blank" rel="noreferrer" aria-label="Facebook">f</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20X" aria-label="X">X</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Instagram" aria-label="Instagram">IG</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20YouTube" aria-label="YouTube">YT</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20TikTok" aria-label="TikTok">TT</a></div></div></section>
      <div className="footer-services">{footerGroups.map(group => <section key={group.title}><h3>{group.title}</h3>{group.links.map(([label,href]) => <a key={label} href={href}>{label}</a>)}</section>)}</div>
      <div className="footer-bottom"><a className="brand inverse" href="#top"><span className="brand-mark">B</span>bossom</a><p>Portable energy for home, work and the world beyond.</p><span>ellenstxui@gmail.com · WeChat APP: blossomstxui</span><small>© 2026 Bossom. Product configurations and availability are confirmed during inquiry.</small></div>
      <section className="payment-support" aria-labelledby="payment-title"><div><h3 id="payment-title">Secure payment support</h3><p>Choose the payment method that works for you.</p></div><div className="payment-logos">{paymentMethods.map(method => <span key={method.name} className={`payment-logo ${method.className}`} role="img" aria-label={method.name}>{method.mark}</span>)}</div></section>
    </footer>
  </main>
}
















