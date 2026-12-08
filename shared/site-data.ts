import { getBlogSchema } from "./blog-data"

export const SITE_URL = "https://ruxio-site.vercel.app"
export const SITE_NAME = "Ruxio"
export const LEGAL_NAME = "Ruxio Web Engineering Studio"
export const CONTACT_EMAIL = "mahnoudhouda5632523@gmail.com"
export const GITHUB_PROFILE_URL = "https://github.com/MahmoudAbdalrhmanMohamed"
export const LINKEDIN_URL = "https://www.linkedin.com/in/mahmoud-full-stack"
export const RESUX_REPO_URL = "https://github.com/MahmoudAbdalrhmanMohamed/resux"
export const RESUX_DOCS_URL = "https://mahmoudabdalrhmanmohamed.github.io/resux-docs/"
export const RESUX_NPM_URL = "https://www.npmjs.com/package/resuxjs"
export const RESUX_VERSION = "1.7.0"

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/ruxio-og.jpg`
export const DEFAULT_LOGO = `${SITE_URL}/images/ruxio-logo.png`

export interface ProjectHighlight {
  value: string
  labelEn: string
  labelAr: string
}

export interface FeaturedProject {
  slug: string
  categoryEn: string
  categoryAr: string
  shortLabelEn: string
  shortLabelAr: string
  titleEn: string
  titleAr: string
  summaryEn: string
  summaryAr: string
  shortSummaryEn: string
  shortSummaryAr: string
  highlights: ProjectHighlight[]
  tags: string[]
  liveUrl: string
  liveLabelEn: string
  liveLabelAr: string
  repoUrl: string
  secondaryUrl?: string
  secondaryLabelEn?: string
  secondaryLabelAr?: string
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "resux-framework",
    categoryEn: "Open-Source Framework",
    categoryAr: "إطار عمل مفتوح المصدر",
    shortLabelEn: "Resux Engine",
    shortLabelAr: "محرك Resux",
    titleEn: "Resux Framework: HTML-First Resumable Web Architecture",
    titleAr: "إطار Resux: معمارية استئناف تعتمد على HTML أولاً",
    summaryEn:
      "An open-source web framework written from the compiler up. Compiles Vue-like single-file components into server-rendered HTML with serialized state, built-in i18n, security, and event handlers loaded only on user interaction.",
    summaryAr:
      "إطار عمل مفتوح المصدر مبني من المصرّف (Compiler) حتى بيئة التشغيل. يحوّل مكوّنات Vue إلى HTML مكتمل من الخادم مع حفظ الحالة ودعم اللغات المدمج وتحميل معالجات التفاعل عند اللمس فقط.",
    shortSummaryEn:
      "Compiler, Nitro & H3 SSR runtime, built-in i18n (resux:i18n), CLI (create-resuxjs), and resumable event delegation published on npm.",
    shortSummaryAr:
      "مصرّف وبيئة تشغيل SSR عبر Nitro وH3، ودعم لغات مدمج (resux:i18n)، وأداة CLI، وتحميل التفاعل عند الحاجة — منشور على npm.",
    highlights: [
      { value: "MIT", labelEn: "Open Source", labelAr: "مفتوح المصدر" },
      { value: "npm", labelEn: "Published Package", labelAr: "حزمة منشورة" },
      { value: "H3 + Nitro", labelEn: "SSR Engine", labelAr: "محرك الخادم" }
    ],
    tags: ["Resux", "Compiler & CLI", "Nitro & H3", "Built-in i18n", "MIT License"],
    liveUrl: RESUX_NPM_URL,
    liveLabelEn: "View on npm →",
    liveLabelAr: "الحزمة على npm ←",
    repoUrl: RESUX_REPO_URL,
    secondaryUrl: RESUX_DOCS_URL,
    secondaryLabelEn: "Docs",
    secondaryLabelAr: "التوثيق"
  },
  {
    slug: "athar-perfume",
    categoryEn: "E-Commerce & Catalog",
    categoryAr: "التجارة الإلكترونية والكتالوج",
    shortLabelEn: "Athar Perfume",
    shortLabelAr: "أثر للعطور",
    titleEn: "Athar Perfume: Fast Arabic Fragrance Catalog & Direct Ordering",
    titleAr: "أثر للعطور: متجر عطور عربي سريع مع طلب مباشر",
    summaryEn:
      "A fragrance storefront and catalog built with Resux for static edge delivery on Vercel. Delivers instant category filtering, curated fragrance cards, and direct WhatsApp ordering without heavy storefront bundles.",
    summaryAr:
      "متجر وكتالوج عطور مبني بإطار Resux مع نشر ثابت سريع على Vercel. يقدّم تصفحاً وتصفية فورية للعطور وإتمام الطلب مباشرة عبر واتساب دون أحمال برمجية ثقيلة.",
    shortSummaryEn:
      "Live fragrance catalog built with Resux for fast static delivery on Vercel and instant WhatsApp ordering.",
    shortSummaryAr:
      "كتالوج عطور مباشر مبني بإطار Resux مع نشر سريع على Vercel وطلب فوري عبر واتساب.",
    highlights: [
      { value: "Static", labelEn: "Edge Output", labelAr: "بناء ثابت سريع" },
      { value: "Arabic", labelEn: "Brand & Catalog", labelAr: "واجهة وكتالوج عربي" },
      { value: "Direct WA", labelEn: "Instant Checkout", labelAr: "طلب مباشر" }
    ],
    tags: ["Resux", "Static Build", "Arabic Storefront", "Vercel Live"],
    liveUrl: "https://athar-ivory.vercel.app",
    liveLabelEn: "Live site →",
    liveLabelAr: "الموقع المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/ATHAR`
  },
  {
    slug: "alhussein-legal-chambers",
    categoryEn: "Bilingual Legal Platform",
    categoryAr: "منصة قانونية ثنائية اللغة",
    shortLabelEn: "Al-Hussein Legal",
    shortLabelAr: "مكتب الحسين القانوني",
    titleEn: "Al-Hussein Legal Chambers: Bilingual Arabic RTL Portfolio & CV",
    titleAr: "مكتب الحسين القانوني: سيرة ذاتية وموقع قانوني بالعربية أولاً",
    summaryEn:
      "Bilingual Arabic (RTL default) and English (LTR) portfolio and legal CV for Al Hussein Mohamed Abdallah (Egyptian Bar Association). Built with Resux, localized routing, custom legal SVG icons, View Transitions, and Light/Dark themes.",
    summaryAr:
      "موقع وسيرة ذاتية قانونية ثنائية اللغة (العربية من اليمين كلغة افتراضية مع الإنجليزية) مبني بإطار Resux، مع توجيه للغات وانتقالات بصرية وأيقونات قانونية مخصصة وتبديل فاتح/داكن.",
    shortSummaryEn:
      "Arabic-first RTL and English LTR legal portfolio with localized routing, custom legal icons, and View Transitions.",
    shortSummaryAr:
      "موقع وسيرة قانونية بالعربية أولاً والإنجليزية مع مسارات للغات، وأيقونات مخصصة، وانتقالات سلسة.",
    highlights: [
      { value: "RTL / LTR", labelEn: "Arabic Default + EN", labelAr: "عربي افتراضي + إنجليزي" },
      { value: "Resux i18n", labelEn: "Localized Routes", labelAr: "توجيه اللغات" },
      { value: "View", labelEn: "Page Transitions", labelAr: "انتقالات بصرية" }
    ],
    tags: ["Resux", "Arabic RTL Default", "Custom Icons", "Light & Dark"],
    liveUrl: "https://alhussein-legal-chambers-portfolio.vercel.app",
    liveLabelEn: "Live site →",
    liveLabelAr: "الموقع المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/alhussein-legal-chambers-portfolio`
  },
  {
    slug: "el-hassan-portfolio",
    categoryEn: "Portfolio, ATS CV & GEO",
    categoryAr: "ملف مهني، سيرة ATS، وبيانات GEO",
    shortLabelEn: "El-Hassan CV",
    shortLabelAr: "ملف الحسن المهني",
    titleEn: "El-Hassan Portfolio: Resume-First SSR, ATS CV & GEO Metadata",
    titleAr: "ملف الحسن المهني: عرض فوري، سيرة ATS، وبيانات GEO",
    summaryEn:
      "Bilingual portfolio for a Food Quality & Safety Assurance specialist (ISO 22000, HACCP, GMP) built with Resux resume-first SSR and Vue islands. Includes live PDF/DOCX CV downloads, Schema.org Person/ProfilePage JSON-LD, and llms.txt.",
    summaryAr:
      "ملف مهني ثنائي اللغة لأخصائي توكيد وجودة وسلامة الأغذية (ISO 22000 وHACCP وGMP) مبني بمعمارية Resux وجُزُر Vue، مع تحميل مباشر للسيرة بصيغتي PDF وDOCX وبيانات Schema.org وllms.txt.",
    shortSummaryEn:
      "Resume-first Resux portfolio with downloadable PDF & DOCX CV, Vue islands, Schema.org Person JSON-LD, and llms.txt.",
    shortSummaryAr:
      "ملف مهني باستئناف فوري مع تحميل سيرة ذاتية PDF وDOCX، وجُزُر Vue، وبيانات Schema.org وllms.txt.",
    highlights: [
      { value: "PDF+DOCX", labelEn: "ATS CV Downloads", labelAr: "تحميل سيرة ATS" },
      { value: "GEO", labelEn: "Schema + llms.txt", labelAr: "بيانات منظمة وGEO" },
      { value: "Island", labelEn: "Selective Vue UI", labelAr: "تفاعل انتقائي" }
    ],
    tags: ["Resume-First SSR", "ATS PDF/DOCX", "Schema.org & GEO", "llms.txt"],
    liveUrl: "https://el-hassan-resux-portfolio.vercel.app",
    liveLabelEn: "Live site →",
    liveLabelAr: "الموقع المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/Hassan`
  },
  {
    slug: "resux-docs-and-lab",
    categoryEn: "Documentation & Testing",
    categoryAr: "التوثيق ومنصة الاختبار",
    shortLabelEn: "Resux Docs & Lab",
    shortLabelAr: "توثيق ومختبر Resux",
    titleEn: "Resux Docs & Lab: Official Documentation & Compatibility Bench",
    titleAr: "توثيق ومختبر Resux: الدليل الرسمي ومنصة اختبار التوافقية",
    summaryEn:
      "The public VitePress documentation portal hosted on GitHub Pages alongside the open-source Resux Lab compatibility suite testing SSR async data, file-based routing, route middleware, server APIs, Vue islands, and resuxjs/ui components.",
    summaryAr:
      "بوابة التوثيق الرسمية على GitHub Pages إلى جانب مستودع مختبر التوافقية المفتوح المصدر لاختبار التوجيه، والبيانات غير المتزامنة، ووسائط المسارات، وواجهات الخادم، ومكونات resuxjs/ui.",
    shortSummaryEn:
      "Official framework guidebooks on GitHub Pages paired with an open-source Resux compatibility test bench on GitHub.",
    shortSummaryAr:
      "الدليل الرسمي للإطار على GitHub Pages مقترناً بمختبر مفتوح المصدر لاختبار مكونات ومزايا Resux.",
    highlights: [
      { value: "VitePress", labelEn: "Public Docs", labelAr: "توثيق عام" },
      { value: "Bench", labelEn: "Feature Matrix", labelAr: "اختبارات التوافقية" },
      { value: "GitHub", labelEn: "Open Repositories", labelAr: "مستودعات مفتوحة" }
    ],
    tags: ["Documentation", "GitHub Pages", "Compatibility Bench", "resuxjs/ui"],
    liveUrl: RESUX_DOCS_URL,
    liveLabelEn: "Read docs →",
    liveLabelAr: "تصفح التوثيق ←",
    repoUrl: `${GITHUB_PROFILE_URL}/resux-docs`,
    secondaryUrl: `${GITHUB_PROFILE_URL}/resux-lab`,
    secondaryLabelEn: "Lab Repo",
    secondaryLabelAr: "مستودع المختبر"
  },
  {
    slug: "khatwa-lms",
    categoryEn: "Education & Resumable LMS",
    categoryAr: "التعليم الإلكتروني ومنصات الدروس",
    shortLabelEn: "Khatwa Academy",
    shortLabelAr: "أكاديمية خطوة",
    titleEn: "Khatwa Academy: Interactive Engineering Tracks, Code Lessons & 8-Question Exam",
    titleAr: "أكاديمية خطوة: مسارات هندسية ودروس برمجية واختبار من 8 أسئلة",
    summaryEn:
      "Bilingual English (LTR) and Arabic (RTL) micro-learning LMS built with Resux (resuxjs@^1.4.0). Includes 4 difficulty-filtered tracks, 8 hands-on interactive code lessons with Markdown study notes export, browser-persisted progress, and an 8-question assessment with answer breakdown and best-score tracking.",
    summaryAr:
      "منصة تعليمية ثنائية اللغة (العربية والإنجليزية) مبنية بإطار Resux، تضم 4 مسارات تعليمية، و8 دروس برمجية تفاعلية مع تصدير ملخص الدراسة بصيغة Markdown، وحفظ التقدم في المتصفح، واختباراً من 8 أسئلة مع مراجعة الإجابات وحفظ أعلى نتيجة.",
    shortSummaryEn:
      "Bilingual LMS built with Resux featuring 8 interactive code lessons, Markdown study export, persisted progress, and an 8-question exam.",
    shortSummaryAr:
      "منصة تعليمية ثنائية اللغة بإطار Resux تضم 8 دروس برمجية وتصدير المذاكرة واختباراً من 8 أسئلة مع حفظ التقدم.",
    highlights: [
      { value: "8 Lessons", labelEn: "Code & Takeaways", labelAr: "دروس وأمثلة عملية" },
      { value: "8-Q Exam", labelEn: "Review & Best Score", labelAr: "اختبار مع مراجعة" },
      { value: "Saved", labelEn: "Progress + Notes .md", labelAr: "حفظ التقدم والملخص" }
    ],
    tags: ["Resux", "resuxjs/i18n", "8 Code Lessons", "Markdown Export"],
    liveUrl: "https://khatwa-lms.vercel.app",
    liveLabelEn: "Live site →",
    liveLabelAr: "الموقع المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/khatwa-lms`
  },
  {
    slug: "qalam-press",
    categoryEn: "Publishing & Digital Journal",
    categoryAr: "النشر الرقمي والمجلات التقنية",
    shortLabelEn: "Qalam Press",
    shortLabelAr: "قلم للنشر التقني",
    titleEn: "Qalam Press: Searchable Bilingual Engineering Journal & Reading Bookmarks",
    titleAr: "قلم للنشر التقني: مجلة هندسية ثنائية اللغة مع بحث فوري وقائمة قراءة",
    summaryEn:
      "Bilingual digital engineering publication built with Resux. Features 6 multi-section long-form articles with code snippets, instant keyword search and topic filtering, persisted reading bookmarks with Arabic singular/dual/plural grammar, table of contents navigation, and Schema.org BlogPosting structured data.",
    summaryAr:
      "مجلة هندسة ويب ثنائية اللغة مبنية بإطار Resux. تضم 6 مقالات تقنية مطوّلة بأمثلة برمجية، وبحثاً نصياً فورياً وتصنيفاً للموضوعات، وحفظاً للمقالات مع صياغة عربية صحيحة للمفرد والمثنى والجمع، وفهرس محتويات وبيانات Schema.org.",
    shortSummaryEn:
      "Zero-shift bilingual journal built with Resux featuring 6 long-form essays, live keyword search, persisted bookmarks, and BlogPosting schema.",
    shortSummaryAr:
      "مجلة رقمية ثنائية اللغة بإطار Resux تضم 6 مقالات مطوّلة مع البحث النصي الفوري وحفظ قائمة القراءة.",
    highlights: [
      { value: "6 Essays", labelEn: "Long-Form + Code", labelAr: "مقالات مطوّلة" },
      { value: "Search", labelEn: "Keywords & Topics", labelAr: "بحث نصي وتصنيف" },
      { value: "Saved", labelEn: "Persisted Bookmarks", labelAr: "قائمة قراءة محفوظة" }
    ],
    tags: ["Resux", "6 Long-Form Essays", "Live Search", "BlogPosting SEO"],
    liveUrl: "https://qalam-press.vercel.app",
    liveLabelEn: "Live site →",
    liveLabelAr: "الموقع المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/qalam-press`
  },
  {
    slug: "miqyas-vitals",
    categoryEn: "Performance & SEO Tooling",
    categoryAr: "أدوات قياس الأداء والسيو",
    shortLabelEn: "Miqyas Web Vitals",
    shortLabelAr: "مقياس للأداء والسيو",
    titleEn: "Miqyas: Live URL SEO & RTL Auditor + Web Vitals Budget Simulator",
    titleAr: "مقياس: فاحص مباشر للسيو وRTL وحاسبة ميزانية الأداء",
    summaryEn:
      "Real-world bilingual Web Vitals and Technical SEO workbench built with Resux. Runs live SSRF-protected server audits on any public URL (measuring TTFB, HTML size, H1, canonical, JSON-LD, RTL dir, and image alt attributes), models Wi-Fi/4G/3G payload budgets, and exports audit reports as Markdown.",
    summaryAr:
      "أداة عملية ثنائية اللغة مبنية بإطار Resux لفحص المواقع المباشرة من الخادم بأمان (زمن TTFB، وحجم HTML، ووسوم H1 وCanonical وJSON-LD ودعم RTL والصور)، مع حاسبة لميزانية الشبكات وتصدير تقارير Markdown.",
    shortSummaryEn:
      "Live server-side SEO & RTL auditor for public URLs paired with a 4G/3G payload budget simulator and Markdown export.",
    shortSummaryAr:
      "فاحص فوري للسيو ودعم العربية عبر الروابط المباشرة مع حاسبة ميزانية الشبكات وتصدير تقارير Markdown.",
    highlights: [
      { value: "Live URL", labelEn: "8-Point Server Audit", labelAr: "فحص فوري للروابط" },
      { value: "4G / 3G", labelEn: "Budget Estimator", labelAr: "حاسبة الشبكات" },
      { value: "Markdown", labelEn: "Report Export", labelAr: "تصدير التقارير" }
    ],
    tags: ["Resux", "Live SEO Auditor", "RTL Inspector", "Markdown Export"],
    liveUrl: "https://miqyas-vitals.vercel.app",
    liveLabelEn: "Live site →",
    liveLabelAr: "الموقع المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/miqyas-vitals`
  },
  {
    slug: "nun-studio",
    categoryEn: "Resux Demo Storefront",
    categoryAr: "متجر تجريبي مبني بإطار Resux",
    shortLabelEn: "NŪN Studio",
    shortLabelAr: "استوديو نون",
    titleEn: "NŪN: A Working Storefront Demo for a Cairo Studio, Built with Resux",
    titleAr: "نون: متجر تجريبي كامل لاستوديو في القاهرة، مبني بإطار Resux",
    summaryEn:
      "A demo storefront built with Resux for a fictional ceramics studio in Fustat, Cairo, published to show the framework carrying a shop the way a real one runs: server-rendered catalogue and product pages, filters that refetch and patch the grid without a page load, and a cart, checkout and order tracking where prices, discounts, shipping and totals are computed only on the server. 10 objects across 3 collections, EGP pricing, promo codes and per-city shipping quotes. This is a Resux demonstration, not client work.",
    summaryAr:
      "متجر تجريبي مبني بإطار Resux لاستوديو خزف خيالي في الفسطاط بالقاهرة، منشور ليعرض الإطار وهو يدير متجراً كمتجر حقيقي: صفحات كتالوج ومنتجات تُصيَّر على الخادم، وفلاتر تعيد جلب البيانات وتحدّث الشبكة دون إعادة تحميل الصفحة، وسلة ودفع وتتبع للطلبات تُحسب فيها الأسعار والخصومات والشحن والإجماليات على الخادم وحده. عشرة منتجات في ثلاث مجموعات، بأسعار بالجنيه المصري وكوبونات خصم وتسعير شحن لكل مدينة. هذا عرض تجريبي لإطار Resux وليس عملاً لعميل.",
    shortSummaryEn:
      "Demo shop built with Resux for a fictional Cairo studio: server-priced cart and checkout, filterable catalogue, order tracking.",
    shortSummaryAr:
      "متجر تجريبي بإطار Resux لاستوديو خيالي في القاهرة: سلة ودفع بحساب الخادم، وكتالوج بفلاتر، وتتبع للطلبات.",
    highlights: [
      { value: "10 Objects", labelEn: "3 Collections", labelAr: "ثلاث مجموعات" },
      { value: "Server", labelEn: "Priced Cart", labelAr: "السلة بحساب الخادم" },
      { value: "Cart", labelEn: "Promos & Shipping", labelAr: "كوبونات وشحن" }
    ],
    tags: ["Resux", "Demo Store", "Server-side Pricing", "Cart & Checkout"],
    liveUrl: "https://nun-studio.vercel.app",
    liveLabelEn: "Live demo →",
    liveLabelAr: "العرض المباشر ←",
    repoUrl: `${GITHUB_PROFILE_URL}/resux-showcase`
  }
]

export const RESUX_FAQS = [
  {
    question: "What is Resux and how does it differ from traditional SSR frameworks like Nuxt or Next.js?",
    answer:
      "Unlike Nuxt or Next.js which send server-rendered HTML and then re-execute the entire JavaScript component tree in the browser (hydration), Resux serializes execution state directly into HTML markers. The browser downloads a tiny resume script (~3.5 KB runtime) and streams event handlers only when the user interacts."
  },
  {
    question: "How does Resux achieve near-zero client-side hydration overhead?",
    answer:
      "Resux replaces the hydration cycle with resumability. The server solves the DOM structure and state boundaries, encoding reactive references into DOM markers. When a visitor interacts with an element, a lightweight event dispatcher fetches only the exact chunk required to handle that event."
  },
  {
    question: "Is Resux compatible with Vue 3 Single File Components (SFCs)?",
    answer:
      "Yes. Developers write familiar Vue 3 Single File Components with `<script setup>`, reactive refs, computed properties, and props. The Resux compiler transforms these components into resumable server-rendered templates and granular event handlers."
  },
  {
    question: "How does Resux handle bilingual Arabic RTL and English LTR without layout shift?",
    answer:
      "Resux includes native `resux:i18n` localized routing (`/ar/...` and `/...`) with automatic canonical and hreflang tags, paired with pre-paint server middleware and inline direction initialization so pages render immediately in the right script direction without flashing."
  }
]

export const SERVICES_FAQS = [
  {
    question: "How does Ruxio optimize Core Web Vitals for existing websites?",
    answer:
      "We profile real-user bottlenecks, eliminate render-blocking scripts, self-host preloaded variable fonts, reserve explicit dimensions to prevent layout shift (CLS), and minimize upfront JavaScript execution for responsive interactions (INP)."
  },
  {
    question: "What is included in a Technical SEO audit and crawl architecture engagement?",
    answer:
      "We verify server-rendered HTML delivery, canonical URLs, localized hreflang consistency, XML sitemaps, robots.txt rules for search and AI crawlers, semantic heading hierarchies, descriptive image ALT attributes, and Schema.org JSON-LD structured data."
  },
  {
    question: "How do you achieve true bilingual Arabic RTL and English LTR without layout shift?",
    answer:
      "We avoid quick CSS mirroring hacks. We pair Bricolage Grotesque for Latin text with IBM Plex Sans Arabic, use `resux:i18n` clean localized routes (`/ar` and default English `/`), and apply server-rendered `<html lang dir>` attributes before first paint."
  },
  {
    question: "What are the prerequisites for migrating an existing Vue or Nuxt app to Resux?",
    answer:
      "Because Resux uses Vue-like `.vue` Single File Components (`<script setup>`, `ref`, `computed`), existing component templates map cleanly. We separate static content from interactive islands and replace heavy upfront client bundles with resumable handlers."
  }
]

export const CONTACT_FAQS = [
  {
    question: "How do I start a project or consultation with Ruxio?",
    answer:
      "Send your website link or project goals via our Contact form or directly by email at mahnoudhouda5632523@gmail.com or LinkedIn. We review your setup and respond within 1 business day with a clear plan."
  },
  {
    question: "Can Ruxio work alongside an existing engineering team?",
    answer:
      "Yes. We integrate directly with client engineering teams to improve Core Web Vitals, structure technical SEO and bilingual routing, or architect Resux and Vue/Nuxt builds."
  },
  {
    question: "What is your typical timeline for audits and website builds?",
    answer:
      "Focused performance and SEO audits take 3 to 5 business days. Full custom sites, bilingual architectures, and Resux builds typically run 2 to 6 weeks depending on scope."
  },
  {
    question: "Are the showcased projects open source or viewable live?",
    answer:
      "Yes. Every flagship framework repository and featured Resux project on our Work page links directly to its live production deployment and public GitHub source under MahmoudAbdalrhmanMohamed."
  }
]

export const BLOG_FAQS = [
  {
    question: "How does Resux resumability differ from client-side hydration?",
    answer:
      "Traditional hydration re-executes component trees on the browser to reattach listeners. Resux renders finished HTML and serialized boundary markers on the server, fetching tiny event handlers only when a user interacts."
  },
  {
    question: "How do you prevent 404 chunk mismatches after deploying Resux on Vercel Edge?",
    answer:
      "Serve HTML routes and non-hashed build assets (manifest.mjs, runtime-client.mjs, and handlers) with public, max-age=0, must-revalidate headers while versioning immutable hashed chunks across builds."
  },
  {
    question: "What metadata and files does Ruxio publish for SEO, GEO, and AEO?",
    answer:
      "Every Ruxio build pairs complete SSR HTML meta tags, unique canonicals, hreflang alternates, 1200x630 raster OG images, Schema.org JSON-LD graphs including FAQPage, and curated /llms.txt and /llms-full.txt manifests."
  }
]

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: DEFAULT_LOGO,
      caption: "Ruxio Logo"
    },
    image: DEFAULT_OG_IMAGE,
    description:
      "Ruxio is a web engineering studio specializing in fast HTML-first frontend architectures, Core Web Vitals optimization, technical SEO, bilingual Arabic/English web systems, and creator of the open-source Resux framework.",
    email: CONTACT_EMAIL,
    founder: {
      "@type": "Person",
      name: "Mahmoud Abdelrahman",
      url: LINKEDIN_URL,
      sameAs: [GITHUB_PROFILE_URL, LINKEDIN_URL]
    },
    sameAs: [GITHUB_PROFILE_URL, RESUX_REPO_URL, LINKEDIN_URL, RESUX_NPM_URL],
    knowsAbout: [
      "Resumable Web Architecture",
      "Resux Framework",
      "Core Web Vitals Optimization",
      "Technical SEO & Structured Data",
      "Bilingual Arabic RTL & English LTR Engineering",
      "Vue.js and Nuxt.js Systems",
      "Generative Engine Optimization (GEO)",
      "Answer Engine Optimization (AEO)"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Engineering Inquiries & Consultations",
      email: CONTACT_EMAIL,
      availableLanguage: ["English", "Arabic"]
    }
  }
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Web engineering studio and creator of Resux, an HTML-first resumable framework that loads interactive code on demand.",
    publisher: {
      "@id": `${SITE_URL}/#organization`
    },
    inLanguage: ["en", "ar"]
  }
}

export function getSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/resux#software`,
    name: "Resux",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform (Node.js, Edge, Serverless)",
    description:
      "An HTML-first resumable web framework with Vue-like single-file components, file-based routing, Nitro & H3 SSR, built-in i18n, and on-demand event execution.",
    softwareVersion: RESUX_VERSION,
    license: "https://opensource.org/licenses/MIT",
    url: `${SITE_URL}/resux`,
    codeRepository: RESUX_REPO_URL,
    downloadUrl: RESUX_NPM_URL,
    author: {
      "@id": `${SITE_URL}/#organization`
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  }
}

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${SITE_URL}${item.path}`
      }))
    ]
  }
}

export function getFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  }
}

export function getServicesSchema() {
  const list = [
    {
      name: "Core Web Vitals & Web Performance Optimization",
      serviceType: "Performance Engineering",
      description:
        "Deep profiling of JavaScript execution, network waterfalls, variable font delivery, and Interaction to Next Paint (INP) for fast, responsive loading."
    },
    {
      name: "Technical SEO & Crawl Architecture",
      serviceType: "Search Engine Optimization",
      description:
        "Server-rendered HTML routes, Schema.org JSON-LD structured data, dynamic sitemaps, hreflang consistency, and crawlability for Google, Bing, and AI search."
    },
    {
      name: "Arabic & English Bilingual Architecture",
      serviceType: "Localization & RTL Engineering",
      description:
        "Authentic right-to-left layout design, dual typography (Bricolage Grotesque & IBM Plex Sans Arabic), and zero-flash server/client localization via resux:i18n."
    },
    {
      name: "Resux Framework Migration & Modernization",
      serviceType: "Framework Migration",
      description:
        "Migrating heavy client-side SPAs or bloated bundles to lean HTML-first Resux or Nuxt architectures."
    },
    {
      name: "Progressive Web Apps & Offline-First Systems",
      serviceType: "PWA Engineering",
      description:
        "Installable web apps with Service Worker precaching and resilient offline behavior."
    },
    {
      name: "Vue 3 Design Systems & Component Architecture",
      serviceType: "Frontend Engineering",
      description:
        "Modular, accessible (WCAG AA), typed component systems built on Vue 3 and TypeScript."
    }
  ]

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ruxio Web Engineering Services",
    itemListElement: list.map((s, index) => ({
      "@type": "Service",
      position: index + 1,
      name: s.name,
      description: s.description,
      serviceType: s.serviceType,
      provider: {
        "@id": `${SITE_URL}/#organization`
      },
      areaServed: "Global"
    }))
  }
}

export function getCaseStudiesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/work#collection`,
    url: `${SITE_URL}/work`,
    name: "Work & Open-Source Resux Builds | Ruxio Web Engineering Studio",
    description:
      "Live production websites and open-source Resux repositories built and deployed on Vercel and GitHub.",
    publisher: {
      "@id": `${SITE_URL}/#organization`
    },
    hasPart: FEATURED_PROJECTS.map((project, index) => ({
      "@type": "CreativeWork",
      position: index + 1,
      name: project.titleEn,
      url: project.liveUrl,
      sameAs: project.repoUrl,
      about: project.categoryEn,
      description: project.summaryEn,
      author: {
        "@id": `${SITE_URL}/#organization`
      }
    }))
  }
}

export function getContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Ruxio | Web Engineering Studio",
    description:
      "Direct email, LinkedIn, and GitHub consultation channels for web performance engineering, Core Web Vitals optimization, and Resux builds.",
    publisher: {
      "@id": `${SITE_URL}/#organization`
    },
    mainEntity: {
      "@id": `${SITE_URL}/#organization`
    }
  }
}

export function normalizeBasePath(path: string): string {
  let cleanPath = path.split("?")[0].replace(/\/+$/, "") || "/"
  if (cleanPath.startsWith("/ar/")) cleanPath = cleanPath.slice(3)
  else if (cleanPath === "/ar") cleanPath = "/"
  else if (cleanPath.startsWith("/en/")) cleanPath = cleanPath.slice(3)
  else if (cleanPath === "/en") cleanPath = "/"
  return cleanPath || "/"
}

export function getRouteSchemas(path: string): Array<Record<string, unknown>> {
  const cleanPath = normalizeBasePath(path)

  switch (cleanPath) {
    case "/":
      return [getOrganizationSchema(), getWebSiteSchema()]

    case "/resux":
      return [
        getSoftwareApplicationSchema(),
        getBreadcrumbSchema([{ name: "Resux Framework", path: "/resux" }]),
        getFaqSchema(RESUX_FAQS)
      ]

    case "/work":
      return [
        getCaseStudiesSchema(),
        getBreadcrumbSchema([{ name: "Work & Projects", path: "/work" }])
      ]

    case "/services":
      return [
        getServicesSchema(),
        getBreadcrumbSchema([{ name: "Engineering Services", path: "/services" }]),
        getFaqSchema(SERVICES_FAQS)
      ]

    case "/contact":
      return [
        getContactPageSchema(),
        getBreadcrumbSchema([{ name: "Contact", path: "/contact" }]),
        getFaqSchema(CONTACT_FAQS)
      ]

    case "/blog":
      return [
        getBlogSchema(SITE_URL),
        getBreadcrumbSchema([{ name: "Engineering Blog", path: "/blog" }]),
        getFaqSchema(BLOG_FAQS)
      ]

    default:
      return [getOrganizationSchema()]
  }
}
