<script setup>
import { skills } from '~/data/skills'
</script>

<template>
  <section id="skills" class="border-t border-rule px-side py-section">
    <div v-reveal>
      <p class="font-ui text-label uppercase text-meta">Skills</p>
      <h2 class="mt-3 font-serif text-h2">What I work with.</h2>
    </div>

    <!-- Cards: one column on phones, two on tablets, three on laptops -->
    <div class="mt-heading grid items-start gap-gutter md:grid-cols-2 xl:grid-cols-3">
      <!-- v-for makes one card for each group in the list -->
      <div
        v-for="group in skills"
        :key="group.name"
        v-reveal
        class="group rise flex flex-col gap-3.5 rounded-card border border-rule bg-surface transition-[translate,border-color] duration-200 ease-out hover:border-slate p-5 xl:p-7"
      >
        <span class="flex size-12 items-center justify-center rounded-tile transition-[scale] duration-200 ease-out motion-safe:group-hover:scale-110" :class="group.tile">
          <img :src="`/images/icons/${group.lightIcon}.svg`" alt="" width="24" height="24" class="dark:hidden">
          <img :src="`/images/icons/${group.darkIcon}.svg`" alt="" width="24" height="24" class="hidden dark:block">
        </span>

        <h3 class="font-serif text-h3">{{ group.name }}</h3>

        <!-- A second v-for makes one tag for each skill in the group -->
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="item in group.items"
            :key="item"
            class="rounded-pill border border-rule bg-page px-3 py-1.5 text-small text-secondary"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
