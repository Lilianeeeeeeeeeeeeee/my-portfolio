<script setup>
const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <!-- Moon in light mode, sun in dark mode -->
  <button
    type="button"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="flex size-[2.75em] shrink-0 items-center justify-center rounded-pill border border-rule bg-surface transition duration-200 motion-safe:active:scale-95"
    @click="toggleTheme"
  >
    <img src="/images/icons/moon.svg" alt="" width="20" height="20" class="size-[1.25em] dark:hidden">
    <img src="/images/icons/sun.svg" alt="" width="20" height="20" class="hidden size-[1.25em] dark:block">
  </button>
</template>
