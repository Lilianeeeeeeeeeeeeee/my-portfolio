<template>
  <!-- class="dark" keeps the footer dark, even in light mode -->
  <footer
    class="dark flex flex-col items-start gap-[10px] border-t border-rule bg-page px-side py-8 text-primary
           xl:flex-row xl:items-center xl:justify-between"
  >
    <p class="font-serif text-h3">Lhyzl Jhyn Dooma</p>

    <p class="text-small text-meta">
      © 2026 Lhyzl Jhyn T. Dooma · Designed in Figma, built with Nuxt and Tailwind CSS
    </p>

    <!-- The extra padding makes the link easier to tap. The negative margin keeps the layout the same. -->
    <a href="#home" class="-my-3.5 py-3.5 font-ui text-ui hover:underline">Back to top</a>
  </footer>
</template>
