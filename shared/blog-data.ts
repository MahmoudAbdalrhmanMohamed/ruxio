export type BlogCategory = "architecture" | "performance" | "i18n" | "seo"

export interface BlogArticle {
  slug: string
  category: BlogCategory
  categoryEn: string
  categoryAr: string
  publishedAt: string
  readTimeEn: string
  readTimeAr: string
  titleEn: string
  titleAr: string
  summaryEn: string
  summaryAr: string
  highlightsEn: string[]
  highlightsAr: string[]
  paragraphsEn: string[]
  paragraphsAr: string[]
  codeLabel: string
  codeSnippet: string
}

export const BLOG_CATEGORIES = [
  { id: "all", labelEn: "All Articles", labelAr: "جميع المقالات" },
  { id: "architecture", labelEn: "Resumability", labelAr: "الاستئناف" },
  { id: "performance", labelEn: "Performance & Cache", labelAr: "الأداء والكاش" },
  { id: "i18n", labelEn: "Arabic RTL & i18n", labelAr: "العربية وRTL" },
  { id: "seo", labelEn: "Technical SEO & GEO", labelAr: "السيو وGEO" }
]

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "why-resumability-beats-hydration",
    category: "architecture",
    categoryEn: "Resumability",
    categoryAr: "معمارية الاستئناف",
    publishedAt: "2026-11-28",
    readTimeEn: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    titleEn: "Why Resumability Beats Upfront Hydration on Content & Product Sites",
    titleAr: "لماذا يتفوق الاستئناف (Resumability) على التمييه المبدئي في مواقع المحتوى والمنتجات",
    summaryEn:
      "Traditional SSR still forces browsers to download, parse, and replay your entire component tree before controls respond. Resux serializes state boundaries on the server and fetches handlers only on tap.",
    summaryAr:
      "تجبر أطر SSR التقليدية المتصفح على تنزيل وتشغيل كامل شجرة المكوّنات قبل استجابة الأزرار. أما Resux فيحفظ حدود الحالة على الخادم ويحمّل المعالج فقط لحظة النقر.",
    highlightsEn: [
      "Eliminates full-tree JavaScript re-execution after first paint",
      "Encodes interactive boundaries into data-rx-* DOM attributes + JSON",
      "Streams small per-handler chunks strictly when a visitor interacts"
    ],
    highlightsAr: [
      "إلغاء إعادة تشغيل شجرة JavaScript بالكامل بعد الرسم الأول",
      "ترميز حدود التفاعل في خصائص data-rx-* وحمولة JSON خفيفة",
      "تحميل أجزاء المعالجات بدقة فقط عند نقر الزائر أو إرساله لنموذج"
    ],
    paragraphsEn: [
      "When a visitor lands on a server-rendered Nuxt or Next.js page, the visual HTML appears quickly, yet interaction stays frozen until the client downloads the framework runtime plus the application graph and walks every component node during hydration.",
      "Resux flips that lifecycle. During SSR on Nitro and H3, templates compile down to static HTML alongside explicit data-rx-on-* and data-rx-text bindings plus a compact serialized scope map.",
      "Instead of re-attaching listeners across thousands of nodes upfront, one lightweight document listener intercepts delegated events and lazy-loads just the handler module for that scope."
    ],
    paragraphsAr: [
      "عند زيارة صفحة SSR تقليدية، يظهر النص سريعاً لكن التفاعل يتجمد ريثما يحمّل المتصفح بيئة الإطار وحزمة المكوّنات ويعيد ربط كل عقدة DOM في مرحلة Hydration.",
      "يعكس Resux هذه الدورة: فخلال التصيير على خادم Nitro وH3، تتحول القوالب إلى HTML مكتمل مع روابط data-rx-on-* وdata-rx-text وحدود حالة متسلسلة.",
      "بدلاً من ربط مستمعي الأحداث في كل عنصر مسبقاً، يلتقط مستمع خفيف واحد الحدث عند النقر ويستدعي فقط ملف المعالج الخاص بهذا النطاق."
    ],
    codeLabel: "SSR Output Boundary",
    codeSnippet: [
      "<button data-rx-on-click=\"s0:m0:increment\">",
      "  Count: <span data-rx-text=\"s0:b0\">0</span>",
      "</button>",
      "<script id=\"__rx_payload\" type=\"application/json\">",
      "  { \"s0\": { \"state\": { \"count\": 0 } },",
      "    \"m0\": \"handlers/m0.mjs?v=build\" }",
      "</script>"
    ].join("\n")
  },
  {
    slug: "cache-control-unhashed-entrypoints",
    category: "performance",
    categoryEn: "Performance & Cache",
    categoryAr: "الأداء والذاكرة المؤقتة",
    publishedAt: "2026-11-30",
    readTimeEn: "4 min read",
    readTimeAr: "4 دقائق قراءة",
    titleEn: "Preventing 404 Chunk Mismatches Across Edge Deployments",
    titleAr: "كيف تمنع أخطاء 404 في حزم الجافاسكربت بعد كل نشر على Vercel Edge",
    summaryEn:
      "Setting immutable cache headers on unhashed entrypoint scripts traps returning visitors on stale handlers pointing to deleted chunk hashes. Pair must-revalidate entrypoints with build-ID versioning.",
    summaryAr:
      "وضع ترويسة immutable على ملفات الدخول غير المعنونة بالتجزئة يربط المتصفحات العائدة بمعالجات قديمة تشير إلى حزم محذوفة. الحل هو الفصل بين must-revalidate وإصدار البناء.",
    highlightsEn: [
      "Only content-hashed bundles (/chunks/*, /assets/*) belong under immutable caching",
      "Unhashed runtime and handler entrypoints require public, max-age=0, must-revalidate",
      "Appending ?v=<buildId> in SSR HTML and route JSON rescues already-cached clients"
    ],
    highlightsAr: [
      "ترويسة immutable تناسب فقط الملفات المعنونة بتجزئة المحتوى (/chunks/*)",
      "ملفات الدخول والراوتر غير المعنونة يجب أن تستخدم max-age=0, must-revalidate",
      "إلحاق ?v=<buildId> داخل HTML وبيانات التنقل يجبر المتصفحات القديمة على التحديث فوراً"
    ],
    paragraphsEn: [
      "On serverless platforms like Vercel, each deployment replaces unhashed filenames in place while generating fresh hashed shared chunks such as chunks/courses-D1y3NNwH.mjs.",
      "If unhashed handler files carry Cache-Control: public, max-age=31536000, immutable, a returning browser continues executing the cached old handler from disk — which then requests a deleted chunk hash from the prior deployment and throws 404.",
      "By auditing routeRules so only hashed /chunks/** and /assets/** remain immutable and adding a Nitro request plugin that appends ?v=<__resuxBuildId> to entrypoint URLs, returning browsers self-heal on their next visit."
    ],
    paragraphsAr: [
      "في بيئات النشر مثل Vercel، يستبدل كل إصدار جديد الملفات ذات الأسماء الثابتة بينما تتغير أسماء الحزم المشتركة بتجزئة المحتوى.",
      "إذا كانت ملفات المعالجات الثابتة تحمل ترويسة immutable، يستمر المتصفح العائد في تشغيل الملف المخزن محلياً ويطلب حزمة محذوفة من النشر السابق فتظهر أخطاء 404.",
      "بضبط قواعد routeRules لتقتصر immutable على الحزم المجزأة وإضافة ملحق بناء ?v=<__resuxBuildId> في خادم Nitro، تتحدث روابط المعالجات تلقائياً لكل زائر عائد."
    ],
    codeLabel: "nitro.config.ts routeRules",
    codeSnippet: [
      "routeRules: {",
      "  \"/__resux/handlers/**\": {",
      "    headers: {",
      "      \"cache-control\": \"public, max-age=0, must-revalidate\"",
      "    }",
      "  },",
      "  \"/__resux/runtime-client.mjs\": {",
      "    headers: {",
      "      \"cache-control\": \"public, max-age=0, must-revalidate\"",
      "    }",
      "  },",
      "  \"/__resux/chunks/**\": {",
      "    headers: {",
      "      \"cache-control\": \"public, max-age=31536000, immutable\"",
      "    }",
      "  }",
      "}"
    ].join("\n")
  },
  {
    slug: "zero-flash-arabic-rtl-architecture",
    category: "i18n",
    categoryEn: "Arabic RTL & i18n",
    categoryAr: "العربية وRTL",
    publishedAt: "2026-11-26",
    readTimeEn: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    titleEn: "Zero-Flash Bilingual Architecture: Engineering True Arabic RTL + English LTR",
    titleAr: "معمارية ثنائية اللغة بلا وميض: هندسة العربية RTL والإنجليزية LTR بأصالة",
    summaryEn:
      "Bilingual sites often break typography, flash LTR before flipping RTL, or duplicate translation keys. Here is our three-layer SSR, typography, and CSS guard pattern used across Ruxio.",
    summaryAr:
      "تعاني كثير من المواقع العربية من وميض الاتجاه قبل التحول لليمين أو تقطّع الحروف العربية بسبب التباعد. نشارك هنا طبقة التزامن الثلاثية المستخدمة في Ruxio.",
    highlightsEn: [
      "Server middleware writes <html lang dir> before the first byte streams",
      "Zero letter-spacing rule (:root[lang=\"ar\"] * { letter-spacing: 0 }) preserves cursive joining",
      "Dedicated Bricolage Grotesque + IBM Plex Sans Arabic font subsets self-hosted cleanly"
    ],
    highlightsAr: [
      "ضبط وسوم <html lang dir> في وسيط الخادم قبل إرسال البايت الأول",
      "إلغاء letter-spacing في الواجهة العربية لحماية اتصال الحروف وسلاسة القراءة",
      "استضافة ذاتية لخطوط IBM Plex Sans Arabic وBricolage Grotesque لمنع تذبذب الخط"
    ],
    paragraphsEn: [
      "Flipping direction after JavaScript boots causes visible layout shifts and fails SEO audits when Googlebot or social crawlers inspect initial HTML.",
      "In Ruxio, English lives cleanly at root paths (/) as the default locale and Arabic resolves cleanly at /ar/* via resux:i18n, backed by server middleware and a pre-paint bootstrap script in app.vue.",
      "Just as important is CSS typography: tight display letter-spacing that sharpens Latin headings breaks Arabic glyph connections. Setting logical padding-inline/margin-inline properties and resetting letter-spacing to zero under :root[lang=\"ar\"] keeps both scripts crisp."
    ],
    paragraphsAr: [
      "تغيير اتجاه الصفحة بعد تشغيل JavaScript يسبب اهتزازاً بصرياً (CLS) ويضعف نتائج السيو عند فحص HTML الأولي من قِبل عناكب البحث.",
      "في مشاريع Ruxio تعمل الإنجليزية في الجذر / والعربية تحت مسارات /ar/* عبر resux:i18n، مع وسيط خادم يضبط lang وdir قبل وصول الصفحة للمتصفح.",
      "وعلى مستوى الطباعة، فإن القيم السالبة لـ letter-spacing المناسبة للاتينية تُفسد اتصال الحروف العربية؛ لذا نعيد ضبطها إلى 0 تحت المحدد :root[lang=\"ar\"] مع استخدام خصائص padding-inline المنطقية."
    ],
    codeLabel: "public/styles.css RTL guard",
    codeSnippet: [
      ":root[lang=\"ar\"] { --font-display: \"Plex\", system-ui, sans-serif; }",
      ":root[lang=\"ar\"] * { letter-spacing: 0 !important; }",
      ":root[lang=\"ar\"] .en { display: none; }",
      ":root:not([lang=\"ar\"]) .ar { display: none; }"
    ].join("\n")
  },
  {
    slug: "technical-seo-and-geo-checklist",
    category: "seo",
    categoryEn: "Technical SEO & GEO",
    categoryAr: "السيو التقني وGEO",
    publishedAt: "2026-11-24",
    readTimeEn: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    titleEn: "Technical SEO & AI Search (GEO) Readiness Checklist for Modern SSR Sites",
    titleAr: "قائمة فحص السيو التقني وتهيئة محركات البحث الذكية (GEO) لمواقع SSR الحديثة",
    summaryEn:
      "Rankings and AI retrieval engines depend on verifiable machine-readable HTML: unique canonicals, symmetrical hreflang tags, Schema.org JSON-LD graphs, sitemaps, and llms.txt indexing.",
    summaryAr:
      "تعتمد محركات البحث التقليدية ونماذج الاسترجاع الذكية على بنية HTML دقيقة: روابط canonical موحدة، وتناظر hreflang، وبيانات Schema.org، وخرائط الموقع، وملفات llms.txt.",
    highlightsEn: [
      "Assert single <link rel=\"canonical\"> and matching x-default/en/ar hreflang per route",
      "Ship route-specific JSON-LD graphs (Organization, SoftwareApplication, BlogPosting)",
      "Validate HTTP 404 responses carry noindex and recovery links automatically in CI"
    ],
    highlightsAr: [
      "التحقق من وجود وسم canonical فريد مع تناظر روابط hreflang لكل مسار ولغة",
      "إخراج مخططات JSON-LD خاصة بكل صفحة (Organization وBlogPosting وغيرها)",
      "أتمتة فحص استجابة 404 مع وسم noindex وروابط العودة قبل كل نشر إنتاجي"
    ],
    paragraphsEn: [
      "Search engines and AI retrieval bots such as Googlebot, OAI-SearchBot, PerplexityBot, and ClaudeBot inspect raw SSR HTML first. Duplicate canonicals, broken internal links, or client-only titles silently drop pages from indexing.",
      "Every Ruxio deployment runs an automated 149+ check audit script targeting live production HTML to validate status codes, robots rules, heading counts, image alt text, JSON-LD syntax, and XML sitemap entries.",
      "Publishing curated /llms.txt and /llms-full.txt manifests alongside Schema.org graphs ensures both traditional search crawlers and AI assistants extract accurate architecture, services, and repository links."
    ],
    paragraphsAr: [
      "تقرأ عناكب البحث وأنظمة الذكاء الاصطناعي الاسترجاعية مثل Googlebot وOAI-SearchBot وClaudeBot ملف HTML القادم من الخادم مباشرة؛ وأي تكرار في canonical أو روابط مكسورة يضر بالفهرسة.",
      "لهذا نشغّل مع كل مشروع فحصاً آلياً شاملاً يتحقق من العناوين الفريدة، وترتيب وسوم H1، والنص البديل للصور، وصحة بنية JSON-LD، وتطابق خريطة sitemap.xml.",
      "كما يضمن توفير ملفات /llms.txt و/llms-full.txt حصول مساعدات البحث على وصف دقيق لهندسة المنصة وروابط مستودعاتها الحية."
    ],
    codeLabel: "robots.txt AI + Search Rules",
    codeSnippet: [
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "Disallow: /__resux/",
      "Disallow: /api/",
      "Sitemap: https://ruxio-site.vercel.app/sitemap.xml"
    ].join("\n")
  },
  {
    slug: "shipping-bilingual-resux-production-apps",
    category: "architecture",
    categoryEn: "Resumability",
    categoryAr: "تطبيقات إنتاجية",
    publishedAt: "2026-11-29",
    readTimeEn: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    titleEn: "Patterns From Shipping 5 Live Bilingual Resux Apps on Vercel",
    titleAr: "دروس عملية من إطلاق 5 تطبيقات ثنائية اللغة بإطار Resux على Vercel",
    summaryEn:
      "Architectural takeaways from Khatwa LMS, Qalam Press, Miqyas Web Vitals, Athar, and Al-Hussein Chambers: FormData submissions, native base-select controls, and zero-arg async handlers.",
    summaryAr:
      "خلاصات هندسية من تطبيقات خطوة وقلم ومقياس وأثر ومكتب الحسين: إدارة النماذج عبر FormData، وتخصيص قوائم select الحديثة، وهيكلة معالجات الأحداث بكفاءة.",
    highlightsEn: [
      "Use native FormData + server validation rather than fragile two-way proxy bindings on Edge forms",
      "Adopt CSS appearance: base-select and ::picker(select) with clean SVG chevrons",
      "Keep route handlers thin and extract domain data & helpers into pure shared/ TypeScript modules"
    ],
    highlightsAr: [
      "الاعتماد على FormData القياسي والتحقق من الخادم لضمان ثبات النماذج التفاعلية",
      "استخدام CSS appearance: base-select لتصميم قوائم اختيار متجاوبة ومتوافقة مع RTL",
      "إبقاء صفحات routes خفيفة ونقل البيانات والمنطق إلى وحدات TypeScript نقية في shared/"
    ],
    paragraphsEn: [
      "Building real tools — from Miqyas's live SSRF-protected SEO auditor to Khatwa's interactive 8-lesson curriculum and Qalam's searchable journal — revealed how compact Resux applications stay when interactive code splits cleanly by event.",
      "Uncontrolled semantic forms backed by FormData eliminate input reset bugs during partial DOM patches, while native CSS @supports (appearance: base-select) delivers custom dropdown pickers without injecting third-party JS weight.",
      "Centralizing domain types, bilingual copy pairs, and JSON-LD builders in shared/ keeps components focused purely on markup and instant click-to-resume interactions."
    ],
    paragraphsAr: [
      "كشف بناء تطبيقات حية متنوعة — مثل فاحص السيو المباشر في مقياس، ومنصة الدروس في خطوة، ومجلة قلم التقنية — مدى خفة حزم Resux عند تقسيم الكود حسب التفاعل.",
      "يساعد الاعتماد على FormData في النماذج على تجنب أي تعارض أثناء تحديث أجزاء من DOM، بينما يتيح CSS appearance: base-select تصميم قوائم اختيار أنيقة دون أي مكتبة JavaScript إضافية.",
      "كما أن فصل البيانات الثابتة وبناء Schema.org داخل مجلد shared/ يبقي ملفات الصفحات والمكوّنات نظيفة وسهلة الصيانة والاختبار."
    ],
    codeLabel: "CSS Custom Select Picker",
    codeSnippet: [
      "@supports (appearance: base-select) {",
      "  .form-select,",
      "  .form-select::picker(select) {",
      "    appearance: base-select;",
      "  }",
      "  .form-select::picker(select) {",
      "    border-radius: 14px;",
      "    background: var(--surface);",
      "  }",
      "}"
    ].join("\n")
  }
]

export function getBlogSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    url: `${siteUrl}/blog`,
    name: "Ruxio Engineering Blog | Resumability, Web Vitals & Bilingual Systems",
    description:
      "Technical deep dives by Mahmoud Abdelrahman and Ruxio Studio on HTML-first resumability, edge caching, Arabic RTL architecture, and Technical SEO.",
    publisher: {
      "@id": `${siteUrl}/#organization`
    },
    blogPost: BLOG_ARTICLES.map((post) => ({
      "@type": "BlogPosting",
      headline: post.titleEn,
      description: post.summaryEn,
      datePublished: post.publishedAt,
      author: {
        "@type": "Person",
        name: "Mahmoud Abdelrahman"
      },
      publisher: {
        "@id": `${siteUrl}/#organization`
      },
      keywords: [post.categoryEn, "Resux", "Web Performance", "Technical SEO"]
    }))
  }
}

export function filterBlogArticles(category: string, query: string): BlogArticle[] {
  const q = query.trim().toLowerCase()
  return BLOG_ARTICLES.filter((post) => {
    const matchesCat = category === "all" || post.category === category
    if (!matchesCat) return false
    if (!q) return true
    // Concatenated rather than joined from an array holding run-time values, so the
    // scanner can fold and check the separators instead of flagging the whole expression.
    const haystack = (
      post.titleEn +
      " " +
      post.titleAr +
      " " +
      post.summaryEn +
      " " +
      post.summaryAr +
      " " +
      post.categoryEn +
      " " +
      post.categoryAr +
      " " +
      post.slug
    ).toLowerCase()
    return haystack.includes(q)
  })
}

export function findBlogArticle(slug: string): BlogArticle {
  return BLOG_ARTICLES.find((post) => post.slug === slug) || BLOG_ARTICLES[0]
}

export function getAdjacentArticleSlug(currentSlug: string, delta: -1 | 1): string {
  const idx = BLOG_ARTICLES.findIndex((p) => p.slug === currentSlug)
  const baseIdx = idx >= 0 ? idx : 0
  const nextIdx = (baseIdx + delta + BLOG_ARTICLES.length) % BLOG_ARTICLES.length
  return BLOG_ARTICLES[nextIdx].slug
}

export function readSearchInputValue(elementId: string): string {
  const doc = (globalThis as { document?: { getElementById: (id: string) => unknown } }).document
  const el = doc?.getElementById(elementId) as { value?: string } | null
  return typeof el?.value === "string" ? el.value : ""
}

export function clearSearchInputValue(elementId: string): void {
  const doc = (globalThis as { document?: { getElementById: (id: string) => unknown } }).document
  const el = doc?.getElementById(elementId) as { value?: string } | null
  if (el && "value" in el) {
    el.value = ""
  }
}

export function buildArticleShareUrl(slug: string): string {
  const win = (globalThis as { window?: { location?: { origin?: string; pathname?: string } } }).window
  const origin = win?.location?.origin || "https://ruxio-site.vercel.app"
  const pathname = win?.location?.pathname || "/blog"
  const basePath = pathname.startsWith("/ar") ? "/ar/blog" : "/blog"
  return `${origin}${basePath}#${slug}`
}

export function scrollToBlogReader(elementId: string): void {
  const doc = (globalThis as { document?: { getElementById: (id: string) => { scrollIntoView?: (opts?: { behavior?: string; block?: string }) => void } | null } }).document
  const target = doc?.getElementById(elementId)
  target?.scrollIntoView?.({ behavior: "smooth", block: "start" })
}
