<script setup lang="ts">
import { ref } from "vue"
import { useI18n } from "resuxjs/i18n"

const { locale } = useI18n()
const isAr = locale.value === "ar"
const stage = ref("ssr")
const tapCount = ref(0)

function showSsr() {
  stage.value = "ssr"
}

function showIdle() {
  stage.value = "idle"
}

function showTap() {
  stage.value = "tap"
}

function runTap() {
  stage.value = "tap"
  tapCount.value++
}
</script>

<template>
  <aside
    class="resux-inspector"
    :data-stage="stage"
    :data-tapped="tapCount > 0 ? 'yes' : 'no'"
    aria-labelledby="resux-inspector-title"
  >
    <!-- Architectural Inspector Header -->
    <div class="inspector-top">
      <div id="resux-inspector-title" class="inspector-title">
        <svg class="inspector-glyph" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M6.5 5.5L2.5 10l4 4.5M13.5 5.5L17.5 10l-4 4.5M11 4l-2 12" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="en">Resumability Pipeline</span>
        <span class="ar" lang="ar">مسار الاستئناف البرمجي</span>
      </div>
      <span class="inspector-badge">
        <span class="en">3 Execution Phases</span>
        <span class="ar" lang="ar">٣ مراحل للتنفيذ</span>
      </span>
    </div>

    <!-- Stage Switcher Tabs -->
    <div class="inspector-tabs" role="tablist" :aria-label="isAr ? 'مراحل تنفيذ Resux' : 'Resux pipeline stages'">
      <button
        type="button"
        role="tab"
        class="inspector-tab"
        data-tab="ssr"
        :aria-selected="stage === 'ssr' ? 'true' : 'false'"
        @click="showSsr"
      >
        <span class="tab-idx" dir="ltr">01</span>
        <span class="en">Server HTML</span>
        <span class="ar" lang="ar">HTML الخادم</span>
      </button>

      <button
        type="button"
        role="tab"
        class="inspector-tab"
        data-tab="idle"
        :aria-selected="stage === 'idle' ? 'true' : 'false'"
        @click="showIdle"
      >
        <span class="tab-idx" dir="ltr">02</span>
        <span class="en">Idle Listener</span>
        <span class="ar" lang="ar">خمول المتصفح</span>
      </button>

      <button
        type="button"
        role="tab"
        class="inspector-tab"
        data-tab="tap"
        :aria-selected="stage === 'tap' ? 'true' : 'false'"
        @click="showTap"
      >
        <span class="tab-idx" dir="ltr">03</span>
        <span class="en">On User Tap</span>
        <span class="ar" lang="ar">عند النقر</span>
      </button>
    </div>

    <!-- Stage 01 Artifact -->
    <div class="inspector-panel" data-panel="ssr">
      <div class="artifact-meta" dir="ltr">
        <span class="artifact-path">GET / · text/html</span>
        <span class="artifact-state state-ok">Nitro + H3 · Ready</span>
      </div>
      <pre class="inspector-code" dir="ltr"><code>&lt;button data-rx-on-click="s0:m0:increment"&gt;
  Count: &lt;span data-rx-text="s0:b0"&gt;{{ tapCount }}&lt;/span&gt;
&lt;/button&gt;
&lt;script id="__rx_payload"&gt;
{ "s0": { "count": {{ tapCount }} },
  "m0": "handlers/m0.mjs" }
&lt;/script&gt;</code></pre>
      <p class="inspector-caption">
        <span class="en">Finished semantic HTML and serialized component boundaries arrive together in one server pass.</span>
        <span class="ar" lang="ar">تصل صفحة HTML المكتملة مع حدود الحالة التسلسلية في استجابة خادم واحدة.</span>
      </p>
    </div>

    <!-- Stage 02 Artifact -->
    <div class="inspector-panel" data-panel="idle">
      <div class="artifact-meta" dir="ltr">
        <span class="artifact-path">Main Thread · Browser Idle</span>
        <span class="artifact-state state-ok">0 Component Re-runs</span>
      </div>
      <pre class="inspector-code" dir="ltr"><code>// Root event delegator (~1.8 KB gzipped)
document.addEventListener("click", __rxDelegate, true);

// Handlers fetched: 0
// Hydration tree walk: Skipped (0 ms blocked)</code></pre>
      <p class="inspector-caption">
        <span class="en">No component scripts download or re-execute after first paint while the visitor scrolls or reads.</span>
        <span class="ar" lang="ar">لا يتم تنزيل أو إعادة تشغيل ملفات المكوّنات بعد الرسم الأول أثناء قراءة الزائر للصفحة.</span>
      </p>
    </div>

    <!-- Stage 03 Artifact -->
    <div class="inspector-panel" data-panel="tap">
      <div class="artifact-meta" dir="ltr">
        <span class="artifact-path">handlers/m0.mjs</span>
        <span class="artifact-state state-active">Loaded On Tap</span>
      </div>
      <pre class="inspector-code" dir="ltr"><code>// Fetched lazily when button is clicked:
// - Restored scope s0 from __rx_payload
// - Executed increment() =&gt; count = {{ tapCount }}
// - Patched [data-rx-text="s0:b0"] directly in DOM</code></pre>
      <p class="inspector-caption">
        <span class="en">Only the clicked button's chunk loads and patches its exact text node — sibling DOM remains untouched.</span>
        <span class="ar" lang="ar">يُحمّل فقط جزء المعالج الخاص بالزر المنقور ويُحدّث العقدة النصية بدقة دون المساس ببقية الصفحة.</span>
      </p>
    </div>

    <!-- Live Simulated Interactive Node -->
    <div class="inspector-live">
      <div class="live-node-readout">
        <span class="live-node-label">
          <span class="en">Live DOM boundary</span>
          <span class="ar" lang="ar">الحد التفاعلي</span>
        </span>
        <code class="live-node-val" dir="ltr">s0:b0 = {{ tapCount }}</code>
      </div>
      <button type="button" class="btn btn-primary inspector-tap-btn" @click="runTap">
        <span class="tap-idle">
          <span class="en">Test Tap Resume</span>
          <span class="ar" lang="ar">جرّب استئناف النقر</span>
        </span>
        <span class="tap-active">
          <span class="en">Tap Again ({{ tapCount }})</span>
          <span class="ar" lang="ar">انقر مجدداً ({{ tapCount }})</span>
        </span>
      </button>
    </div>
  </aside>
</template>
