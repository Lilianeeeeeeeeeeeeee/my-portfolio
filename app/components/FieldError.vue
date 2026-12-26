<script setup>
// The red message under a form field. It only shows when there is a message.
defineProps({ message: String })
</script>

<template>
  <p v-if="message" class="mt-2 flex items-center gap-1.5 text-small text-error">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" aria-hidden="true" class="size-4 shrink-0">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 5V8.333M8 10.667V10.8" />
    </svg>
    {{ message }}
  </p>
</template>
