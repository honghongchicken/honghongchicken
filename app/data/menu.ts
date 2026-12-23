export interface Dish { name: string; price?: number; note?: string; image?: string }

/**
 * 菜單。目前只有菜名，取自 Google 地圖的顧客評論（非官方菜單，待店家確認）。
 * 取得現行菜單後填入價格：{ name: '菜名', price: 0, note: '說明', image: '/images/dish.jpg' }
 * 清空陣列時頁面顯示「來電洽詢」。
 */
export const menu: Dish[] = [
  { name: '甕缸雞', note: '招牌，原木烘烤' },
  { name: '雞油飯' },
  { name: '乾拌麵線' },
  { name: '松阪豬' },
  { name: '鐵板豆腐' },
]
