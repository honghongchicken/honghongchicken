<script setup lang="ts">
import { store } from '~/data/store'
import { media } from '~/data/media'
import { menu, type DishCategory } from '~/data/menu'
import { envSlides, banquetDishes, alaCarteDishes, takeawayPhotos } from '~/data/gallery'
import { festiveEvents } from '~/data/festive'

const site = useSiteConfig()
const base = useRuntimeConfig().app.baseURL
const abs = (path = '') => new URL(base + path.replace(/^\//, ''), site.url || 'http://localhost:3000').href

const a = store.address
const fullAddress = a.street ? `${a.city}${a.district}${a.street}` : ''
const mapUrl =
  store.googleMapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.name} ${fullAddress}`)}`

const featuredDishes = menu.filter(d => d.featured)

/** 將菜名與括號配料分開，讓紙本菜單版能以主標＋細註方式精緻排版 */
const splitDish = (text: string) => {
  const m = text.match(/^([^（(]+)[（(]([^）)]+)[）)]$/)
  return m ? { main: m[1]!, sub: m[2]! } : { main: text, sub: '' }
}
const categoryOrder: DishCategory[] = [
  '甕缸烤物與經典熱炒',
  '酥炸下酒與海鮮佳餚',
  '沙拉時蔬與古早味主食',
]
const menuGroups = categoryOrder
  .map(category => ({
    category,
    items: menu.filter(d => !d.featured && d.category === category),
  }))
  .filter(group => group.items.length > 0)

const title = `${store.name}｜高雄小港大坪頂甕缸雞・2027 跨年桌菜・春節除夕至初四10人圍爐合菜`
const description = `${store.name}（${fullAddress}，${a.landmark}），${store.slogan}。2027 跨年 10 人桌菜 NT$6,200／NT$7,500、2027 春節除夕至初四團圓年菜 NT$7,800／NT$9,600（另加收一成服務費）現正開放預訂，訂桌專線 ${store.phones[0]!.label}。`

const chinesePageNums = ['壹', '貳', '參'] as const

const faqs = [
  {
    q: '平日聚餐或辦桌有哪些合菜方案？價格是多少？',
    a: `平日合菜提供三款 10 人桌菜方案（皆含招牌甕缸雞與 11 道料理）：每桌 NT$ 7,200、NT$ 8,500（升級烏魚子大拼盤、清蒸石斑、養生藥膳燉鰻）與 NT$ 9,500（升級龍蝦大拼盤、樹子蒸石斑、虎掌燴代子、雞仔豬肚鱉）。訂桌專線 ${store.phones[0]!.label} 或 0918-290492 施小姐。`,
  },
  {
    q: '2027 跨年桌菜有哪些方案？價格與適合人數是多少？',
    a: `迎接 2027 跨年桌菜提供兩種 10 人合菜方案（6–10 人聚餐皆宜）：每桌 NT$ 6,200（9 道，含招牌甕缸雞、賜喜大拼盤、蟹肉海鮮羹、綜合海鮮米粉湯、白灼大蝦等）與每桌 NT$ 7,500（10 道，升級烏魚子大拼盤、海鮮魚翅羹、德國豬腳、蒜泥蒸大蝦、清蒸鮮時魚等）。訂購專線 ${store.phones[0]!.label}。`,
  },
  {
    q: '2027 春節期間（除夕到初四）有營業嗎？圍爐年菜價格是多少？',
    a: `有營業！2027 春節期間（除夕–初四）提供兩款 10 人團圓年菜：每桌 NT$ 7,800（12 道，含招牌甕缸雞、家聚五福大拼盤、櫻花蝦蛋黃米糕、炭烤豬肋排、清蒸海鱸魚、一品養生雞湯等）與頂級每桌 NT$ 9,600（12 道，升級龍蝦大拼盤、魚翅海鮮羹、清蒸海石斑、哄哄香五味鮑魚、雞仔豬肚鱉等），春節期間另加收一成服務費。席次有限，請提前撥打 ${store.phones[0]!.label} 訂桌。`,
  },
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
    a: `歡迎直接撥打訂位專線 ${store.phones.map(p => p.label).join(' 或 ')}。因甕缸雞採原木慢火現烤出爐，週末、跨年與春節期間建議提前致電預約座位與桌菜。`,
  },
  {
    q: '開車前往方便停車嗎？適合家庭聚餐或公司辦桌嗎？',
    a: `餐廳位於${fullAddress}（${a.landmark}），備有寬敞專屬停車場與室內、半戶外大圓桌座位，傍晚可賞夕陽與高雄夜景，非常適合家庭圍爐、跨年聚餐與公司辦桌。`,
  },
]

useSeoMeta({
  title,
  description,
  keywords:
    '哄哄香甕缸雞,高雄小港甕缸雞,大坪頂景觀餐廳,2027跨年桌菜,高雄2027跨年餐廳,2027春節年菜,高雄除夕圍爐,小港初一初二初三初四合菜,10人合菜辦桌,高雄大坪頂土雞城',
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
      '@id': `${abs()}#restaurant`,
      name: store.name,
      alternateName: [store.nameEn, '哄哄香甕窯雞', '大坪頂哄哄香甕缸雞'],
      description,
      url: abs(),
      image: [abs('/images/env/night-01.jpg'), abs('/images/dishes/dish-01.jpg'), abs(media.storefront.src)],
      telephone: store.phones[0]!.tel,
      priceRange: '$$',
      acceptsReservations: true,
      servesCuisine: ['甕缸雞', '台式熱炒', '台菜合菜', '辦桌年菜', '土雞料理'],
      areaServed: [
        { '@type': 'City', name: '高雄市' },
        { '@type': 'AdministrativeArea', name: '高雄市小港區' },
        { '@type': 'AdministrativeArea', name: '大坪頂' },
        { '@type': 'AdministrativeArea', name: '高雄市大寮區' },
        { '@type': 'AdministrativeArea', name: '高雄市前鎮區' },
      ],
      knowsAbout: [
        '古法原木柴燒甕缸雞',
        '2027 跨年 10 人桌菜',
        '2027 春節除夕至初四團圓圍爐年菜',
        '高雄大坪頂夜景聚餐',
        '家庭聚餐與公司辦桌合菜',
      ],
      hasMap: mapUrl,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: store.geo.lat,
        longitude: store.geo.lng,
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: '附設寬敞專屬停車場', value: true },
        { '@type': 'LocationFeatureSpecification', name: '大坪頂夕陽與夜景景觀座位', value: true },
        { '@type': 'LocationFeatureSpecification', name: '10人圓桌合菜與團體辦桌', value: true },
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
      hasMenu: {
        '@type': 'Menu',
        name: '哄哄香甕缸雞 2027 跨年桌菜、春節團圓年菜與單點菜單',
        hasMenuSection: festiveEvents.map(ev => ({
          '@type': 'MenuSection',
          name: ev.title,
          description: `${ev.blessing} ${ev.notice}`,
          hasMenuItem: ev.plans.map(plan => ({
            '@type': 'MenuItem',
            name: `${ev.tabLabel}｜${plan.tier}（${plan.servings}）`,
            description: `${plan.dishCount}：${plan.dishes.join('、')}。${plan.serviceChargeNote ? `${plan.serviceChargeNote}。` : ''}`,
            offers: {
              '@type': 'Offer',
              price: plan.price,
              priceCurrency: 'TWD',
              availability: ev.validFrom ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock',
              ...(ev.validFrom && { validFrom: ev.validFrom }),
              ...(ev.validThrough && { validThrough: ev.validThrough }),
              url: `${abs()}#festive`,
            },
          })),
        })),
      },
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
        <a href="#festive" class="nav-link--festive">2027 跨年・春節</a>
        <a href="#story">環境實景</a>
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
              sizes="480px md:520px"
              densities="1x 2x"
              preload
              fetchpriority="high"
            />
          </h1>

          <p class="slogan">{{ store.slogan }}</p>
          <p class="hero-intro">{{ store.intro }}</p>

          <div class="hero-cta">
            <PhoneButtons tone="dark" />
            <div class="hero-sub-links">
              <a class="hero-festive-pill" href="#festive">
                <span>2027 跨年桌菜・春節圍爐開放預訂</span>
                <span aria-hidden="true">→</span>
              </a>
              <a class="btn-text-link" href="#menu">
                瀏覽菜色與菜單
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="emblem">
            <div class="emblem-ring" aria-hidden="true" />
            <NuxtImg
              v-bind="media.rooster"
              class="rooster"
              format="webp"
              sizes="320px md:380px"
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

    <!-- 2027 跨年桌菜與春節團圓席（台式宴席紅帖紙本菜譜＋純 CSS 零 JS 檔期切換） -->
    <section id="festive" class="banquet-paper-section" aria-labelledby="festive-heading">
      <div class="wrap block">
        <header class="paper-section-head">
          <span class="paper-seal" aria-hidden="true">貳零貳柒</span>
          <h2 id="festive-heading">跨年・春節・平日合菜宴席菜譜</h2>
          <p>原木柴燒現烤出爐・十人圓桌合菜・大坪頂附設停車場</p>
        </header>

        <div class="festive-tabs">
          <input
            v-for="(ev, idx) in festiveEvents"
            :id="`tab-${ev.id}`"
            :key="`radio-${ev.id}`"
            type="radio"
            name="festive-tab"
            class="festive-radio"
            :checked="idx === 0"
          >

          <div class="festive-tab-bar" role="tablist" aria-label="切換跨年、春節與平日合菜菜單">
            <label
              v-for="ev in festiveEvents"
              :key="`label-${ev.id}`"
              :for="`tab-${ev.id}`"
              class="festive-tab-btn"
            >
              <strong>{{ ev.tabLabel }}</strong>
              <span>{{ ev.tabSub }}</span>
            </label>
          </div>

          <div class="festive-panels">
            <div
              v-for="ev in festiveEvents"
              :key="`panel-${ev.id}`"
              class="festive-panel"
            >
              <article
                class="menu-sheet"
                :class="{ 'menu-sheet--cny': ev.id === 'cny2027' }"
              >
                <div class="menu-sheet-inner">
                  <!-- 帖頭 -->
                  <header class="sheet-header">
                    <div class="sheet-meta-row">
                      <span class="sheet-period">{{ ev.period }}</span>
                      <span class="sheet-pax">適合人數：10人</span>
                    </div>
                    <h3 class="sheet-title">
                      <template v-if="ev.titleMobileLines">
                        <span>{{ ev.titleMobileLines[0] }}</span>
                        <span class="sheet-title-break">{{ ev.titleMobileLines[1] }}</span>
                      </template>
                      <template v-else>{{ ev.title }}</template>
                    </h3>
                    <p class="sheet-blessing-title">{{ ev.blessingTitle }}</p>
                    <p class="sheet-blessing-body">{{ ev.blessing }}</p>
                  </header>

                  <!-- 精裝書本式菜單：2 方案採 3D 翻頁對開書本；3 方案（平日合菜）採三頁線裝／三折精裝書本 -->
                  <div v-if="ev.plans.length === 2" class="menu-book-wrap">
                    <input
                      :id="`page-${ev.id}-1`"
                      type="radio"
                      :name="`page-${ev.id}`"
                      class="book-flip-input book-radio-p1"
                      checked
                    >
                    <input
                      :id="`page-${ev.id}-2`"
                      type="radio"
                      :name="`page-${ev.id}`"
                      class="book-flip-input book-radio-p2"
                    >

                    <!-- 手機版書頁快捷切換書籤（Radio 單選，重複點擊已選頁不觸發 toggle） -->
                    <div class="book-mobile-nav" aria-label="翻閱桌菜書頁">
                      <label :for="`page-${ev.id}-1`" class="book-tab book-tab--p1">
                        <strong>{{ ev.plans[0]!.tier }}</strong>
                      </label>
                      <label :for="`page-${ev.id}-2`" class="book-tab book-tab--p2">
                        <strong>{{ ev.plans[1]!.tier }}</strong>
                      </label>
                    </div>

                    <div class="menu-book">
                      <div class="book-spine" aria-hidden="true" />
                      <div class="book-gutter" aria-hidden="true" />

                      <div class="book-stage">
                        <!-- 左頁／正面（方案 1） -->
                        <div class="book-page book-page--front">
                          <div class="book-page-inner">
                            <span class="book-page-num" aria-hidden="true">壹</span>
                            <div class="sheet-col-head">
                              <div class="sheet-col-name">
                                <h4>{{ ev.plans[0]!.tier }}</h4>
                              </div>
                              <div class="sheet-col-price">
                                <span class="sheet-unit">每桌</span>
                                <strong>{{ ev.plans[0]!.price.toLocaleString('zh-TW') }}</strong>
                                <span class="sheet-currency">元</span>
                              </div>
                              <p class="sheet-col-sub">{{ ev.plans[0]!.dishCount }}</p>
                            </div>

                            <ul class="sheet-dish-list">
                              <li v-for="dish in ev.plans[0]!.dishes" :key="`p-${ev.plans[0]!.id}-${dish}`">
                                <span class="sheet-dish-main">{{ splitDish(dish).main }}</span>
                                <span v-if="splitDish(dish).sub" class="sheet-dish-sub">（{{ splitDish(dish).sub }}）</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <!-- 右頁／背面（方案 2） -->
                        <div class="book-page book-page--back">
                          <div class="book-page-inner">
                            <span class="book-page-num" aria-hidden="true">貳</span>
                            <div class="sheet-col-head">
                              <div class="sheet-col-name">
                                <h4>{{ ev.plans[1]!.tier }}</h4>
                                <span v-if="ev.plans[1]!.featured" class="sheet-stamp">主廚推薦</span>
                              </div>
                              <div class="sheet-col-price">
                                <span class="sheet-unit">每桌</span>
                                <strong>{{ ev.plans[1]!.price.toLocaleString('zh-TW') }}</strong>
                                <span class="sheet-currency">元</span>
                              </div>
                              <p class="sheet-col-sub">{{ ev.plans[1]!.dishCount }}</p>
                            </div>

                            <ul class="sheet-dish-list">
                              <li v-for="dish in ev.plans[1]!.dishes" :key="`p-${ev.plans[1]!.id}-${dish}`">
                                <span class="sheet-dish-main">{{ splitDish(dish).main }}</span>
                                <span v-if="splitDish(dish).sub" class="sheet-dish-sub">（{{ splitDish(dish).sub }}）</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 三方案精裝三折／三頁書本（平日合菜 7200 / 8500 / 9500） -->
                  <div v-else class="menu-book-wrap menu-book-wrap--tri">
                    <input
                      v-for="(plan, pIdx) in ev.plans"
                      :id="`tri-${ev.id}-${pIdx + 1}`"
                      :key="`tri-radio-${plan.id}`"
                      type="radio"
                      :name="`tri-${ev.id}`"
                      class="tri-radio"
                      :checked="pIdx === 0"
                    >

                    <div class="book-mobile-nav book-mobile-nav--tri" aria-label="翻閱平日合菜書頁">
                      <label
                        v-for="(plan, pIdx) in ev.plans"
                        :key="`tri-tab-${plan.id}`"
                        :for="`tri-${ev.id}-${pIdx + 1}`"
                        class="book-tab"
                      >
                        <strong>{{ plan.tier }}</strong>
                      </label>
                    </div>

                    <div class="menu-book menu-book--tri">
                      <div class="book-spine" aria-hidden="true" />
                      <div class="book-stage book-stage--tri">
                        <div
                          v-for="(plan, pIdx) in ev.plans"
                          :key="`tri-page-${plan.id}`"
                          class="book-page book-page--tri"
                        >
                          <div class="book-page-inner">
                            <span class="book-page-num" aria-hidden="true">{{ chinesePageNums[pIdx] }}</span>
                            <div class="sheet-col-head">
                              <div v-if="plan.badge" class="sheet-col-name">
                                <span class="sheet-stamp">{{ plan.badge }}</span>
                              </div>
                              <div class="sheet-col-price">
                                <span class="sheet-unit">每桌</span>
                                <strong>{{ plan.price.toLocaleString('zh-TW') }}</strong>
                                <span class="sheet-currency">元</span>
                              </div>
                              <p class="sheet-col-sub">{{ plan.dishCount }}</p>
                            </div>

                            <ul class="sheet-dish-list">
                              <li v-for="dish in plan.dishes" :key="`p-${plan.id}-${dish}`">
                                <span class="sheet-dish-main">{{ splitDish(dish).main }}</span>
                                <span v-if="splitDish(dish).sub" class="sheet-dish-sub">（{{ splitDish(dish).sub }}）</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 帖尾訂桌條 -->
                  <footer class="sheet-footer">
                    <p class="sheet-footnote">{{ ev.notice }}</p>
                    <a class="sheet-call" :href="`tel:${store.phones[0]!.tel}`">
                      訂桌專線 {{ store.phones[0]!.label }}
                    </a>
                  </footer>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 柴燒工藝與用餐氛圍（黃昏・夜間實景輪播） -->
    <section id="story" class="wrap block">
      <div class="section-head">
        <span class="section-kicker">CRAFT &amp; AMBIENCE</span>
        <h2>柴燒古法，黃昏到夜色佐餐</h2>
        <p class="lead">
          從店外熊熊燃燒的原木大甕，到傍晚暮色與入夜紅燈籠點亮的半戶外庭園，帶您實景走覽大坪頂聚餐氛圍。
        </p>
      </div>

      <!-- 純 CSS 零 JS 環境實景輪播圖 -->
      <div class="env-carousel" role="region" aria-label="黃昏與夜間用餐環境照片輪播">
        <input
          v-for="(slide, idx) in envSlides"
          :id="slide.id"
          :key="`radio-${slide.id}`"
          type="radio"
          name="env-slide"
          class="env-radio"
          :checked="idx === 0"
        >

        <div class="env-stage">
          <figure
            v-for="(slide, idx) in envSlides"
            :key="slide.id"
            class="env-slide"
            :class="{ 'env-slide--portrait': slide.portrait }"
          >
            <NuxtImg
              v-if="slide.portrait"
              :src="slide.src"
              :width="slide.width"
              :height="slide.height"
              alt=""
              aria-hidden="true"
              class="env-slide-backdrop"
              format="webp"
              sizes="400px"
              loading="lazy"
            />
            <NuxtImg
              :src="slide.src"
              :width="slide.width"
              :height="slide.height"
              :alt="slide.alt"
              class="env-slide-img"
              :style="{ objectPosition: slide.position || '50% 50%' }"
              format="webp"
              sizes="640px md:1040px"
              loading="lazy"
            />
            <div class="env-slide-overlay" aria-hidden="true" />
            <span class="env-badge" :class="slide.period === '夜間氛圍' ? 'env-badge--night' : 'env-badge--dusk'">
              {{ slide.period }}
            </span>
            <span class="env-counter" aria-hidden="true">
              {{ String(idx + 1).padStart(2, '0') }} / {{ String(envSlides.length).padStart(2, '0') }}
            </span>
            <figcaption class="env-caption">
              <strong>{{ slide.title }}</strong>
              <p>{{ slide.caption }}</p>
            </figcaption>

            <label
              class="env-arrow env-arrow--prev"
              :for="envSlides[(idx - 1 + envSlides.length) % envSlides.length]!.id"
              aria-label="上一張環境照片"
            >
              ‹
            </label>
            <label
              class="env-arrow env-arrow--next"
              :for="envSlides[(idx + 1) % envSlides.length]!.id"
              aria-label="下一張環境照片"
            >
              ›
            </label>
          </figure>
        </div>

        <div class="env-thumbs" aria-label="選擇環境照片">
          <label
            v-for="(slide, idx) in envSlides"
            :key="`thumb-${slide.id}`"
            :for="slide.id"
            class="env-thumb"
            :title="`${slide.period}：${slide.title}`"
          >
            <NuxtImg
              :src="slide.src"
              :width="slide.width"
              :height="slide.height"
              :alt="`縮圖 ${idx + 1}：${slide.title}`"
              format="webp"
              sizes="120px"
              loading="lazy"
            />
            <span class="env-thumb-tag">{{ slide.period === '夜間氛圍' ? '夜' : '暮' }}</span>
          </label>
        </div>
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

          <!-- 外帶手扒烤雞專區 -->
          <article class="takeaway-card">
            <div class="takeaway-copy">
              <span class="takeaway-badge">外帶人氣王・禮盒包裝</span>
              <h3>外帶手扒烤雞，熱騰騰帶回家</h3>
              <p>
                剛出爐的整隻古法原木甕缸雞，以錫箔紙完整鎖住金黃脆皮與鮮甜肉汁，裝入喜氣大紅品牌手提禮盒。無論家庭加菜、露營野餐或節慶送禮都體面大方，建議提前來電預訂，到店免久候！
              </p>
              <a class="btn btn--primary" :href="`tel:${store.phones[0]!.tel}`">
                來電預訂外帶烤雞（{{ store.phones[0]!.label }}）
              </a>
            </div>
            <div class="takeaway-photos">
              <figure v-for="photo in takeawayPhotos" :key="photo.src" class="takeaway-photo">
                <NuxtImg
                  :src="photo.src"
                  :width="photo.width"
                  :height="photo.height"
                  :alt="photo.alt"
                  :style="{ objectPosition: photo.position }"
                  format="webp"
                  sizes="320px md:360px"
                  loading="lazy"
                />
                <figcaption>{{ photo.tag }}</figcaption>
              </figure>
            </div>
          </article>

          <!-- 菜色實拍樣式一覽（純 CSS 零 JS 切換：合菜菜色樣式 ／ 單點熱炒實拍） -->
          <div class="dish-showcase">
            <div class="dish-showcase-head">
              <span class="dish-showcase-kicker">REAL DISH GALLERY</span>
              <h3>菜色實拍樣式一覽</h3>
              <p>原汁原味呈現辦桌合菜與人氣單點熱炒實拍，點擊切換瀏覽。</p>
            </div>

            <div class="dish-tabs">
              <input id="dish-tab-banquet" type="radio" name="dish-gallery-tab" class="dish-radio" checked>
              <input id="dish-tab-alacarte" type="radio" name="dish-gallery-tab" class="dish-radio">

              <div class="dish-tab-bar" role="tablist" aria-label="切換合菜與單點菜色實拍">
                <label for="dish-tab-banquet" class="dish-tab-btn">
                  <strong>合菜菜色樣式</strong>
                  <span>{{ banquetDishes.length }} 道</span>
                </label>
                <label for="dish-tab-alacarte" class="dish-tab-btn">
                  <strong>單點熱炒實拍</strong>
                  <span>{{ alaCarteDishes.length }} 道</span>
                </label>
              </div>

              <div class="dish-tab-panels">
                <ul class="dish-circle-grid dish-panel dish-panel--banquet">
                  <li v-for="dish in banquetDishes" :key="dish.name" class="dish-circle-card">
                    <div class="dish-circle-frame">
                      <NuxtImg
                        :src="dish.src"
                        :width="dish.width"
                        :height="dish.height"
                        :alt="dish.name"
                        class="dish-circle-img"
                        :style="{ objectPosition: dish.position }"
                        format="webp"
                        sizes="180px md:240px"
                        loading="lazy"
                      />
                    </div>
                    <h4>{{ dish.name }}</h4>
                    <p>{{ dish.desc }}</p>
                  </li>
                </ul>

                <ul class="dish-circle-grid dish-panel dish-panel--alacarte">
                  <li v-for="dish in alaCarteDishes" :key="dish.name" class="dish-circle-card">
                    <div class="dish-circle-frame">
                      <NuxtImg
                        :src="dish.src"
                        :width="dish.width"
                        :height="dish.height"
                        :alt="dish.name"
                        class="dish-circle-img"
                        :style="{ objectPosition: dish.position }"
                        format="webp"
                        sizes="180px md:240px"
                        loading="lazy"
                      />
                    </div>
                    <h4>{{ dish.name }}</h4>
                    <p>{{ dish.desc }}</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 分類菜單 -->
          <div class="menu-groups">
            <div v-for="group in menuGroups" :key="group.category" class="menu-group">
              <h3 class="menu-group-title">{{ group.category }}</h3>
              <ul class="menu-list">
                <li v-for="d in group.items" :key="d.name" class="menu-item">
                  <div class="menu-item-head">
                    <span class="menu-bullet" aria-hidden="true" />
                    <strong>{{ d.name }}</strong>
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
              sizes="480px md:640px"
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
