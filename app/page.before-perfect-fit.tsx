"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const languages = [
  ["en", "English"], ["zh", "中文"], ["fr", "Français"], ["it", "Italiano"],
  ["pt", "Português"], ["vi", "Tiếng Việt"], ["no", "Norsk"], ["ar", "العربية"],
  ["fa", "فارسی"], ["he", "עברית"],
] as const;

const copy = {
  en: { nav1: "Power stations", nav2: "Use cases", nav3: "Why Bossom", nav4: "Contact", eyebrow: "Portable energy, thoughtfully designed", hero: "Power what matters. Wherever life goes.", sub: "From quiet nights outdoors to confident home backup, Bossom keeps your world moving with clean, flexible energy.", shop: "Explore power", talk: "Talk to us", featured: "Built for real life", featuredSub: "A focused range for travel, work, home and beyond.", use: "One power ecosystem. Every possibility.", why: "Energy that feels effortless", contact: "Let’s build your power solution", contactSub: "Tell us what you need to run, where you use it and how long you need it powered.", email: "Email sales", wechat: "Connect on WeChat" },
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
  hero: "/images/hero-campaign-logo.jpg", bottomVisual: "/images/hero-bossom.jpg", flagship: "/images/flagship-bossom.png", wild: "/images/wild-bossom-v2.png",
  compact: "/images/compact-range-bossom-v2.png", camp: "/images/camp-bossom.png", night: "/images/night-bossom.png",
  home: "/images/home-bossom.png", tech: "/images/tech-bossom.jpg", studio: "/images/studio.jpg",
  commercial: "/images/commercial-bossom.png", utility: "/images/utility-bossom.jpg", field: "/images/field-bossom.png",
  rv: "/images/rv-bossom.png", jungle: "/images/jungle-bossom.png", workshop: "/images/night-bossom.png",
  solarRv: "/images/solar-rv-bossom.png", alpine: "/images/alpine-bossom.png", atlasBlack: "/images/flagship-bossom.png",
  atlasNeon: "/images/atlas-neon-bossom.png", atlasRed: "/images/atlas-red-bossom.png", compactRange: "/images/compact-range-bossom-v2.png",
};

const heroSlides = [
  { image: imgs.hero, label: "Outdoor freedom", position: "center" },
  { image: "/images/hero-smart-home.png", label: "Smart home energy", position: "center" },
  { image: "/images/hero-kitchen-backup.png", label: "Whole-home backup", position: "center" },
  { image: "/images/hero-ev-home.png", label: "Home and EV power", position: "center" },
  { image: "/images/hero-rv-desert.png", label: "Road-trip independence", position: "center" },
];

const portableStations = [
  { name: "PS1000 Red", image: "station-1000-red.png", specs: [["Rated power", "1000W"], ["Electric quantity", "1000Wh"], ["AC output", "110V/60Hz or 220V/50Hz"], ["DC output", "13.6V/10A"], ["Cigarette lighter output", "13.6V/10A"], ["USB output", "5V/2.4A; 9V/2A; 12V/1.5A"], ["Type-C", "5–20V/5A (max. 100W)"], ["Net product weight", "9.8kg"], ["Size", "400 × 190 × 260mm"], ["Class of protection", "IP20"]] },
  { name: "PS1280", image: "station-1280.png", specs: [["Rated power", "1500W"], ["Electric quantity", "1280Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "12V/10A"], ["Cigarette lighter output", "12V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "19kg"], ["Size", "440 × 270 × 300mm"], ["Class of protection", "IP20"]] },
  { name: "PS1008", image: "station-1008.png", specs: [["Rated power", "1000W"], ["Electric quantity", "1008Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "12V/7A"], ["Cigarette lighter output", "12V/7A"], ["USB output", "5–9V/2A"], ["Type-C", "5–9V/2A; 5–20V/3A (max. 60W)"], ["Net product weight", "13.2kg"], ["Size", "394 × 213 × 287mm"], ["Class of protection", "IP20"]] },
  { name: "PS2016", image: "station-2016.png", specs: [["Rated power", "2400W"], ["Electric quantity", "2016Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "13.5V/10A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "26.5kg"], ["Size", "470 × 290 × 325mm"], ["Class of protection", "IP32"]] },
  { name: "PS2688", image: "station-2688.png", specs: [["Rated power", "3000W"], ["Electric quantity", "2688Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "13.5V/10A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "33kg"], ["Size", "470 × 335 × 415mm"], ["Class of protection", "IP32"]] },
  { name: "PS5376", image: "station-5376.png", specs: [["Rated power", "3000W"], ["Electric quantity", "5376Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "13.5V/10A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–9V/2A"], ["Type-C", "5V–15V/3A; 20V/5A (max. 100W)"], ["Net product weight", "56kg"], ["Size", "470 × 335 × 545mm"], ["Class of protection", "IP32"]] },
  { name: "PS145", image: "station-145.png", specs: [["Rated power", "200W"], ["Electric quantity", "145Wh"], ["AC output", "110V/60Hz or 230V/50Hz"], ["DC output", "9–12.6V/10A"], ["USB output", "5V/2A; 5V/1A"], ["Net product weight", "1.5kg"], ["Size", "198 × 108 × 126mm"], ["Class of protection", "IP20"]] },
  { name: "PS320", image: "station-320.png", specs: [["Rated power", "300W"], ["Electric quantity", "320Wh"], ["AC output", "110V/60Hz or 220V/50Hz"], ["DC output", "12V/10A"], ["Cigarette lighter output", "12V/10A"], ["USB output", "5V/2A; 9V/2A (max. 18W)"], ["Type-C", "PD30W; PD60W"], ["Net product weight", "3.8kg"], ["Size", "255 × 180 × 206mm"], ["Class of protection", "IP20"]] },
  { name: "PS520", image: "station-520.png", specs: [["Rated power", "600W"], ["Electric quantity", "520Wh"], ["AC output", "110V/60Hz or 220V/50Hz"], ["DC output", "13.5V/6A"], ["Cigarette lighter output", "13.5V/10A"], ["USB output", "5–12V/2A (max. 24W)"], ["Type-C", "5–20V/3A (max. 60W)"], ["Net product weight", "5.9kg"], ["Size", "288 × 189 × 166mm"], ["Class of protection", "IP20"]] },];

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

export default function Home() {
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

    <section className="section products portable-products" id="products"><div className="section-head"><div><span className="kicker">PORTABLE POWER STATION</span><h2>{t.featured}</h2></div><p>Each model below includes its full product image and complete technical specifications.</p></div>
      <div className="product-spec-grid">
        {portableStations.map(station => <article className="product-spec-card" key={station.name}><div className="product-spec-image"><img src={`/images/${station.image}`} alt={`${station.name} portable power station`} /></div><div className="product-spec-copy"><span className="pill">PORTABLE POWER</span><h3>{station.name}</h3><dl>{station.specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl><a href="#contact">Request details →</a></div></article>)}
      </div>
    </section>

    <section className="collection-section">
      <div className="collection-intro"><span className="kicker">MORE WAYS TO POWER</span><h2>Find your<br/><i>perfect fit.</i></h2><p>From a compact everyday companion to a high-output mobile hub, the Bossom family scales with your ambition.</p></div>
      <div className="collection-grid">
        <article className="collection-card collection-wide"><img src={imgs.atlasBlack} alt="Bossom Atlas high-output wheeled power station"/><div><span>HIGH OUTPUT</span><h3>Atlas Pro</h3><p>Large-format mobile energy for demanding equipment and extended backup.</p></div></article>
        <article className="collection-card"><img src={imgs.compactRange} alt="Compact Bossom portable power range"/><div><span>COMPACT SERIES</span><h3>Power, your size</h3></div></article>
        <article className="collection-card"><img src={imgs.utility} alt="Compact outdoor mobile power supply"/><div><span>ESSENTIAL</span><h3>Utility Core</h3></div></article>
        <article className="collection-card collection-bright"><img src={imgs.commercial} alt="Commercial charging and energy cabinet"/><div><span>COMMERCIAL</span><h3>Fleet & facility energy</h3></div></article>
      </div>
    </section>

    <section className="statement"><span>DESIGNED AROUND YOU</span><h2>Quiet energy.<br/><i>Bold possibilities.</i></h2><p>Portable power should be simple to choose, effortless to live with and ready before you need it.</p></section>

    <section className="worlds-section" id="worlds">
      <div className="section-head"><div><span className="kicker">POWER WITHOUT BOUNDARIES</span><h2>Made for every world.</h2></div><p>Energy for long roads, remote peaks, creative work and the moments that happen far from a wall outlet.</p></div>
      <div className="worlds-grid">
        <article className="world-tile"><img src={imgs.rv} alt="Bossom portable energy for RV travel"/><div><span>ROAD LIFE</span><h3>Take home further</h3><p>Flexible energy for road trips, camp kitchens and mobile living.</p></div></article>
        <article className="world-tile"><img src={imgs.field} alt="Remote drone operation powered in the mountains"/><div><span>FIELD WORK</span><h3>Create beyond the grid</h3></div></article>
        <article className="world-tile"><img src={imgs.alpine} alt="Portable energy used in an alpine environment"/><div><span>EXTREME TERRAIN</span><h3>Built for the next summit</h3></div></article>
        <article className="world-tile"><img src={imgs.solarRv} alt="Solar powered RV travel with Bossom energy"/><div><span>SOLAR MOBILITY</span><h3>Follow the sun</h3><p>Pair mobile living with renewable charging for a freer route.</p></div></article>
        <article className="world-tile"><img src={imgs.workshop} alt="Bossom compact power stations in a workshop"/><div><span>AFTER HOURS</span><h3>Keep ideas running</h3></div></article>
        <article className="world-tile"><img src={imgs.jungle} alt="Bossom nature edition power station collection"/><div><span>NATURE EDITION</span><h3>Energy in full color</h3></div></article>
      </div>
    </section>

    <section className="colorways">
      <div className="colorways-copy"><span className="kicker">ATLAS SIGNATURE</span><h2>Performance with personality.</h2><p>Three distinctive visual treatments turn serious mobile energy into a design statement.</p><a href="#contact">Discuss custom configurations →</a></div>
      <div className="colorway-gallery"><figure><img src={imgs.atlasNeon} alt="Bossom Atlas with blue and violet illuminated accents"/><figcaption>Electric Night</figcaption></figure><figure><img src={imgs.atlasRed} alt="Bossom Atlas with red illuminated accents"/><figcaption>Signal Red</figcaption></figure></div>
    </section>

    <section className="use-section" id="use-cases"><div className="section-head light"><div><span className="kicker">FROM SUNRISE TO AFTER DARK</span><h2>{t.use}</h2></div><p>One adaptable range, shaped for the places life takes you.</p></div>
      <div className="use-grid"><article className="use-card large"><img src={imgs.camp} alt="Family camping with Bossom portable power"/><div><span>01</span><h3>Camp further</h3><p>Keep the lights warm and the essentials running.</p></div></article><article className="use-card"><img src={imgs.home} alt="Bossom home backup power during an outdoor dinner"/><div><span>02</span><h3>Live uninterrupted</h3><p>Comfort and connection when the grid steps away.</p></div></article><article className="use-card"><img src={imgs.night} alt="Community gathering powered by portable energy"/><div><span>03</span><h3>Power community</h3><p>Light, learning and connection beyond the grid.</p></div></article></div>
    </section>

    <section className="why" id="why"><div className="why-image"><img src={imgs.tech} alt="Transparent cutaway showing internal battery architecture"/><span>Engineered inside out</span></div><div className="why-copy"><span className="kicker">BOSSOM BY DESIGN</span><h2>{t.why}</h2><div className="benefits"><div><b>01</b><h3>Easy to understand</h3><p>Clear interfaces and thoughtful controls put power at your fingertips.</p></div><div><b>02</b><h3>Ready to move</h3><p>Purposeful handles, balanced forms and durable enclosures go wherever you do.</p></div><div><b>03</b><h3>Made to fit life</h3><p>From personal devices to demanding environments, choose the right scale with confidence.</p></div></div></div></section>

    <section className="contact" id="contact"><div className="contact-bg" style={{backgroundImage:`linear-gradient(90deg,rgba(7,18,17,.93),rgba(7,18,17,.64),rgba(7,18,17,.18)),url('${imgs.bottomVisual}')`}}><span className="kicker">GLOBAL SALES & PARTNERSHIPS</span><h2>{t.contact}</h2><p>{t.contactSub}</p><div className="actions"><a className="btn primary" href="mailto:ellenstxui@gmail.com?subject=Bossom%20Power%20Inquiry">{t.email} ↗</a><button className="btn glass" onClick={() => navigator.clipboard?.writeText("blossomstxui")}>{t.wechat}: blossomstxui</button></div><small>ellenstxui@gmail.com · WeChat APP: blossomstxui</small></div></section>

    <footer className="service-footer">
      <section className="newsletter" id="newsletter"><div><h2>Get 5% Off Your First Order</h2><p>Subscribe for exclusive Bossom offers, product launches and energy updates.</p></div><form onSubmit={handleSubscribe}>{subscribed ? <strong>Thank you — you’re on the Bossom list.</strong> : <><div className="subscribe-row"><input type="email" required value={subscribeEmail} onChange={e => setSubscribeEmail(e.target.value)} placeholder="Enter your email for special deals." aria-label="Email for Bossom offers"/><button>Subscribe Now</button></div><label><input type="checkbox" required/> I agree to Bossom’s <a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Terms">Terms of Use</a> and <a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Privacy">Privacy Policy</a>.</label></>}</form><div className="social"><h2>Follow us</h2><div><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Facebook" aria-label="Facebook">f</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20X" aria-label="X">X</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20Instagram" aria-label="Instagram">IG</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20YouTube" aria-label="YouTube">YT</a><a href="mailto:ellenstxui@gmail.com?subject=Bossom%20TikTok" aria-label="TikTok">TT</a></div></div></section>
      <div className="footer-services">{footerGroups.map(group => <section key={group.title}><h3>{group.title}</h3>{group.links.map(([label,href]) => <a key={label} href={href}>{label}</a>)}</section>)}</div>
      <div className="footer-bottom"><a className="brand inverse" href="#top"><span className="brand-mark">B</span>bossom</a><p>Portable energy for home, work and the world beyond.</p><span>ellenstxui@gmail.com · WeChat APP: blossomstxui</span><small>© 2026 Bossom. Product configurations and availability are confirmed during inquiry.</small></div>
      <section className="payment-support" aria-labelledby="payment-title"><div><h3 id="payment-title">Secure payment support</h3><p>Choose the payment method that works for you.</p></div><div className="payment-logos">{paymentMethods.map(method => <span key={method.name} className={`payment-logo ${method.className}`} role="img" aria-label={method.name}>{method.mark}</span>)}</div></section>
    </footer>
  </main>
}
