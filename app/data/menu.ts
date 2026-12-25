export type DishCategory =
  | '招牌必點'
  | '甕缸烤物與經典熱炒'
  | '酥炸下酒與海鮮佳餚'
  | '沙拉時蔬與古早味主食'

export interface Dish {
  name: string
  category: DishCategory
  price?: number
  note?: string
  featured?: boolean
  image?: string
}

/**
 * 單點菜單：依店家現行菜單整理，不顯示價格（實際價格與當日供應品項以現場菜單為準）。
 * 清空陣列時頁面自動顯示「來電洽詢」。
 */
export const menu: Dish[] = [
  // ── 鎮店招牌 ──
  {
    name: '古法甕缸雞',
    category: '招牌必點',
    featured: true,
    note: '鎮店招牌。以原木柴火高溫悶烤，外皮金黃酥脆、肉質軟嫩多汁，隨餐附上烤雞精華雞油與胡椒鹽，建議來電提前預訂。',
  },

  // ── 分類 1：甕缸烤物與經典熱炒 ──
  { name: '甕缸蝦（檸檬・蒜頭）', category: '甕缸烤物與經典熱炒' },
  { name: '甕缸烤鯖魚', category: '甕缸烤物與經典熱炒' },
  { name: '哄哄香小炒（客家）', category: '甕缸烤物與經典熱炒' },
  { name: '哄哄香豆腐（鐵板）', category: '甕缸烤物與經典熱炒' },
  { name: '蒜泥白肉', category: '甕缸烤物與經典熱炒' },
  { name: '麻油雞佛', category: '甕缸烤物與經典熱炒' },
  { name: '照燒松坂肉', category: '甕缸烤物與經典熱炒' },
  { name: '蔥爆嫩牛肉', category: '甕缸烤物與經典熱炒' },
  { name: '糖醋蜜排骨', category: '甕缸烤物與經典熱炒' },
  { name: '四季香肥腸', category: '甕缸烤物與經典熱炒' },
  { name: '五更腸旺', category: '甕缸烤物與經典熱炒' },
  { name: '薑絲大腸', category: '甕缸烤物與經典熱炒' },
  { name: '紅燒田雞', category: '甕缸烤物與經典熱炒' },
  { name: '蟹肉炒蛋', category: '甕缸烤物與經典熱炒' },

  // ── 分類 2：酥炸下酒與海鮮佳餚 ──
  { name: '豆乳雞', category: '酥炸下酒與海鮮佳餚' },
  { name: '鳳梨鮮蝦球', category: '酥炸下酒與海鮮佳餚' },
  { name: '蔭豉海鮮蚵', category: '酥炸下酒與海鮮佳餚' },
  { name: '九層塔蛤蠣', category: '酥炸下酒與海鮮佳餚' },
  { name: '椒鹽田雞', category: '酥炸下酒與海鮮佳餚' },
  { name: '酥炸花枝丸', category: '酥炸下酒與海鮮佳餚' },
  { name: '酥炸軟肥腸', category: '酥炸下酒與海鮮佳餚' },
  { name: '塔香蚵仔酥', category: '酥炸下酒與海鮮佳餚' },
  { name: '椒鹽嫩子排', category: '酥炸下酒與海鮮佳餚' },
  { name: '香炸銀魚', category: '酥炸下酒與海鮮佳餚' },
  { name: '炸龍珠', category: '酥炸下酒與海鮮佳餚' },
  { name: '鹽酥烏魚腱', category: '酥炸下酒與海鮮佳餚' },
  { name: '五味香中卷', category: '酥炸下酒與海鮮佳餚' },
  { name: '泰式辣中卷', category: '酥炸下酒與海鮮佳餚' },
  { name: '鱈魚（清蒸）', category: '酥炸下酒與海鮮佳餚' },

  // ── 分類 3：沙拉時蔬與古早味主食 ──
  { name: '魚蛋沙拉', category: '沙拉時蔬與古早味主食' },
  { name: '冷筍沙拉', category: '沙拉時蔬與古早味主食' },
  { name: '芹菜炒甘蔗筍', category: '沙拉時蔬與古早味主食' },
  { name: '鳳脂山高麗', category: '沙拉時蔬與古早味主食' },
  { name: '懷鄉桂竹筍', category: '沙拉時蔬與古早味主食' },
  { name: '樹子水蓮', category: '沙拉時蔬與古早味主食' },
  { name: 'XO娃娃菜', category: '沙拉時蔬與古早味主食' },
  { name: '鹹蛋炒苦瓜', category: '沙拉時蔬與古早味主食' },
  { name: '情人的眼淚', category: '沙拉時蔬與古早味主食' },
  { name: '古早味雞油飯', category: '沙拉時蔬與古早味主食' },
  { name: '白飯', category: '沙拉時蔬與古早味主食' },
]
