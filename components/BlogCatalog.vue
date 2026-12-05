<script setup lang="ts">
import { ref, computed } from "vue"
import { useI18n } from "resuxjs/i18n"
import {
  BLOG_ARTICLES,
  buildArticleShareUrl,
  clearSearchInputValue,
  filterBlogArticles,
  findBlogArticle,
  getAdjacentArticleSlug,
  readSearchInputValue,
  scrollToBlogReader
} from "~/shared/blog-data"
import { copyTextReliable } from "~/shared/clipboard"

const { locale } = useI18n()
const isAr = locale.value === "ar"

const selectedCategory = ref("all")
const searchQuery = ref("")
const selectedSlug = ref(BLOG_ARTICLES[0].slug)
const copiedLink = ref(false)

const filteredArticles = computed(() => filterBlogArticles(selectedCategory.value, searchQuery.value))
const activeArticle = computed(() => findBlogArticle(selectedSlug.value))

function filterAll() {
  selectedCategory.value = "all"
}

function filterArchitecture() {
  selectedCategory.value = "architecture"
}

function filterPerformance() {
  selectedCategory.value = "performance"
}

function filterI18n() {
  selectedCategory.value = "i18n"
}

function filterSeo() {
  selectedCategory.value = "seo"
}

function onSearchInput() {
  searchQuery.value = readSearchInputValue("blog-search")
}

function resetFilters() {
  selectedCategory.value = "all"
  searchQuery.value = ""
  clearSearchInputValue("blog-search")
}

function selectArticle(slug: string) {
  selectedSlug.value = slug
  copiedLink.value = false
  scrollToBlogReader("blog-reader")
}

function prevArticle() {
  selectedSlug.value = getAdjacentArticleSlug(activeArticle.value.slug, -1)
  copiedLink.value = false
}

function nextArticle() {
  selectedSlug.value = getAdjacentArticleSlug(activeArticle.value.slug, 1)
  copiedLink.value = false
}

async function copyActiveLink() {
  const ok = await copyTextReliable(buildArticleShareUrl(activeArticle.value.slug))
  if (ok) {
    copiedLink.value = true
  }
}
</script>

<template>
  <div class="blog-workspace">
    <!-- Topic Filter Chips + Search Bar -->
    <div class="blog-toolbar">
      <div class="blog-filters" role="group" :aria-label="isAr ? 'تصنيف المقالات' : 'Filter articles by topic'">
        <button
          type="button"
          class="filter-chip"
          :data-active="selectedCategory === 'all' ? 'yes' : 'no'"
          :aria-pressed="selectedCategory === 'all' ? 'true' : 'false'"
          @click="filterAll"
        >
          <span class="en">All Articles</span>
          <span class="ar" lang="ar">جميع المقالات</span>
        </button>
        <button
          type="button"
          class="filter-chip"
          :data-active="selectedCategory === 'architecture' ? 'yes' : 'no'"
          :aria-pressed="selectedCategory === 'architecture' ? 'true' : 'false'"
          @click="filterArchitecture"
        >
          <span class="en">Resumability</span>
          <span class="ar" lang="ar">الاستئناف</span>
        </button>
        <button
          type="button"
          class="filter-chip"
          :data-active="selectedCategory === 'performance' ? 'yes' : 'no'"
          :aria-pressed="selectedCategory === 'performance' ? 'true' : 'false'"
          @click="filterPerformance"
        >
          <span class="en">Performance &amp; Cache</span>
          <span class="ar" lang="ar">الأداء والكاش</span>
        </button>
        <button
          type="button"
          class="filter-chip"
          :data-active="selectedCategory === 'i18n' ? 'yes' : 'no'"
          :aria-pressed="selectedCategory === 'i18n' ? 'true' : 'false'"
          @click="filterI18n"
        >
          <span class="en">Arabic RTL &amp; i18n</span>
          <span class="ar" lang="ar">العربية وRTL</span>
        </button>
        <button
          type="button"
          class="filter-chip"
          :data-active="selectedCategory === 'seo' ? 'yes' : 'no'"
          :aria-pressed="selectedCategory === 'seo' ? 'true' : 'false'"
          @click="filterSeo"
        >
          <span class="en">Technical SEO &amp; GEO</span>
          <span class="ar" lang="ar">السيو وGEO</span>
        </button>
      </div>

      <div class="blog-search-row">
        <label class="sr-only" for="blog-search">
          <span class="en">Search articles</span>
          <span class="ar" lang="ar">ابحث في المقالات</span>
        </label>
        <div class="search-shell">
          <svg class="search-icon" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.7 12.7L17 17" stroke-linecap="round" />
          </svg>
          <input
            id="blog-search"
            type="search"
            class="form-input blog-search-input"
            :placeholder="isAr ? 'ابحث بالعنوان أو التقنية...' : 'Search by topic, caching, RTL, SEO...'"
            @input="onSearchInput"
          />
        </div>
        <span class="blog-count" aria-live="polite">
          <span class="en">{{ filteredArticles.length }} / {{ BLOG_ARTICLES.length }} articles</span>
          <span class="ar" lang="ar">{{ filteredArticles.length }} من {{ BLOG_ARTICLES.length }} مقالات</span>
        </span>
      </div>
    </div>

    <!-- Article Index Grid -->
    <div v-if="filteredArticles.length > 0" class="blog-cards-grid">
      <article
        v-for="post in filteredArticles"
        :key="post.slug"
        :id="post.slug"
        class="card blog-card"
        :data-selected="activeArticle.slug === post.slug ? 'yes' : 'no'"
      >
        <div class="blog-card-meta">
          <span class="case-category">
            <span class="en">{{ post.categoryEn }}</span>
            <span class="ar" lang="ar">{{ post.categoryAr }}</span>
          </span>
          <span class="blog-meta-sep" aria-hidden="true">·</span>
          <time :datetime="post.publishedAt">{{ post.publishedAt }}</time>
          <span class="blog-meta-sep" aria-hidden="true">·</span>
          <span>
            <span class="en">{{ post.readTimeEn }}</span>
            <span class="ar" lang="ar">{{ post.readTimeAr }}</span>
          </span>
        </div>

        <h3 class="blog-card-title">
          <span class="en">{{ post.titleEn }}</span>
          <span class="ar" lang="ar">{{ post.titleAr }}</span>
        </h3>

        <p class="blog-card-excerpt">
          <span class="en">{{ post.summaryEn }}</span>
          <span class="ar" lang="ar">{{ post.summaryAr }}</span>
        </p>

        <div class="blog-card-foot">
          <button
            type="button"
            class="btn btn-quiet blog-read-btn"
            :data-reading="activeArticle.slug === post.slug ? 'yes' : 'no'"
            @click="selectArticle(post.slug)"
          >
            <span class="read-now">
              <span class="en">Reading Now</span>
              <span class="ar" lang="ar">قيد القراءة</span>
            </span>
            <span class="read-idle">
              <span class="en">Read Essay →</span>
              <span class="ar" lang="ar">اقرأ المقال ←</span>
            </span>
          </button>
        </div>
      </article>
    </div>

    <!-- Empty Filter State -->
    <div v-else class="blog-empty card">
      <h3>
        <span class="en">No matching articles found</span>
        <span class="ar" lang="ar">لا توجد مقالات مطابقة للبحث</span>
      </h3>
      <p>
        <span class="en">Try clearing the search query or selecting another engineering topic.</span>
        <span class="ar" lang="ar">جرّب مسح عبارة البحث أو اختيار تصنيف تقني آخر.</span>
      </p>
      <div>
        <button type="button" class="btn btn-primary" @click="resetFilters">
          <span class="en">Show All Articles</span>
          <span class="ar" lang="ar">عرض جميع المقالات</span>
        </button>
      </div>
    </div>

    <!-- Active Essay Reader Panel -->
    <article id="blog-reader" class="blog-reader" aria-live="polite" aria-labelledby="blog-reader-heading">
      <div class="reader-top">
        <div class="reader-badges">
          <span class="pill-badge reader-pill">
            <span class="en">{{ activeArticle.categoryEn }}</span>
            <span class="ar" lang="ar">{{ activeArticle.categoryAr }}</span>
          </span>
          <span class="reader-date">
            <time :datetime="activeArticle.publishedAt">{{ activeArticle.publishedAt }}</time>
            <span aria-hidden="true"> · </span>
            <span class="en">{{ activeArticle.readTimeEn }}</span>
            <span class="ar" lang="ar">{{ activeArticle.readTimeAr }}</span>
          </span>
        </div>

        <div class="reader-controls">
          <button
            type="button"
            class="icon-btn"
            :aria-label="isAr ? 'المقال السابق' : 'Previous article'"
            @click="prevArticle"
          >
            <span class="en">← Prev</span>
            <span class="ar" lang="ar">→ السابق</span>
          </button>
          <button
            type="button"
            class="icon-btn"
            :aria-label="isAr ? 'المقال التالي' : 'Next article'"
            @click="nextArticle"
          >
            <span class="en">Next →</span>
            <span class="ar" lang="ar">التالي ←</span>
          </button>
          <button
            type="button"
            class="icon-btn reader-copy-btn"
            :data-copied="copiedLink ? 'yes' : 'no'"
            @click="copyActiveLink"
          >
            <span class="copy-idle">
              <span class="en">Copy Link</span>
              <span class="ar" lang="ar">نسخ الرابط</span>
            </span>
            <span class="copy-done">
              <span class="en">Copied ✓</span>
              <span class="ar" lang="ar">تم النسخ ✓</span>
            </span>
          </button>
        </div>
      </div>

      <h2 id="blog-reader-heading" class="display-sm reader-title">
        <span class="en">{{ activeArticle.titleEn }}</span>
        <span class="ar" lang="ar">{{ activeArticle.titleAr }}</span>
      </h2>

      <p class="reader-lead">
        <span class="en">{{ activeArticle.summaryEn }}</span>
        <span class="ar" lang="ar">{{ activeArticle.summaryAr }}</span>
      </p>

      <div class="reader-layout">
        <div class="reader-prose">
          <p v-for="(para, idx) in activeArticle.paragraphsEn" :key="'en-' + idx" class="en reader-para">
            {{ para }}
          </p>
          <p v-for="(para, idx) in activeArticle.paragraphsAr" :key="'ar-' + idx" class="ar reader-para" lang="ar">
            {{ para }}
          </p>

          <div class="reader-takeaways">
            <h3>
              <span class="en">Key Engineering Takeaways</span>
              <span class="ar" lang="ar">أبرز النقاط الهندسية</span>
            </h3>
            <ul class="service-bullets en">
              <li v-for="(item, idx) in activeArticle.highlightsEn" :key="'hen-' + idx">{{ item }}</li>
            </ul>
            <ul class="service-bullets ar" lang="ar">
              <li v-for="(item, idx) in activeArticle.highlightsAr" :key="'har-' + idx">{{ item }}</li>
            </ul>
          </div>
        </div>

        <div class="code-preview reader-code" dir="ltr">
          <div class="code-header">
            <span class="file-name">{{ activeArticle.codeLabel }}</span>
            <span class="file-type">Ruxio Field Note</span>
          </div>
          <pre class="code-block"><code>{{ activeArticle.codeSnippet }}</code></pre>
        </div>
      </div>
    </article>
  </div>
</template>
