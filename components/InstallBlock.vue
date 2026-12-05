<script setup lang="ts">
import { ref } from "vue"
import { copyTextReliable } from "~/shared/clipboard"

const copied = ref(false)
const command = "npx create-resuxjs@latest my-app"

async function copyCommand() {
  const ok = await copyTextReliable(command)
  if (ok) {
    copied.value = true
  }
}
</script>

<template>
  <div class="install" dir="ltr">
    <code class="install-cmd"><span class="prompt" aria-hidden="true">$</span> {{ command }}</code>
    <button class="copy-btn" type="button" :data-copied="copied ? 'yes' : 'no'" @click="copyCommand">
      <span class="copy-idle"><span class="en">Copy</span><span class="ar" lang="ar">نسخ</span></span>
      <span class="copy-done" aria-live="polite"><span class="en">Copied ✓</span><span class="ar" lang="ar">تم النسخ ✓</span></span>
    </button>
  </div>
</template>
