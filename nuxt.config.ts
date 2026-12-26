import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Page language, title and description
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Lhyzl Jhyn T. Dooma | Portfolio',
      meta: [
        { name: 'description', content: 'Portfolio of Lhyzl Jhyn T. Dooma, a BSIT III student at Caraga State University, focused on UI/UX.' }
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

  // Put the CSS inside the page itself, so the browser doesn't wait for a separate file
  features: { inlineStyles: true },

  // Lets Tailwind make the CSS for the classes I use
  vite: {
    plugins: [tailwindcss()]
  }
})
