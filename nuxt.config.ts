import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Shared styles for the whole site
  css: ['~/assets/css/main.css'],

  // Lets Tailwind make the CSS for the classes I use
  vite: {
    plugins: [tailwindcss()]
  }
})
