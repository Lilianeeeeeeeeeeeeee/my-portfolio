<script setup>
// The menu links. Each one goes to a section on the page.
const links = [
  { name: 'Home', to: '#home' },
  { name: 'About', to: '#about' },
  { name: 'Projects', to: '#projects' },
  { name: 'Certifications', to: '#certifications' },
  { name: 'Skills', to: '#skills' },
  { name: 'Contact', to: '#contact' }
]

// The section the visitor is in, to highlight its link
const activeSection = useActiveSection(links)

// The mobile menu starts closed
const isOpen = ref(false)
const menuButton = ref(null)

// Open or close the menu. The page behind it can't scroll while it is open.
function setMenu(open) {
  isOpen.value = open
  document.documentElement.classList.toggle('overflow-hidden', open)
}

// Close the menu when the keyboard focus moves on to the page behind it
function closeIfFocusLeaves(event) {
  const next = event.relatedTarget
  if (isOpen.value && next && !event.currentTarget.contains(next)) setMenu(false)
}

onMounted(() => {
  // Escape closes the menu and goes back to the menu button
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen.value) {
      setMenu(false)
      menuButton.value.focus()
    }
  })

  // Close the menu if the window grows to laptop size (75rem = 1200px)
  matchMedia('(min-width: 75rem)').addEventListener('change', () => setMenu(false))
})
</script>

<template>
  <!--
    The header stays at the top while the page scrolls. Its solid black background
    looks the same as the top of Home, and keeps the text easy to read further down.
    On laptops its text grows with the screen, like Home. Sizes in "em"
    follow the text size, so the whole header grows with it.
    "motion-safe" means: only move for visitors who did not ask for reduced motion.
  -->
  <header
    class="motion-safe:animate-header fixed inset-x-0 top-0 z-10 flex items-center justify-between px-side py-3 font-ui text-ui
           xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-[calc(50%-45em)] xl:py-[1em] xl:text-stage"
    :class="isOpen ? 'bg-page' : 'bg-onyx'"
    @focusout="closeIfFocusLeaves"
  >
    <!-- My logo, the same as the favicon. Screen readers read my name instead of the letters. -->
    <a
      href="#home"
      class="press flex size-11 items-center justify-center justify-self-start rounded-[20%] bg-[#536878] font-serif text-[28px] leading-none text-[#E5E4E2] xl:size-[1.6em] xl:text-[1.875em]"
      :class="{ 'focus-visible:outline-alabaster': !isOpen }"
      @click="setMenu(false)"
    >
      <span aria-hidden="true">LJ</span>
      <span class="sr-only">Lhyzl Jhyn Dooma</span>
    </a>

    <!-- Menu for laptop and desktop -->
    <nav aria-label="Main" class="hidden xl:block">
      <ul class="flex gap-[0.25em] rounded-pill border border-rule bg-surface p-[0.3125em]">
        <li v-for="link in links" :key="link.to">
          <a
            :href="link.to"
            class="block rounded-pill px-[1.25em] py-[0.75em] leading-none transition-colors duration-200 hover:bg-rule hover:text-primary active:bg-rule active:text-primary focus-visible:bg-rule focus-visible:text-primary"
            :class="link.to === activeSection ? 'bg-rule text-primary' : 'text-secondary'"
            :aria-current="link.to === activeSection ? 'location' : undefined"
          >
            {{ link.name }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="hidden items-center gap-[0.75em] justify-self-end xl:flex">
      <ThemeButton class="focus-visible:outline-alabaster" />

      <a
        href="#contact"
        class="group lift flex items-center gap-[0.5em] whitespace-nowrap rounded-pill bg-alabaster px-[1.375em] py-[0.875em] leading-none text-onyx hover:bg-accent hover:text-on-accent focus-visible:outline-alabaster"
      >
        Say hello
        <img src="/images/icons/arrow-up-right.svg" alt="" width="16" height="16" class="size-[1em] arrow">
      </a>
    </div>

    <!-- Menu button for phone and tablet -->
    <button
      ref="menuButton"
      type="button"
      aria-label="Menu"
      aria-controls="mobile-menu"
      :aria-expanded="isOpen"
      class="lift flex size-11 items-center justify-center rounded-pill xl:hidden"
      :class="isOpen ? 'bg-inverse' : 'bg-alabaster focus-visible:outline-alabaster'"
      @click="setMenu(!isOpen)"
    >
      <template v-if="isOpen">
        <img src="/images/icons/close-light.svg" alt="" width="20" height="20" class="dark:hidden">
        <img src="/images/icons/close.svg" alt="" width="20" height="20" class="hidden dark:block">
      </template>
      <img v-else src="/images/icons/menu.svg" alt="" width="20" height="20">
    </button>

    <MobileMenu id="mobile-menu" :links="links" :active-section="activeSection" class="xl:hidden" :class="{ hidden: !isOpen }" @close="setMenu(false)" />
  </header>
</template>
