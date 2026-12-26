<script setup>
import { projects } from '~/data/projects'

const filters = ['All', 'Web', 'Design', 'School']

// The button that is active now. The page starts with "All".
const activeFilter = ref('All')

// The projects to show. Vue makes this list again each time activeFilter changes.
const shownProjects = computed(() => {
  if (activeFilter.value === 'All') return projects
  return projects.filter((project) => project.categories.includes(activeFilter.value))
})
</script>

<template>
  <section id="projects" class="projects relative overflow-hidden border-t border-rule px-side py-section">
    <!-- Circle with a dashed ring and two dots, half outside the right edge (decoration) -->
    <div
      v-reveal
      aria-hidden="true"
      class="pointer-events-none absolute right-0 top-[53.5px] flex size-[110px] translate-x-1/2 items-center justify-center
             md:top-11 md:size-[188px] xl:top-[87px] xl:size-[184px] 2xl:top-[43px] 2xl:size-[328px]"
    >
      <div class="size-[84px] rounded-pill bg-accent md:size-[148px] xl:size-[132px] 2xl:size-[240px]" />
      <!-- The ring and its dots turn together, with the same animation as the ring in Home -->
      <div class="animate-ring motion-reduce:animate-none absolute inset-0">
        <svg viewBox="0 0 328 328" class="absolute inset-0 size-full overflow-visible">
          <circle cx="164" cy="164" r="163.5" fill="none" stroke-dasharray="5 7" vector-effect="non-scaling-stroke" class="stroke-strong" />
        </svg>
        <span class="absolute left-[9%] top-[21.3%] size-2 -translate-1/2 rounded-pill bg-primary xl:size-3" />
        <span class="absolute left-[6.7%] top-3/4 size-2 -translate-1/2 rounded-pill bg-accent xl:size-3" />
      </div>
    </div>

    <!-- Title, with the filter buttons below it, or on the right on laptops -->
    <div v-reveal class="relative flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <p class="font-ui text-label uppercase text-meta">Projects</p>
        <h2 class="mt-3 font-serif text-h2">Selected work.</h2>
      </div>

      <!-- aria-pressed tells screen readers which button is active -->
      <div role="group" aria-label="Filter projects" class="flex flex-wrap items-start gap-2">
        <button
          v-for="filter in filters"
          :key="filter"
          type="button"
          :aria-pressed="filter === activeFilter"
          class="lift rounded-pill border px-3 py-1.5 text-small"
          :class="filter === activeFilter ? 'border-inverse bg-inverse text-on-inverse' : 'border-rule bg-page text-secondary hover:border-strong'"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>
    </div>

    <!-- Cards: one column on phones, two on tablets, three on laptops -->
    <div class="relative mt-heading grid items-start gap-gutter md:grid-cols-2 xl:grid-cols-3">
      <ProjectCard v-for="project in shownProjects" :key="project.title" v-reveal :project="project" />
    </div>
  </section>
</template>

<style scoped>
/* Two soft blue ovals behind the cards: one at the left edge, one at the lower right */
.projects {
  background:
    radial-gradient(40% 25% at 0 45%,
      rgb(83 104 120 / 0.7), rgb(83 104 120 / 0.595) 25%, rgb(83 104 120 / 0.35) 50%, rgb(83 104 120 / 0.105) 75%, rgb(83 104 120 / 0)),
    radial-gradient(60% 32% at 72% 68%,
      rgb(83 104 120), rgb(83 104 120 / 0.85) 25%, rgb(83 104 120 / 0.5) 50%, rgb(83 104 120 / 0.15) 75%, rgb(83 104 120 / 0));
}
</style>
