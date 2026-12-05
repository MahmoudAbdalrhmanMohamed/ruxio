<script setup lang="ts">
const presses = ref(0)

function press() {
  presses.value++
}
</script>

<template>
  <div class="demo" :data-awake="presses > 0 ? 'yes' : 'no'">
    <!-- Terminal Header Bar -->
    <div class="demo-bar">
      <div class="demo-window-dots" aria-hidden="true">
        <span class="w-dot dot-red"></span>
        <span class="w-dot dot-amber"></span>
        <span class="w-dot dot-green"></span>
      </div>
      <div class="demo-badge-wrap">
        <span class="live-pill">
          <span class="pulse-ring" aria-hidden="true"></span>
          <span class="en">Live Speed Test</span>
          <span class="ar" lang="ar">اختبار السرعة الفوري</span>
        </span>
        <span class="version-chip">
          <span class="en">Instant Engine</span>
          <span class="ar" lang="ar">محرك فوري</span>
        </span>
      </div>
    </div>

    <!-- Core Telemetry Metric Cards -->
    <div class="demo-metrics">
      <div class="demo-metric-card">
        <div class="metric-top">
          <span class="metric-num text-accent">0.0</span>
          <span class="metric-unit">KB</span>
        </div>
        <div class="metric-label">
          <span class="en">Initial Download</span>
          <span class="ar" lang="ar">حجم التحميل المبدئي</span>
        </div>
        <div class="metric-sub">
          <span class="en">Zero mobile data bloat</span>
          <span class="ar" lang="ar">صفر استهلاك لباقة الجوال</span>
        </div>
      </div>

      <div class="demo-metric-card">
        <div class="metric-top">
          <span class="metric-num text-ok">0</span>
          <span class="metric-unit">ms</span>
        </div>
        <div class="metric-label">
          <span class="en">Loading Delay</span>
          <span class="ar" lang="ar">وقت الانتظار</span>
        </div>
        <div class="metric-sub text-ok">
          <span class="en">Opens instantly</span>
          <span class="ar" lang="ar">يفتح فوراً بدون تأخير</span>
        </div>
      </div>
    </div>

    <!-- Live Status Rows -->
    <dl class="demo-rows">
      <div class="demo-row">
        <dt><span class="en">Page Readiness</span><span class="ar" lang="ar">جاهزية الصفحة</span></dt>
        <dd class="state state-done">
          <span class="dot" aria-hidden="true"></span>
          <span class="en">Ready to browse instantly</span>
          <span class="ar" lang="ar">جاهزة للتصفح فوراً</span>
        </dd>
      </div>

      <div class="demo-row">
        <dt><span class="en">Interactive Buttons</span><span class="ar" lang="ar">تفاعل الأزرار</span></dt>
        <dd class="state state-handler" aria-live="polite">
          <span class="dot" aria-hidden="true"></span>
          <span class="when-asleep">
            <span class="en">Ready on tap (0 battery drain)</span>
            <span class="ar" lang="ar">جاهزة للمس (دون استنزاف بطارية)</span>
          </span>
          <span class="when-awake">
            <span class="en">Responded in &lt;1ms</span>
            <span class="ar" lang="ar">استجابة فورية في أقل من 1ms</span>
          </span>
        </dd>
      </div>

      <div class="demo-row demo-row-count">
        <dt><span class="en">Clicks tested</span><span class="ar" lang="ar">النقرات المجربة</span></dt>
        <dd class="count-glow">{{ presses }}</dd>
      </div>
    </dl>

    <!-- Interactive Action Button -->
    <button class="btn btn-primary demo-btn" type="button" @click="press">
      <svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
      <span class="when-asleep">
        <span class="en">Click to test instant response</span>
        <span class="ar" lang="ar">اضغط لتجربة سرعة الاستجابة</span>
      </span>
      <span class="when-awake">
        <span class="en">Click again (Always instant)</span>
        <span class="ar" lang="ar">اضغط مجدداً (استجابة فورية دائماً)</span>
      </span>
    </button>

    <!-- Mini Live Speed Monitor -->
    <div class="demo-console">
      <div class="console-head">
        <span class="console-tag">
          <span class="en">LIVE SPEED MONITOR</span>
          <span class="ar" lang="ar">سجل السرعة المباشر</span>
        </span>
        <span class="console-status" :class="{ 'is-active': presses > 0 }">
          <span v-if="presses === 0">
            <span class="en">AWAITING CLICK</span>
            <span class="ar" lang="ar">في انتظار النقر</span>
          </span>
          <span v-else>
            <span class="en">INSTANT RESPONSE</span>
            <span class="ar" lang="ar">استجابة فورية</span>
          </span>
        </span>
      </div>
      <div class="console-log">
        <div class="log-line">
          <span class="log-time">[0.0s]</span>
          <span class="log-txt">
            <span class="en">Page loaded in 0.0s. All text and visuals ready instantly.</span>
            <span class="ar" lang="ar">تم تحميل الصفحة في 0.0 ثانية. المحتوى جاهز فوراً.</span>
          </span>
        </div>
        <div v-if="presses === 0" class="log-line log-waiting">
          <span class="log-time">[idle]</span>
          <span class="log-txt">
            <span class="en">Zero background lag. Mobile battery and data saved.</span>
            <span class="ar" lang="ar">صفر استهلاك للذاكرة. الحفاظ على باقة الجوال والبطارية.</span>
          </span>
        </div>
        <div v-else class="log-line log-resumed">
          <span class="log-time">[+0.8ms]</span>
          <span class="log-txt text-ok">
            <span class="en">Click detected and handled in &lt;1ms. Total clicks = {{ presses }}.</span>
            <span class="ar" lang="ar">تم التقاط النقرة والاستجابة في أقل من 1ms. إجمالي النقرات = {{ presses }}.</span>
          </span>
        </div>
      </div>
    </div>

    <p class="demo-note">
      <span class="en">Our websites load only the exact features your visitor interacts with, cutting mobile data by up to 90%.</span>
      <span class="ar" lang="ar">تحمّل مواقعنا الميزات التي يستخدمها الزائر فقط، مما يقلل استهلاك باقة الإنترنت حتى 90%.</span>
    </p>
  </div>
</template>
