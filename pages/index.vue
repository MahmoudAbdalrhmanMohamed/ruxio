<script setup lang="ts">
import { useI18n, useLocalePath } from "resuxjs/i18n"
import {
  CONTACT_EMAIL,
  FEATURED_PROJECTS,
  GITHUB_PROFILE_URL,
  LINKEDIN_URL,
  RESUX_DOCS_URL,
  RESUX_NPM_URL,
  RESUX_REPO_URL,
  buildPageSeo
} from "~/utils/seo"

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = locale.value === "ar"

const seo = buildPageSeo({
  title: isAr
    ? "Ruxio | استوديو هندسة الويب ومطوّرو إطار Resux"
    : "Ruxio | Web Engineering Studio & Makers of Resux",
  description: isAr
    ? "استوديو Ruxio متخصص في تطوير مواقع ويب سريعة تعتمد على HTML أولاً، وتحسين مؤشرات Core Web Vitals، والسيو التقني، وإطار العمل المفتوح المصدر Resux."
    : "Ruxio is a web engineering studio specializing in fast HTML-first frontend architectures, Core Web Vitals optimization, technical SEO, and creator of the open-source Resux framework.",
  keywords:
    "Ruxio, Resux framework, resuxjs, web engineering studio, Core Web Vitals, technical SEO, resumable web framework, bilingual Arabic English web engineering",
  path: localePath("/"),
  locale: locale.value,
  ogTitle: isAr
    ? "Ruxio | مواقع تفتح في جزء من الثانية وتستجيب فوراً"
    : "Ruxio | Websites that wake up when you touch them",
  ogDescription: isAr
    ? "استوديو هندسة الويب ومطوّرو إطار Resux. سرعة فائقة، سيو تقني، دعم عربي وإنجليزي، ومشاريع منشورة."
    : "Web engineering studio and creators of Resux. HTML-first speed, technical SEO, Arabic and English, with live open-source builds.",
  ogImageAlt: "Ruxio — Web Engineering Studio & Resux Framework"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)

const sample = [
  "<script setup lang=\"ts\">",
  "const count = useState('count', () => 0)",
  "",
  "function increment() {",
  "  count.value++",
  "}",
  "<\/script>",
  "",
  "<template>",
  "  <button @click=\"increment\">",
  "    Count: {{ count }}",
  "  </button>",
  "</template>"
].join("\n")
</script>

<template>
  <div id="top">
    <a class="skip" href="#main">
      <span class="en">Skip to content</span>
      <span class="ar" lang="ar">تخطَّ إلى المحتوى</span>
    </a>

    <SiteHeader />

    <main id="main">
      <!-- Hero -->
      <section class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <h1 id="hero-title" class="display">
            <span class="en">Websites that load instantly and respond without delay.</span>
            <span class="ar" lang="ar">مواقع تفتح في جزء من الثانية وتستجيب فوراً.</span>
          </h1>
          <p class="lede">
            <span class="en">Ruxio builds fast HTML-first websites and web applications powered by Resux — eliminating unnecessary startup scripts so visitors browse and act right away.</span>
            <span class="ar" lang="ar">يبني Ruxio مواقع وتطبيقات ويب فائقة السرعة مدعومة بإطار Resux — نلغي أكواد التهيئة الثقيلة ليبدأ الزائر التصفح والتفاعل فوراً.</span>
          </p>
          <div class="actions">
            <a class="btn btn-primary" :href="localePath('/contact')">
              <span class="en">Start a project</span>
              <span class="ar" lang="ar">ابدأ مشروعك</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/resux')">
              <span class="en">See how Resux works</span>
              <span class="ar" lang="ar">تعرّف على تقنية Resux</span>
            </a>
          </div>
        </div>

        <div class="hero-demo">
          <ResumeDemo />
        </div>
      </section>

      <!-- Resux -->
      <section id="resux" class="section wrap split" aria-labelledby="resux-title">
        <header class="section-head">
          <h2 id="resux-title">
            <span class="en">Our Open-Source Speed Engine</span>
            <span class="ar" lang="ar">محركنا البرمجي مفتوح المصدر</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Most frameworks render HTML and then re-run your whole app in the browser. Resux resumes directly from server-rendered state on user interaction.</span>
            <span class="ar" lang="ar">تعيد معظم الأطر تشغيل التطبيق بالكامل في المتصفح بعد تحميل HTML. أما Resux فيستأنف العمل مباشرة من حالة الخادم عند أول تفاعل.</span>
          </p>
        </header>

        <div class="section-body">
          <ol class="steps">
            <li>
              <h3><span class="en">1. Instant First View</span><span class="ar" lang="ar">١. فتح فوري للصفحة</span></h3>
              <p>
                <span class="en">Every route arrives as complete server-rendered HTML, so text, layout, and images appear immediately for both visitors and search engines.</span>
                <span class="ar" lang="ar">يصل كل مسار كصفحة HTML مكتملة من الخادم، فيظهر المحتوى والصور فوراً للزوار ومحركات البحث.</span>
              </p>
            </li>
            <li>
              <h3><span class="en">2. Serialized Page State</span><span class="ar" lang="ar">٢. حفظ ذكي لحالة الصفحة</span></h3>
              <p>
                <span class="en">Interactive boundaries and reactive values are serialized into clean DOM attributes without forcing the browser to rebuild the page tree upfront.</span>
                <span class="ar" lang="ar">تُحفظ حدود المكوّنات والمتغيرات التفاعلية في خصائص HTML قياسية دون إجبار المتصفح على إعادة بناء الصفحة مسبقاً.</span>
              </p>
            </li>
            <li>
              <h3><span class="en">3. Handler Execution on Tap</span><span class="ar" lang="ar">٣. استجابة عند اللمس فقط</span></h3>
              <p>
                <span class="en">Buttons, forms, and interactive controls fetch only the exact event handler required the moment a visitor clicks or taps them.</span>
                <span class="ar" lang="ar">تحمّل الأزرار والنماذج الكود التفاعلي الخاص بها فقط في اللحظة التي ينقر فيها الزائر عليها.</span>
              </p>
            </li>
          </ol>

          <div class="code-card" dir="ltr">
            <p class="code-cap">pages/index.vue</p>
            <pre class="code"><code>{{ sample }}</code></pre>
          </div>

          <InstallBlock />

          <p class="fine">
            <span class="en">Resux is MIT-licensed open source on GitHub and npm, powering live bilingual portfolios, storefronts, and documentation portals.</span>
            <span class="ar" lang="ar">إطار Resux مفتوح المصدر برخصة MIT على GitHub وnpm، ويشغّل مواقع إنتاجية حقيقية ثنائية اللغة ومنصات توثيق.</span>
          </p>

          <ul class="link-row">
            <li><a :href="RESUX_DOCS_URL" target="_blank" rel="noopener"><span class="en">Documentation</span><span class="ar" lang="ar">التوثيق</span></a></li>
            <li><a :href="RESUX_REPO_URL" target="_blank" rel="noopener">GitHub</a></li>
            <li><a :href="RESUX_NPM_URL" target="_blank" rel="noopener">npm</a></li>
            <li><a :href="localePath('/resux')"><span class="en">Architecture &amp; Benchmarks →</span><span class="ar" lang="ar">المعمارية والمقارنة التقنية ←</span></a></li>
          </ul>
          <div style="margin-top: 1.5rem;">
            <a class="btn btn-quiet" :href="localePath('/resux')">
              <span class="en">Explore Resux architecture &amp; docs →</span>
              <span class="ar" lang="ar">استكشف معمارية Resux والتوثيق ←</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Work -->
      <section id="work" class="section wrap split" aria-labelledby="work-title">
        <header class="section-head">
          <h2 id="work-title">
            <span class="en">Selected GitHub &amp; Live Builds</span>
            <span class="ar" lang="ar">مشاريع حية ومستودعات على GitHub</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Real websites and open-source tools built by Mahmoud Abdelrahman &amp; Ruxio, verifiable live online and on GitHub.</span>
            <span class="ar" lang="ar">مواقع حقيقية وأدوات مفتوحة المصدر من تطوير محمود عبد الرحمن وRuxio، متاحة للمعاينة المباشرة وعلى GitHub.</span>
          </p>
        </header>

        <div class="section-body">
          <ul class="rows">
            <li v-for="project in FEATURED_PROJECTS" :key="project.slug" class="row">
              <h3>
                <span class="en">{{ project.shortLabelEn }}</span>
                <span class="ar" lang="ar">{{ project.shortLabelAr }}</span>
              </h3>
              <div>
                <p>
                  <span class="en">{{ project.shortSummaryEn }}</span>
                  <span class="ar" lang="ar">{{ project.shortSummaryAr }}</span>
                </p>
                <p class="tags">
                  <span v-for="tag in project.tags.slice(0, 3)" :key="tag">{{ tag }}</span>
                </p>
                <div class="row-links">
                  <a :href="project.liveUrl" target="_blank" rel="noopener">
                    <span class="en">{{ project.liveLabelEn }}</span>
                    <span class="ar" lang="ar">{{ project.liveLabelAr }}</span>
                  </a>
                  <a :href="project.repoUrl" target="_blank" rel="noopener">
                    <span class="en">GitHub →</span>
                    <span class="ar" lang="ar">GitHub ←</span>
                  </a>
                </div>
              </div>
            </li>
          </ul>
          <div style="margin-top: 2rem;">
            <a class="btn btn-quiet" :href="localePath('/work')">
              <span class="en">View full project breakdown →</span>
              <span class="ar" lang="ar">شاهد تفاصيل جميع المشاريع ←</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Services -->
      <section id="services" class="section wrap split" aria-labelledby="services-title">
        <header class="section-head">
          <h2 id="services-title">
            <span class="en">What we do</span>
            <span class="ar" lang="ar">ماذا نقدّم</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Frontend engineering for teams that care how a site loads, ranks and reads.</span>
            <span class="ar" lang="ar">هندسة واجهات لفرق تهتم بسرعة التحميل والظهور في البحث وسهولة القراءة.</span>
          </p>
        </header>

        <div class="section-body">
          <dl class="defs">
            <div class="def">
              <dt><span class="en">Speed &amp; Core Web Vitals</span><span class="ar" lang="ar">تسريع المواقع ومؤشرات الأداء</span></dt>
              <dd>
                <span class="en">Eliminating slow load times, image lag, and heavy upfront scripts to improve mobile responsiveness and Core Web Vitals.</span>
                <span class="ar" lang="ar">تقليل وقت التحميل وتأخر الصور والأكواد المبدئية الثقيلة لتحسين استجابة الجوال ومؤشرات الأداء.</span>
              </dd>
            </div>
            <div class="def">
              <dt><span class="en">Search Engine &amp; AI Search Visibility</span><span class="ar" lang="ar">الظهور في محركات البحث والذكاء الاصطناعي</span></dt>
              <dd>
                <span class="en">Server-rendered HTML, Schema.org JSON-LD, XML sitemaps, and clean structure so Google, Bing, and AI search engines read every page reliably.</span>
                <span class="ar" lang="ar">صفحات HTML مكتملة، وبيانات Schema.org منظمة، وخرائط موقع، وبنية واضحة يقرأها Google ومحركات الذكاء الاصطناعي بدقة.</span>
              </dd>
            </div>
            <div class="def">
              <dt><span class="en">Authentic Bilingual Experience</span><span class="ar" lang="ar">عربية وإنجليزية احترافية وأصيلة</span></dt>
              <dd>
                <span class="en">Websites designed with true right-to-left layouts, dedicated Arabic typography, and clean localized URLs (/ar and default English /).</span>
                <span class="ar" lang="ar">مواقع مصممة بتخطيط حقيقي من اليمين إلى اليسار وخطوط عربية واضحة ومسارات مخصصة لكل لغة.</span>
              </dd>
            </div>
            <div class="def">
              <dt><span class="en">Mobile Web Apps (Installable)</span><span class="ar" lang="ar">تطبيقات ويب للجوال (قابلة للتثبيت)</span></dt>
              <dd>
                <span class="en">Lightweight web applications designed to load smoothly on average mobile phones and slower cellular connections.</span>
                <span class="ar" lang="ar">تطبيقات ويب خفيفة مصممة لتعمل بسلاسة على الهواتف المتوسطة والاتصالات البطيئة.</span>
              </dd>
            </div>
            <div class="def">
              <dt><span class="en">Custom Scalable Web Platforms</span><span class="ar" lang="ar">تطبيقات ومنصات ويب مخصصة</span></dt>
              <dd>
                <span class="en">Modular Resux, Vue, and Nuxt software built to stay clean, maintainable, and easy for your team to extend.</span>
                <span class="ar" lang="ar">برمجيات ويب منظمة عبر Resux أو Vue وNuxt يسهل على فريقك صيانتها وتطويرها مستقبلاً.</span>
              </dd>
            </div>
          </dl>
          <div style="margin-top: 2rem;">
            <a class="btn btn-quiet" :href="localePath('/services')">
              <span class="en">Explore our engineering capabilities &amp; process →</span>
              <span class="ar" lang="ar">استكشف خدماتنا ومنهجية عملنا الهندسية ←</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="section wrap contact" aria-labelledby="contact-title">
        <h2 id="contact-title" class="display">
          <span class="en">Ready to accelerate your website?</span>
          <span class="ar" lang="ar">مستعد لتسريع موقعك وبناء تجربة أسرع؟</span>
        </h2>
        <p class="lede">
          <span class="en">Tell us about your project, your timeline, and the goals you want to achieve.</span>
          <span class="ar" lang="ar">أخبرنا عن مشروعك، وجدولك الزمني، والأهداف التي تطمح لتحقيقها.</span>
        </p>
        <a class="mail" :href="`mailto:${CONTACT_EMAIL}`" dir="ltr">{{ CONTACT_EMAIL }}</a>
        <div class="actions" style="margin-top: 2rem;">
          <a class="btn btn-primary" :href="localePath('/contact')">
            <span class="en">Send a Project Inquiry →</span>
            <span class="ar" lang="ar">أرسل تفاصيل مشروعك ←</span>
          </a>
          <a class="btn btn-quiet" :href="LINKEDIN_URL" target="_blank" rel="noopener">
            <span class="en">LinkedIn →</span>
            <span class="ar" lang="ar">LinkedIn ←</span>
          </a>
          <a class="btn btn-quiet" :href="GITHUB_PROFILE_URL" target="_blank" rel="noopener">
            <span class="en">GitHub →</span>
            <span class="ar" lang="ar">GitHub ←</span>
          </a>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
