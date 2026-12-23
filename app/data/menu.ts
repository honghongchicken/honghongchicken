export type DishCategory = '招牌必點' | '古早味主食' | '人氣熱炒' | '時蔬與湯品'

export interface Dish {
  name: string
  category: DishCategory
  price?: number
  note?: string
  featured?: boolean
  image?: string
}

/**
 * 人氣精選菜單：菜名取自 Google 地圖與美食評論多方記載的常見品項。
 * 實際供應菜色與價格以現場菜單為準（不自行編造價格）。
 * 取得現行價目表後填入 price 欄位即可自動顯示；清空陣列時頁面改顯示「來電洽詢」。
 */
export const menu: Dish[] = [
  {
    name: '古法原木甕缸雞',
    category: '招牌必點',
    featured: true,
    note: '鎮店招牌。以原木柴火高溫悶烤，外皮金黃酥脆、肉質軟嫩多汁，隨餐附上烤雞精華雞油與胡椒鹽，建議來電提前預訂。',
  },
  {
    name: '雞油麵線',
    category: '古早味主食',
    note: '拌入烤雞滴落的濃郁雞油與油蔥香氣，滑順涮嘴。',
  },
  {
    name: '古早味雞油飯',
    category: '古早味主食',
    note: '粒粒分明的白飯淋上香濃雞油，簡單卻最令人回味。',
  },
  {
    name: '哄哄香小炒',
    category: '人氣熱炒',
    note: '大火快炒鹹香夠味，下飯又適合小酌的招牌熱炒。',
  },
  {
    name: '蔥爆山豬肉',
    category: '人氣熱炒',
    note: '彈牙山豬肉搭佐大量青蔥快炒，鍋氣十足。',
  },
  {
    name: '四季香肥腸',
    category: '人氣熱炒',
    note: '外酥內嫩的肥腸配上爽脆四季豆，聚餐必點。',
  },
  {
    name: '三杯中卷',
    category: '人氣熱炒',
    note: '九層塔、老薑與麻油香氣交織，鮮彈入味。',
  },
  {
    name: '鳳梨蝦球',
    category: '人氣熱炒',
    note: '飽滿蝦仁酥炸搭配酸甜鳳梨，大人小孩都喜愛。',
  },
  {
    name: '松阪豬',
    category: '人氣熱炒',
    note: '口感脆嫩帶油香，鹹香迷人。',
  },
  {
    name: '鐵板豆腐',
    category: '人氣熱炒',
    note: '滑嫩豆腐裹上濃郁醬汁，熱騰騰上桌香氣四溢。',
  },
  {
    name: '高山金針花',
    category: '時蔬與湯品',
    note: '清脆爽口、保留山菜自然清甜。',
  },
  {
    name: '鳳脂高麗菜',
    category: '時蔬與湯品',
    note: '大火快炒脆甜多汁，清爽解膩。',
  },
  {
    name: '脆筍肚片湯',
    category: '時蔬與湯品',
    note: '鮮甜脆筍與軟嫩豬肚慢熬，溫潤順口。',
  },
]
