<script setup lang="ts">
import { useI18n, useLocalePath } from "resuxjs/i18n"
import { FEATURED_PROJECTS, buildPageSeo } from "~/utils/seo"

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = locale.value === "ar"

const seo = buildPageSeo({
  title: isAr
    ? "الأعمال ومشاريع Resux المفتوحة المصدر والحية | Ruxio"
    : "Work & Open-Source Resux Projects | GitHub & Live Builds | Ruxio",
  description: isAr
    ? "استكشف مشاريع Resux من Ruxio: إطار Resux، وخطوة التعليمية، ومجلة قلم، ومقياس للأداء، وأثر للعطور، ومواقع المحاماة والسيرة الذاتية، ومتجر «نون» التجريبي المبني بإطار Resux."
    : "Resux projects by Ruxio: the Resux framework, Khatwa LMS, Qalam Press, Miqyas Vitals, Athar Perfume, legal portfolios, docs, and NŪN, a demo storefront.",
  keywords:
    "Resux projects, Ruxio work, live Resux websites, GitHub MahmoudAbdalrhmanMohamed, bilingual Arabic English websites, HTML-first web engineering",
  path: localePath("/work"),
  locale: locale.value,
  ogTitle: isAr ? "الأعمال ومشاريع Resux الحية | Ruxio" : "Work & Open-Source Resux Projects | Ruxio",
  ogDescription: isAr
    ? "مواقع حية منشورة ومستودعات مفتوحة المصدر مبنية بإطار Resux وVue."
    : "Verified live deployments and open-source repositories built with Resux, Vue, and HTML-first SSR.",
  ogImageAlt: "Ruxio Work & Live Resux Projects"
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
          <li aria-current="page"><span class="en">Work &amp; Projects</span><span class="ar" lang="ar">الأعمال والمشاريع</span></li>
        </ol>
      </nav>

      <!-- Work Hero -->
      <section class="section wrap page-hero">
        <div class="hero-copy">
          <div class="pill-badge">
            <span class="en">Open Source &amp; Live Production Builds</span>
            <span class="ar" lang="ar">مشاريع مفتوحة المصدر ومواقع منشورة فعلياً</span>
          </div>
          <h1 class="display">
            <span class="en">Real websites and open-source code you can inspect live.</span>
            <span class="ar" lang="ar">مواقع منشورة ومستودعات حقيقية يمكنك تجربتها وتفحص كودها الآن.</span>
          </h1>
          <p class="lede">
            <span class="en">Every project listed here exists publicly on GitHub under MahmoudAbdalrhmanMohamed and runs live in production — spanning the Resux framework itself, e-commerce catalogs, and bilingual Arabic/English platforms.</span>
            <span class="ar" lang="ar">كل مشروع هنا موجود فعلياً على GitHub في حساب MahmoudAbdalrhmanMohamed ومنشور للعمل مباشرة — بدءاً من إطار Resux نفسه حتى المتاجر والمواقع ثنائية اللغة.</span>
          </p>
        </div>
      </section>

      <!-- Case Studies List -->
      <section class="section wrap" aria-labelledby="cases-title">
        <h2 id="cases-title" class="sr-only">
          <span class="en">Verified Projects on GitHub and Live Web</span>
          <span class="ar" lang="ar">المشاريع المتاحة على GitHub والويب</span>
        </h2>

        <div class="case-studies-list">
          <article v-for="project in FEATURED_PROJECTS" :key="project.slug" class="case-card">
            <div class="case-meta">
              <span class="case-category">
                <span class="en">{{ project.categoryEn }}</span>
                <span class="ar" lang="ar">{{ project.categoryAr }}</span>
              </span>
              <div class="metrics-row">
                <div v-for="item in project.highlights" :key="item.value" class="metric">
                  <span class="metric-val">{{ item.value }}</span>
                  <span class="metric-lbl">
                    <span class="en">{{ item.labelEn }}</span>
                    <span class="ar" lang="ar">{{ item.labelAr }}</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="case-content">
              <h3>
                <span class="en">{{ project.titleEn }}</span>
                <span class="ar" lang="ar">{{ project.titleAr }}</span>
              </h3>
              <p>
                <span class="en">{{ project.summaryEn }}</span>
                <span class="ar" lang="ar">{{ project.summaryAr }}</span>
              </p>
              <div class="tags">
                <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
              </div>
              <div class="case-links">
                <a :href="project.liveUrl" target="_blank" rel="noopener">
                  <span class="en">{{ project.liveLabelEn }}</span>
                  <span class="ar" lang="ar">{{ project.liveLabelAr }}</span>
                </a>
                <a :href="project.repoUrl" target="_blank" rel="noopener">
                  <span class="en">GitHub Source →</span>
                  <span class="ar" lang="ar">الشيفرة على GitHub ←</span>
                </a>
                <a v-if="project.secondaryUrl" :href="project.secondaryUrl" target="_blank" rel="noopener">
                  <span class="en">{{ project.secondaryLabelEn }} →</span>
                  <span class="ar" lang="ar">{{ project.secondaryLabelAr }} ←</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- Bottom CTA -->
      <section class="section wrap contact-cta">
        <div class="cta-box">
          <h2>
            <span class="en">Have a project with demanding speed or bilingual requirements?</span>
            <span class="ar" lang="ar">هل لديك مشروع يتطلب سرعة عالية أو دعماً ثنائي اللغة احترافياً؟</span>
          </h2>
          <p>
            <span class="en">Work directly with the engineer behind Resux to architect, optimize, or build your web application from the ground up.</span>
            <span class="ar" lang="ar">تعاون مباشرة مع مطوّر إطار Resux لبناء موقعك، أو تسريع أدائه، أو تجهيزه للغتين العربية والإنجليزية.</span>
          </p>
          <div class="actions">
            <a class="btn btn-primary" :href="localePath('/contact')">
              <span class="en">Start a project inquiry</span>
              <span class="ar" lang="ar">ابدأ استفسار مشروعك</span>
            </a>
            <a class="btn btn-quiet" :href="localePath('/services')">
              <span class="en">Explore our services</span>
              <span class="ar" lang="ar">تصفح خدماتنا الهندسية</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
