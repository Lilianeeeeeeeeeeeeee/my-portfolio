<script setup>
// The three small cards
const facts = [
  { label: 'Student', text: 'BS Information Technology' },
  { label: 'Design to Code', text: 'UI/UX & Frontend' },
  { label: 'Internships & Collabs', text: 'Open to Work' }
]
</script>

<template>
  <!--
    Phone and tablet: everything is stacked, with a ring at the right edge.
    Laptop and desktop (xl): the title and curved line are on the left, the text is on the right.
  -->
  <section id="about" class="relative overflow-hidden border-t border-rule px-side py-section">
    <!-- Dashed ring with two dots and a sparkle (decoration, phone and tablet only) -->
    <div v-reveal aria-hidden="true" class="absolute -right-[42px] top-[62.5px] size-[92px] md:-right-[58px] md:top-[52px] md:size-[156px] xl:hidden">
      <svg viewBox="0 0 156 156" class="size-full overflow-visible">
        <circle cx="78" cy="78" r="77.5" fill="none" stroke-dasharray="5 7" vector-effect="non-scaling-stroke" class="stroke-strong" />
      </svg>
      <span class="absolute left-[3%] top-[33%] size-2 -translate-1/2 rounded-pill bg-primary" />
      <span class="absolute left-[21.3%] top-[91%] size-2 -translate-1/2 rounded-pill bg-accent" />
      <img src="/images/icons/sparkle.svg" alt="" width="26" height="26" class="absolute left-1.5 top-1/2 size-[18px] -translate-y-1/2 md:left-[26px] md:size-6 dark:hidden">
      <img src="/images/icons/sparkle-light.svg" alt="" width="26" height="26" class="absolute left-1.5 top-1/2 hidden size-[18px] -translate-y-1/2 md:left-[26px] md:size-6 dark:block">
    </div>

    <div v-reveal class="grid gap-10 xl:grid-cols-[40.4%_1fr] xl:gap-24">
      <div class="flex flex-col gap-10 xl:gap-0">
        <p class="font-ui text-label uppercase text-meta">About</p>
        <h2 class="font-serif text-h2 xl:mt-3">A little about me.</h2>

        <!--
          Curved line from the title to the text (decoration, laptop and desktop only).
          It is a box with only a left and bottom border, and one round corner.
          "grow" makes it as tall as the space left beside the text.
        -->
        <div
          aria-hidden="true"
          class="relative -mr-[22px] mb-3.5 ml-2 mt-[22px] hidden grow rounded-bl-[70px] border-b border-l border-meta xl:block 2xl:-mr-2 2xl:mt-7"
        >
          <span class="absolute left-0 top-0 size-2.5 -translate-1/2 rounded-pill bg-primary" />
          <img src="/images/icons/sparkle.svg" alt="" width="26" height="26" class="absolute -bottom-3 left-full ml-2 size-6 max-w-none dark:hidden">
          <img src="/images/icons/sparkle-light.svg" alt="" width="26" height="26" class="absolute -bottom-3 left-full ml-2 hidden size-6 max-w-none dark:block">
        </div>
      </div>

      <!-- On desktop, 6px of extra width keeps the line breaks the same as my Figma -->
      <div class="flex max-w-[688px] flex-col gap-10 text-lead text-secondary xl:max-w-none xl:gap-5 2xl:-mr-1.5">
        <p>
          Hello, I am Lhyzl Jhyn T. Dooma, a BSIT-III student currently studying at Caraga State University. I am passionate about UI/UX design, web development, and continuous learning.
        </p>
        <p>
          I enjoy exploring new tools, solving problems, and turning rough ideas into interfaces people can easily understand and use. I’m always eager to learn, grow, and turn ideas into meaningful projects.
        </p>
      </div>
    </div>

    <!-- Cards: one column on phones, two on tablets, three on laptops -->
    <dl class="mt-heading grid items-start gap-gutter md:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="fact in facts"
        :key="fact.label"
        v-reveal
        class="rise flex flex-col gap-3.5 rounded-card border border-rule bg-surface transition-[translate,border-color] duration-200 ease-out hover:border-slate p-5 xl:p-6"
      >
        <dt class="font-ui text-label uppercase text-meta">{{ fact.label }}</dt>
        <dd class="font-serif text-h3">{{ fact.text }}</dd>
      </div>
    </dl>
  </section>
</template>
