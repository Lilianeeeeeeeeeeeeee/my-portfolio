<script setup>
// The three buttons. "mailto:" opens the visitor's email app, so it doesn't need a new tab.
const contactLinks = [
  { name: 'Email', link: 'mailto:lhyzljhyn.dooma@carsu.edu.ph', newTab: false },
  { name: 'GitHub', link: 'https://github.com/Lilianeeeeeeeeeeeeee', newTab: true },
  { name: 'Facebook', link: 'https://www.facebook.com/thisntlilies', newTab: true }
]

// The same look for all three fields and their labels
const labelStyle = 'font-ui text-label uppercase text-secondary'
const fieldStyle = 'mt-2 block w-full rounded-input border border-rule bg-page px-4 text-body placeholder:text-meta'
</script>

<template>
  <section id="contact" class="contact overflow-hidden border-t border-rule px-side py-section">
    <div v-reveal class="relative">
      <!-- Circle with a dashed ring, two dots and a sparkle, behind the panel (decoration) -->
      <div
        aria-hidden="true"
        class="absolute -right-[5px] -top-[42px] flex size-[98px] items-center justify-center
               md:-right-[7px] md:-top-[64px] md:size-[148px] xl:-right-[32px] xl:-top-[101px] xl:size-[236px]
               2xl:-right-[49px] 2xl:-top-[144px] 2xl:size-[332px]"
      >
        <div class="size-[76px] rounded-pill bg-accent md:size-[116px] xl:size-[192px] 2xl:size-[260px]" />
        <svg viewBox="0 0 332 332" class="absolute inset-0 size-full overflow-visible">
          <circle cx="166" cy="166" r="165.5" fill="none" stroke-dasharray="5 7" vector-effect="non-scaling-stroke" class="stroke-strong" />
        </svg>
        <span class="absolute left-[9%] top-[21.3%] size-2 -translate-1/2 rounded-pill bg-primary xl:size-3" />
        <span class="absolute left-[88.3%] top-[17.9%] size-2 -translate-1/2 rounded-pill bg-accent xl:size-3" />
        <svg viewBox="0 0 26 26" class="absolute -left-10 top-[6px] size-[18px] fill-primary md:top-[28px] xl:-left-[70px] xl:top-[37px] xl:size-7 2xl:top-[79px]">
          <path d="M13 0C13.867 7.15 18.85 12.133 26 13C18.85 13.867 13.867 18.85 13 26C12.133 18.85 7.15 13.867 0 13C7.15 12.133 12.133 7.15 13 0Z" />
        </svg>
      </div>

      <!-- Panel: text above the form, or side by side on laptops -->
      <div class="relative grid gap-7 rounded-card border border-rule bg-surface p-5 xl:grid-cols-[480fr_526fr] xl:gap-20 xl:p-14 2xl:grid-cols-[560fr_686fr]">
        <div class="flex flex-col items-start gap-4 xl:gap-5">
          <p class="font-ui text-label uppercase text-meta">Contact</p>
          <h2 class="font-serif text-h2">Let's work together.</h2>
          <p class="text-lead text-secondary">
            Have a project, internship or question? Send a message and I’ll reply within a few days.
          </p>
          <a href="mailto:lhyzljhyn.dooma@carsu.edu.ph" class="text-lead text-link underline wrap-anywhere">lhyzljhyn.dooma@carsu.edu.ph</a>

          <ul class="flex flex-wrap gap-2">
            <li v-for="item in contactLinks" :key="item.name">
              <a
                :href="item.link"
                :target="item.newTab ? '_blank' : undefined"
                rel="noopener noreferrer"
                class="flex items-center gap-2 rounded-pill border border-strong px-4 py-2.5 font-ui text-ui hover:bg-inverse hover:text-on-inverse xl:px-[18px]"
              >
                {{ item.name }}
                <span v-if="item.newTab" class="sr-only">(opens in a new tab)</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4">
                  <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        <!-- The form does not send yet. "prevent" stops the page from reloading. -->
        <form class="flex flex-col items-start gap-4 xl:gap-[18px]" @submit.prevent>
          <div class="w-full">
            <label for="name" class="block" :class="labelStyle">Name</label>
            <input id="name" name="name" type="text" autocomplete="name" placeholder="Your name" class="h-13" :class="fieldStyle">
          </div>

          <div class="w-full">
            <label for="email" class="block" :class="labelStyle">Email</label>
            <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" class="h-13" :class="fieldStyle">
          </div>

          <div class="w-full">
            <label for="message" class="block" :class="labelStyle">Message</label>
            <textarea id="message" name="message" placeholder="Tell me about your project" class="h-[150px] resize-none py-3.5" :class="fieldStyle" />
          </div>

          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 rounded-pill bg-inverse px-6 py-3.5 font-ui text-ui text-on-inverse hover:bg-accent hover:text-on-accent xl:w-auto"
          >
            Send message
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4">
              <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* From the page colour, to blue, to black. Two soft ovals: page colour on the left, black at the lower right. */
.contact {
  background:
    radial-gradient(50% 50% at 100% 100%,
      rgb(10 10 10), rgb(10 10 10 / 0.85) 25%, rgb(10 10 10 / 0.5) 50%, rgb(10 10 10 / 0.15) 75%, rgb(10 10 10 / 0)),
    radial-gradient(35% 50% at 0 30%,
      var(--page), rgb(from var(--page) r g b / 0.85) 25%, rgb(from var(--page) r g b / 0.5) 50%, rgb(from var(--page) r g b / 0.15) 75%, rgb(from var(--page) r g b / 0)),
    linear-gradient(var(--page) 12%, var(--color-slate) 60%, var(--color-onyx));
}
</style>
