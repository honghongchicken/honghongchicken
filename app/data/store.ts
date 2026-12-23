/** 店家資料的唯一來源：頁面文字、SEO 與 JSON-LD 都讀這裡。 */
export const store = {
  // ── 以下來自名片 ──
  name: '哄哄香甕缸雞',
  nameEn: 'Hong Hong Urn-Roasted Chicken',
  slogan: '原木烘烤・香酥多汁',
  services: [
    { title: '精緻料理', text: '原木烘烤的甕缸雞與各式料理。' },
    { title: '各式熱炒', text: '除了甕缸雞，也供應各式熱炒。' },
    { title: '家庭聚餐', text: '歡迎全家大小來聚餐。' },
    { title: '公司辦桌', text: '公司聚會、辦桌，歡迎來電洽詢。' },
  ],
  phones: [
    { label: '(07) 891-2788', tel: '+88678912788' },
    { label: '0918-290492', tel: '+886918290492' },
  ],
  hours: [
    { label: '星期一、三、四', time: '下午 4:00 – 晚上 12:00', days: ['Monday', 'Wednesday', 'Thursday'], opens: '16:00', closes: '23:59' },
    { label: '星期五、六、日', time: '上午 11:30 – 晚上 12:00', days: ['Friday', 'Saturday', 'Sunday'], opens: '11:30', closes: '23:59' },
  ],
  closedNote: '星期二公休',
  holidayNote: '遇國定假日連假不休',

  // ── 地址與 Facebook 已比對店家粉絲專頁；留空字串即自動隱藏 ──
  address: { city: '高雄市', district: '小港區', street: '大平路79號', postalCode: '812' },
  facebook: 'https://www.facebook.com/profile.php?id=61578722343176',

  // ── 尚未取得 ──
  line: '', // 例：https://line.me/R/ti/p/@xxxx
}
