// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/google-fonts'],
  googleFonts: {
    families: { Barlow: [400, 500, 600], 'Barlow Condensed': [700] },
    display: 'swap',
  },
  runtimeConfig: {
    public: {
      contactEmail: '', // set NUXT_PUBLIC_CONTACT_EMAIL
      siteUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : '',
    },
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Mark Dennis Concha',
      meta: [
        { name: 'description', content: 'Mark Dennis Concha, SOC analyst in training in the Philippines. Open to internships.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#151719' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' }],
      // entrance animations only hide content once we know scripts run
      script: [{ innerHTML: "try{var t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.classList.add('js');setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove('js')},3000)" }],
    },
  },
  nitro: {
    preset: 'vercel',
  },
})
