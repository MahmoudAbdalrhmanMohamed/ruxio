<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n, useLocalePath } from "resuxjs/i18n"
import { copyTextReliable, readContactFormValues, submitContactBrief } from "~/shared/clipboard"
import { CONTACT_EMAIL, GITHUB_PROFILE_URL, LINKEDIN_URL, buildPageSeo } from "~/utils/seo"

interface BriefSummary {
  name: string
  email: string
  company: string
  service: string
  timeline: string
  message: string
}

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = locale.value === "ar"

const seo = buildPageSeo({
  title: isAr
    ? "تواصل مع Ruxio | ابدأ مشروع هندسة الويب"
    : "Contact Ruxio | Start a Web Engineering Project",
  description: isAr
    ? "تواصل مع Ruxio ومحمود عبد الرحمن لمناقشة تسريع المواقع، وتحسين السيو التقني، وبناء مشاريع Resux أو الأنظمة ثنائية اللغة بالعربية والإنجليزية."
    : "Get in touch with Ruxio and Mahmoud Abdelrahman. Discuss web performance optimization, Technical SEO, Resux builds, or bilingual Arabic/English applications.",
  keywords:
    "Contact Ruxio, hire Vue Nuxt developer, Resux development, technical SEO consulting, Arabic English bilingual web engineering",
  path: localePath("/contact"),
  locale: locale.value,
  ogTitle: isAr ? "تواصل مع Ruxio | استوديو هندسة الويب" : "Contact Ruxio | Web Engineering Studio",
  ogDescription: isAr
    ? "تواصل مباشرة عبر البريد الإلكتروني أو LinkedIn أو GitHub لمناقشة مشروعك القادم."
    : "Reach us directly by email, LinkedIn, or GitHub to discuss your website speed, bilingual UX, or Resux project.",
  ogImageAlt: "Contact Ruxio Web Engineering Studio"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)

const submittedBrief = ref<BriefSummary>({
  name: "",
  email: "",
  company: "",
  service: "performance",
  timeline: "1-3-months",
  message: ""
})

const isPrepared = ref(false)
const isForwarded = ref(false)
const isSubmitting = ref(false)
const referenceId = ref("")
const copiedSummary = ref(false)
const errorMessage = ref("")

const mailtoHref = computed(() => {
  const b = submittedBrief.value
  const subject = `[Ruxio Project Inquiry${referenceId.value ? " " + referenceId.value : ""}] ${b.name || "New Project"} (${b.service})`
  const body = [
    referenceId.value ? `Reference: ${referenceId.value}` : "",
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `Company / Organization: ${b.company || "-"}`,
    `Primary Goal: ${b.service}`,
    `Timeline: ${b.timeline}`,
    "",
    "Project Details:",
    b.message
  ]
    .filter(Boolean)
    .join("\n")
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

async function handleSubmit() {
  const fields = readContactFormValues("contact-form")
  if (!fields) return

  const { name, email, company, service, timeline, message } = fields

  if (!name || !email || !message) {
    errorMessage.value = "required_fields"
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorMessage.value = "invalid_email"
    return
  }

  if (message.length < 10) {
    errorMessage.value = "message_too_short"
    return
  }

  errorMessage.value = ""
  isSubmitting.value = true

  try {
    const result = await submitContactBrief(fields)
    if (!result.ok) {
      errorMessage.value = result.code || "submit_failed"
      isSubmitting.value = false
      return
    }

    submittedBrief.value = { name, email, company, service, timeline, message }
    referenceId.value = result.referenceId || ""
    isForwarded.value = Boolean(result.forwarded)
    copiedSummary.value = false
    isPrepared.value = true
  } catch {
    errorMessage.value = "submit_failed"
  } finally {
    isSubmitting.value = false
  }
}

async function copySummary() {
  const b = submittedBrief.value
  const text = [
    referenceId.value ? `Reference: ${referenceId.value}` : "",
    `To: ${CONTACT_EMAIL}`,
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `Company: ${b.company || "-"}`,
    `Goal: ${b.service}`,
    `Timeline: ${b.timeline}`,
    `Details: ${b.message}`
  ]
    .filter(Boolean)
    .join("\n")
  const ok = await copyTextReliable(text)
  if (ok) {
    copiedSummary.value = true
  }
}

function resetForm() {
  isPrepared.value = false
  isForwarded.value = false
  copiedSummary.value = false
  errorMessage.value = ""
}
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
          <li aria-current="page"><span class="en">Contact</span><span class="ar" lang="ar">تواصل معنا</span></li>
        </ol>
      </nav>

      <!-- Contact Hero -->
      <section class="section wrap page-hero">
        <div class="hero-copy">
          <div class="pill-badge">
            <span class="en">Start a Project</span>
            <span class="ar" lang="ar">ابدأ مشروعك</span>
          </div>
          <h1 class="display">
            <span class="en">Let's build something fast and durable together.</span>
            <span class="ar" lang="ar">لنَبنِ موقعاً سريعاً ومتقناً يدوم معك.</span>
          </h1>
          <p class="lede">
            <span class="en">Share what you are building, what slows your current site down, or reach out directly via email or LinkedIn.</span>
            <span class="ar" lang="ar">شاركنا ما تبنيه أو ما يبطّئ موقعك حالياً، أو تواصل معنا مباشرة عبر البريد الإلكتروني أو LinkedIn.</span>
          </p>
        </div>
      </section>

      <!-- Contact Layout: Form + Info -->
      <section class="section wrap" aria-labelledby="inquiry-title">
        <h2 id="inquiry-title" class="sr-only">
          <span class="en">Project Inquiry Form</span>
          <span class="ar" lang="ar">نموذج الاستفسار عن المشاريع</span>
        </h2>

        <div class="contact-grid">
          <!-- Form Card -->
          <div class="contact-form-wrap">
            <div v-if="isPrepared" class="form-success-box" role="status" aria-live="polite">
              <div class="success-icon">✓</div>
              <h3 v-if="isForwarded">
                <span class="en">Project Brief Sent</span>
                <span class="ar" lang="ar">تم إرسال تفاصيل مشروعك بنجاح</span>
              </h3>
              <h3 v-else>
                <span class="en">Project Brief Validated &amp; Ready</span>
                <span class="ar" lang="ar">تم تجهيز تفاصيل مشروعك بنجاح</span>
              </h3>
              <p v-if="referenceId" class="ref-pill" dir="ltr">Ref: {{ referenceId }}</p>
              <p v-if="isForwarded">
                <span class="en">Your inquiry brief has been delivered directly to our studio inbox. Keep this reference ID — we typically reply within 1 business day:</span>
                <span class="ar" lang="ar">تم إرسال تفاصيل مشروعك مباشرة إلى بريد الاستوديو. احتفظ برقم المرجع أدناه — نرد عادةً خلال يوم عمل واحد:</span>
              </p>
              <p v-else>
                <span class="en">Your inquiry brief was validated cleanly for {{ CONTACT_EMAIL }}. Send directly via your email app or copy the formatted brief below:</span>
                <span class="ar" lang="ar">تم التحقق من بيانات مشروعك للإرسال إلى {{ CONTACT_EMAIL }}. يمكنك إرسالها عبر تطبيق البريد أو نسخ النص مباشرة أدناه:</span>
              </p>
              <div class="actions" style="justify-content: center; margin-top: 0.5rem;">
                <a :class="isForwarded ? 'btn btn-quiet' : 'btn btn-primary'" :href="mailtoHref">
                  <span class="en">Open Email Draft →</span>
                  <span class="ar" lang="ar">افتح مسودة البريد ←</span>
                </a>
                <button class="btn btn-quiet" type="button" @click="copySummary">
                  <span v-if="copiedSummary">
                    <span class="en">Copied Brief ✓</span>
                    <span class="ar" lang="ar">تم نسخ التفاصيل ✓</span>
                  </span>
                  <span v-else>
                    <span class="en">Copy Brief Text</span>
                    <span class="ar" lang="ar">نسخ نص التفاصيل</span>
                  </span>
                </button>
                <button class="btn btn-quiet" type="button" @click="resetForm">
                  <span class="en">Edit Form</span>
                  <span class="ar" lang="ar">تعديل البيانات</span>
                </button>
              </div>
            </div>

            <form v-show="!isPrepared" id="contact-form" class="contact-form" novalidate @submit.prevent="handleSubmit">
              <div v-if="errorMessage === 'required_fields'" class="form-error-alert" role="alert">
                <span class="en">Please fill in your name, email, and project details.</span>
                <span class="ar" lang="ar">يرجى كتابة الاسم، والبريد الإلكتروني، وتفاصيل المشروع.</span>
              </div>
              <div v-else-if="errorMessage === 'invalid_email'" class="form-error-alert" role="alert">
                <span class="en">Please enter a valid work email address.</span>
                <span class="ar" lang="ar">يرجى إدخال بريد إلكتروني صحيح.</span>
              </div>
              <div v-else-if="errorMessage === 'message_too_short'" class="form-error-alert" role="alert">
                <span class="en">Please add at least 10 characters describing your goals.</span>
                <span class="ar" lang="ar">يرجى كتابة 10 أحرف على الأقل لوصف أهداف مشروعك.</span>
              </div>
              <div v-else-if="errorMessage" class="form-error-alert" role="alert">
                <span class="en">Unable to submit brief right now. Please email us directly below.</span>
                <span class="ar" lang="ar">تعذر معالجة الطلب حالياً. يمكنك مراسلتنا مباشرة عبر البريد أدناه.</span>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="name">
                    <span class="en">Your Name *</span>
                    <span class="ar" lang="ar">الاسم الكريم *</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    class="form-input"
                    :placeholder="isAr ? 'أحمد محمد' : 'Your full name'"
                  />
                </div>

                <div class="form-group">
                  <label for="email">
                    <span class="en">Work Email *</span>
                    <span class="ar" lang="ar">البريد الإلكتروني *</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    class="form-input"
                    placeholder="name@company.com"
                    dir="ltr"
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="company">
                    <span class="en">Company / Project Name</span>
                    <span class="ar" lang="ar">الشركة أو اسم المشروع</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    class="form-input"
                    :placeholder="isAr ? 'اسم الشركة أو الموقع' : 'Your company or site'"
                  />
                </div>

                <div class="form-group">
                  <label for="service">
                    <span class="en">Primary Goal</span>
                    <span class="ar" lang="ar">الهدف الأساسي</span>
                  </label>
                  <div class="select-shell">
                    <select id="service" name="service" class="form-select">
                      <option value="performance" :selected="submittedBrief.service === 'performance'">{{ isAr ? "تسريع موقعي الحالي" : "Speed Up My Website" }}</option>
                      <option value="resux" :selected="submittedBrief.service === 'resux'">{{ isAr ? "بناء أو تطوير بـ Resux" : "Build or Migrate with Resux" }}</option>
                      <option value="build" :selected="submittedBrief.service === 'build'">{{ isAr ? "تطبيق ويب بـ Vue أو Nuxt" : "Custom Vue or Nuxt Web App" }}</option>
                      <option value="multilingual" :selected="submittedBrief.service === 'multilingual'">{{ isAr ? "موقع ثنائي اللغة (عربي وإنجليزي)" : "Bilingual Arabic & English Site" }}</option>
                      <option value="advisory" :selected="submittedBrief.service === 'advisory'">{{ isAr ? "تدقيق السرعة والسيو التقني" : "Performance & Technical SEO Audit" }}</option>
                    </select>
                    <span class="select-chevron" aria-hidden="true">
                      <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                        <path d="M5.5 7.75L10 12.25l4.5-4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label for="timeline">
                  <span class="en">Expected Timeline</span>
                  <span class="ar" lang="ar">الجدول الزمني المتوقع</span>
                </label>
                <div class="select-shell">
                  <select id="timeline" name="timeline" class="form-select">
                    <option value="immediate" :selected="submittedBrief.timeline === 'immediate'">{{ isAr ? "عاجل (أقل من شهر)" : "Immediate (< 1 month)" }}</option>
                    <option value="1-3-months" :selected="submittedBrief.timeline === '1-3-months'">{{ isAr ? "خلال 1 إلى 3 أشهر" : "1 - 3 months" }}</option>
                    <option value="3-6-months" :selected="submittedBrief.timeline === '3-6-months'">{{ isAr ? "خلال 3 إلى 6 أشهر" : "3 - 6 months" }}</option>
                    <option value="exploring" :selected="submittedBrief.timeline === 'exploring'">{{ isAr ? "استكشاف الخيارات والتخطيط" : "Exploring options" }}</option>
                  </select>
                  <span class="select-chevron" aria-hidden="true">
                    <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                      <path d="M5.5 7.75L10 12.25l4.5-4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>

              <div class="form-group">
                <label for="message">
                  <span class="en">Project Details &amp; Goals *</span>
                  <span class="ar" lang="ar">تفاصيل المشروع والهدف المطلوب *</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  class="form-textarea"
                  :placeholder="isAr ? 'شاركنا رابط موقعك الحالي، وأهدافك، والجدول الزمني...' : 'Share your website URL, main goals, and timeline...'"
                ></textarea>
              </div>

              <button class="btn btn-primary submit-btn" type="submit" :disabled="isSubmitting">
                <span v-if="isSubmitting">
                  <span class="en">Sending Brief...</span>
                  <span class="ar" lang="ar">جارٍ إرسال الرسالة...</span>
                </span>
                <span v-else>
                  <span class="en">Send Project Brief →</span>
                  <span class="ar" lang="ar">إرسال تفاصيل المشروع ←</span>
                </span>
              </button>
            </form>
          </div>

          <!-- Direct Info Sidebar -->
          <aside class="contact-sidebar">
            <div class="sidebar-block">
              <h3>
                <span class="en">Direct Email</span>
                <span class="ar" lang="ar">البريد الإلكتروني المباشر</span>
              </h3>
              <p>
                <span class="en">Prefer direct email? Write to us anytime with your brief or existing website link:</span>
                <span class="ar" lang="ar">تفضل المراسلة المباشرة؟ راسلنا في أي وقت بملخص مشروعك أو رابط موقعك الحالي:</span>
              </p>
              <a class="direct-email" :href="`mailto:${CONTACT_EMAIL}`" dir="ltr">{{ CONTACT_EMAIL }}</a>
            </div>

            <div class="sidebar-block">
              <h3>
                <span class="en">LinkedIn &amp; GitHub</span>
                <span class="ar" lang="ar">روابط LinkedIn وGitHub</span>
              </h3>
              <p>
                <span class="en">LinkedIn is often the fastest channel for project conversations, and all public Resux source code lives on GitHub.</span>
                <span class="ar" lang="ar">يُعد LinkedIn أسرع قناة لبدء المحادثات المهنية، كما تتوفر المشاريع المفتوحة المصدر على GitHub.</span>
              </p>
              <div class="case-links">
                <a :href="LINKEDIN_URL" target="_blank" rel="noopener">LinkedIn →</a>
                <a :href="GITHUB_PROFILE_URL" target="_blank" rel="noopener">GitHub →</a>
              </div>
            </div>

            <div class="sidebar-block">
              <h3>
                <span class="en">Location &amp; Languages</span>
                <span class="ar" lang="ar">المقر واللغات</span>
              </h3>
              <p>
                <span class="en">Based in Cairo, Egypt — collaborating remotely worldwide in fluent Arabic and English.</span>
                <span class="ar" lang="ar">مقرنا في القاهرة، مصر — نعمل عن بُعد مع العملاء حول العالم باللغتين العربية والإنجليزية.</span>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="section wrap" aria-labelledby="faq-title">
        <header class="section-head">
          <h2 id="faq-title" class="display-sm">
            <span class="en">Frequently Asked Questions</span>
            <span class="ar" lang="ar">الأسئلة الشائعة</span>
          </h2>
        </header>

        <div class="faq-grid">
          <article class="card">
            <h3><span class="en">How does an engagement start?</span><span class="ar" lang="ar">كيف يبدأ العمل معنا؟</span></h3>
            <p><span class="en">Share your website link or scope via email or LinkedIn. We review your current setup and respond within 1 business day with clear recommendations, milestones, and pricing.</span><span class="ar" lang="ar">أرسل رابط موقعك أو وصف المشروع عبر البريد أو LinkedIn. نراجع وضع موقعك ونرد خلال يوم عمل بمقترح واضح ومراحل وتكلفة محددة.</span></p>
          </article>

          <article class="card">
            <h3><span class="en">Can you work with our existing engineering team?</span><span class="ar" lang="ar">هل يمكن التعاون مع فريقنا البرمجي الحالي؟</span></h3>
            <p><span class="en">Yes. We regularly collaborate with engineering teams to speed up Core Web Vitals, build technical SEO structures, or implement Resux and Vue/Nuxt architectures.</span><span class="ar" lang="ar">نعم. نعمل مباشرة مع الفرق البرمجية لتحسين مؤشرات الأداء، وهندسة السيو التقني، وبناء واجهات Resux أو Vue وNuxt.</span></p>
          </article>

          <article class="card">
            <h3><span class="en">What is your typical turnaround time?</span><span class="ar" lang="ar">كم يستغرق تنفيذ المشروع عادةً؟</span></h3>
            <p><span class="en">Performance and SEO audits typically take 3 to 5 business days. Full custom bilingual websites and Resux builds take 2 to 6 weeks depending on scope.</span><span class="ar" lang="ar">تستغرق مراجعات السرعة والسيو عادة من 3 إلى 5 أيام عمل، بينما تستغرق المواقع الكاملة من أسبوعين إلى 6 أسابيع حسب النطاق.</span></p>
          </article>

          <article class="card">
            <h3><span class="en">Can I inspect your live work and GitHub repositories first?</span><span class="ar" lang="ar">هل يمكنني معاينة أعمالكم الحية وكود GitHub أولاً؟</span></h3>
            <p><span class="en">Yes. Every project showcased on our Work page links directly to its live production deployment on Vercel or GitHub Pages alongside its public GitHub repo.</span><span class="ar" lang="ar">بالتأكيد. كل مشروع معروض في صفحة الأعمال يرتبط مباشرة بالموقع الحي المنشور وبمستودع GitHub العام.</span></p>
          </article>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
