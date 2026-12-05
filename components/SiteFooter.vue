<script setup lang="ts">
import { useLocalePath } from "resuxjs/i18n"
import { CONTACT_EMAIL, GITHUB_PROFILE_URL, LINKEDIN_URL } from "~/utils/seo"

const localePath = useLocalePath()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap footer-row">
      <div class="footer-brand">
        <a class="brand" :href="localePath('/')" aria-label="Ruxio">
          <img
            class="brand-mark"
            src="/images/ruxio-mark@2x.png"
            width="28"
            height="28"
            alt="Ruxio"
            loading="lazy"
            decoding="sync"
          />
          <span class="brand-name">Ruxio</span>
        </a>
        <p class="footer-copy">
          <span class="en">© 2026 Ruxio — Mahmoud Abdelrahman &amp; Resux. Built with Resux.</span>
          <span class="ar" lang="ar">© 2026 Ruxio — محمود عبد الرحمن وإطار Resux.</span>
        </p>
      </div>

      <nav class="footer-nav" aria-label="Footer">
        <a :href="localePath('/')"><span class="en">Home</span><span class="ar" lang="ar">الرئيسية</span></a>
        <a :href="localePath('/resux')"><span class="en">Our Technology</span><span class="ar" lang="ar">تقنيتنا</span></a>
        <a :href="localePath('/work')"><span class="en">Work</span><span class="ar" lang="ar">الأعمال</span></a>
        <a :href="localePath('/services')"><span class="en">Services</span><span class="ar" lang="ar">الخدمات</span></a>
        <a :href="localePath('/blog')"><span class="en">Blog</span><span class="ar" lang="ar">المدونة</span></a>
        <a :href="localePath('/contact')"><span class="en">Contact</span><span class="ar" lang="ar">تواصل</span></a>
        <a :href="GITHUB_PROFILE_URL" target="_blank" rel="noopener">GitHub</a>
        <a :href="LINKEDIN_URL" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="`mailto:${CONTACT_EMAIL}`"><span class="en">Email</span><span class="ar" lang="ar">البريد</span></a>
        <a href="#top"><span class="en">Back to top ↑</span><span class="ar" lang="ar">إلى الأعلى ↑</span></a>
      </nav>
    </div>
  </footer>
</template>
