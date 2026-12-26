<script setup>
// The links and the current section come from the header. "close" tells the header that a link was tapped.
defineProps({ links: Array, activeSection: String })
defineEmits(['close'])

const { isDark } = useTheme()
</script>

<template>
  <!-- Fills the screen below the header, which is 68px tall -->
  <div class="fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-page text-primary">
    <nav aria-label="Mobile" class="px-side pb-6 pt-4">
      <ul class="flex flex-col gap-1">
        <li v-for="link in links" :key="link.to">
          <a
            :href="link.to"
            class="block rounded-card px-5 py-3 font-serif text-[20px] leading-[1.2] transition-colors duration-200 hover:bg-rule focus-visible:bg-rule focus-visible:-outline-offset-2"
            :class="{ 'bg-rule': link.to === activeSection }"
            :aria-current="link.to === activeSection ? 'location' : undefined"
            @click="$emit('close')"
          >
            {{ link.name }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="flex flex-col gap-5 border-t border-rule px-side pb-8 pt-6">
      <div class="flex items-center justify-between">
        <p>{{ isDark ? 'Light theme' : 'Dark theme' }}</p>
        <ThemeButton />
      </div>

      <a
        href="#contact"
        class="group flex items-center justify-center gap-2 rounded-pill bg-inverse px-6 py-3.5 text-on-inverse hover:bg-accent hover:text-on-accent transition duration-200 motion-safe:active:scale-95"
        @click="$emit('close')"
      >
        Say hello
        <img src="/images/icons/arrow-up-right-light.svg" alt="" width="16" height="16" class="transition duration-200 motion-safe:group-hover:translate-x-[3px] motion-safe:group-hover:-translate-y-[3px] dark:hidden">
        <img src="/images/icons/arrow-up-right.svg" alt="" width="16" height="16" class="hidden transition duration-200 motion-safe:group-hover:translate-x-[3px] motion-safe:group-hover:-translate-y-[3px] dark:block">
      </a>
    </div>
  </div>
</template>
