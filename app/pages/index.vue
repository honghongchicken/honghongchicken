<script setup lang="ts">
import { store } from '~/data/store'
import { media } from '~/data/media'
import { menu } from '~/data/menu'

const site = useSiteConfig()
const base = useRuntimeConfig().app.baseURL
const abs = (path = '') => new URL(base + path.replace(/^\//, ''), site.url || 'http://localhost:3000').href

const a = store.address
const fullAddress = a.street ? `${a.city}${a.district}${a.street}` : ''
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.name} ${fullAddress}`)}`

const title = `${store.name}｜高雄小港甕缸雞・熱炒・聚餐`
const description = `${store.name}，${store.slogan}。${fullAddress}。各式熱炒、家庭聚餐、公司辦桌，訂位專線 ${store.phones[0]!.label}，${store.closedNote}。`

const faqs = [
  { q: '星期幾公休？', a: `${store.closedNote}，${store.holidayNote}。` },
  { q: '營業時間是幾點？', a: store.hours.map(h => `${h.label} ${h.time}`).join('；') + '。' },
  { q: '怎麼訂位？', a: `請撥訂位專線 ${store.phones.map(p => p.label).join(' 或 ')}。` },
  { q: '可以公司聚餐、辦桌嗎？', a: '可以，歡迎家庭聚餐與公司辦桌，請來電洽詢。' },
]

useSeoMeta({
  title, description,
  ogTitle: title, ogDescription: description, ogType: 'website', ogLocale: 'zh_TW',
  ogUrl: abs(), ogImage: abs(media.storefront.src),
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: store.name,
  alternateName: store.nameEn,
  description,
  url: abs(),
  image: abs(media.storefront.src),
  telephone: store.phones[0]!.tel,
  servesCuisine: ['甕缸雞', '熱炒', '台菜'],
  ...(fullAddress && { address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.district, addressRegion: a.city, postalCode: a.postalCode, addressCountry: 'TW' } }),
  openingHoursSpecification: store.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  ...(store.facebook && { sameAs: [store.facebook] }),
}

useHead({
  link: [{ rel: 'canonical', href: abs() }, { rel: 'icon', type: 'image/png', href: base + 'images/rooster.png' }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }],
})
</script>

<template>
  <header class="nav">
    <a class="brand" href="#top">{{ store.name }}</a>
    <nav aria-label="主選單">
      <a href="#story">特色</a><a href="#menu">菜單</a><a href="#info">時間地點</a><a href="#faq">問答</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <h1>
            <NuxtImg v-bind="media.wordmark" class="wordmark" format="webp" sizes="92vw md:560px" densities="1x 2x" preload fetchpriority="high" />
          </h1>
          <p class="slogan">{{ store.slogan }}</p>
          <p class="tags">{{ store.services.map(s => s.title).join('・') }}</p>
          <PhoneButtons />
        </div>
        <NuxtImg v-bind="media.rooster" class="rooster" format="webp" sizes="60vw md:420px" densities="1x 2x" />
      </div>
    </section>

    <section id="story" class="wrap block">
      <h2>原木烘烤，香酥多汁</h2>
      <p class="lead">招牌原木甕缸雞，搭配各式熱炒，適合全家聚餐，也適合公司辦桌。</p>
      <NuxtImg v-bind="media.storefront" class="urns storefront" format="webp" sizes="92vw md:816px" loading="lazy" />
      <NuxtImg v-bind="media.urns" class="urns" format="webp" sizes="92vw md:605px" loading="lazy" />
      <ul class="cards">
        <li v-for="s in store.services" :key="s.title"><h3>{{ s.title }}</h3><p>{{ s.text }}</p></li>
      </ul>
    </section>

    <section id="menu" class="band">
      <div class="wrap block">
        <h2>菜單</h2>
        <ul v-if="menu.length" class="cards">
          <li v-for="d in menu" :key="d.name">
            <NuxtImg v-if="d.image" :src="d.image" :alt="d.name" width="600" height="450" fit="cover" format="webp" loading="lazy" />
            <h3>{{ d.name }}</h3><p v-if="d.note">{{ d.note }}</p><p v-if="d.price" class="price">NT$ {{ d.price }}</p>
          </li>
        </ul>
        <p v-else class="lead">招牌甕缸雞與各式熱炒，菜色與價格請以現場為準，歡迎來電詢問。</p>
        <p v-if="menu.length" class="lead menu-note">以上為部分菜色，供應品項與價格請來電洽詢。</p>
      </div>
    </section>

    <section id="info" class="wrap block">
      <h2>營業時間與訂位</h2>
      <div class="info">
        <dl>
          <template v-for="h in store.hours" :key="h.label"><dt>{{ h.label }}</dt><dd>{{ h.time }}</dd></template>
          <dt>公休</dt><dd>{{ store.closedNote }}（{{ store.holidayNote }}）</dd>
        </dl>
        <div>
          <address v-if="fullAddress">{{ fullAddress }}</address>
          <p class="links">
            <a v-if="fullAddress" :href="mapUrl" rel="noopener">在 Google 地圖開啟</a>
            <a v-if="store.facebook" :href="store.facebook" rel="noopener">Facebook 粉絲專頁</a>
          </p>
          <PhoneButtons />
        </div>
      </div>
    </section>

    <section id="faq" class="wrap block">
      <h2>常見問答</h2>
      <details v-for="f in faqs" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
    </section>
  </main>

  <footer>
    <p>{{ store.name }}｜{{ store.nameEn }}</p>
    <p v-if="fullAddress">{{ fullAddress }}</p>
  </footer>

  <a class="callbar" :href="`tel:${store.phones[0]!.tel}`">撥打訂位 {{ store.phones[0]!.label }}</a>
</template>
