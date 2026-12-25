export interface FestivePlan {
  id: string
  tier: string
  badge?: string
  featured?: boolean
  price: number
  priceDisplay: string
  serviceChargeNote?: string
  servings: string
  dishCount: string
  highlight: string
  dishes: string[]
}

export interface FestiveEvent {
  id: 'ny2027' | 'cny2027' | 'weekday'
  tabLabel: string
  tabSub: string
  kicker: string
  title: string
  titleMobileLines?: [string, string]
  period: string
  blessingTitle: string
  blessing: string
  notice: string
  contactNote?: string
  validFrom?: string
  validThrough?: string
  plans: FestivePlan[]
}

/**
 * 2027 跨年桌菜與 2027 春節期間（除夕–初四）團圓合菜資料
 * 完整對應店家現場正式菜單，同時作為頁面 UI 與 SEO / AEO / GEO JSON-LD 唯一資料來源。
 */
export const festiveEvents: FestiveEvent[] = [
  {
    id: 'ny2027',
    tabLabel: '2027 跨年桌菜',
    tabSub: '跨年限定',
    kicker: 'NEW YEAR 2027 BANQUET',
    title: '迎接 2027 跨年團聚桌菜',
    period: '2027 跨年檔期限定',
    blessingTitle: '辭舊迎新 2027・鴻運當頭好彩頭',
    blessing:
      '告別 2026、歡喜迎接 2027！在大坪頂璀璨夜色與原木柴火香氣中與摯愛親友圍桌舉杯，祝您新的一年鴻運當頭、闔家平安、歲歲年年好食光！',
    notice: '6–10 人聚餐皆宜，跨年席次有限，歡迎提前來電預訂。',
    validFrom: '2026-12-31',
    validThrough: '2027-01-03',
    plans: [
      {
        id: 'ny-6200',
        tier: '歡聚經典席',
        badge: '高 CP 值首選',
        price: 6200,
        priceDisplay: 'NT$ 6,200',
        servings: '適合人數：10人',
        dishCount: '精選 9 道佳餚',
        highlight: '招牌甕缸雞領軍，搭配綜合海鮮米粉湯、蟹肉海鮮羹與白灼大蝦，澎湃滿足。',
        dishes: [
          '招牌甕缸雞',
          '賜喜大拼盤',
          '蟹肉海鮮羹',
          '綜合海鮮米粉湯（內含鯛魚片、蝦、蛤蜊、生蚵）',
          '椒鹽嫩子排',
          '炸物大拼盤（魚蛋沙拉、蝦球）',
          '白灼大蝦',
          '季節時蔬',
          '甜點',
        ],
      },
      {
        id: 'ny-7500',
        tier: '豪華跨年席',
        badge: '跨年人氣推薦',
        featured: true,
        price: 7500,
        priceDisplay: 'NT$ 7,500',
        servings: '適合人數：10人',
        dishCount: '澎湃 10 道饗宴',
        highlight: '升級烏魚子大拼盤、海鮮魚翅羹、德國豬腳、蒜泥蒸大蝦與清蒸鮮時魚，宴客氣派滿分。',
        dishes: [
          '招牌甕缸雞',
          '烏魚子大拼盤',
          '海鮮魚翅羹',
          '綜合海鮮米粉湯（內含鯛魚片、蝦、蛤蜊、生蚵）',
          '糖醋蜜排骨',
          '德國豬腳',
          '蒜泥蒸大蝦',
          '清蒸鮮時魚',
          '季節時蔬',
          '甜點',
        ],
      },
    ],
  },
  {
    id: 'cny2027',
    tabLabel: '2027 春節團圓席',
    tabSub: '除夕–初四',
    kicker: 'LUNAR NEW YEAR 2027',
    title: '2027 春節期間（除夕–初四）團圓年菜',
    titleMobileLines: ['2027 春節期間', '（除夕–初四）團圓年菜'],
    period: '2027 春節除夕至初四限定',
    blessingTitle: '金羊獻瑞迎新春・2027 三陽開泰、洋洋得意',
    blessing:
      '歡慶 2027 丁未金羊年！除夕圍爐至初四走春，免去備料辛勞，來大坪頂共享古法甕缸雞與澎湃年菜，祝您闔家吉慶滿堂、年年有餘！',
    notice: '春節期間（除夕–初四）另加收一成服務費，席次有限請儘早預訂。',
    validFrom: '2027-02-05',
    validThrough: '2027-02-09',
    plans: [
      {
        id: 'cny-7800',
        tier: '闔家福氣團圓席',
        badge: '家庭圍爐熱銷',
        price: 7800,
        priceDisplay: 'NT$ 7,800',
        serviceChargeNote: '另加收 10% 服務費',
        servings: '適合人數：10人',
        dishCount: '豐盛 12 道年菜',
        highlight: '集結招牌甕缸雞、家聚五福大拼盤、櫻花蝦蛋黃米糕、炭烤豬肋排與清蒸海鱸魚，道道經典。',
        dishes: [
          '招牌甕缸雞',
          '家聚五福大拼盤（烏魚子、鮑魚片、鴨肉捲、金棗雞肉捲、蟹肉棒）',
          '蟹肉海鮮羹',
          '櫻花蝦蛋黃米糕',
          '炭烤豬肋排',
          '清蒸海鱸魚',
          '美味雙喜（花枝丸、蝦球）',
          '蒜泥蒸大蝦',
          '一品養生雞湯',
          'XO醬娃娃菜',
          '水果',
          '甜點',
        ],
      },
      {
        id: 'cny-9600',
        tier: '金羊御膳尊榮席',
        badge: '頂級圍爐首選',
        featured: true,
        price: 9600,
        priceDisplay: 'NT$ 9,600',
        serviceChargeNote: '另加收 10% 服務費',
        servings: '適合人數：10人',
        dishCount: '頂級 12 道御宴',
        highlight: '豪邁端出龍蝦大拼盤、魚翅海鮮羹、清蒸海石斑、五味鮑魚與功夫菜雞仔豬肚鱉，長輩讚不絕口。',
        dishes: [
          '招牌甕缸雞',
          '龍蝦大拼盤（龍蝦、鴨肉捲、金棗雞肉捲、蟹肉棒）',
          '魚翅海鮮羹',
          '雙臘腸蛋黃米糕',
          '筍乾大元蹄',
          '清蒸海石斑',
          '哄哄香五味鮑魚',
          '大蝦粉絲煲',
          '雞仔豬肚鱉',
          '金絲干貝燴白津',
          '水果',
          '甜點',
        ],
      },
    ],
  },
  {
    id: 'weekday',
    tabLabel: '平日合菜桌菜',
    tabSub: '常態供應',
    kicker: 'WEEKDAY BANQUET MENU',
    title: '平日聚餐・辦桌合菜菜單',
    period: '常態供應・歡迎提前預約',
    blessingTitle: '原木柴燒宴佳賓・闔家公司聚餐首選',
    blessing:
      '無論是家族慶生、親友敘舊或公司尾牙春酒辦桌，三款經典十人合菜從海陸鮮味到招牌甕缸雞一次備齊，讓每一場聚會賓主盡歡。',
    notice: '歡迎提前預約合菜，亦可電洽 0918-290492 施小姐。',
    contactNote: '0918-290492 施小姐',
    plans: [
      {
        id: 'wd-7200',
        tier: '經典聚餐席',
        price: 7200,
        priceDisplay: 'NT$ 7,200',
        servings: '適合人數：10人',
        dishCount: '精選 11 道佳餚',
        highlight: '招牌甕缸雞搭配家聚五福大拼盤、蟹肉海鮮羹、清蒸鮮時魚與養生百菇雞湯。',
        dishes: [
          '家聚五福大拼盤',
          '蟹肉海鮮羹',
          '招牌甕缸雞',
          '清蒸鮮時魚',
          '糖醋蜜排骨',
          '巧手鮮魷',
          '櫻花蝦蛋黃米糕',
          '季節時蔬',
          '養生百菇雞湯',
          '甜點',
          '水果',
        ],
      },
      {
        id: 'wd-8500',
        tier: '海陸豐盛席',
        badge: '人氣推薦',
        featured: true,
        price: 8500,
        priceDisplay: 'NT$ 8,500',
        servings: '適合人數：10人',
        dishCount: '澎湃 11 道饗宴',
        highlight: '升級烏魚子大拼盤、海鮮魚刺羹、清蒸石斑、碳烤豬肋排、蒜蓉蒸大蝦與養生藥膳燉鰻。',
        dishes: [
          '烏魚子大拼盤',
          '海鮮魚刺羹',
          '招牌甕缸雞',
          '清蒸石斑',
          '碳烤豬肋排',
          '蒜蓉蒸大蝦',
          '櫻花蝦蛋黃米糕',
          '季節時蔬',
          '養生藥膳燉鰻',
          '甜點',
          '水果',
        ],
      },
      {
        id: 'wd-9500',
        tier: '頂級尊榮席',
        badge: '尊榮御宴',
        price: 9500,
        priceDisplay: 'NT$ 9,500',
        servings: '適合人數：10人',
        dishCount: '頂級 11 道御宴',
        highlight: '端出龍蝦大拼盤、樹子蒸石斑、虎掌燴代子與功夫湯品雞仔豬肚鱉，體面宴客首選。',
        dishes: [
          '龍蝦大拼盤',
          '海鮮魚刺羹',
          '招牌甕缸雞',
          '樹子蒸石斑',
          '碳烤豬肋排',
          '虎掌燴代子',
          '櫻花蝦蛋黃米糕',
          '季節時蔬',
          '雞仔豬肚鱉',
          '甜點',
          '水果',
        ],
      },
    ],
  },
]

