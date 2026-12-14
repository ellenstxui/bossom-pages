import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var languages = [
	["en", "English"],
	["zh", "中文"],
	["fr", "Français"],
	["it", "Italiano"],
	["pt", "Português"],
	["vi", "Tiếng Việt"],
	["no", "Norsk"],
	["ar", "العربية"],
	["fa", "فارسی"],
	["he", "עברית"]
];
var copy = {
	en: {
		nav1: "Power stations",
		nav2: "Use cases",
		nav3: "Why Bossom",
		nav4: "Contact",
		eyebrow: "Portable energy, thoughtfully designed",
		hero: "Power what matters. Wherever life goes.",
		sub: "China's First-Tier Distributor | BOSSOM\nFrom peaceful nights in the great outdoors to reliable backup power at home, BOSSOM provides flexible, dependable energy to keep you powered through every important moment.",
		shop: "Explore power",
		talk: "Talk to us",
		featured: "Built for real life",
		featuredSub: "A focused range for travel, work, home and beyond.",
		use: "One power ecosystem. Every possibility.",
		why: "Energy that feels effortless",
		contact: "Let’s build your power solution",
		contactSub: "Tell us what you need to run, where you use it and how long you need it powered.",
		email: "Email sales",
		wechat: "Connect on WeChat"
	},
	zh: {
		nav1: "移动电源",
		nav2: "使用场景",
		nav3: "品牌优势",
		nav4: "联系我们",
		eyebrow: "便携能源，精心设计",
		hero: "为重要的一切供电，生活走到哪里都从容。",
		sub: "从静谧户外到安心家庭备电，Bossom 以清洁、灵活的能源，让生活持续向前。",
		shop: "探索产品",
		talk: "咨询我们",
		featured: "为真实生活而生",
		featuredSub: "聚焦旅行、工作、家庭与更多场景的能源产品矩阵。",
		use: "一套能源生态，无限使用可能",
		why: "让用电轻松无感",
		contact: "一起打造你的能源方案",
		contactSub: "告诉我们你要为哪些设备供电、在哪里使用，以及需要多长续航。",
		email: "邮件咨询",
		wechat: "微信联系"
	},
	fr: {
		nav1: "Stations d’énergie",
		nav2: "Usages",
		nav3: "Pourquoi Bossom",
		nav4: "Contact",
		eyebrow: "L’énergie portable, bien pensée",
		hero: "L’énergie essentielle, partout avec vous.",
		sub: "Du plein air à l’alimentation de secours, Bossom offre une énergie propre et flexible.",
		shop: "Découvrir",
		talk: "Nous contacter",
		featured: "Conçu pour la vraie vie",
		featuredSub: "Une gamme ciblée pour le voyage, le travail et la maison.",
		use: "Une énergie. Toutes les possibilités.",
		why: "L’énergie en toute simplicité",
		contact: "Créons votre solution",
		contactSub: "Dites-nous quoi alimenter, où et pendant combien de temps.",
		email: "E-mail",
		wechat: "WeChat"
	},
	it: {
		nav1: "Power station",
		nav2: "Utilizzi",
		nav3: "Perché Bossom",
		nav4: "Contatti",
		eyebrow: "Energia portatile, ben progettata",
		hero: "Energia per ciò che conta, ovunque.",
		sub: "Dall’outdoor al backup domestico, energia pulita e flessibile.",
		shop: "Scopri",
		talk: "Contattaci",
		featured: "Pensata per la vita reale",
		featuredSub: "Una gamma per viaggio, lavoro e casa.",
		use: "Un ecosistema. Infinite possibilità.",
		why: "Energia senza pensieri",
		contact: "Creiamo la tua soluzione",
		contactSub: "Dicci cosa devi alimentare, dove e per quanto tempo.",
		email: "Email",
		wechat: "WeChat"
	},
	pt: {
		nav1: "Estações de energia",
		nav2: "Aplicações",
		nav3: "Por que Bossom",
		nav4: "Contato",
		eyebrow: "Energia portátil, bem pensada",
		hero: "Energia para o que importa, onde for.",
		sub: "Do ar livre ao backup residencial, energia limpa e flexível.",
		shop: "Explorar",
		talk: "Fale conosco",
		featured: "Feita para a vida real",
		featuredSub: "Uma linha para viagem, trabalho e casa.",
		use: "Um ecossistema. Toda possibilidade.",
		why: "Energia sem esforço",
		contact: "Vamos criar sua solução",
		contactSub: "Conte o que precisa alimentar, onde e por quanto tempo.",
		email: "E-mail",
		wechat: "WeChat"
	},
	vi: {
		nav1: "Trạm điện",
		nav2: "Ứng dụng",
		nav3: "Vì sao Bossom",
		nav4: "Liên hệ",
		eyebrow: "Năng lượng di động, thiết kế tinh tế",
		hero: "Cấp điện cho điều quan trọng, ở mọi nơi.",
		sub: "Từ dã ngoại đến dự phòng tại nhà, Bossom mang đến nguồn điện sạch, linh hoạt.",
		shop: "Khám phá",
		talk: "Liên hệ",
		featured: "Cho cuộc sống thực",
		featuredSub: "Dải sản phẩm cho du lịch, công việc và gia đình.",
		use: "Một hệ sinh thái. Mọi khả năng.",
		why: "Năng lượng thật dễ dàng",
		contact: "Cùng tạo giải pháp của bạn",
		contactSub: "Cho chúng tôi biết thiết bị, địa điểm và thời gian sử dụng.",
		email: "Email",
		wechat: "WeChat"
	},
	no: {
		nav1: "Kraftstasjoner",
		nav2: "Bruksområder",
		nav3: "Hvorfor Bossom",
		nav4: "Kontakt",
		eyebrow: "Bærbar energi, gjennomtenkt design",
		hero: "Kraft til det som betyr noe. Overalt.",
		sub: "Fra friluftsliv til reservekraft hjemme – ren og fleksibel energi.",
		shop: "Utforsk",
		talk: "Kontakt oss",
		featured: "Bygget for virkeligheten",
		featuredSub: "Et sortiment for reise, arbeid og hjem.",
		use: "Ett energisystem. Alle muligheter.",
		why: "Uanstrengt energi",
		contact: "La oss bygge løsningen",
		contactSub: "Fortell hva du vil drive, hvor og hvor lenge.",
		email: "E-post",
		wechat: "WeChat"
	},
	ar: {
		nav1: "محطات الطاقة",
		nav2: "الاستخدامات",
		nav3: "لماذا Bossom",
		nav4: "اتصل بنا",
		eyebrow: "طاقة محمولة بتصميم مدروس",
		hero: "طاقة لما يهمك، أينما ذهبت.",
		sub: "من الرحلات إلى الطاقة الاحتياطية للمنزل، طاقة نظيفة ومرنة.",
		shop: "استكشف",
		talk: "تحدث معنا",
		featured: "مصممة للحياة الواقعية",
		featuredSub: "مجموعة للسفر والعمل والمنزل.",
		use: "نظام واحد. إمكانيات بلا حدود.",
		why: "طاقة بكل سهولة",
		contact: "لنصمم حل الطاقة الخاص بك",
		contactSub: "أخبرنا ماذا تريد تشغيله وأين وكم من الوقت.",
		email: "البريد الإلكتروني",
		wechat: "WeChat"
	},
	fa: {
		nav1: "نیروگاه‌ها",
		nav2: "کاربردها",
		nav3: "چرا Bossom",
		nav4: "تماس",
		eyebrow: "انرژی قابل حمل با طراحی هوشمند",
		hero: "انرژی برای آنچه مهم است، همه جا.",
		sub: "از طبیعت تا برق پشتیبان خانه، انرژی پاک و انعطاف‌پذیر.",
		shop: "مشاهده",
		talk: "تماس",
		featured: "برای زندگی واقعی",
		featuredSub: "مجموعه‌ای برای سفر، کار و خانه.",
		use: "یک اکوسیستم، بی‌نهایت امکان.",
		why: "انرژی آسان",
		contact: "راهکار شما را بسازیم",
		contactSub: "بگویید چه چیزی، کجا و چه مدت باید روشن بماند.",
		email: "ایمیل",
		wechat: "WeChat"
	},
	he: {
		nav1: "תחנות כוח",
		nav2: "שימושים",
		nav3: "למה Bossom",
		nav4: "יצירת קשר",
		eyebrow: "אנרגיה ניידת, בעיצוב חכם",
		hero: "כוח למה שחשוב, בכל מקום.",
		sub: "מהשטח ועד גיבוי ביתי — אנרגיה נקייה וגמישה.",
		shop: "לגלות",
		talk: "דברו איתנו",
		featured: "נבנה לחיים עצמם",
		featuredSub: "מגוון לנסיעות, עבודה ובית.",
		use: "מערכת אחת. כל האפשרויות.",
		why: "אנרגיה ללא מאמץ",
		contact: "נבנה את הפתרון שלכם",
		contactSub: "ספרו לנו מה להפעיל, היכן ולכמה זמן.",
		email: "אימייל",
		wechat: "WeChat"
	}
};
var imgs = {
	hero: "/images/hero-campaign-logo.jpg",
	bottomVisual: "/images/contact-power-solution-v3.png",
	flagship: "/images/flagship-bossom.png",
	wild: "/images/wild-bossom-v2.png",
	compact: "/images/compact-range-bossom-v2.png",
	camp: "/images/camp-bossom.png",
	night: "/images/night-bossom.png",
	home: "/images/home-bossom.png",
	tech: "/images/energy-effortless-left-v3.png",
	studio: "/images/studio.jpg",
	commercial: "/images/commercial-bossom.png",
	utility: "/images/utility-bossom.jpg",
	field: "/images/field-bossom.png",
	rv: "/images/rv-bossom.png",
	jungle: "/images/jungle-bossom.png",
	workshop: "/images/night-bossom.png",
	solarRv: "/images/solar-rv-bossom.png",
	alpine: "/images/alpine-bossom.png",
	atlasBlack: "/images/flagship-bossom.png",
	atlasNeon: "/images/performance-personality-1.png",
	atlasRed: "/images/performance-personality-2.png",
	compactRange: "/images/compact-range-bossom-v2.png"
};
var heroSlides = [
	{
		image: imgs.hero,
		label: "Outdoor freedom",
		position: "center"
	},
	{
		image: "/images/hero-slide-2-v2.png",
		label: "Smart home energy",
		position: "center"
	},
	{
		image: "/images/hero-kitchen-backup.png",
		label: "Whole-home backup",
		position: "center"
	},
	{
		image: "/images/hero-ev-home.png",
		label: "Home and EV power",
		position: "center"
	},
	{
		image: "/images/hero-rv-desert.png",
		label: "Road-trip independence",
		position: "center"
	}
];
var gfCatalog = [
	["LFP Prismatic Cells", [
		{
			"name": "100 Ah · 120.3 mm",
			"image": "/images/gf-7-100-ah-120-3-mm.webp",
			"specs": [
				["Application", "Energy storage systems"],
				["Cell type", "LFP, prismatic aluminum case"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "100"],
				["Dimensions incl. terminals (mm)", "47.8 × 174.2 × 120.3"],
				["Weight (kg)", "≤2.15"],
				["Energy density (Wh/kg)", "155"],
				["Continuous charge / discharge rate", "1.0C / 1.0P"],
				["Cycle life (cycles)", "≥3000 @ 25°C, 1C/1C, 100% DOD, 80% retention"]
			],
			"price": null
		},
		{
			"name": "100 Ah · 132.3 mm",
			"image": "/images/gf-7-100-ah-132-3-mm.webp",
			"specs": [
				["Application", "Energy storage systems"],
				["Cell type", "LFP, prismatic aluminum case"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "100"],
				["Dimensions incl. terminals (mm)", "47.8 × 174.2 × 132.3"],
				["Weight (kg)", "≤2.25"],
				["Energy density (Wh/kg)", "160"],
				["Continuous charge / discharge rate", "1.0C / 1.0C"],
				["Cycle life (cycles)", "≥3000 @ 25°C, 1C/1C, 100% DOD, 80% retention"]
			],
			"price": null
		},
		{
			"name": "206 Ah",
			"image": "/images/gf-8-206-ah.webp",
			"specs": [
				["Application", "Energy storage systems"],
				["Cell type", "LFP, prismatic aluminum case"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "206"],
				["Dimensions incl. terminals (mm)", "53.8 × 174.2 × 207.1"],
				["Weight (kg)", "≤4.20"],
				["Energy density (Wh/kg)", "160"],
				["Continuous charge / discharge rate", "1.0C / 1.0P"],
				["Cycle life (cycles)", "≥3000 @ 25°C, 1.0C/1.0C, 100% DOD, 70% retention"]
			],
			"price": null
		},
		{
			"name": "314 Ah",
			"image": "/images/gf-8-314-ah.webp",
			"specs": [
				["Application", "Energy storage systems"],
				["Cell type", "LFP, prismatic aluminum case"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "314"],
				["Dimensions incl. terminals (mm)", "71.8 × 174.2 × 207.1"],
				["Weight (kg)", "≤5.80"],
				["Energy density (Wh/kg)", "173"],
				["Continuous charge / discharge rate", "1.0C / 1.0P"],
				["Cycle life (cycles)", "≥12000 @ 25°C, 0.5P/0.5P, 100% DOD, 70% retention"]
			],
			"price": null
		},
		{
			"name": "392 Ah",
			"image": "/images/gf-9-392-ah.webp",
			"specs": [
				["Application", "Energy storage systems"],
				["Cell type", "LFP, prismatic aluminum case"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "392"],
				["Dimensions incl. terminals (mm)", "75.0 × 182.0 × 224.5"],
				["Weight (kg)", "≤7.0"],
				["Energy density (Wh/kg)", "184"],
				["Continuous charge / discharge rate", "0.5P / 0.5P"],
				["Cycle life (cycles)", "≥8000 @ 25°C, 0.5C/0.5P, 100% DOD, 70% retention"]
			],
			"price": null
		},
		{
			"name": "588 Ah",
			"image": "/images/gf-9-588-ah.webp",
			"specs": [
				["Application", "Energy storage systems"],
				["Cell type", "LFP, prismatic aluminum case"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "588"],
				["Dimensions incl. terminals (mm)", "72.5 × 288.0 × 216.3"],
				["Weight (kg)", "<10"],
				["Energy density (Wh/kg)", "187"],
				["Continuous charge / discharge rate", "0.5C / 0.5P"],
				["Cycle life (cycles)", "≥12000 @ 25°C, 0.5P/0.5P, 100% DOD, 70% retention"]
			],
			"price": null
		}
	]],
	["LFP Pouch Cells", [
		{
			"name": "24 Ah",
			"image": "/images/gf-10-24-ah.webp",
			"specs": [
				["Application", "Two- and three-wheelers"],
				["Cell type", "LFP pouch"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "24"],
				["Dimensions incl. terminals (mm)", "9.6 × 119 × 194"],
				["Weight (kg)", "≤0.45"],
				["Energy density (Wh/kg)", "170–180"],
				["Continuous charge / discharge rate", "1.0C / 1.0C"],
				["Cycle life (cycles)", "≥2500 @ 25°C, 0.5C/1.0C, 100% DOD, 80% retention"]
			],
			"price": null
		},
		{
			"name": "30 Ah",
			"image": "/images/gf-10-30-ah.webp",
			"specs": [
				["Application", "Two- and three-wheelers"],
				["Cell type", "LFP pouch"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "30"],
				["Dimensions incl. terminals (mm)", "7.5 × 158 × 240"],
				["Weight (kg)", "≤0.56"],
				["Energy density (Wh/kg)", "171"],
				["Continuous charge / discharge rate", "1.0C / 1.0P"],
				["Cycle life (cycles)", "≥2000 @ 25°C, 1.0C/1.0P, 100% DOD, 70% retention"]
			],
			"price": null
		},
		{
			"name": "40 Ah",
			"image": "/images/gf-11-40-ah.webp",
			"specs": [
				["Application", "Two- and three-wheelers"],
				["Cell type", "LFP pouch"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "40"],
				["Dimensions incl. terminals (mm)", "11.0 × 162 × 227"],
				["Weight (kg)", "≤0.56"],
				["Energy density (Wh/kg)", "170–180"],
				["Continuous charge / discharge rate", "1.0C / 1.0C"],
				["Cycle life (cycles)", "≥2000 @ 25°C, 1.0C/1.0C, 100% DOD, 80% retention"]
			],
			"price": null
		},
		{
			"name": "45 Ah",
			"image": "/images/gf-11-45-ah.webp",
			"specs": [
				["Application", "Two- and three-wheelers"],
				["Cell type", "LFP pouch"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "45"],
				["Dimensions incl. terminals (mm)", "9.7 × 165 × 260"],
				["Weight (kg)", "≤0.84"],
				["Energy density (Wh/kg)", "175"],
				["Continuous charge / discharge rate", "1.0C / 1.0P"],
				["Cycle life (cycles)", "≥2000 @ 25°C, 0.5C/1.0P, 100% DOD, 70% retention"]
			],
			"price": null
		},
		{
			"name": "50 Ah",
			"image": "/images/gf-12-50-ah.webp",
			"specs": [
				["Application", "Two- and three-wheelers"],
				["Cell type", "LFP pouch"],
				["Nominal voltage", "3.20 V"],
				["Capacity (Ah)", "50"],
				["Dimensions incl. terminals (mm)", "10.6 × 148 × 266"],
				["Weight (kg)", "≤0.95"],
				["Energy density (Wh/kg)", "175"],
				["Continuous charge / discharge rate", "1.0C / 1.0C"],
				["Cycle life (cycles)", "≥2500 @ 25°C, 0.5C/1.0C, 100% DOD, 80% retention"]
			],
			"price": null
		}
	]],
	["C10 Series", [{
		"name": "C10H6",
		"image": "/images/gf-13-c10h6.webp",
		"specs": [
			["Cell type", "LFP 79130198"],
			["Nominal voltage (V)", "48"],
			["Nominal capacity (Ah)", "20"],
			["Configuration", "15S1P"],
			["Continuous charge (A)", "10"],
			["Continuous discharge (A)", "35"],
			["Cycle life (cycles)", "≥800"],
			["Dimensions (mm)", "184 × 156 × 260"],
			["Net weight (kg)", "≤8.5"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["C09 Series", [{
		"name": "C09A0",
		"image": "/images/gf-13-c09a0.webp",
		"specs": [
			["Cell type", "LFP 10119194"],
			["Nominal voltage (V)", "48"],
			["Nominal capacity (Ah)", "25"],
			["Configuration", "15S1P"],
			["Continuous charge (A)", "12.5"],
			["Continuous discharge (A)", "35"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "184 × 156 × 285"],
			["Net weight (kg)", "≤9.5"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["L01 Series", [{
		"name": "L01A0",
		"image": "/images/gf-14-l01a0.webp",
		"specs": [
			["Cell type", "LFP 10119194"],
			["Nominal voltage (V)", "48"],
			["Nominal capacity (Ah)", "25"],
			["Configuration", "15S1P"],
			["Continuous charge (A)", "12.5"],
			["Continuous discharge (A)", "35"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "180 × 130 × 283"],
			["Net weight (kg)", "≤9.5"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["C13 Series", [{
		"name": "C13K4",
		"image": "/images/gf-14-c13k4.webp",
		"specs": [
			["Cell type", "LFP 76158240"],
			["Nominal voltage (V)", "48"],
			["Nominal capacity (Ah)", "30"],
			["Configuration", "16S1P"],
			["Continuous charge (A)", "15"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "155 × 175 × 310"],
			["Net weight (kg)", "≤13"],
			["Product status", "Sample"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["T10 Series", [{
		"name": "T10K4",
		"image": "/images/gf-15-t10k4.webp",
		"specs": [
			["Cell type", "LFP 76158240"],
			["Nominal voltage (V)", "51"],
			["Nominal capacity (Ah)", "30"],
			["Configuration", "16S1P"],
			["Continuous charge (A)", "15"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "155 × 170 × 315"],
			["Net weight (kg)", "≤15"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H10 Series", [{
		"name": "H10F3",
		"image": "/images/gf-15-h10f3.webp",
		"specs": [
			["Cell type", "LFP 97165260"],
			["Nominal voltage (V)", "51.2"],
			["Nominal capacity (Ah)", "45"],
			["Configuration", "16S1P"],
			["Continuous charge (A)", "30"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "180 × 185 × 325"],
			["Net weight (kg)", "≤18"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H11 Series", [{
		"name": "H11M6",
		"image": "/images/gf-16-h11m6.webp",
		"specs": [
			["Cell type", "LFP 11158240"],
			["Nominal voltage (V)", "55"],
			["Nominal capacity (Ah)", "45"],
			["Configuration", "17S1P"],
			["Continuous charge (A)", "22.5"],
			["Continuous discharge (A)", "45"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "170 × 210 × 310"],
			["Net weight (kg)", "≤19"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}, {
		"name": "H11L6",
		"image": "/images/gf-19-h11l6.webp",
		"specs": [
			["Cell type", "Semi-solid 82158240"],
			["Nominal voltage (V)", "73"],
			["Nominal capacity (Ah)", "45"],
			["Configuration", "20S1P"],
			["Continuous charge (A)", "22.5"],
			["Continuous discharge (A)", "80"],
			["Cycle life (cycles)", "≥1000"],
			["Dimensions (mm)", "170 × 210 × 310"],
			["Net weight (kg)", "≤20"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H28 Series", [{
		"name": "H28S4",
		"image": "/images/gf-16-h28s4.webp",
		"specs": [
			["Cell type", "LFP 81141242"],
			["Nominal voltage (V)", "64"],
			["Nominal capacity (Ah)", "30"],
			["Configuration", "20S1P"],
			["Continuous charge (A)", "15"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "151 × 184 × 312"],
			["Net weight (kg)", "≤16.5"],
			["Product status", "Pilot production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["TT Series", [{
		"name": "HC6040",
		"image": "/images/gf-17-hc6040.webp",
		"specs": [
			["Cell type", "LFP 97165260"],
			["Nominal voltage (V)", "60"],
			["Nominal capacity (Ah)", "40"],
			["Configuration", "20S1P"],
			["Continuous charge (A)", "20"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "170 × 180 × 325"],
			["Net weight (kg)", "≤20"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H22 Series", [{
		"name": "H22E1",
		"image": "/images/gf-17-h22e1.webp",
		"specs": [
			["Cell type", "LFP 97165260"],
			["Nominal voltage (V)", "64"],
			["Nominal capacity (Ah)", "45"],
			["Configuration", "20S1P"],
			["Continuous charge (A)", "22.5"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "185 × 220 × 325"],
			["Net weight (kg)", "≤22"],
			["Product status", "Sample"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["T11 Series", [{
		"name": "T11P5",
		"image": "/images/gf-18-t11p5.webp",
		"specs": [
			["Cell type", "LFP 77158255"],
			["Nominal voltage (V)", "64"],
			["Nominal capacity (Ah)", "38"],
			["Configuration", "20S1P"],
			["Continuous charge (A)", "19"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "170 × 180 × 325"],
			["Net weight (kg)", "≤18"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H27 Series", [{
		"name": "H27E1",
		"image": "/images/gf-18-h27e1.webp",
		"specs": [
			["Cell type", "LFP 97165260"],
			["Nominal voltage (V)", "64"],
			["Nominal capacity (Ah)", "45"],
			["Configuration", "20S1P"],
			["Continuous charge (A)", "22.5"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "212 × 175 × 325"],
			["Net weight (kg)", "≤23"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H23 Series", [{
		"name": "H23S3",
		"image": "/images/gf-19-h23s3.webp",
		"specs": [
			["Cell type", "LFP 93158255"],
			["Nominal voltage (V)", "73.6"],
			["Nominal capacity (Ah)", "45"],
			["Configuration", "23S1P"],
			["Continuous charge (A)", "22.5"],
			["Continuous discharge (A)", "90"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "170 × 230 × 325"],
			["Net weight (kg)", "≤21"],
			["Product status", "Sample"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H32 Series", [{
		"name": "H32V5",
		"image": "/images/gf-20-h32v5.webp",
		"specs": [
			["Cell type", "LFP 81141242"],
			["Nominal voltage (V)", "76.8"],
			["Nominal capacity (Ah)", "30"],
			["Configuration", "24S1P"],
			["Continuous charge (A)", "22.5"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "151 × 218 × 315"],
			["Net weight (kg)", "≤21"],
			["Product status", "Sample"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H13 Series", [{
		"name": "H13L8",
		"image": "/images/gf-20-h13l8.webp",
		"specs": [
			["Cell type", "LFP 77158255"],
			["Nominal voltage (V)", "76"],
			["Nominal capacity (Ah)", "40"],
			["Configuration", "24S1P"],
			["Continuous charge (A)", "20"],
			["Continuous discharge (A)", "60"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "225 × 170 × 320"],
			["Net weight (kg)", "≤21"],
			["Product status", "In production"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["H31 Series", [{
		"name": "H31V4",
		"image": "/images/gf-21-h31v4.webp",
		"specs": [
			["Cell type", "LFP 83158255"],
			["Nominal voltage (V)", "76.8"],
			["Nominal capacity (Ah)", "40"],
			["Configuration", "24S1P"],
			["Continuous charge (A)", "20"],
			["Continuous discharge (A)", "60/80"],
			["Cycle life (cycles)", "≥1200"],
			["Dimensions (mm)", "170 × 217 × 335"],
			["Net weight (kg)", "≤21"],
			["Product status", "Sample"],
			["IP rating", "IP67"],
			["Color / logo", "Customizable"]
		],
		"price": null
	}]],
	["Commercial & Industrial Storage", [
		{
			"name": "RFE-59KM12-001",
			"image": "/images/gf-22-rfe-59km12-001.webp",
			"specs": [
				["Type", "All-in-one solar storage"],
				["Energy", "118 kWh"],
				["Capacity", "206 Ah"],
				[null, "576 V"],
				[null, "504–648 V"],
				[null, "29.9–50 kW"],
				[null, "380/400 V AC, 50/60 Hz"],
				[null, "CAN / RS485 / wireless"],
				[null, "Forced-air cooling"],
				[null, "4 MPPT inputs, 3 battery inputs"],
				[null, "180–1000 V MPPT, 200–900 V battery input"],
				[null, "AC input up to 2× rated power"],
				[null, "AC output up to 110% rated power"],
				[null, "Off-grid output up to 150% for 10 s"],
				[null, "3P3W+PE or 3P4W+PE"]
			],
			"price": null
		},
		{
			"name": "GF125KW 261kWh 02A S",
			"image": "/images/gf-23-gf125kw-261kwh-02a-s.webp",
			"specs": [
				["Type", "Distribution-area storage"],
				["Energy", "261 kWh"],
				["Capacity", "314 Ah"],
				[null, "832 V"],
				[null, "702–936 V"],
				[null, "125 kW"],
				[null, "230/400 V AC, 50/60 Hz"],
				[null, "LAN / RS485 / CAN"],
				[null, "Liquid cooling"],
				[null, "157 A nominal charge and discharge"],
				[null, "−30 to +45°C storage, −20 to +60°C operation"],
				[null, "5–95% RH, ≤2000 m"],
				[null, "IP54"],
				[null, "1400 × 1000 × 2399 mm, approx. 2.4 t"],
				[null, "8000 cycles, 15-year calendar life"],
				[null, "216 A maximum AC current, <3% AC voltage harmonics"]
			],
			"price": null
		},
		{
			"name": "GF100KW261kWh 01A S",
			"image": "/images/gf-24-gf100kw261kwh-01a-s.webp",
			"specs": [
				["Type", "Liquid-cooled microgrid storage"],
				["Energy", "261 kWh"],
				["Capacity", "314 Ah"],
				[null, "832 V"],
				[null, "702–936 V"],
				[null, "100 kW"],
				[null, "On-grid 380/400 V AC, 50/60 Hz"],
				[null, "LAN / RS485 / CAN"],
				[null, "Liquid cooling"],
				[null, "157 A nominal charge and discharge"],
				[null, "−30 to +45°C storage, −20 to +60°C operation"],
				[null, "5–95% RH, ≤2000 m"],
				[null, "IP54"],
				[null, "1400 × 1000 × 2399 mm, approx. 2.4 t"],
				[null, "8000 cycles, 15-year calendar life"],
				[null, "Optional PCS"],
				[null, "167/159 A rated AC current, <3% AC voltage harmonics"],
				[null, "Off-grid 220/230/380/400 V, 50/60 Hz, 100% unbalance"],
				[null, "PV 156 kW (2 channels), 1100 V max DC, 550 V max PV, 195 V startup, 180–800 V MPPT"],
				[null, "20 ms STS handover, diesel generator compatible"]
			],
			"price": null
		},
		{
			"name": "GF-8-02B",
			"image": "/images/gf-25-gf-8-02b.webp",
			"specs": [
				["Type", "DC-side storage system"],
				["Energy", "418 kWh"],
				["Capacity", "314 Ah"],
				[null, "1331.2 V"],
				[null, "1248–1497.6 V"],
				[null, "157 A nominal charge and discharge"],
				[null, "−30 to +45°C storage, −20 to +60°C operation"],
				[null, "5–95% RH, ≤3000 m"],
				[null, "IEC 104 / Modbus RTU"],
				[null, "IP54, liquid cooling"],
				[null, "1400 × 1385 × 2400 mm, approx. 3.7 t"],
				[null, "5500 cycles, 10-year calendar life"]
			],
			"price": null
		}
	]],
	["Residential Energy Storage", [
		{
			"name": "GF-HS-S-307-100-30K-S-HC",
			"image": "/images/gf-26-gf-hs-s-307-100-30k-s-hc.webp",
			"specs": [
				["Type", "High-voltage stacked storage"],
				["Energy", "5.12 kWh"],
				["Capacity", "100 Ah"],
				[null, "307.2 V"],
				[null, "259.2–345.6 V DC"],
				[null, "CAN"],
				[null, "Vehicle-grade BMS, compact installation, Wi-Fi remote control"]
			],
			"price": null
		},
		{
			"name": "HRW5K-100FS",
			"image": "/images/gf-27-hrw5k-100fs.webp",
			"specs": [
				["Type", "Wall-mounted storage"],
				["Energy", "5.12 kWh"],
				["Capacity", "100 Ah"],
				[null, "51.2 V DC"],
				[null, "58.4 V charge cutoff, 43.2 V discharge cutoff"],
				[null, "50 A standard / 100 A maximum charge"],
				[null, "2 A charge cutoff current, 50 A standard continuous discharge"],
				[null, "Vehicle-grade BMS and LED screen"],
				[null, "Up to 10 batteries in parallel"]
			],
			"price": null
		},
		{
			"name": "GF-HS-P-52-100-05K-S-HC",
			"image": "/images/gf-28-gf-hs-p-52-100-05k-s-hc.webp",
			"specs": [
				["Type", "Stackable LFP storage"],
				["Energy", "5.12 kWh"],
				["Capacity", "100 Ah"],
				[null, "51.2 V DC"],
				[null, "43.2–58.4 V"],
				[null, "CAN"],
				[null, "Vehicle-grade BMS, compact installation, Wi-Fi remote control"]
			],
			"price": null
		},
		{
			"name": "314 Ah Module",
			"image": "/images/gf-29-314-ah-module.webp",
			"specs": [
				["Type", "Home energy storage module"],
				["Capacity", "314 Ah cell capacity"],
				[null, "21.6–29.2 V operating voltage"],
				[null, "<15 mΩ internal resistance"],
				[null, "−20 to 60°C operating temperature"],
				[null, "100 A recommended current"],
				[null, "1C maximum current"]
			],
			"price": null
		},
		{
			"name": "Vertical Integrated Storage",
			"image": "/images/gf-30-vertical-integrated-storage.webp",
			"specs": [
				["Type", "Floor-standing or wall-mounted LFP system"],
				["Energy", "16,588 Wh"],
				["Capacity", "324 Ah"],
				[null, "51.2 V"],
				[null, "58.4 V charge, 43.2 V discharge cutoff"],
				[null, "70–100 A nominal charge/discharge, 200 A max"],
				[null, "3.5–5.2 kW nominal, 10 kW max"],
				[null, "SOC and LED indicators"],
				[null, "RS232 / RS485 / CAN"],
				[null, "871 × 510 × 260 mm, 118 ± 2 kg"],
				[null, "0 to 55°C operation, −20 to 35°C storage"],
				[null, "5–85% RH, ≤2000 m"],
				[null, "IP65"],
				[null, "≤6000 cycles at 90% DOD, 25°C, 1C, 60% EOL (as printed)"],
				[null, "Up to 15 batteries in parallel"],
				[null, "Intelligent BMS, compatible with 90% of mainstream inverters per catalog"]
			],
			"price": null
		}
	]]
];
var portableStations = [
	{
		name: "PS1000 Red",
		price: 438,
		image: "station-1000-red.png",
		specs: [
			["Rated power", "1000W"],
			["Electric quantity", "1000Wh"],
			["AC output", "110V/60Hz or 220V/50Hz"],
			["DC output", "13.6V/10A"],
			["Cigarette lighter output", "13.6V/10A"],
			["USB output", "5V/2.4A; 9V/2A; 12V/1.5A"],
			["Type-C", "5–20V/5A (max. 100W)"],
			["Net product weight", "9.8kg"],
			["Size", "400 × 190 × 260mm"],
			["Class of protection", "IP20"]
		]
	},
	{
		name: "PS1280",
		price: 560,
		image: "station-1280.png",
		specs: [
			["Rated power", "1500W"],
			["Electric quantity", "1280Wh"],
			["AC output", "110V/60Hz or 230V/50Hz"],
			["DC output", "12V/10A"],
			["Cigarette lighter output", "12V/10A"],
			["USB output", "5–9V/2A"],
			["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"],
			["Net product weight", "19kg"],
			["Size", "440 × 270 × 300mm"],
			["Class of protection", "IP20"]
		]
	},
	{
		name: "PS1008",
		price: 445,
		image: "station-1008.png",
		specs: [
			["Rated power", "1000W"],
			["Electric quantity", "1008Wh"],
			["AC output", "110V/60Hz or 230V/50Hz"],
			["DC output", "12V/7A"],
			["Cigarette lighter output", "12V/7A"],
			["USB output", "5–9V/2A"],
			["Type-C", "5–9V/2A; 5–20V/3A (max. 60W)"],
			["Net product weight", "13.2kg"],
			["Size", "394 × 213 × 287mm"],
			["Class of protection", "IP20"]
		]
	},
	{
		name: "PS2016",
		price: 885,
		image: "station-2016.png",
		specs: [
			["Rated power", "2400W"],
			["Electric quantity", "2016Wh"],
			["AC output", "110V/60Hz or 230V/50Hz"],
			["DC output", "13.5V/10A"],
			["Cigarette lighter output", "13.5V/10A"],
			["USB output", "5–9V/2A"],
			["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"],
			["Net product weight", "26.5kg"],
			["Size", "470 × 290 × 325mm"],
			["Class of protection", "IP32"]
		]
	},
	{
		name: "PS2688",
		price: 1140,
		image: "station-2688.png",
		specs: [
			["Rated power", "3000W"],
			["Electric quantity", "2688Wh"],
			["AC output", "110V/60Hz or 230V/50Hz"],
			["DC output", "13.5V/10A"],
			["Cigarette lighter output", "13.5V/10A"],
			["USB output", "5–9V/2A"],
			["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"],
			["Net product weight", "33kg"],
			["Size", "470 × 335 × 415mm"],
			["Class of protection", "IP32"]
		]
	},
	{
		name: "PS5376",
		price: 2360,
		image: "station-5376.png",
		specs: [
			["Rated power", "3000W"],
			["Electric quantity", "5376Wh"],
			["AC output", "110V/60Hz or 230V/50Hz"],
			["DC output", "13.5V/10A"],
			["Cigarette lighter output", "13.5V/10A"],
			["USB output", "5–9V/2A"],
			["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"],
			["Net product weight", "56kg"],
			["Size", "470 × 335 × 545mm"],
			["Class of protection", "IP32"]
		]
	},
	{
		name: "PS145",
		price: 68,
		image: "station-145.png",
		specs: [
			["Rated power", "200W"],
			["Electric quantity", "145Wh"],
			["AC output", "110V/60Hz or 230V/50Hz"],
			["DC output", "9–12.6V/10A"],
			["USB output", "5V/2A; 5V/1A"],
			["Net product weight", "1.5kg"],
			["Size", "198 × 108 × 126mm"],
			["Class of protection", "IP20"]
		]
	},
	{
		name: "PS320",
		price: 140,
		image: "station-320.png",
		specs: [
			["Rated power", "300W"],
			["Electric quantity", "320Wh"],
			["AC output", "110V/60Hz or 220V/50Hz"],
			["DC output", "12V/10A"],
			["Cigarette lighter output", "12V/10A"],
			["USB output", "5V/2A; 9V/2A (max. 18W)"],
			["Type-C", "PD30W; PD60W"],
			["Net product weight", "3.8kg"],
			["Size", "255 × 180 × 206mm"],
			["Class of protection", "IP20"]
		]
	},
	{
		name: "PS520",
		price: 228,
		image: "station-520.png",
		specs: [
			["Rated power", "600W"],
			["Electric quantity", "520Wh"],
			["AC output", "110V/60Hz or 220V/50Hz"],
			["DC output", "13.5V/6A"],
			["Cigarette lighter output", "13.5V/10A"],
			["USB output", "5–12V/2A (max. 24W)"],
			["Type-C", "5–20V/3A (max. 60W)"],
			["Net product weight", "5.9kg"],
			["Size", "288 × 189 × 166mm"],
			["Class of protection", "IP20"]
		]
	}
];
var gfCatalogDisplay = (() => {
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
var perfectFitProducts = [
	{
		category: "SWAPPABLE BATTERY",
		name: "48V20Ah",
		image: "battery-48v20ah.png",
		specs: [
			["Cell type", "Ternary / lithium iron phosphate"],
			["Nominal capacity", "20Ah"],
			["Operating voltage range", "35.75V–54.6V"],
			["Standard charging current", "5A"],
			["Standard discharge current", "15A"],
			["Operating temperature", "-20°C–60°C"],
			["Size", "160 × 160 × 210mm"],
			["Customization", "Available to customer needs"]
		]
	},
	{
		category: "SWAPPABLE BATTERY",
		name: "48V30Ah",
		image: "battery-48v30ah.png",
		specs: [
			["Cell type", "Ternary / lithium iron phosphate"],
			["Nominal capacity", "30Ah"],
			["Operating voltage range", "35.75V–54.6V"],
			["Standard charging current", "5A"],
			["Standard discharge current", "20A"],
			["Operating temperature", "-20°C–60°C"],
			["Size", "160 × 180 × 280mm"],
			["Customization", "Available to customer needs"]
		]
	},
	{
		category: "SWAPPABLE BATTERY",
		name: "60V30Ah",
		image: "battery-60v30ah.png",
		specs: [
			["Cell type", "Ternary / lithium iron phosphate"],
			["Nominal capacity", "30Ah"],
			["Operating voltage range", "46.75V–71.4V"],
			["Standard charging current", "10A"],
			["Standard discharge current", "30A"],
			["Operating temperature", "-20°C–60°C"],
			["Size", "190 × 160 × 320mm"],
			["Customization", "Available to customer needs"]
		]
	},
	{
		category: "SWAPPABLE BATTERY",
		name: "60V40Ah",
		image: "battery-60v40ah.png",
		specs: [
			["Cell type", "Ternary / lithium iron phosphate"],
			["Nominal capacity", "40Ah"],
			["Operating voltage range", "46.75V–71.4V"],
			["Standard charging current", "10A"],
			["Standard discharge current", "40A"],
			["Operating temperature", "-20°C–60°C"],
			["Size", "215 × 165 × 320mm"],
			["Customization", "Available to customer needs"]
		]
	},
	{
		category: "POWER BATTERY",
		name: "72V100Ah",
		image: "battery-72v100ah.png",
		specs: [
			["Cell type", "Lithium iron phosphate"],
			["Nominal capacity", "100Ah"],
			["Operating voltage range", "57.5V–82.8V"],
			["Standard charging current", "20A"],
			["Standard discharge current", "50A"],
			["Operating temperature", "-20°C–60°C"],
			["Size", "300 × 360 × 250mm"],
			["Customization", "Available to customer needs"]
		]
	},
	{
		category: "POWER BATTERY",
		name: "72V120Ah",
		image: "battery-72v120ah.png",
		specs: [
			["Cell type", "Lithium iron phosphate"],
			["Nominal capacity", "120Ah"],
			["Operating voltage range", "57.5V–82.8V"],
			["Standard charging current", "20A"],
			["Standard discharge current", "50A"],
			["Operating temperature", "-20°C–60°C"],
			["Size", "580 × 215 × 165mm"],
			["Customization", "Available to customer needs"]
		]
	},
	{
		category: "STARTING POWER SUPPLY",
		name: "Truck 24V Starting Power",
		image: "truck-starting-24v.png",
		specs: [
			["Specifications", "24V20Ah / 24V30Ah / 24V40Ah"],
			["Nominal voltage", "25.6V"],
			["Class of protection", "IP67"],
			["SOC operating range", "35%–100%"],
			["Operating temperature range", "-40°C–70°C"],
			["Charging reception at -18°C", "≥70%"],
			["Charging reception at -29°C", "≥60%"],
			["-18°C cold start", "500A / 500A / 900A"],
			["-29°C cold start", "300A"],
			["Cycle life", "≥3000 times"]
		]
	},
	{
		category: "TRUCK POWER",
		name: "Stationary Integrated Power Supply",
		image: "truck-stationary-integrated.png",
		specs: [
			["Specifications", "24V150Ah / 24V180Ah / 24V200Ah"],
			["Weight", "53kg / 63kg / 70kg"],
			["Electric quantity", "3.6kWh / 4.32kWh / 4.8kWh"],
			["Maximum continuous current", "150A / 180A / 200A"],
			["-18°C starting current", "1000A / 1100A / 1100A"],
			["-29°C starting current", "900A"],
			["Maximum starting current", "1000A / 1100A / 1100A"],
			["Cycle life", "≥3000 times"]
		]
	},
	{
		category: "GOLF CART BATTERY",
		name: "Integrated Series",
		image: "golf-cart-integrated.png",
		specs: [
			["Specifications", "36V56Ah / 36V80Ah / 48V105Ah"],
			["Nominal voltage", "38.4V / 38.4V / 51.2V"],
			["Capacity", "56Ah / 80Ah / 105Ah"],
			["Energy storage capacity", "2.15kWh / 3.07kWh / 5.37kWh"],
			["Size", "385 × 338 × 245mm / 385 × 338 × 245mm / 454 × 334 × 232mm"],
			["Weight", "27.5kg / 31kg / 43.5kg"],
			["Full battery range", "25–32km / 38–50km / 65–80km"]
		]
	},
	{
		category: "GOLF CART BATTERY",
		name: "Monocoque Series",
		image: "golf-cart-monocoque.png",
		specs: [
			["Specifications", "24V50Ah / 36V30Ah / 48V30Ah"],
			["Nominal voltage", "25.6V / 38.4V / 51.2V"],
			["Capacity", "50Ah / 30Ah / 30Ah"],
			["Size", "260 × 180 × 278mm"],
			["Weight", "12.8kg / 13.6kg / 16.8kg"],
			["Stored energy", "1.28kWh / 1.152kWh / 1.536kWh"]
		]
	},
	{
		category: "LOW-SPEED CAR BATTERY",
		name: "72V50Ah",
		image: "low-speed-car-72v50ah.png",
		specs: [
			["Electric quantity", "3680Wh"],
			["Operating temperature", "-40°C–70°C"],
			["Charge operating temperature", "0°C–45°C"],
			["Continuous / maximum charging current", "25A / 50A"],
			["Continuous / maximum discharge current (<180s)", "50A / 100A"],
			["CAN communication", "Communicates with the meter and charger"],
			["Class of protection", "IP67"],
			["Cooling mode", "Natural cooling"]
		]
	},
	{
		category: "HEAVY DUTY TRUCK BATTERY",
		name: "73.6V 554Ah",
		image: "heavy-duty-truck-battery.png",
		specs: [
			["Nominal voltage", "73.6V"],
			["Rated capacity", "554Ah"],
			["Cell group mode", "23S2P"],
			["Voltage range", "62.1V–82.8V"],
			["Maximum continuous discharge current", "200A"],
			["Maximum charging current", "75A"],
			["Waterproof class", "IP55"],
			["Operating temperature range", "Charging: -20°C–55°C; discharging: 0°C–50°C"],
			["Storage temperature range", "-20°C–55°C"],
			["Storage ambient humidity", "25%–80%"]
		]
	}
];
var quickLinks = [
	["Whole-Home Backup", "#why"],
	["Hassle-Free Home Improvement", "#products"],
	["Outdoor Comfort", "#use-cases"],
	["Quick Getaways", "#worlds"],
	["New Subscriber Offer", "#newsletter"]
];
var footerGroups = [
	{
		title: "Products",
		links: [
			["Portable Power Station", "#products"],
			["Solar Panels", "#use-cases"],
			["Solar Generator", "#products"],
			["Solar Battery", "#why"],
			["Whole Home Generator", "#why"],
			["Inverter Generator", "#products"],
			["Home Solar System", "#contact"],
			["Power Bank", "#products"]
		]
	},
	{
		title: "Support",
		links: [
			["Where to buy", "#contact"],
			["FAQs", "mailto:ellenstxui@gmail.com?subject=Bossom%20FAQ"],
			["Contact Us", "#contact"],
			["Order Tracking", "mailto:ellenstxui@gmail.com?subject=Bossom%20Order%20Tracking"],
			["Activate Warranty", "mailto:ellenstxui@gmail.com?subject=Bossom%20Warranty"],
			["Fraud Alert", "mailto:ellenstxui@gmail.com?subject=Bossom%20Fraud%20Alert"]
		]
	},
	{
		title: "Explore",
		links: [
			["Ecosystem", "#why"],
			["Power Outages", "#use-cases"],
			["Whole Home Generator", "#why"],
			["Sitemap", "#top"],
			["Corporate Purchase", "#contact"]
		]
	},
	{
		title: "Company",
		links: [
			["Blog", "#worlds"],
			["Forum", "#contact"],
			["About Us", "#why"],
			["User Manual", "mailto:ellenstxui@gmail.com?subject=Bossom%20User%20Manual"],
			["App Download", "#contact"]
		]
	},
	{
		title: "Programs",
		links: [
			["Affiliates", "#contact"],
			["Bossom Credits", "#newsletter"],
			["Refer a Friend", "#newsletter"],
			["Trade In", "#contact"],
			["Refurbished", "#products"],
			["Discount Program", "#newsletter"]
		]
	},
	{
		title: "Privacy & Terms",
		links: [
			["Terms of Use", "mailto:ellenstxui@gmail.com?subject=Bossom%20Terms"],
			["Privacy Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Privacy"],
			["Return & Refund Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Returns"],
			["Warranty Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Warranty"],
			["Compliance Statement", "mailto:ellenstxui@gmail.com?subject=Bossom%20Compliance"],
			["Accessibility Statement", "mailto:ellenstxui@gmail.com?subject=Bossom%20Accessibility"],
			["Shipping Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Shipping"],
			["Payment Policy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Payment"],
			["Data Security and Privacy", "mailto:ellenstxui@gmail.com?subject=Bossom%20Data%20Security"]
		]
	}
];
var paymentMethods = [
	{
		name: "American Express",
		mark: "AMEX",
		className: "amex"
	},
	{
		name: "Diners Club",
		mark: "D◐",
		className: "diners"
	},
	{
		name: "Discover",
		mark: "DISCOVER",
		className: "discover"
	},
	{
		name: "Google Pay",
		mark: "G Pay",
		className: "gpay"
	},
	{
		name: "Mastercard",
		mark: "●●",
		className: "mastercard"
	},
	{
		name: "PayPal",
		mark: "P PayPal",
		className: "paypal"
	},
	{
		name: "Shop Pay",
		mark: "shop Pay",
		className: "shoppay"
	},
	{
		name: "Venmo",
		mark: "venmo",
		className: "venmo"
	},
	{
		name: "Visa",
		mark: "VISA",
		className: "visa"
	},
	{
		name: "Affirm",
		mark: "affirm",
		className: "affirm"
	},
	{
		name: "Elo",
		mark: "elo",
		className: "elo"
	},
	{
		name: "JCB",
		mark: "JCB",
		className: "jcb"
	},
	{
		name: "UnionPay",
		mark: "UnionPay 银联",
		className: "unionpay"
	}
];
var catalogEntries = [...portableStations.map((product) => ({
	...product,
	category: "PORTABLE POWER",
	section: "products"
})), ...perfectFitProducts.map((product) => ({
	...product,
	price: null,
	section: "perfect-fit"
}))];
function productAnchor(section, name) {
	return `${section}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}
function productUrl(section, name) {
	return "/?product=" + encodeURIComponent(section + ":" + name) + "&return=" + encodeURIComponent(productAnchor(section, name));
}
function CatalogProduct({ product, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "catalog-detail",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/#" + product.section,
				onClick: (event) => {
					event.preventDefault();
					onBack();
				},
				children: "Back to product collection"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "catalog-detail-hero",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: `/images/${product.image}`,
					alt: product.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "pill",
						children: product.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: product.name }),
					product.price !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "catalog-detail-price",
						children: ["$", product.price.toLocaleString("en-US")]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "catalog-detail-price",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#contact",
							children: "Price: Contact us"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn primary",
						href: "/#contact",
						children: "Request details"
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "product-specifications",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "product-specifications",
					children: "Technical specifications"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: product.specs.map(([term, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: term }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: value })] }, term)) })]
			})
		]
	});
}
function Home() {
	const [catalogKey, setCatalogKey] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setCatalogKey(new URLSearchParams(window.location.search).get("product"));
	}, []);
	const [lang, setLang] = (0, import_react.useState)("en");
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [slide, setSlide] = (0, import_react.useState)(0);
	const [query, setQuery] = (0, import_react.useState)("");
	const [searchMessage, setSearchMessage] = (0, import_react.useState)("");
	const [subscribeEmail, setSubscribeEmail] = (0, import_react.useState)("");
	const [subscribed, setSubscribed] = (0, import_react.useState)(false);
	const touchStart = (0, import_react.useRef)(null);
	const t = copy[lang];
	const rtl = (0, import_react.useMemo)(() => [
		"ar",
		"fa",
		"he"
	].includes(lang), [lang]);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setSlide((current) => (current + 1) % heroSlides.length), 6500);
		return () => window.clearInterval(timer);
	}, []);
	const changeSlide = (next) => setSlide((next + heroSlides.length) % heroSlides.length);
	const handleSearch = (event) => {
		event.preventDefault();
		const term = query.trim().toLowerCase();
		const match = [
			{
				words: [
					"home",
					"backup",
					"house",
					"家庭",
					"备电"
				],
				id: "why"
			},
			{
				words: [
					"outdoor",
					"camp",
					"travel",
					"rv",
					"户外",
					"露营",
					"房车"
				],
				id: "worlds"
			},
			{
				words: [
					"solar",
					"panel",
					"太阳能"
				],
				id: "use-cases"
			},
			{
				words: [
					"product",
					"station",
					"power",
					"产品",
					"电源"
				],
				id: "products"
			},
			{
				words: [
					"contact",
					"support",
					"email",
					"联系",
					"服务"
				],
				id: "contact"
			}
		].find((item) => item.words.some((word) => term.includes(word)));
		if (match) {
			document.getElementById(match.id)?.scrollIntoView({ behavior: "smooth" });
			setSearchMessage("");
		} else setSearchMessage(term ? "Try: home backup, outdoor, solar, products or contact." : "Enter a search term.");
	};
	const handleSubscribe = (event) => {
		event.preventDefault();
		if (subscribeEmail.trim()) setSubscribed(true);
	};
	const catalogEntry = catalogEntries.find((product) => product.section + ":" + product.name === catalogKey);
	const openCatalogProduct = (event, section, name) => {
		event.preventDefault();
		window.history.pushState({}, "", productUrl(section, name));
		setCatalogKey(section + ":" + name);
	};
	const returnToCollection = () => {
		const target = new URLSearchParams(window.location.search).get("return") || catalogEntry?.section || "products";
		setCatalogKey(null);
		window.history.pushState({}, "", "/#" + target);
		window.requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({
			behavior: "instant",
			block: "start"
		}));
	};
	if (catalogEntry) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogProduct, {
		product: catalogEntry,
		onBack: returnToCollection
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		dir: rtl ? "rtl" : "ltr",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "announcement",
				children: "Free global product consultation · Clean power for every horizon"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "nav-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brand",
						href: "#top",
						"aria-label": "Bossom home",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: "B"
						}), "bossom"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "menu",
						onClick: () => setMenu(!menu),
						"aria-label": "Toggle navigation",
						children: menu ? "×" : "☰"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: menu ? "nav-links open" : "nav-links",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#products",
								children: t.nav1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#use-cases",
								children: t.nav2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#why",
								children: t.nav3
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								children: t.nav4
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "site-search",
						onSubmit: handleSearch,
						role: "search",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search",
								"aria-label": "Search Bossom site"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								"aria-label": "Submit search",
								children: "⌕"
							}),
							searchMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: searchMessage })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "lang",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "◉" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "Choose language",
							value: lang,
							onChange: (e) => setLang(e.target.value),
							children: languages.map(([v, n]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: v,
								children: n
							}, v))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "hero hero-carousel",
				id: "top",
				"aria-roledescription": "carousel",
				"aria-label": "Bossom energy use cases",
				onTouchStart: (e) => {
					touchStart.current = e.touches[0].clientX;
				},
				onTouchEnd: (e) => {
					if (touchStart.current === null) return;
					const distance = e.changedTouches[0].clientX - touchStart.current;
					if (Math.abs(distance) > 45) changeSlide(slide + (distance < 0 ? 1 : -1));
					touchStart.current = null;
				},
				children: [
					heroSlides.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: index === slide ? "hero-slide active" : "hero-slide",
						"aria-hidden": index !== slide,
						style: {
							backgroundImage: `linear-gradient(90deg,rgba(6,14,16,.93) 0%,rgba(6,14,16,.72) 34%,rgba(6,14,16,.12) 72%),url('${item.image}')`,
							backgroundPosition: item.position
						}
					}, item.image)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: t.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t.hero }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t.sub }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "btn primary",
									href: "#products",
									children: [
										t.shop,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "→" })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn glass",
									href: "#contact",
									children: t.talk
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-stats",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Outdoor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Adventure ready" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Home" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Backup confidence" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Mobile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Power on demand" })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "carousel-arrow prev",
						onClick: () => changeSlide(slide - 1),
						"aria-label": "Previous image",
						children: "‹"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "carousel-arrow next",
						onClick: () => changeSlide(slide + 1),
						"aria-label": "Next image",
						children: "›"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "carousel-dots",
						children: heroSlides.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: index === slide ? "active" : "",
							onClick: () => changeSlide(index),
							"aria-label": `Show ${item.label}`,
							"aria-current": index === slide ? "true" : void 0
						}, item.image))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "quick-search",
				"aria-label": "Popular searches",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => document.querySelector(".quick-track")?.scrollBy({
							left: -320,
							behavior: "smooth"
						}),
						"aria-label": "Scroll popular searches left",
						children: "‹"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "quick-track",
						children: quickLinks.map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href,
							children: label
						}, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => document.querySelector(".quick-track")?.scrollBy({
							left: 320,
							behavior: "smooth"
						}),
						"aria-label": "Scroll popular searches right",
						children: "›"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "trust",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "POWER YOUR" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "HOME" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "JOURNEY" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "WORK" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "FREEDOM" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section products portable-products",
				id: "products",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker",
							children: "PORTABLE POWER STATION"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t.featured })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Choose a model to view its technical specifications." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "product-banner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/outdoor-drone-banner.jpg",
							alt: "Outdoor power in desert and mountain environments",
							loading: "lazy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "Portable power for every adventure" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "product-spec-grid",
						children: portableStations.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "product-spec-card",
							id: productAnchor("products", product.name),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "catalog-card-link",
								href: productUrl("products", product.name),
								onClick: (event) => openCatalogProduct(event, "products", product.name),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "product-spec-image",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: `/images/${product.image}`,
										alt: "",
										loading: "lazy"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "product-spec-copy",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "pill",
											children: "PORTABLE POWER"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: product.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["$", product.price.toLocaleString("en-US")] }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "catalog-card-action",
											children: "View specifications"
										})
									]
								})]
							})
						}, product.name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "colorways",
				id: "performance",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "colorways-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker",
							children: "ATLAS SIGNATURE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Performance with personality." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Compare two portable power stations for camping and everyday use." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							children: "Discuss custom configurations →"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "colorway-gallery",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/performance/portable-power.html",
						"aria-label": "Explore Portable Power",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/performance/portable-power.jpg",
							alt: "Portable power station at a desert campsite"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "Portable Power · Explore product" })]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/performance/versatile-output.html",
						"aria-label": "Explore Versatile Output",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/performance/versatile-output.png",
							alt: "Portable power station at a forest campsite"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "Versatile Output · Explore product" })]
					}) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "fit-catalog-section",
				id: "perfect-fit",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fit-catalog-head",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "kicker",
								children: "POWER BATTERY COLLECTION"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
								"Find your",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "perfect fit." })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Purpose-built battery systems for swapping, starting, commercial vehicles, golf carts and low-speed mobility." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fit-animation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							autoPlay: true,
							muted: true,
							loop: true,
							playsInline: true,
							preload: "metadata",
							"aria-label": "Battery products in use",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
								src: "/images/perfect-fit-animation.mp4",
								type: "video/mp4"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fit-catalog-grid",
						children: perfectFitProducts.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "fit-product-card",
							id: productAnchor("perfect-fit", product.name),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "catalog-card-link",
								href: productUrl("perfect-fit", product.name),
								onClick: (event) => openCatalogProduct(event, "perfect-fit", product.name),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "fit-product-image",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: `/images/${product.image}`,
										alt: "",
										loading: "lazy"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "fit-product-copy",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "pill",
											children: product.category
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: product.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "catalog-card-action",
											children: "View specifications"
										})
									]
								})]
							})
						}, product.name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "gf-catalog",
				id: "power-week",
				"aria-labelledby": "gf-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "gf-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "gf-title",
							children: "Battery & Energy Storage Catalog"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Select a series to view its models and technical specifications." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "energy-storage-banner",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							autoPlay: true,
							muted: true,
							loop: true,
							playsInline: true,
							preload: "metadata",
							"aria-label": "Battery and energy storage animation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
								src: "/images/energy-storage-animation.mp4",
								type: "video/mp4"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "gf-series-grid",
						children: gfCatalogDisplay.map(([series, models]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "gf-series",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: models[0].image,
									alt: "",
									loading: "lazy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: series }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									models.length,
									" ",
									models.length === 1 ? "model" : "models",
									" · ",
									models[0].name
								] })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "gf-models",
								children: models.map((model) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "gf-model",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: model.image,
											alt: model.name,
											loading: "lazy"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: model.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "gf-price",
											children: ["Price ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: model.price ?? "Contact us for pricing" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: model.specs.filter(([label]) => label !== null).map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: value })] }, label)) }),
										model.specs.some(([label]) => label === null) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: model.specs.filter(([label]) => label === null).map(([, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: value }, value)) })
									]
								}, model.name))
							})]
						}, series))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "statement",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DESIGNED AROUND YOU" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Quiet energy.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Bold possibilities." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Portable power should be simple to choose, effortless to live with and ready before you need it." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "use-section",
				id: "use-cases",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-head light",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "kicker",
						children: "FROM SUNRISE TO AFTER DARK"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t.use })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "One adaptable range, shaped for the places life takes you." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "use-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "use-card large",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: imgs.camp,
								alt: "Family camping with Bossom portable power"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Camp further" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Keep the lights warm and the essentials running." })
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "use-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: imgs.home,
								alt: "Bossom home backup power during an outdoor dinner"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Live uninterrupted" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Comfort and connection when the grid steps away." })
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "use-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: imgs.night,
								alt: "Community gathering powered by portable energy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Power community" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Light, learning and connection beyond the grid." })
							] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "why",
				id: "why",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "why-image",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/performance/portable-power.html",
						"aria-label": "View Portable Power product details",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: imgs.tech,
							alt: "Portable power station at a campsite"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Engineered inside out" })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "why-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker",
							children: "BOSSOM BY DESIGN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t.why }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "benefits",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "01" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Easy to understand" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Clear interfaces and thoughtful controls put power at your fingertips." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "02" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Ready to move" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Purposeful handles, balanced forms and durable enclosures go wherever you do." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "03" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Made to fit life" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "From personal devices to demanding environments, choose the right scale with confidence." })
								] })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "contact",
				id: "contact",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "contact-bg",
					style: { backgroundImage: `linear-gradient(90deg,rgba(7,18,17,.93),rgba(7,18,17,.64),rgba(7,18,17,.18)),url('${imgs.bottomVisual}')` },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker",
							children: "GLOBAL SALES & PARTNERSHIPS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t.contact }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t.contactSub }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "btn primary",
								href: "mailto:ellenstxui@gmail.com",
								children: [t.email, " ↗"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn glass",
								onClick: () => navigator.clipboard?.writeText("blossomstxui"),
								children: [t.wechat, ": blossomstxui"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ellenstxui@gmail.com · WeChat APP: blossomstxui" })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "service-footer",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "newsletter",
						id: "newsletter",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Get 5% Off Your First Order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Subscribe for exclusive Bossom offers, product launches and energy updates." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
								onSubmit: handleSubscribe,
								children: subscribed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Thank you — you’re on the Bossom list." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "subscribe-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										value: subscribeEmail,
										onChange: (e) => setSubscribeEmail(e.target.value),
										placeholder: "Enter your email for special deals.",
										"aria-label": "Email for Bossom offers"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { children: "Subscribe Now" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										required: true
									}),
									" I agree to Bossom’s ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:ellenstxui@gmail.com?subject=Bossom%20Terms",
										children: "Terms of Use"
									}),
									" and ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:ellenstxui@gmail.com?subject=Bossom%20Privacy",
										children: "Privacy Policy"
									}),
									"."
								] })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "social",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Follow us" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.facebook.com/profile.php?id=61594399661484&locale=zh_CN",
										target: "_blank",
										rel: "noreferrer",
										"aria-label": "Facebook",
										children: "f"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:ellenstxui@gmail.com?subject=Bossom%20X",
										"aria-label": "X",
										children: "X"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:ellenstxui@gmail.com?subject=Bossom%20Instagram",
										"aria-label": "Instagram",
										children: "IG"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:ellenstxui@gmail.com?subject=Bossom%20YouTube",
										"aria-label": "YouTube",
										children: "YT"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:ellenstxui@gmail.com?subject=Bossom%20TikTok",
										"aria-label": "TikTok",
										children: "TT"
									})
								] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "footer-services",
						children: footerGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: group.title }), group.links.map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href,
							children: label
						}, label))] }, group.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-bottom",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "brand inverse",
								href: "#top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "brand-mark",
									children: "B"
								}), "bossom"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Portable energy for home, work and the world beyond." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ellenstxui@gmail.com · WeChat APP: blossomstxui" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "© 2026 Bossom. Product configurations and availability are confirmed during inquiry." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "payment-support",
						"aria-labelledby": "payment-title",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "payment-title",
							children: "Secure payment support"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Choose the payment method that works for you." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "payment-logos",
							children: paymentMethods.map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `payment-logo ${method.className}`,
								role: "img",
								"aria-label": method.name,
								children: method.mark
							}, method.name))
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { Home as default };
