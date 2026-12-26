import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Page language, title, description and fonts
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Lhyzl Jhyn T. Dooma | Portfolio',
      meta: [
        { name: 'description', content: 'Portfolio of Lhyzl Jhyn T. Dooma, a BSIT III student at Caraga State University, focused on UI/UX.' }
      ],
      link: [
        // Connect to Google Fonts early, so the fonts load faster
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400&family=Poppins:wght@500&display=swap' }
      ],
      script: [
        // Pick the theme before the page shows, so the wrong one never flashes:
        // use the saved choice, or the visitor's device setting
        {
          innerHTML: `{
            const saved = localStorage.getItem('theme')
            const deviceIsDark = matchMedia('(prefers-color-scheme: dark)').matches
            document.documentElement.classList.toggle('dark', saved ? saved === 'dark' : deviceIsDark)
          }`
        }
      ]
    }
  },

  // Shared styles for the whole site
  css: ['~/assets/css/main.css'],

  // Lets Tailwind make the CSS for the classes I use
  vite: {
    plugins: [tailwindcss()]
  }
})
