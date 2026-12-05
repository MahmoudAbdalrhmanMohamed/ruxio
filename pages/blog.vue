<script setup lang="ts">
import { useI18n, useLocalePath } from "resuxjs/i18n"
import { BLOG_ARTICLES, RESUX_REPO_URL, buildPageSeo } from "~/utils/seo"

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = locale.value === "ar"

const seo = buildPageSeo({
  title: isAr
    ? "المدونة الهندسية | الاستئناف، الأداء، والسيو التقني | Ruxio"
    : "Engineering Blog | Resumability, Web Performance & RTL | Ruxio",
  description: isAr
    ? "مقالات هندسية متعمقة من Ruxio حول معمارية الاستئناف في Resux، ومنع أخطاء التخزين المؤقت، وهندسة العربية RTL، والسيو التقني وGEO."
    : "Engineering articles from Ruxio Studio on Resux resumable architecture, edge Cache-Control safety, zero-flash Arabic RTL systems, and Technical SEO / GEO.",
  keywords:
    "Ruxio blog, Resux engineering articles, web resumability, Core Web Vitals optimization, Arabic RTL architecture, Technical SEO checklist, Vercel caching",
  path: localePath("/blog"),
  locale: locale.value,
  ogTitle: isAr ? "المدونة الهندسية | Ruxio" : "Ruxio Engineering Blog",
  ogDescription: isAr
    ? "دروس عملية في سرعة الويب ومعمارية Resux والواجهات العربية."
    : "Field notes on Resux resumability, Edge caching, Arabic RTL typography, and SEO.",
  ogImageAlt: "Ruxio Engineering Blog — Articles on Resux, Speed & Bilingual Systems"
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
          <li aria-current="page"><span class="en">Engineering Blog</span><span class="ar" lang="ar">المدونة الهندسية</span></li>
        </ol>
      </nav>

      <!-- Blog Hero -->
      <section class="wrap blog-hero" aria-labelledby="blog-title">
        <div class="blog-hero-copy">
          <div class="resux-kicker">
            <svg class="kicker-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M3 3.5h10M3 7.5h10M3 11.5h6.5" stroke-linecap="round" />
            </svg>
            <span class="en">Ruxio Field Notes · {{ BLOG_ARTICLES.length }} Bilingual Essays</span>
            <span class="ar" lang="ar">ملاحظات Ruxio الميدانية · {{ BLOG_ARTICLES.length }} مقالات تقنية</span>
          </div>

          <h1 id="blog-title" class="display">
            <span class="en">Notes on Resumability, Edge Speed &amp; Arabic Web Craft.</span>
            <span class="ar" lang="ar">مقالات في الاستئناف، سرعة Edge، وبناء الويب العربي.</span>
          </h1>

          <p class="lede">
            <span class="en">Practical deep dives authored directly from building Resux and shipping bilingual production platforms on Nitro, H3, and Vercel Edge.</span>
            <span class="ar" lang="ar">شروحات هندسية عملية من واقع بناء إطار Resux وإطلاق منصات إنتاجية ثنائية اللغة عبر Nitro وH3 وVercel.</span>
          </p>

          <div class="actions">
            <a class="btn btn-primary" href="#blog-reader">
              <span class="en">Read Featured Essay</span>
              <span class="ar" lang="ar">اقرأ المقال المختار</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/resux')">
              <span class="en">Explore Resux Engine</span>
              <span class="ar" lang="ar">تعرّف على محرك Resux</span>
            </a>
            <a class="btn btn-quiet" :href="RESUX_REPO_URL" target="_blank" rel="noopener">
              <span class="en">GitHub</span>
              <span class="ar" lang="ar">GitHub</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Searchable Articles + Active Reader -->
      <section class="section wrap" aria-labelledby="catalog-heading">
        <header class="section-head">
          <h2 id="catalog-heading" class="display-sm">
            <span class="en">Browse Engineering Articles</span>
            <span class="ar" lang="ar">تصفّح المقالات الهندسية</span>
          </h2>
          <p class="lede-sm">
            <span class="en">Filter by topic or keyword and read each full note with code samples below.</span>
            <span class="ar" lang="ar">صفِّ حسب الموضوع أو ابحث بالكلمات المفتاحية واقرأ النص الكامل والأمثلة بالأسفل.</span>
          </p>
        </header>

        <BlogCatalog />
      </section>

      <!-- AEO Direct Answers / FAQ Section -->
      <section class="section wrap" aria-labelledby="blog-faq-title">
        <header class="section-head">
          <h2 id="blog-faq-title" class="display-sm">
            <span class="en">Engineering Quick Answers</span>
            <span class="ar" lang="ar">إجابات هندسية مباشرة</span>
          </h2>
        </header>

        <div class="faq-grid">
          <article class="card">
            <h3>
              <span class="en">How does Resux resumability differ from client-side hydration?</span>
              <span class="ar" lang="ar">كيف يختلف استئناف Resux عن عملية التمييه التقليدية؟</span>
            </h3>
            <p>
              <span class="en">Traditional hydration re-executes component trees on the browser to reattach listeners. Resux renders finished HTML and serialized boundary markers on the server, fetching tiny event handlers only when a user interacts.</span>
              <span class="ar" lang="ar">تعيد التمييه التقليدية تشغيل شجرة المكوّنات على المتصفح، بينما يُنتج Resux HTML مكتملاً مع حدود حالة متسلسلة على الخادم ولا يجلب معالجات الأحداث إلا عند تفاعل المستخدم فقط.</span>
            </p>
          </article>

          <article class="card">
            <h3>
              <span class="en">How do you prevent 404 chunk mismatches after deploying Resux on Vercel Edge?</span>
              <span class="ar" lang="ar">كيف نمنع أخطاء 404 عند نشر تحديثات Resux على شبكة Vercel Edge؟</span>
            </h3>
            <p>
              <span class="en">Serve HTML routes and non-hashed build assets (manifest.mjs, runtime-client.mjs, and handlers) with public, max-age=0, must-revalidate headers while versioning immutable hashed chunks across builds.</span>
              <span class="ar" lang="ar">نفرض ترويسة التحقق الفوري max-age=0 وmust-revalidate على صفحات HTML والملفات غير المجزأة مثل manifest وhandlers مقابل تخزين طويل للوحدات المجزأة.</span>
            </p>
          </article>

          <article class="card">
            <h3>
              <span class="en">What metadata and files does Ruxio publish for SEO, GEO, and AEO?</span>
              <span class="ar" lang="ar">ما الملفات والبيانات التي يوفّرها Ruxio لسيو الويب وGEO وAEO؟</span>
            </h3>
            <p>
              <span class="en">Every Ruxio build pairs complete SSR HTML meta tags, unique canonicals, hreflang alternates, 1200x630 raster OG images, Schema.org JSON-LD graphs including FAQPage, and curated /llms.txt and /llms-full.txt manifests.</span>
              <span class="ar" lang="ar">يتضمن كل إصدار وسوم SSR كاملة، وروابط canonical وhreflang، وصور OG قياس 1200x630، وبيانات Schema.org متضمنة FAQPage، وملفات /llms.txt و/llms-full.txt لمحركات الإجابة والذكاء الاصطناعي.</span>
            </p>
          </article>
        </div>
      </section>

      <!-- Bottom Call to Action -->
      <section class="section wrap contact-cta" aria-labelledby="blog-cta-title">
        <div class="cta-box">
          <h2 id="blog-cta-title">
            <span class="en">Need Help Applying These Architectures?</span>
            <span class="ar" lang="ar">هل تريد تطبيق هذه المعماريات في مشروعك؟</span>
          </h2>
          <p>
            <span class="en">Work directly with Ruxio to optimize Core Web Vitals, build Resux apps, or structure clean Arabic/English localization.</span>
            <span class="ar" lang="ar">تعاون مباشرة مع فريق Ruxio لتسريع موقعك، أو بناء تطبيقات Resux، أو ضبط التعريب والسيو التقني.</span>
          </p>
          <div class="actions">
            <a class="btn btn-primary" :href="localePath('/contact')">
              <span class="en">Start a Project</span>
              <span class="ar" lang="ar">ابدأ مشروعك الآن</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/work')">
              <span class="en">View Live Projects</span>
              <span class="ar" lang="ar">تصفح الأعمال الحية</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
