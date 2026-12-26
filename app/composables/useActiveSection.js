// Tells the menu which section the visitor is in, such as "#about"
export function useActiveSection(links) {
  const current = ref(links[0].to)
  const atBottom = ref(false)
  const lastSection = ref(links[0].to)

  onMounted(() => {
    // Only the sections that are on the page
    const sections = links.map((link) => document.querySelector(link.to)).filter(Boolean)
    if (!sections.length) return
    lastSection.value = `#${sections.at(-1).id}`

    // Imagine a line across the screen, 30% from the top.
    // The section that touches this line is the current one.
    const line = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) current.value = `#${entry.target.id}`
      }
    }, { rootMargin: '-30% 0px -70% 0px' })
    sections.forEach((section) => line.observe(section))

    // A short last section may never reach the line.
    // So when the footer is in view, the last section is the current one.
    const bottom = new IntersectionObserver(([entry]) => {
      atBottom.value = entry.intersectionRatio >= 0.9
    }, { threshold: 0.9 })
    const footer = document.querySelector('footer')
    if (footer) bottom.observe(footer)
  })

  return computed(() => (atBottom.value ? lastSection.value : current.value))
}
