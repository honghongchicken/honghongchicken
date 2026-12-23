export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/image', '@nuxtjs/sitemap', '@nuxtjs/robots'],
  css: ['~/assets/css/main.css'],
  // 純展示網站：正式版不送出任何 JavaScript。日後加互動功能時移除此行。
  features: { noScripts: 'production' },
  // 網址由部署流程以 NUXT_SITE_URL / NUXT_APP_BASE_URL 帶入，不寫死帳號名稱
  site: { name: '哄哄香甕缸雞' },
  app: {
    head: {
      htmlAttrs: { lang: 'zh-Hant-TW' },
      meta: [
        { name: 'theme-color', content: '#240b07' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@600;700;900&display=swap',
        },
      ],
    },
  },
  image: { quality: 85 },
  nitro: { prerender: { crawlLinks: true, routes: ['/'] } },
})
