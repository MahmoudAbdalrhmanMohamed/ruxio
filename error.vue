<script setup lang="ts">
import { useLocalePath } from "resuxjs/i18n"

const props = defineProps<{
  error?: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()

const localePath = useLocalePath()

useSeoMeta({
  title: "404 - Page Not Found | Ruxio",
  description: "The requested page could not be found. Explore Ruxio web engineering services, live projects, and the Resux framework.",
  robots: "noindex, nofollow"
})
</script>

<template>
  <div id="top">
    <a class="skip" href="#main">
      <span class="en">Skip to content</span>
      <span class="ar" lang="ar">تخطَّ إلى المحتوى</span>
    </a>

    <SiteHeader />

    <main id="main" class="wrap error-page">
      <div class="pill-badge">
        <span class="en">Error {{ props.error?.statusCode || 404 }}</span>
        <span class="ar" lang="ar">خطأ {{ props.error?.statusCode || 404 }}</span>
      </div>

      <h1 class="display">
        <span class="en">Page not found.</span>
        <span class="ar" lang="ar">الصفحة غير موجودة.</span>
      </h1>

      <p class="lede">
        <span class="en">
          The page you requested could not be found or has been moved. Explore our core pages below:
        </span>
        <span class="ar" lang="ar">
          لم يتم العثور على الصفحة المطلوبة أو ربما تم نقلها. يمكنك تصفح أقسامنا الرئيسية:
        </span>
      </p>

      <div class="actions" style="margin-top: 1.5rem;">
        <a class="btn btn-primary" :href="localePath('/')">
          <span class="en">Back to Home</span>
          <span class="ar" lang="ar">العودة للرئيسية</span>
        </a>
        <a class="btn btn-quiet" :href="localePath('/services')">
          <span class="en">Our Services</span>
          <span class="ar" lang="ar">خدماتنا</span>
        </a>
        <a class="btn btn-quiet" :href="localePath('/resux')">
          <span class="en">Our Technology</span>
          <span class="ar" lang="ar">تقنيتنا</span>
        </a>
        <a class="btn btn-quiet" :href="localePath('/work')">
          <span class="en">Work &amp; Projects</span>
          <span class="ar" lang="ar">الأعمال والمشاريع</span>
        </a>
        <a class="btn btn-quiet" :href="localePath('/contact')">
          <span class="en">Contact</span>
          <span class="ar" lang="ar">تواصل معنا</span>
        </a>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
