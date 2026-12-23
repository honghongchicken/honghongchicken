<script setup lang="ts">
import { store } from '~/data/store'
import { media } from '~/data/media'
import { menu, type DishCategory } from '~/data/menu'

const site = useSiteConfig()
const base = useRuntimeConfig().app.baseURL
const abs = (path = '') => new URL(base + path.replace(/^\//, ''), site.url || 'http://localhost:3000').href

const a = store.address
const fullAddress = a.street ? `${a.city}${a.district}${a.street}` : ''
const mapUrl =
  store.googleMapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.name} ${fullAddress}`)}`

const featuredDishes = menu.filter(d => d.featured)
const categoryOrder: DishCategory[] = ['古早味主食', '人氣熱炒', '時蔬與湯品']
const menuGroups = categoryOrder
  .map(category => ({
    category,
    items: menu.filter(d => !d.featured && d.category === category),
  }))
  .filter(group => group.items.length > 0)

const title = `${store.name}｜高雄小港大坪頂甕缸雞・台式熱炒・景觀聚餐`
const description = `${store.name}，${store.slogan}。位於${fullAddress}（${a.landmark}）。原木柴燒甕缸雞、各式台式熱炒、家庭聚餐與公司辦桌，訂位專線 ${store.phones[0]!.label}，${store.closedNote}。`

const faqs = [
  {
    q: '星期幾公休？國定假日有營業嗎？',
    a: `${store.closedNote}，${store.holidayNote}。若遇特殊節慶或天候因素調整營業時間，建議出發前先致電確認。`,
  },
  {
    q: '營業時間是幾點到幾點？',
    a: store.hours.map(h => `${h.label} ${h.time}`).join('；') + '。',
  },
  {
    q: '怎麼訂位？招牌甕缸雞需要提前預訂嗎？',
    a: `歡迎直接撥打訂位專線 ${store.phones.map(p => p.label).join(' 或 ')}。因甕缸雞採原木慢火現烤出爐，週末與尖峰時段建議提前致電預約座位與烤雞數量。`,
  },
  {
    q: '開車前往方便停車嗎？',
    a: `餐廳位於${fullAddress}（${a.landmark}），備有專屬停車場，無論家庭聚餐或團體出遊開車前來都相當便利。`,
  },
  {
    q: '適合家庭聚餐、公司聚會或辦桌嗎？',
    a: '非常適合！店內設有室內與半戶外大圓桌座位，傍晚可欣賞大坪頂夕陽與高雄夜景，歡迎家庭聚餐、慶生與公司辦桌，請來電洽詢合菜安排。',
  },
]

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogLocale: 'zh_TW',
  ogUrl: abs(),
  ogImage: abs(media.storefront.src),
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: abs(media.storefront.src),
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      name: store.name,
      alternateName: store.nameEn,
      description,
      url: abs(),
      image: [abs(media.storefront.src), abs(media.urns.src)],
      telephone: store.phones[0]!.tel,
      servesCuisine: ['甕缸雞', '台式熱炒', '台菜', '土雞料理'],
      hasMap: mapUrl,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: store.geo.lat,
        longitude: store.geo.lng,
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: '附設停車場', value: true },
        { '@type': 'LocationFeatureSpecification', name: '大坪頂景觀座位', value: true },
      ],
      ...(fullAddress && {
        address: {
          '@type': 'PostalAddress',
          streetAddress: a.street,
          addressLocality: a.district,
          addressRegion: a.city,
          postalCode: a.postalCode,
          addressCountry: 'TW',
        },
      }),
      openingHoursSpecification: store.hours.map(h => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      ...(store.facebook && { sameAs: [store.facebook] }),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ],
}

useHead({
  link: [
    { rel: 'canonical', href: abs() },
    { rel: 'icon', type: 'image/png', href: base + 'images/rooster.png' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
    },
  ],
})
</script>

<template>
  <a class="skip-link" href="#main-content">跳至主要內容</a>

  <header class="nav">
    <div class="wrap nav-inner">
      <a class="brand" href="#top" aria-label="回到哄哄香甕缸雞首頁頂端">
        <span class="brand-seal" aria-hidden="true">甕</span>
        <span class="brand-text">
          <strong>{{ store.name }}</strong>
          <small>大坪頂・柴燒古法</small>
        </span>
      </a>

      <nav class="nav-links" aria-label="主選單">
        <a href="#story">柴燒特色</a>
        <a href="#menu">精選菜單</a>
        <a href="#info">營業與交通</a>
        <a href="#faq">常見問答</a>
      </nav>

      <a class="nav-cta" :href="`tel:${store.phones[0]!.tel}`">
        立即訂位
      </a>
    </div>
  </header>

  <main id="main-content">
    <!-- Hero 主視覺 -->
    <section id="top" class="hero">
      <div class="hero-ambient" aria-hidden="true" />
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">
            <span class="eyebrow-dot" aria-hidden="true" />
            {{ store.subtitle }}
          </p>

          <h1 class="hero-title">
            <NuxtImg
              v-bind="media.wordmark"
              class="wordmark"
              format="webp"
              sizes="90vw md:520px"
              densities="1x 2x"
              preload
              fetchpriority="high"
            />
          </h1>

          <p class="slogan">{{ store.slogan }}</p>
          <p class="hero-intro">{{ store.intro }}</p>

          <div class="hero-cta">
            <PhoneButtons tone="dark" />
            <a class="btn-text-link" href="#menu">
              瀏覽人氣菜色
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div class="hero-visual">
          <div class="emblem">
            <div class="emblem-ring" aria-hidden="true" />
            <NuxtImg
              v-bind="media.rooster"
              class="rooster"
              format="webp"
              sizes="65vw md:380px"
              densities="1x 2x"
              preload
            />
            <span class="emblem-stamp" aria-hidden="true">原木<br>柴燒</span>
          </div>
        </div>
      </div>

      <!-- 關鍵資訊速覽帶 -->
      <div class="wrap">
        <ul class="quick-bar" aria-label="店家重點資訊">
          <li>
            <span class="quick-label">地點</span>
            <span class="quick-value">{{ fullAddress }}</span>
          </li>
          <li>
            <span class="quick-label">公休</span>
            <span class="quick-value">{{ store.closedNote }}（{{ store.holidayNote }}）</span>
          </li>
          <li>
            <span class="quick-label">設施</span>
            <span class="quick-value">{{ a.landmark }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- 四大核心亮點 -->
    <section class="highlights-section" aria-label="餐廳四大亮點">
      <div class="wrap">
        <ul class="highlights-grid">
          <li v-for="item in store.highlights" :key="item.title" class="highlight-card">
            <div class="highlight-icon" aria-hidden="true">
              <svg v-if="item.icon === 'fire'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2c.5 4.2-3 6.5-3 10.5a5 5 0 0 0 10 0c0-3.2-2-5.4-3.5-7-.2 1.8-1.2 2.8-2.3 3.2.5-2.6-.2-5.1-1.2-6.7z" />
                <path d="M8.5 14.5c-1.5 1.1-2.5 2.6-2.5 4.5a6 6 0 0 0 12 0" />
              </svg>
              <svg v-else-if="item.icon === 'view'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 18h18" />
                <path d="M5 18l5-8 4 5 2-3 3 6" />
                <circle cx="17.5" cy="7.5" r="2.5" />
              </svg>
              <svg v-else-if="item.icon === 'parking'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="7" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              </svg>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- 柴燒工藝與用餐氛圍 -->
    <section id="story" class="wrap block">
      <div class="section-head">
        <span class="section-kicker">CRAFT &amp; AMBIENCE</span>
        <h2>柴燒古法，大坪頂夜色佐餐</h2>
        <p class="lead">
          從店外一字排開的古法大甕與原木柴堆，到傍晚點亮紅燈籠的半戶外景觀座位，讓每一場聚餐都多一份人情溫度與山風悠閒。
        </p>
      </div>

      <div class="gallery-grid">
        <figure class="photo-frame">
          <div class="photo-media">
            <NuxtImg
              v-bind="media.urns"
              format="webp"
              sizes="92vw md:520px"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span class="photo-tag">古法柴燒</span>
            <strong>大甕與原木柴火慢烤</strong>
            <p>高溫鎖汁、表皮金黃酥脆，開甕瞬間柴香四溢。</p>
          </figcaption>
        </figure>

        <figure class="photo-frame">
          <div class="photo-media">
            <NuxtImg
              v-bind="media.storefront"
              format="webp"
              sizes="92vw md:520px"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span class="photo-tag">景觀氛圍</span>
            <strong>半戶外紅燈籠用餐區</strong>
            <p>鄰近大坪頂高坪公園，傍晚賞夕陽、入夜眺望港都燈火。</p>
          </figcaption>
        </figure>
      </div>

      <ul class="service-grid">
        <li v-for="s in store.services" :key="s.title" class="service-card">
          <span class="service-num" aria-hidden="true">{{ s.num }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ul>
    </section>

    <!-- 精選菜單 -->
    <section id="menu" class="band menu-section">
      <div class="wrap block">
        <div class="section-head">
          <span class="section-kicker">SIGNATURE MENU</span>
          <h2>招牌與人氣精選</h2>
          <p class="lead">
            以古法原木甕缸雞為主角，搭配大火快炒的台式經典菜色與暖胃湯品，滿足三五好友小聚或全家族圓桌饗宴。
          </p>
        </div>

        <template v-if="menu.length">
          <!-- 招牌必點焦點大卡 -->
          <article v-for="dish in featuredDishes" :key="dish.name" class="signature-card">
            <div class="signature-badge">鎮店招牌・必點</div>
            <div class="signature-body">
              <div>
                <h3>{{ dish.name }}</h3>
                <p v-if="dish.note" class="signature-note">{{ dish.note }}</p>
              </div>
              <div class="signature-side">
                <p v-if="dish.price" class="signature-price">NT$ {{ dish.price }}</p>
                <p v-else class="signature-price-note">時價／請以現場菜單為準</p>
                <a class="btn btn--primary" :href="`tel:${store.phones[0]!.tel}`">
                  提前來電預訂烤雞
                </a>
              </div>
            </div>
          </article>

          <!-- 分類菜單 -->
          <div class="menu-groups">
            <div v-for="group in menuGroups" :key="group.category" class="menu-group">
              <h3 class="menu-group-title">{{ group.category }}</h3>
              <ul class="menu-list">
                <li v-for="d in group.items" :key="d.name" class="menu-item">
                  <div class="menu-item-head">
                    <strong>{{ d.name }}</strong>
                    <span class="menu-dots" aria-hidden="true" />
                    <span v-if="d.price" class="menu-price">NT$ {{ d.price }}</span>
                    <span v-else class="menu-tag">現場供應</span>
                  </div>
                  <p v-if="d.note" class="menu-item-note">{{ d.note }}</p>
                </li>
              </ul>
            </div>
          </div>

          <p class="menu-disclaimer">
            ※ 以上為人氣精選菜色，現場另有多款時令熱炒、湯品與合菜選擇；實際供應品項與價格以現場菜單公告為準，歡迎來電洽詢。
          </p>
        </template>

        <p v-else class="lead">
          招牌甕缸雞與各式熱炒，菜色與價格請以現場為準，歡迎來電詢問。
        </p>
      </div>
    </section>

    <!-- 營業時間與交通資訊 -->
    <section id="info" class="wrap block">
      <div class="section-head">
        <span class="section-kicker">HOURS &amp; LOCATION</span>
        <h2>營業時間與交通指南</h2>
        <p class="lead">
          位處高雄小港大坪頂大平路，附設專屬停車場。週末與晚間用餐尖峰人潮較多，建議提前來電預約。
        </p>
      </div>

      <div class="info-grid">
        <div class="info-card">
          <h3>營業時間</h3>
          <dl class="hours-list">
            <div v-for="h in store.hours" :key="h.label" class="hours-row">
              <dt>{{ h.label }}</dt>
              <dd>{{ h.time }}</dd>
            </div>
            <div class="hours-row hours-row--closed">
              <dt>固定公休</dt>
              <dd>{{ store.closedNote }}<span>（{{ store.holidayNote }}）</span></dd>
            </div>
          </dl>

          <div class="info-divider" />

          <h3>訂位與洽詢專線</h3>
          <p class="info-sub">家庭聚餐、公司辦桌或預訂甕缸雞，請直接來電：</p>
          <PhoneButtons tone="light" />

          <div class="tips-box">
            <strong>用餐小提醒</strong>
            <p>大坪頂地勢開闊、入夜後微風徐徐，秋冬或傍晚前來賞景建議多備一件薄外套；半戶外區貼近自然，也可視季節自備防蚊用品。</p>
          </div>
        </div>

        <div class="info-card info-card--map">
          <h3>店址與地圖</h3>
          <address v-if="fullAddress" class="store-address">
            {{ a.postalCode }} {{ fullAddress }}
          </address>
          <p class="store-landmark">{{ a.landmark }}</p>

          <a
            class="map-frame"
            :href="mapUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="在 Google 地圖開啟哄哄香甕缸雞位置與導航"
          >
            <NuxtImg
              v-bind="media.mapLocation"
              class="map-img"
              format="webp"
              sizes="92vw md:640px"
              densities="1x 2x"
              loading="lazy"
            />
            <span class="map-pin-badge">
              <strong>{{ store.name }}</strong>
              <small>{{ a.street }}</small>
            </span>
            <span class="map-open-hint">點擊開啟導航 ↗</span>
          </a>

          <div class="external-links">
            <a v-if="fullAddress" class="btn btn--primary" :href="mapUrl" target="_blank" rel="noopener noreferrer">
              開啟 Google 地圖導航
            </a>
            <a v-if="store.facebook" class="btn btn--ghost-dark" :href="store.facebook" target="_blank" rel="noopener noreferrer">
              Facebook 粉絲專頁
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 常見問答 -->
    <section id="faq" class="band">
      <div class="wrap block">
        <div class="section-head">
          <span class="section-kicker">FAQ</span>
          <h2>常見問答</h2>
          <p class="lead">出發前想確認的公休、訂位、停車與聚餐資訊，一次為您整理。</p>
        </div>

        <div class="faq-list">
          <details v-for="f in faqs" :key="f.q" class="faq-item">
            <summary>
              <span>{{ f.q }}</span>
              <span class="faq-plus" aria-hidden="true" />
            </summary>
            <div class="faq-answer">
              <p>{{ f.a }}</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap footer-inner">
      <div class="footer-brand">
        <p class="footer-name">{{ store.name }}</p>
        <p class="footer-en">{{ store.nameEn }}</p>
        <p class="footer-slogan">{{ store.slogan }}</p>
      </div>

      <div class="footer-meta">
        <p v-if="fullAddress">{{ a.postalCode }} {{ fullAddress }}（{{ a.landmark }}）</p>
        <p>
          訂位專線：
          <a :href="`tel:${store.phones[0]!.tel}`">{{ store.phones[0]!.label }}</a>
          <span aria-hidden="true"> ／ </span>
          <a :href="`tel:${store.phones[1]!.tel}`">{{ store.phones[1]!.label }}</a>
        </p>
        <p class="footer-nav">
          <a href="#story">柴燒特色</a>
          <a href="#menu">精選菜單</a>
          <a href="#info">營業與交通</a>
          <a href="#faq">常見問答</a>
          <a v-if="store.facebook" :href="store.facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
        </p>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <p>© {{ store.name }} All Rights Reserved.</p>
    </div>
  </footer>

  <!-- 行動版底部快速操作列 -->
  <div class="callbar" role="region" aria-label="快速聯絡與導航">
    <a class="callbar-btn callbar-btn--primary" :href="`tel:${store.phones[0]!.tel}`">
      撥打訂位 {{ store.phones[0]!.label }}
    </a>
    <a v-if="fullAddress" class="callbar-btn callbar-btn--map" :href="mapUrl" target="_blank" rel="noopener noreferrer">
      地圖導航
    </a>
  </div>
</template>
