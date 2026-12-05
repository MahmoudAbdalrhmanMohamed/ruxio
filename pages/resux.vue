<script setup lang="ts">
import { useI18n, useLocalePath } from "resuxjs/i18n"
import { RESUX_DOCS_URL, RESUX_NPM_URL, RESUX_REPO_URL, buildPageSeo } from "~/utils/seo"

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = locale.value === "ar"

const seo = buildPageSeo({
  title: isAr
    ? "إطار العمل Resux | معمارية استئناف HTML أولاً | Ruxio"
    : "Resux Framework | HTML-first Resumable Architecture | Ruxio",
  description: isAr
    ? "Resux إطار عمل مفتوح المصدر يعتمد على HTML أولاً ويتجنب عبء التشغيل المبدئي في المتصفح؛ حيث تصل الصفحة مكتملة وتُحمّل التفاعلات عند النقر فقط."
    : "Resux is an open-source HTML-first framework that skips client-side hydration. Web routes become finished HTML on the server and resume on user interaction.",
  keywords:
    "Resux, resuxjs, resumable web framework, HTML first, zero hydration overhead, Web performance, Vue 3, Ruxio",
  path: localePath("/resux"),
  locale: locale.value,
  ogTitle: isAr ? "إطار Resux | مواقع تستجيب بمجرد اللمس" : "Resux Framework | Websites that wake up when you touch them",
  ogDescription: isAr
    ? "معمارية استئناف مفتوحة المصدر، وحفظ حالة DOM، وتوجيه لغات مدمج عبر resux:i18n."
    : "Open-source resumable architecture, serialized DOM state, native resux:i18n, and granular on-demand handlers.",
  ogImageAlt: "Resux Framework — HTML-first Resumable Architecture"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)

const codeSample = [
  "<template>",
  "  <button @click=\"increment\">",
  "    <span class=\"en\">Count: {{ count }}</span>",
  "    <span class=\"ar\" lang=\"ar\">العدد: {{ count }}</span>",
  "  </button>",
  "</template>",
  "",
  "<script setup lang=\"ts\">",
  "const count = ref(0)",
  "function increment() {",
  "  count.value++",
  "}",
  "<\/script>"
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
      <!-- Breadcrumb Navigation -->
      <nav class="wrap breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumbs">
          <li><a :href="localePath('/')"><span class="en">Home</span><span class="ar" lang="ar">الرئيسية</span></a></li>
          <li aria-current="page"><span class="en">Resux Framework</span><span class="ar" lang="ar">إطار العمل Resux</span></li>
        </ol>
      </nav>

      <!-- Resux Framework Architecture Hero -->
      <section class="wrap resux-hero" aria-labelledby="resux-hero-title">
        <div class="resux-hero-copy">
          <div class="resux-kicker">
            <svg class="kicker-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 4L1.5 8 5 12M11 4l3.5 4L11 12" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span class="en">resuxjs · Open-Source HTML-First Engine</span>
            <span class="ar" lang="ar">resuxjs · محرك HTML-أولاً مفتوح المصدر</span>
          </div>

          <h1 id="resux-hero-title" class="display">
            <span class="en">Ship Finished HTML. Resume Handlers on Tap.</span>
            <span class="ar" lang="ar">أرسل HTML مكتملاً. واستأنف المعالجات عند النقر فقط.</span>
          </h1>

          <p class="lede">
            <span class="en">Compile familiar Vue 3 Single-File Components into server-rendered HTML with serialized DOM boundaries — skipping startup browser hydration completely until a user interacts.</span>
            <span class="ar" lang="ar">حوّل مكوّنات Vue 3 إلى HTML مكتمل من الخادم مع حدود حالة متسلسلة — لتتجنب إعادة التشغيل المبدئية في المتصفح حتى يتفاعل الزائر.</span>
          </p>

          <div class="resux-hero-install">
            <InstallBlock />
          </div>

          <div class="actions">
            <a class="btn btn-primary" href="#architecture-title">
              <span class="en">Explore Architecture</span>
              <span class="ar" lang="ar">استكشف المعمارية</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/work')">
              <span class="en">Live Builds</span>
              <span class="ar" lang="ar">مواقع حية</span>
            </a>
            <a class="btn btn-quiet" :href="RESUX_REPO_URL" target="_blank" rel="noopener">
              <span class="en">GitHub</span>
              <span class="ar" lang="ar">GitHub</span>
            </a>
          </div>

          <dl class="resux-spec-strip">
            <div class="spec-item">
              <dt><span class="en">State Boundary</span><span class="ar" lang="ar">حدود الحالة</span></dt>
              <dd><span class="en">DOM + JSON</span><span class="ar" lang="ar">DOM تسلسلي</span></dd>
            </div>
            <div class="spec-item">
              <dt><span class="en">Server Engine</span><span class="ar" lang="ar">محرك الخادم</span></dt>
              <dd><span class="en">Nitro + H3</span><span class="ar" lang="ar">خادم Nitro وH3</span></dd>
            </div>
            <div class="spec-item">
              <dt><span class="en">Bilingual Core</span><span class="ar" lang="ar">ثنائية اللغة</span></dt>
              <dd><span class="en">Native RTL / LTR</span><span class="ar" lang="ar">RTL / LTR مدمج</span></dd>
            </div>
          </dl>
        </div>

        <div class="resux-hero-stage">
          <ResuxPipelineInspector />
        </div>
      </section>

      <!-- How Resux Works -->
      <section class="section wrap" aria-labelledby="architecture-title">
        <header class="section-head">
          <h2 id="architecture-title" class="display-sm">
            <span class="en">How Resumability Works</span>
            <span class="ar" lang="ar">كيف تعمل خاصية الاستئناف</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Architectural layers that separate content delivery from interactive JavaScript execution.</span>
            <span class="ar" lang="ar">طبقات معمارية تفصل بين إرسال المحتوى وتشغيل الأكواد التفاعلية.</span>
          </p>
        </header>

        <div class="pillar-grid">
          <article class="card">
            <div class="card-num">01</div>
            <h3>
              <span class="en">Server Rendering</span>
              <span class="ar" lang="ar">العرض المكتمل على الخادم</span>
            </h3>
            <p>
              <span class="en">Every route compiles to finished HTML via Nitro and H3 on the server. Images, typography, and links are readable immediately by visitors and search crawlers.</span>
              <span class="ar" lang="ar">يتحول كل مسار إلى HTML مكتمل عبر Nitro وH3 على الخادم؛ فتكون النصوص والروابط مقروءة فوراً للزوار ومحركات البحث.</span>
            </p>
          </article>

          <article class="card">
            <div class="card-num">02</div>
            <h3>
              <span class="en">Serialized Page State</span>
              <span class="ar" lang="ar">ذاكرة وحالة الصفحة التسلسلية</span>
            </h3>
            <p>
              <span class="en">Component boundaries, reactive variables, and module references are encoded directly into HTML attributes so the browser avoids re-running initialization code.</span>
              <span class="ar" lang="ar">تُحفظ حدود المكوّنات والمتغيرات التفاعلية ومراجع الوحدات داخل خصائص HTML قياسية لتفادي إعادة تشغيل التطبيق على المتصفح.</span>
            </p>
          </article>

          <article class="card">
            <div class="card-num">03</div>
            <h3>
              <span class="en">On-Demand Feature Loading</span>
              <span class="ar" lang="ar">تحميل الميزات عند الطلب فقط</span>
            </h3>
            <p>
              <span class="en">A tiny root listener waits quietly in memory. When an element is clicked or submitted, only the specific handler chunk for that interaction is fetched.</span>
              <span class="ar" lang="ar">ينتظر مستمع أحداث خفيف في الذاكرة؛ وعند النقر على أي عنصر أو نموذج، يتم استدعاء الجزء الخاص بهذا التفاعل تحديداً.</span>
            </p>
          </article>

          <article class="card">
            <div class="card-num">04</div>
            <h3>
              <span class="en">Built-in Bilingual Pipeline (resux:i18n)</span>
              <span class="ar" lang="ar">دعم ثنائي اللغة مدمج (resux:i18n)</span>
            </h3>
            <p>
              <span class="en">Native localized route generation (/ar and default /), automatic canonical and hreflang headers, RTL/LTR direction tokens, and server pre-paint sync.</span>
              <span class="ar" lang="ar">توليد تلقائي لمسارات اللغات (/ar والمسار الافتراضي /) مع وسوم canonical وhreflang التلقائية وضبط الاتجاه RTL/LTR قبل الرسم الأول.</span>
            </p>
          </article>
        </div>
      </section>

      <!-- Architecture Comparison -->
      <section class="section wrap" aria-labelledby="benchmarks-title">
        <header class="section-head">
          <h2 id="benchmarks-title" class="display-sm">
            <span class="en">Architecture Comparison</span>
            <span class="ar" lang="ar">المقارنة المعمارية</span>
          </h2>
          <p class="lede-sm">
            <span class="en">How Resux's execution model differs from hydration-based SSR and Single-Page Applications.</span>
            <span class="ar" lang="ar">كيف تختلف طريقة تشغيل Resux عن أطر SSR المعتمدة على التمييه (Hydration) وتطبيقات الصفحة الواحدة.</span>
          </p>
        </header>

        <div class="table-wrap">
          <table class="benchmark-table">
            <thead>
              <tr>
                <th><span class="en">Approach</span><span class="ar" lang="ar">النموذج التقني</span></th>
                <th><span class="en">Startup JS Work</span><span class="ar" lang="ar">عبء التشغيل المبدئي</span></th>
                <th><span class="en">Interaction Readiness</span><span class="ar" lang="ar">جاهزية التفاعل</span></th>
                <th><span class="en">Built-in Tradeoff</span><span class="ar" lang="ar">الفارق الجوهري</span></th>
              </tr>
            </thead>
            <tbody>
              <tr class="highlight-row">
                <td><strong>Resux (Resumable SSR)</strong></td>
                <td><span class="badge-success"><span class="en">Small resume script only</span><span class="ar" lang="ar">سكربت استئناف صغير فقط</span></span></td>
                <td><strong><span class="en">Handler loaded on demand</span><span class="ar" lang="ar">يُحمّل المعالج عند النقر</span></strong></td>
                <td><span class="badge-success"><span class="en">Zero full-tree hydration</span><span class="ar" lang="ar">دون إعادة تشغيل شجرة المكوّنات</span></span></td>
              </tr>
              <tr>
                <td><span class="en">Hydration-Based SSR (Next.js / Nuxt)</span><span class="ar" lang="ar">أطر SSR التقليدية (Next.js / Nuxt)</span></td>
                <td><span class="en">Re-executes component tree</span><span class="ar" lang="ar">إعادة بناء شجرة المكوّنات</span></td>
                <td><span class="en">Waits for hydration pass</span><span class="ar" lang="ar">ينتظر اكتمال التمييه</span></td>
                <td><span class="en">More client JS upfront</span><span class="ar" lang="ar">حجم JavaScript أكبر بالبداية</span></td>
              </tr>
              <tr>
                <td><span class="en">Client-Rendered SPA</span><span class="ar" lang="ar">تطبيقات الصفحة الواحدة (SPA)</span></td>
                <td><span class="en">Full app bundle before render</span><span class="ar" lang="ar">الحزمة الكاملة قبل العرض</span></td>
                <td><span class="en">Blocked until bundle parses</span><span class="ar" lang="ar">تنتظر تحميل وتحليل الحزمة</span></td>
                <td><span class="en">Slower first paint &amp; SEO cost</span><span class="ar" lang="ar">رسم أولي أبطأ وتكلفة سيو أعلى</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Quickstart -->
      <section id="quickstart" class="section wrap" aria-labelledby="quickstart-title">
        <header class="section-head">
          <h2 id="quickstart-title" class="display-sm">
            <span class="en">Get Started in Seconds</span>
            <span class="ar" lang="ar">ابدأ في ثوانٍ معدودة</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Scaffold a Resux application directly with the official CLI on npm.</span>
            <span class="ar" lang="ar">أنشئ تطبيق Resux مباشرة باستخدام الأداة الرسمية على npm.</span>
          </p>
        </header>

        <div class="quickstart-box">
          <InstallBlock />

          <div class="code-preview">
            <div class="code-header">
              <span class="file-name">components/Counter.vue</span>
              <span class="file-type">Vue 3 Single File Component</span>
            </div>
            <pre class="code-block"><code>{{ codeSample }}</code></pre>
          </div>
        </div>

        <div class="link-row">
          <a :href="RESUX_REPO_URL" target="_blank" rel="noopener">
            <span class="en">GitHub Repository →</span>
            <span class="ar" lang="ar">مستودع GitHub ←</span>
          </a>
          <a :href="RESUX_DOCS_URL" target="_blank" rel="noopener">
            <span class="en">Official Docs →</span>
            <span class="ar" lang="ar">التوثيق الرسمي ←</span>
          </a>
          <a :href="RESUX_NPM_URL" target="_blank" rel="noopener">
            <span class="en">npm Package →</span>
            <span class="ar" lang="ar">حزمة npm ←</span>
          </a>
          <a :href="localePath('/contact')">
            <span class="en">Consult with the Ruxio team →</span>
            <span class="ar" lang="ar">تواصل مع Ruxio ←</span>
          </a>
        </div>
      </section>

      <!-- Technical FAQ (AEO) -->
      <section class="section wrap" aria-labelledby="faq-title">
        <header class="section-head">
          <h2 id="faq-title" class="display-sm">
            <span class="en">Technical Questions &amp; Architecture</span>
            <span class="ar" lang="ar">الأسئلة التقنية والمعمارية البرمجية</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Direct answers to core questions about Resux resumability and performance.</span>
            <span class="ar" lang="ar">إجابات مباشرة على الأسئلة الجوهرية حول معمارية Resux وأدائها.</span>
          </p>
        </header>

        <div class="faq-grid">
          <article class="card">
            <h3><span class="en">How does Resux differ from traditional SSR frameworks?</span><span class="ar" lang="ar">بمَ يختلف Resux عن أطر SSR التقليدية؟</span></h3>
            <p><span class="en">Instead of shipping server HTML and re-running the entire application in the browser via hydration, Resux serializes state into the page and loads interaction handlers only when needed.</span><span class="ar" lang="ar">بدلاً من إرسال HTML ثم إعادة تشغيل التطبيق بالكامل في المتصفح، يحفظ Resux الحالة في الصفحة ويحمّل معالجات التفاعل عند الحاجة فقط.</span></p>
          </article>
          <article class="card">
            <h3><span class="en">Can I inspect live websites built with Resux?</span><span class="ar" lang="ar">هل توجد مواقع منشورة فعلياً ومبنية بـ Resux؟</span></h3>
            <p><span class="en">Yes. Our Work page links directly to live Vercel deployments (Athar Perfume, Al-Hussein Legal Chambers, El-Hassan Portfolio) along with their open-source GitHub repositories.</span><span class="ar" lang="ar">نعم. تعرض صفحة الأعمال روابط مباشرة لمواقع منشورة على Vercel (أثر للعطور، مكتب الحسين القانوني، ملف الحسن) مع مستودعاتها على GitHub.</span></p>
          </article>
          <article class="card">
            <h3><span class="en">Is Resux built around Vue-style syntax?</span><span class="ar" lang="ar">هل يستخدم Resux صيغة Vue المألوفة؟</span></h3>
            <p><span class="en">Yes. Components are written as familiar Single-File Components (&lt;script setup&gt;, ref, computed) with file-based routing under pages/ and Nitro/H3 server endpoints.</span><span class="ar" lang="ar">نعم. تُكتب المكوّنات بصيغة .vue المعتادة (&lt;script setup&gt; وref وcomputed) مع توجيه حسب الملفات ونقاط نهاية Nitro/H3.</span></p>
          </article>
          <article class="card">
            <h3><span class="en">How does Resux handle Arabic RTL and English LTR routing?</span><span class="ar" lang="ar">كيف يدعم Resux العربية RTL والإنجليزية LTR في المسارات؟</span></h3>
            <p><span class="en">With native resux:i18n, English sits cleanly at root routes (/) as default, while Arabic lives at /ar/* with RTL direction, canonical links, and hreflang tags emitted automatically on SSR.</span><span class="ar" lang="ar">عبر وحدة resux:i18n المدمجة، تعمل الإنجليزية كلغة افتراضية عند الجذر / والعربية عند /ar/* مع اتجاه RTL وروابط canonical وhreflang تلقائياً من الخادم.</span></p>
          </article>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
