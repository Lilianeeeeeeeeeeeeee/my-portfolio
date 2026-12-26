<script setup>
import { certifications } from '~/data/certifications'
</script>

<template>
  <section id="certifications" class="certifications px-side py-section">
    <div v-reveal>
      <p class="font-ui text-label uppercase text-meta">Certifications</p>
      <h2 class="mt-3 font-serif text-h2">Courses and credentials.</h2>
    </div>

    <!-- Cards: one column on phones, two on tablets, three on laptops -->
    <div class="mt-heading grid items-start gap-gutter md:grid-cols-2 xl:grid-cols-3">
      <CertificationCard
        v-for="certification in certifications"
        :key="certification.title"
        v-reveal
        :certification="certification"
      />
    </div>
  </section>
</template>

<style scoped>
/*
  Two soft blue ovals behind the cards: one at the lower left, one on the right.
  The first layer fades to the page colour at the bottom, so there is no edge where Skills starts.
*/
.certifications {
  background:
    linear-gradient(rgb(from var(--page) r g b / 0) 75%, rgb(from var(--page) r g b / 0.15) 82%, rgb(from var(--page) r g b / 0.5) 88%, rgb(from var(--page) r g b / 0.85) 94%, var(--page)),
    radial-gradient(45% 30% at 5% 82%,
      rgb(83 104 120 / 0.7), rgb(83 104 120 / 0.595) 25%, rgb(83 104 120 / 0.35) 50%, rgb(83 104 120 / 0.105) 75%, rgb(83 104 120 / 0)),
    radial-gradient(60% 40% at 80% 60%,
      rgb(83 104 120), rgb(83 104 120 / 0.85) 25%, rgb(83 104 120 / 0.5) 50%, rgb(83 104 120 / 0.15) 75%, rgb(83 104 120 / 0));
}
</style>
