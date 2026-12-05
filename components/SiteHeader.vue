<script setup lang="ts">
import { useI18n, useLocalePath, useSwitchLocalePath } from "resuxjs/i18n"

const { locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

function toggleTheme() {
  const root = globalThis.document.documentElement
  const next = root.dataset.theme === "dark" ? "light" : "dark"
  try {
    globalThis.localStorage.setItem("rx-theme", next)
    globalThis.document.cookie = `rx-theme=${next}; path=/; max-age=31536000; SameSite=Lax`
  } catch {}
  root.dataset.theme = next
}

function toggleLang() {
  const root = globalThis.document.documentElement
  const currentLang = locale.value || root.lang || "en"
  const next = currentLang === "ar" ? "en" : "ar"
  try {
    globalThis.localStorage.setItem("rx-lang", next)
    globalThis.document.cookie = `rx-lang=${next}; path=/; max-age=31536000; SameSite=Lax`
    if (globalThis.window) {
      const target = switchLocalePath(next)
      globalThis.window.location.href = target
      return
    }
  } catch {}
  root.lang = next
  root.dir = next === "ar" ? "rtl" : "ltr"
}
</script>

<template>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" :href="localePath('/')" aria-label="Ruxio">
        <img
          class="brand-mark"
          src="/images/ruxio-mark@2x.png"
          width="32"
          height="32"
          alt="Ruxio"
          loading="eager"
          decoding="sync"
        />
        <span class="brand-name">Ruxio</span>
      </a>

      <nav class="nav" aria-label="Main">
        <a :href="localePath('/resux')"><span class="en">Our Technology</span><span class="ar" lang="ar">تقنيتنا</span></a>
        <a :href="localePath('/work')"><span class="en">Work</span><span class="ar" lang="ar">الأعمال</span></a>
        <a :href="localePath('/services')"><span class="en">Services</span><span class="ar" lang="ar">الخدمات</span></a>
        <a :href="localePath('/blog')"><span class="en">Blog</span><span class="ar" lang="ar">المدونة</span></a>
        <a :href="localePath('/contact')"><span class="en">Contact</span><span class="ar" lang="ar">تواصل</span></a>
      </nav>

      <div class="controls">
        <button class="icon-btn lang-btn" type="button" @click="toggleLang" aria-label="Toggle language">
          <span class="en" lang="ar">العربية</span>
          <span class="ar" lang="en">English</span>
        </button>
        <button class="icon-btn theme-btn" type="button" @click="toggleTheme" aria-label="Toggle theme">
          <svg class="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
          </svg>
          <svg class="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
          </svg>
          <span class="sr-only theme-to-dark"><span class="en">Switch to dark theme</span><span class="ar" lang="ar">التبديل إلى الوضع الداكن</span></span>
          <span class="sr-only theme-to-light"><span class="en">Switch to light theme</span><span class="ar" lang="ar">التبديل إلى الوضع الفاتح</span></span>
        </button>
      </div>
    </div>
  </header>
</template>
