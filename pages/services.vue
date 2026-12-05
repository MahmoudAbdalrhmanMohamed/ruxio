<script setup lang="ts">
import { useI18n, useLocalePath } from "resuxjs/i18n"
import { buildPageSeo } from "~/utils/seo"

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = locale.value === "ar"

const seo = buildPageSeo({
  title: isAr
    ? "الخدمات الهندسية | تسريع المواقع، السيو التقني، وتطبيقات Resux | Ruxio"
    : "Engineering Services | Web Performance, SEO & Resumable Apps | Ruxio",
  description: isAr
    ? "استكشف خدمات Ruxio المتخصصة: تحسين مؤشرات Core Web Vitals، والسيو التقني، والأنظمة ثنائية اللغة بالعربية والإنجليزية، وبناء تطبيقات Resux وVue وNuxt."
    : "Explore Ruxio's specialized services: Core Web Vitals optimization, Technical SEO, Bilingual Arabic/English architecture, Resux framework builds, and Vue/Nuxt systems.",
  keywords:
    "Web engineering services, Core Web Vitals audit, technical SEO services, Arabic web development, Resux framework engineering, PWA development, Vue design systems",
  path: localePath("/services"),
  locale: locale.value,
  ogTitle: isAr ? "الخدمات الهندسية | استوديو Ruxio" : "Web Engineering Services | Ruxio Studio",
  ogDescription: isAr
    ? "نهندس خطوط العرض السريع، وتقليص الحزم البرمجية، وقابلية الزحف، ودعماً أصيلاً للغتين العربية والإنجليزية."
    : "We engineer rendering strategy, payload reduction, search engine crawlability, and genuine bilingual Arabic/English localization.",
  ogImageAlt: "Ruxio Web Engineering Services & Technical Capabilities"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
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
          <li aria-current="page"><span class="en">Engineering Services</span><span class="ar" lang="ar">الخدمات الهندسية</span></li>
        </ol>
      </nav>

      <!-- Services Hero -->
      <section class="section wrap page-hero">
        <div class="hero-copy">
          <div class="pill-badge">
            <span class="en">Engineering Services &amp; Advisory</span>
            <span class="ar" lang="ar">خدمات واستشارات هندسة الويب</span>
          </div>
          <h1 class="display">
            <span class="en">Deep technical engineering where speed and clarity matter.</span>
            <span class="ar" lang="ar">خبرة برمجية عميقة للمشاريع التي تتطلب سرعة ووضوحاً حقيقياً.</span>
          </h1>
          <p class="lede">
            <span class="en">We engineer the core infrastructure: HTML-first rendering pipelines, JavaScript payload reduction, search engine crawlability, and genuine Arabic/English localization.</span>
            <span class="ar" lang="ar">نبني البنية التحتية البرمجية الأساسية: خطوط معالجة العرض، وتقليص أحجام الحزم البرمجية، وتحسين زحف محركات البحث، ودعم حقيقي وأصيل لثنائية اللغة.</span>
          </p>
          <div class="actions">
            <a class="btn btn-primary" :href="localePath('/contact')">
              <span class="en">Start a project conversation</span>
              <span class="ar" lang="ar">ابدأ محادثة مشروع جديد</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/work')">
              <span class="en">See live projects</span>
              <span class="ar" lang="ar">شاهد المشاريع الحية</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Services Grid -->
      <section class="section wrap" aria-labelledby="services-list-title">
        <header class="section-head">
          <h2 id="services-list-title" class="display-sm">
            <span class="en">Core Capabilities</span>
            <span class="ar" lang="ar">مجالات اختصاصنا</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Focused technical capabilities built for production websites and web applications.</span>
            <span class="ar" lang="ar">قدرات هندسية مركّزة مصممة للمواقع وتطبيقات الويب الإنتاجية.</span>
          </p>
        </header>

        <div class="services-grid">
          <!-- Service 1 -->
          <article class="service-card">
            <div class="card-num">01</div>
            <h3>
              <span class="en">Speed &amp; Core Web Vitals Optimization</span>
              <span class="ar" lang="ar">تسريع المواقع ومؤشرات الأداء</span>
            </h3>
            <p>
              <span class="en">Profiling slow load times, image lag, and heavy JavaScript execution to improve real mobile responsiveness and Core Web Vitals.</span>
              <span class="ar" lang="ar">تحليل أسباب بطء التحميل وتأخر الصور والأكواد الثقيلة لتحسين استجابة الجوال ومؤشرات الأداء.</span>
            </p>
            <ul class="service-bullets">
              <li><span class="en">Reduce mobile loading delays &amp; startup script cost</span><span class="ar" lang="ar">تقليل بطء الجوال وتكلفة التشغيل المبدئية</span></li>
              <li><span class="en">Optimize images, dimensions, and custom font loading</span><span class="ar" lang="ar">تحسين الصور والأبعاد وتحميل الخطوط العربية واللاتينية</span></li>
              <li><span class="en">Prevent layout shifting and sluggish interactions</span><span class="ar" lang="ar">منع قفزات التخطيط وتأخر استجابة العناصر</span></li>
            </ul>
          </article>

          <!-- Service 2 -->
          <article class="service-card">
            <div class="card-num">02</div>
            <h3>
              <span class="en">Technical SEO &amp; AI Search Visibility</span>
              <span class="ar" lang="ar">التصدر في محركات البحث والذكاء الاصطناعي</span>
            </h3>
            <p>
              <span class="en">Search engines and AI assistants should read your pages reliably without waiting on client JavaScript. We structure HTML, metadata, and schemas accurately.</span>
              <span class="ar" lang="ar">نساعد محركات البحث والذكاء الاصطناعي على قراءة صفحاتك بوضوح عبر HTML مكتمل وبيانات منظمة وخرائط دقيقة.</span>
            </p>
            <ul class="service-bullets">
              <li><span class="en">Clean server HTML, Schema.org JSON-LD, and llms.txt</span><span class="ar" lang="ar">HTML من الخادم وبيانات Schema.org وllms.txt</span></li>
              <li><span class="en">OpenGraph &amp; social preview cards for sharing</span><span class="ar" lang="ar">بطاقات معاينة احترافية عند مشاركة الروابط</span></li>
              <li><span class="en">Accurate multilingual canonical &amp; hreflang indexing</span><span class="ar" lang="ar">أرشفة دقيقة للغات عبر canonical وhreflang</span></li>
            </ul>
          </article>

          <!-- Service 3 -->
          <article class="service-card">
            <div class="card-num">03</div>
            <h3>
              <span class="en">Arabic &amp; English Bilingual Systems</span>
              <span class="ar" lang="ar">أنظمة ثنائية اللغة (العربية والإنجليزية)</span>
            </h3>
            <p>
              <span class="en">True right-to-left layout design paired with Bricolage Grotesque and IBM Plex Sans Arabic typography, powered by clean localized routing (resux:i18n).</span>
              <span class="ar" lang="ar">تخطيط حقيقي من اليمين إلى اليسار مع تناغم خطوط عربية وإنجليزية ومسارات لغوية نظيفة دون وميض في التبديل.</span>
            </p>
            <ul class="service-bullets">
              <li><span class="en">Authentic RTL layout &amp; directional tokens</span><span class="ar" lang="ar">تخطيط RTL أصيل واتجاه سليم للنصوص</span></li>
              <li><span class="en">Pre-paint server &amp; client language sync</span><span class="ar" lang="ar">تزامن كامل للغة على الخادم والمتصفح قبل الرسم</span></li>
              <li><span class="en">Bilingual SEO metadata &amp; sitemaps</span><span class="ar" lang="ar">بيانات وصفية وخرائط سيو للمسارين العربي والإنجليزي</span></li>
            </ul>
          </article>

          <!-- Service 4 -->
          <article class="service-card">
            <div class="card-num">04</div>
            <h3>
              <span class="en">Resux Builds &amp; Frontend Modernization</span>
              <span class="ar" lang="ar">بناء وتحديث المواقع بإطار Resux</span>
            </h3>
            <p>
              <span class="en">Upgrade heavy single-page websites or launch new applications built on Resux resumable architecture while preserving full Vue-style code ownership.</span>
              <span class="ar" lang="ar">ترقية المواقع الثقيلة أو إطلاق منصات جديدة على بنية Resux القابلة للاستئناف مع احتفاظك الكامل بالكود النظيف.</span>
            </p>
            <ul class="service-bullets">
              <li><span class="en">HTML-first routes with selective interactive islands</span><span class="ar" lang="ar">مسارات HTML أولاً مع تفاعل عند الحاجة</span></li>
              <li><span class="en">Audit and simplify bloated client bundles</span><span class="ar" lang="ar">فحص وتبسيط الحزم البرمجية الثقيلة</span></li>
              <li><span class="en">Automated typecheck and SEO verification scripts</span><span class="ar" lang="ar">فحوصات تلقائية للأنواع وجودة السيو</span></li>
            </ul>
          </article>

          <!-- Service 5 -->
          <article class="service-card">
            <div class="card-num">05</div>
            <h3>
              <span class="en">Lightweight Mobile Web Experiences</span>
              <span class="ar" lang="ar">تجارب ويب خفيفة للهواتف</span>
            </h3>
            <p>
              <span class="en">Fast, responsive web apps built to stay usable over average smartphones and constrained mobile networks without sacrificing reliability.</span>
              <span class="ar" lang="ar">تطبيقات ويب سريعة ومتجاوبة مصممة للعمل بسلاسة على الهواتف المتوسطة والشبكات البطيئة.</span>
            </p>
            <ul class="service-bullets">
              <li><span class="en">Mobile-first responsive layouts &amp; touch ergonomics</span><span class="ar" lang="ar">واجهات متجاوبة تضع الهاتف أولاً</span></li>
              <li><span class="en">Lean asset delivery and font preloading</span><span class="ar" lang="ar">تحميل خفيف للأصول والخطوط</span></li>
              <li><span class="en">Service worker &amp; caching patterns when needed</span><span class="ar" lang="ar">تخزين ذكي ودعم العمل دون اتصال عند الحاجة</span></li>
            </ul>
          </article>

          <!-- Service 6 -->
          <article class="service-card">
            <div class="card-num">06</div>
            <h3>
              <span class="en">Vue &amp; Nuxt Component Architecture</span>
              <span class="ar" lang="ar">هندسة ومكوّنات Vue وNuxt</span>
            </h3>
            <p>
              <span class="en">Accessible, modular, strongly typed component systems built with Vue 3 and TypeScript that scale cleanly with your engineering team.</span>
              <span class="ar" lang="ar">مكوّنات برمجية منظمة، وسهلة الوصول، ومكتوبة بـ TypeScript على Vue 3 وNuxt لسهولة الصيانة والتوسع.</span>
            </p>
            <ul class="service-bullets">
              <li><span class="en">Consistent UI across desktop, tablet, and phone</span><span class="ar" lang="ar">واجهة متسقة عبر كل الشاشات والأجهزة</span></li>
              <li><span class="en">Keyboard navigation &amp; WCAG accessibility habits</span><span class="ar" lang="ar">دعم لوحة المفاتيح ومعايير إتاحة الوصول</span></li>
              <li><span class="en">Clean, modular TypeScript your team owns</span><span class="ar" lang="ar">شيفرة TypeScript نظيفة يسهل تطويرها</span></li>
            </ul>
          </article>
        </div>
      </section>

      <!-- Working Process -->
      <section class="section wrap" aria-labelledby="process-title">
        <header class="section-head">
          <h2 id="process-title" class="display-sm">
            <span class="en">Our Engineering Process</span>
            <span class="ar" lang="ar">منهجية عملنا الهندسية</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Clear, transparent milestones from first audit to live deployment.</span>
            <span class="ar" lang="ar">خطوات واضحة تبدأ بالتدقيق وتنتهي بالإطلاق الفعلي والتحقق.</span>
          </p>
        </header>

        <div class="process-steps">
          <div class="step-card">
            <div class="step-index">Phase 01</div>
            <h3><span class="en">1. Speed &amp; SEO Audit</span><span class="ar" lang="ar">١. تدقيق السرعة والسيو</span></h3>
            <p><span class="en">We inspect your live pages, network payload, metadata, and layout behavior to pinpoint what slows visitors down.</span><span class="ar" lang="ar">نفحص صفحاتك الحية، وحجم الملفات، والبيانات الوصفية، وثبات التصميم لنحدد مواطن البطء بدقة.</span></p>
          </div>

          <div class="step-card">
            <div class="step-index">Phase 02</div>
            <h3><span class="en">2. Clear Roadmap</span><span class="ar" lang="ar">٢. خريطة طريق واضحة</span></h3>
            <p><span class="en">We propose a scoped engineering plan detailing deliverables, localization strategy, and realistic timelines.</span><span class="ar" lang="ar">نقدّم خطة تنفيذ واضحة تحدد المخرجات، وهيكلة اللغات، والجدول الزمني للتسليم.</span></p>
          </div>

          <div class="step-card">
            <div class="step-index">Phase 03</div>
            <h3><span class="en">3. Clean Implementation</span><span class="ar" lang="ar">٣. التنفيذ البرمجي الدقيق</span></h3>
            <p><span class="en">We build and test iteratively in TypeScript, Resux, or Vue/Nuxt without unnecessary dependencies or bloat.</span><span class="ar" lang="ar">نبني ونختبر بشكل متدرج عبر TypeScript وResux أو Vue وNuxt دون تعقيد أو حزم زائدة.</span></p>
          </div>

          <div class="step-card">
            <div class="step-index">Phase 04</div>
            <h3><span class="en">4. Live Verification</span><span class="ar" lang="ar">٤. النشر والتحقق المباشر</span></h3>
            <p><span class="en">We verify HTTP responses, multilingual routing, structured data, and mobile usability on the live deployment.</span><span class="ar" lang="ar">نتحقق من الروابط والمسارات الثنائية اللغة والبيانات المنظمة وسرعة الجوال على البيئة الحية.</span></p>
          </div>
        </div>
      </section>

      <!-- Services FAQ (AEO) -->
      <section class="section wrap" aria-labelledby="services-faq-title">
        <header class="section-head">
          <h2 id="services-faq-title" class="display-sm">
            <span class="en">Engineering Services FAQ</span>
            <span class="ar" lang="ar">الأسئلة الشائعة حول خدماتنا</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Answers to common questions about our technical capabilities and workflow.</span>
            <span class="ar" lang="ar">إجابات مباشرة حول قدراتنا التقنية ومنهجية العمل.</span>
          </p>
        </header>

        <div class="faq-grid">
          <article class="card">
            <h3><span class="en">How does Ruxio optimize Core Web Vitals for existing sites?</span><span class="ar" lang="ar">كيف تحسّن Ruxio مؤشرات Core Web Vitals للمواقع القائمة؟</span></h3>
            <p><span class="en">We profile real bottlenecks, remove render-blocking scripts, self-host and preload fonts, reserve explicit image dimensions to avoid layout shifts (CLS), and keep interaction handlers lightweight.</span><span class="ar" lang="ar">نحدد اختناقات الأداء، ونزيل السكربتات المعيقة للعرض، ونستضيف الخطوط مسبقاً، ونثبّت أبعاد الصور لمنع قفزات التخطيط، ونخفف عبء التفاعل.</span></p>
          </article>
          <article class="card">
            <h3><span class="en">What is included in a Technical SEO audit and crawl architecture?</span><span class="ar" lang="ar">ما الذي يشمله تدقيق السيو التقني وهندسة الأرشفة؟</span></h3>
            <p><span class="en">We verify server-rendered HTML routes, canonical URLs, localized hreflang consistency, XML sitemaps, robots.txt directives, heading hierarchy, ALT attributes, and Schema.org JSON-LD.</span><span class="ar" lang="ar">ندقق عرض HTML من الخادم، وروابط canonical، وإشارات hreflang، وخرائط XML، وتعليمات robots.txt، وتسلسل العناوين، وبيانات Schema.org.</span></p>
          </article>
          <article class="card">
            <h3><span class="en">How do you achieve true bilingual Arabic RTL and English LTR?</span><span class="ar" lang="ar">كيف تحققون دعماً أصيلاً للغتين العربية والإنجليزية؟</span></h3>
            <p><span class="en">We pair dedicated Arabic and Latin typefaces, configure clean localized URLs (/ar and default English /), and apply the HTML lang and dir attributes on the server before first paint.</span><span class="ar" lang="ar">نزاوج بين خطوط عربية ولاتينية مخصصة، ونستخدم مسارات واضحة (/ar والافتراضي /) مع تحديد لغة واتجاه الصفحة على الخادم قبل العرض الأول.</span></p>
          </article>
          <article class="card">
            <h3><span class="en">What are the prerequisites for building or migrating with Resux?</span><span class="ar" lang="ar">ما متطلبات البناء أو الترقية باستخدام Resux؟</span></h3>
            <p><span class="en">Because Resux uses Vue-style .vue Single File Components (&lt;script setup&gt;, ref, computed), Vue and Nuxt component skills carry over smoothly with file-based routing and Nitro SSR.</span><span class="ar" lang="ar">لأن Resux يعتمد صيغة .vue المعتادة (&lt;script setup&gt; وref وcomputed)، تنتقل خبرة Vue وNuxt بسلاسة مع توجيه الملفات وNitro SSR.</span></p>
          </article>
        </div>
      </section>

      <!-- Bottom CTA -->
      <section class="section wrap contact-cta">
        <div class="cta-box">
          <h2>
            <span class="en">Ready to build or optimize your web platform?</span>
            <span class="ar" lang="ar">مستعد لبناء أو تسريع منصتك البرمجية؟</span>
          </h2>
          <p>
            <span class="en">Tell us about your project, your current stack, and the goals you want to achieve.</span>
            <span class="ar" lang="ar">أخبرنا عن مشروعك، وتقنياتك الحالية، والأهداف التي ترغب في الوصول إليها.</span>
          </p>
          <div class="actions">
            <a class="btn btn-primary" :href="localePath('/contact')">
              <span class="en">Schedule a project conversation</span>
              <span class="ar" lang="ar">تواصل لبدء المشروع</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/resux')">
              <span class="en">Learn more about Resux</span>
              <span class="ar" lang="ar">تعرّف على إطار Resux</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
