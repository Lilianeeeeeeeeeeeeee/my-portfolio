<script setup>
// The three small cards. On laptops, "place" sets where each one floats.
const chips = [
  {
    name: 'Projects',
    text: 'See selected work',
    to: '#projects',
    lightIcon: 'grid-light',
    darkIcon: 'grid',
    tile: 'bg-accent',
    place: 'xl:left-[34.2em] xl:top-[43.5em] xl:-rotate-4'
  },
  {
    name: 'Skills',
    text: 'Design and front-end',
    to: '#skills',
    lightIcon: 'sliders',
    darkIcon: 'sliders-light',
    tile: 'bg-rule',
    place: 'xl:left-[69.95em] xl:top-[48.05em] xl:rotate-4'
  },
  {
    name: 'Contact',
    text: 'Let’s talk',
    to: '#contact',
    lightIcon: 'mail-light',
    darkIcon: 'mail',
    tile: 'bg-inverse',
    place: 'xl:left-[43.15em] xl:top-[59.35em] xl:rotate-2'
  }
]

// Each letter of the round badge is turned a little more than the one before it
const badgeLetters = [...'UI/UX DESIGN · BUTUAN CITY · BSIT III · FOR PEOPLE · ']
const letterAngle = 360 / badgeLetters.length
</script>

<template>
  <!--
    Phone and tablet: the text, photo and cards are stacked.
    Laptop and desktop (xl): everything has a fixed place on a stage.
    The stage is measured in "em", so it all grows with the screen.
    It fades in once when the page loads. The background is there right away.
    "v-reveal" fades the text, photo and cards in again when the visitor scrolls back to them.
  -->
  <section id="home" class="home relative overflow-hidden">
    <div class="motion-safe:animate-home relative pt-[68px] xl:left-1/2 xl:h-[67.5em] xl:w-[120em] xl:-translate-x-1/2 xl:pt-0 xl:text-stage">
      <!-- Heading, welcome text and button -->
      <div v-reveal class="flex flex-col items-center px-side pb-6 pt-8 text-center text-alabaster xl:absolute xl:inset-x-0 xl:top-[5.5em] xl:p-0">
        <h1 class="font-serif text-hero xl:text-[7em]">
          <span class="block">Hi, I’m Lhyzl Jhyn T. Dooma.</span>
          <span class="mt-4 block italic xl:-mt-[0.036em]">I design screens people use.</span>
        </h1>
        <p class="mt-4 text-lead xl:mt-[1.27em] xl:w-[30.9em] xl:text-[1.375em]">
          Thanks for stopping by! Get to know me better and feel free to look around and see the projects, designs, and ideas I’ve been working on.
        </p>
        <a
          href="#projects"
          class="lift mt-4 w-full rounded-pill bg-alabaster px-6 py-3.5 font-ui text-ui text-onyx hover:bg-accent hover:text-on-accent focus-visible:outline-alabaster
                 md:w-auto xl:mt-[1.25em] xl:px-[1.375em] xl:py-[0.875em] xl:text-[1em]"
        >
          See my projects
        </a>
      </div>

      <!-- Photo with the circle, ring and badge. It ignores clicks, so it can't block the button above it. -->
      <div class="pointer-events-none relative h-[343px] overflow-hidden md:h-[530px] xl:static xl:overflow-visible">
        <!-- Dashed ring with three dots (decoration). It stays still for visitors who prefer less motion. -->
        <svg
          viewBox="0 0 656 656"
          aria-hidden="true"
          class="animate-ring motion-reduce:animate-none absolute left-1/2 top-[41px] size-[324px] -translate-x-1/2 overflow-visible md:top-[54px] md:size-[492px] xl:top-[33.25em] xl:size-[41em]"
        >
          <circle cx="328" cy="328" r="327.5" fill="none" stroke-dasharray="5 7" vector-effect="non-scaling-stroke" class="stroke-strong" />
          <circle cx="20" cy="216" r="6.5" class="fill-primary" />
          <!-- The other two dots sit higher or lower on small screens -->
          <g class="xl:hidden">
            <circle cx="597" cy="140" r="6.5" class="fill-alabaster dark:fill-accent" />
            <circle cx="492" cy="612" r="6.5" class="fill-primary" />
          </g>
          <g class="hidden xl:block">
            <circle cx="612" cy="164" r="6" class="fill-alabaster dark:fill-accent" />
            <circle cx="140" cy="59" r="6" class="fill-primary" />
          </g>
        </svg>

        <!-- Circle behind the photo (decoration) -->
        <div
          v-reveal
          class="absolute left-1/2 top-[63px] size-[280px] -translate-x-1/2 rounded-pill border-2 border-alabaster bg-accent
                 md:top-[90px] md:size-[420px] xl:top-[36.25em] xl:size-[35em] dark:border-accent"
        />

        <!-- The browser picks the smallest photo that still looks sharp: "sizes" says how wide it shows on each screen -->
        <img
          v-reveal
          src="/images/portrait.webp"
          srcset="/images/portrait-480.webp 480w, /images/portrait-820.webp 820w, /images/portrait.webp 1092w"
          sizes="(min-width: 75rem) clamp(410px, 28.4vw, 546px), (min-width: 48rem) 410px, 273px"
          alt="Portrait of Lhyzl Jhyn Dooma"
          width="1092"
          height="1638"
          fetchpriority="high"
          class="absolute left-1/2 top-2 h-[335px] w-[273px] -translate-x-1/2 object-cover md:h-[502px] md:w-[410px] xl:top-[25.8em] xl:h-[41.8em] xl:w-[34.125em]"
        >

        <!-- On laptops, the photo and circle fade into the page colour, so they don't end in a flat cut above About -->
        <div class="absolute bottom-0 left-1/2 hidden h-[8em] w-screen -translate-x-1/2 bg-linear-to-t from-page to-transparent xl:block" />

        <!-- Round text badge (decoration). It turns the other way. -->
        <svg
          viewBox="0 0 128 128"
          aria-hidden="true"
          class="animate-badge motion-reduce:animate-none absolute right-2.5 top-[5px] size-[70px] md:right-9 md:top-[38px] md:size-[109px] xl:right-[max(8.875em,61em-50vw)] xl:top-[12.5em] xl:size-[8em]"
        >
          <text
            v-for="(letter, index) in badgeLetters"
            :key="index"
            x="64"
            y="15.5"
            font-size="10"
            text-anchor="middle"
            :transform="`rotate(${index * letterAngle} 64 64)`"
            class="fill-alabaster font-ui font-medium"
          >{{ letter }}</text>
          <image href="/images/icons/sparkle-light.svg" x="51" y="51" width="26" height="26" />
        </svg>

        <img
          src="/images/icons/sparkle-light.svg"
          alt=""
          width="26"
          height="26"
          class="absolute left-[18px] top-[27px] size-[21px] md:left-14 md:top-[70px] md:size-[26px] xl:hidden"
        >
      </div>

      <!-- Curved lines between the cards (decoration, laptop and desktop only) -->
      <svg viewBox="0 0 160 165" fill="none" aria-hidden="true" class="absolute left-[24.06em] top-[35.94em] hidden w-[10em] overflow-visible stroke-meta xl:block">
        <path d="M0 0C0 125 35 165 160 165" stroke-width="1.2" />
      </svg>
      <svg viewBox="0 0 160 94" fill="none" aria-hidden="true" class="absolute left-[85.75em] top-[44.5em] hidden w-[10em] overflow-visible stroke-meta xl:block">
        <path d="M160 0C160 78 98 94 0 94" stroke-width="1.2" />
      </svg>

      <!-- Cards: one column on phones, two on tablets, tilted around the photo on laptops -->
      <div class="grid items-start gap-3 px-side pb-10 pt-6 md:grid-cols-2 md:pb-14 xl:contents">
        <a v-reveal href="#about" class="home-card flex flex-col gap-3.5 p-5 xl:left-[15.35em] xl:top-[23.6em] xl:w-[17.5em] xl:-rotate-3 xl:gap-[0.625em] xl:px-[1.75em] xl:py-[1.625em]">
          <img src="/images/icons/sparkle.svg" alt="" width="26" height="26" class="hidden size-[1.625em] xl:block xl:dark:hidden">
          <img src="/images/icons/sparkle-light.svg" alt="" width="26" height="26" class="hidden size-[1.625em] xl:dark:block">
          <span class="font-serif text-h3 xl:text-[1.875em]">Design with intent.</span>
          <span class="text-small text-secondary xl:text-[0.875em]">Wireframes, flows and clean UI that make sense on the first try.</span>
        </a>

        <a v-reveal href="#about" class="home-card flex flex-col gap-3.5 p-5 xl:left-[87.7em] xl:top-[30.85em] xl:w-[18.125em] xl:rotate-3 xl:gap-[0.625em] xl:px-[1.75em] xl:py-[1.625em]">
          <!-- Three small circles (decoration) -->
          <span aria-hidden="true" class="hidden font-ui font-medium xl:flex">
            <span class="home-dot bg-inverse text-on-inverse"><span class="text-[0.8125em] tracking-[0.1em]">LJ</span></span>
            <span class="home-dot -ml-[0.5em] bg-accent text-on-accent"><span class="text-[0.8125em] tracking-[0.1em]">UX</span></span>
            <span class="home-dot -ml-[0.5em] bg-rule"><span class="text-[0.8125em] tracking-[0.1em]">+</span></span>
          </span>
          <span class="font-serif text-h3 xl:text-[1.875em]">BSIT III, UI/UX focus.</span>
          <span class="text-small text-secondary xl:text-[0.875em]">Butuan City · Open to internships &amp; collabs</span>
        </a>

        <a
          v-for="chip in chips"
          :key="chip.name"
          v-reveal
          :href="chip.to"
          class="home-card flex items-center gap-3.5 p-3 xl:w-[15.625em] xl:gap-[0.875em] xl:p-[0.875em]"
          :class="chip.place"
        >
          <span class="flex size-11 shrink-0 items-center justify-center rounded-input xl:size-[2.75em] xl:rounded-[0.75em]" :class="chip.tile">
            <img :src="`/images/icons/${chip.lightIcon}.svg`" alt="" width="22" height="22" class="xl:size-[1.375em] dark:hidden">
            <img :src="`/images/icons/${chip.darkIcon}.svg`" alt="" width="22" height="22" class="hidden xl:size-[1.375em] dark:block">
          </span>
          <span class="flex flex-col gap-0.5">
            <span class="font-ui text-ui font-medium xl:text-[1em]">{{ chip.name }}</span>
            <span class="text-small text-meta xl:text-[0.875em]">{{ chip.text }}</span>
          </span>
        </a>
      </div>

      <!-- Short notes in the bottom corners (laptop and desktop only) -->
      <div class="absolute left-[15em] top-[58.125em] hidden text-secondary xl:block">
        <div class="h-px w-[2.75em] bg-meta" />
        <p class="mt-[0.83em] w-[15.6em] text-[1.125em]">Currently studying BSIT III at Caraga State University, focused on UI/UX.</p>
      </div>
      <div class="absolute left-[87.5em] top-[60em] hidden gap-[1.125em] text-secondary xl:flex">
        <img src="/images/icons/sparkle.svg" alt="" width="20" height="20" class="mt-[0.375em] size-[1.25em] dark:hidden">
        <img src="/images/icons/sparkle-light.svg" alt="" width="20" height="20" class="mt-[0.375em] hidden size-[1.25em] dark:block">
        <p class="text-[1.125em]">Simple screens.<br>Clear flows.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
@reference "../assets/css/main.css";

/* White card. On laptops it floats at its own place on the stage. */
.home-card {
  @apply lift rounded-card border border-rule bg-surface text-primary hover:border-strong focus-visible:-outline-offset-4
         xl:absolute xl:rounded-[1.25em] xl:shadow-float;
}

/* Small circle in the BSIT III card */
.home-dot {
  @apply flex size-[2.25em] items-center justify-center rounded-pill border-2 border-surface;
}

/*
  Background: black at the top, blue in the middle, page colour at the bottom.
  Three soft ovals on top of it: black at the top right, page colour in both bottom corners.
*/
.home {
  /* The page colour, fading to see-through */
  --fade: var(--page), color-mix(in srgb, var(--page) 85%, transparent) 25%, color-mix(in srgb, var(--page) 50%, transparent) 50%,
    color-mix(in srgb, var(--page) 15%, transparent) 75%, transparent;

  background:
    radial-gradient(55% 40% at 85% 0,
      #0A0A0A, rgb(10 10 10 / 0.85) 25%, rgb(10 10 10 / 0.5) 50%, rgb(10 10 10 / 0.15) 75%, rgb(10 10 10 / 0)),
    radial-gradient(42% 50% at 100% 100%, var(--fade)),
    radial-gradient(50% 62% at 0 100%, var(--fade)),
    linear-gradient(#0A0A0A 12%, #536878 42%, #536878 62%, var(--page));
}
</style>
