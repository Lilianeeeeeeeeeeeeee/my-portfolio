// Adds v-reveal: put it on anything that should fade in when it scrolls into view.
// Without JavaScript this never runs, so everything simply stays visible.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el) {
      // Leave it alone for reduced motion, or if the visitor can already see it
      const lessMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
      const isBelowScreen = el.getBoundingClientRect().top > window.innerHeight
      if (lessMotion || !isBelowScreen) return

      el.classList.add('reveal-wait')

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect() // only once

        // Items in the same row start 0.08 seconds after each other
        const row = [...el.parentElement.children].filter((item) => item.offsetTop === el.offsetTop)

        el.classList.remove('reveal-wait')
        el.animate(
          { opacity: [0, 1], transform: ['translateY(16px)', 'none'] },
          { duration: 500, delay: row.indexOf(el) * 80, easing: 'ease-out', fill: 'backwards' }
        )
      }, { rootMargin: '0px 0px -10% 0px' })
      observer.observe(el)
    }
  })
})
