<script setup lang="ts">
defineProps<{
  schema: Record<string, unknown> | Array<Record<string, unknown>>
}>()
</script>

<template>
  <script type="application/ld+json">{{ JSON.stringify(schema) }}</script>
</template>
