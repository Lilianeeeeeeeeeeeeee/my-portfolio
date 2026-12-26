// Adds v-reveal: put it on anything that should fade in when it scrolls into view, going down or up.
// Without JavaScript this never runs, so everything simply stays visible.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el) {
      // Leave it alone for visitors who prefer reduced motion
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // Fade in and move 16px: up when it comes from below, down when it comes from above
      function show(fromAbove) {
        if (!el.classList.contains('reveal-wait')) return
        el.classList.remove('reveal-wait')

        // Items in the same row start 0.08 seconds after each other
        const row = [...el.parentElement.children].filter((item) => item.offsetTop === el.offsetTop)

        el.animate(
          { opacity: [0, 1], transform: [`translateY(${fromAbove ? -16 : 16}px)`, 'none'] },
          { duration: 500, delay: row.indexOf(el) * 80, easing: 'ease-out', fill: 'backwards' }
        )
      }

      // Fully off the screen: hide it, so it can fade in again next time
      const leaving = new IntersectionObserver((entries) => {
        if (!entries.at(-1).isIntersecting) el.classList.add('reveal-wait')
      })

      // A little inside the screen (10% from the top or bottom): show it
      const entering = new IntersectionObserver((entries) => {
        const entry = entries.at(-1)
        const box = entry.boundingClientRect
        const isInTopHalf = box.top + box.height / 2 < window.innerHeight / 2
        if (entry.isIntersecting) show(isInTopHalf)
      }, { rootMargin: '-10% 0px' })

      leaving.observe(el)
      entering.observe(el)

      // Something reached with the Tab key is always shown
      el.addEventListener('focusin', () => show(false))

      // Remembered, so they can be stopped below
      el.revealObservers = [leaving, entering]
    },

    // Stop watching a card that the project filter removed
    unmounted(el) {
      el.revealObservers?.forEach((observer) => observer.disconnect())
    }
  })
})
