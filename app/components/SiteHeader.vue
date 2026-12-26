<script setup>
const { isDark, toggleTheme } = useTheme()

// The menu links. Each one goes to a section on the page.
const links = [
  { name: 'Home', to: '#home' },
  { name: 'About', to: '#about' },
  { name: 'Projects', to: '#projects' },
  { name: 'Certifications', to: '#certifications' },
  { name: 'Skills', to: '#skills' },
  { name: 'Contact', to: '#contact' }
]
</script>

<template>
  <!--
    The header sits on top of the dark part of Home.
    Laptop text is 12px and desktop text is 16px. Sizes in "em" follow
    the text size, so the whole header grows with it.
  -->
  <header
    class="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-side py-3 font-ui text-ui
           xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-[12.5%] xl:py-[1em] xl:text-[12px] 2xl:text-[16px]"
  >
    <a
      href="#home"
      class="justify-self-start whitespace-nowrap font-serif text-[22px] leading-[1.2] text-alabaster focus-visible:outline-alabaster xl:text-[1.875em]"
    >
      Lhyzl Jhyn Dooma
    </a>

    <!-- Menu for laptop and desktop -->
    <nav aria-label="Main" class="hidden xl:block">
      <ul class="flex gap-[0.25em] rounded-pill border border-rule bg-surface p-[0.3125em]">
        <li v-for="link in links" :key="link.to">
          <!-- Home is highlighted, because the header is only seen on Home -->
          <a
            :href="link.to"
            class="block rounded-pill px-[1.25em] py-[0.75em] leading-none hover:text-primary"
            :class="link.to === '#home' ? 'bg-rule text-primary' : 'text-secondary'"
          >
            {{ link.name }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="hidden items-center gap-[0.75em] justify-self-end xl:flex">
      <!-- Theme button: moon in light mode, sun in dark mode -->
      <button
        type="button"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        class="flex size-[2.75em] items-center justify-center rounded-pill border border-rule bg-surface focus-visible:outline-alabaster"
        @click="toggleTheme"
      >
        <img src="/images/icons/moon.svg" alt="" width="20" height="20" class="size-[1.25em] dark:hidden">
        <img src="/images/icons/sun.svg" alt="" width="20" height="20" class="hidden size-[1.25em] dark:block">
      </button>

      <a
        href="#contact"
        class="flex items-center gap-[0.5em] whitespace-nowrap rounded-pill bg-alabaster px-[1.375em] py-[0.875em] leading-none text-onyx hover:bg-accent hover:text-on-accent focus-visible:outline-alabaster"
      >
        Say hello
        <img src="/images/icons/arrow-up-right.svg" alt="" width="16" height="16" class="size-[1em]">
      </a>
    </div>

    <!-- Menu button for phone and tablet. It will work in a later step. -->
    <button
      type="button"
      aria-label="Open menu"
      class="flex size-11 items-center justify-center rounded-pill bg-alabaster focus-visible:outline-alabaster xl:hidden"
    >
      <img src="/images/icons/menu.svg" alt="" width="20" height="20">
    </button>
  </header>
</template>
