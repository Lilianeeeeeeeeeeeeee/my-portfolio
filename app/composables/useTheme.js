// Shares the light/dark theme with any component that needs it
export function useTheme() {
  const isDark = useState('isDark', () => false)

  // When the page is ready, read the theme that the script in nuxt.config.ts picked
  onMounted(() => {
    isDark.value = document.documentElement.classList.contains('dark')
  })

  // Change the theme and remember the choice
  function toggleTheme() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  }

  return { isDark, toggleTheme }
}
