/** 店家資料的唯一來源：頁面文字、SEO 與 JSON-LD 都讀這裡。 */
export const store = {
  // ── 品牌基本資訊（來自名片與粉絲專頁） ──
  name: '哄哄香甕缸雞',
  nameEn: 'Hong Hong Urn-Roasted Chicken',
  slogan: '原木烘烤・香酥多汁',
  subtitle: '高雄小港大坪頂・柴燒古法土雞與台式熱炒',
  intro:
    '坐落高雄小港大坪頂半山腰，以傳統原木柴火慢火甕烤，鎖住土雞的鮮嫩肉汁與金黃酥皮。傍晚賞夕陽、入夜眺望港都夜景，邀您與親友在紅燈籠微光下，共饗一桌道地台味佳餚。',

  highlights: [
    {
      icon: 'fire',
      title: '原木柴燒甕烤',
      desc: '遵循古法大甕以原木慢火烘烤，出爐自帶柴香、皮脆肉嫩多汁。',
    },
    {
      icon: 'view',
      title: '大坪頂夕陽夜景',
      desc: '地勢開闊、鄰近高坪公園，傍晚看落日、入夜遠眺高雄市景燈火。',
    },
    {
      icon: 'parking',
      title: '附設專屬停車場',
      desc: '備有寬敞停車空間，無論家庭出遊或多人聚餐開車前來都便利。',
    },
    {
      icon: 'banquet',
      title: '合菜聚餐與辦桌',
      desc: '室內與半戶外大圓桌座位，家庭聚會、朋友慶生或公司辦桌皆合適。',
    },
  ],

  services: [
    {
      num: '01',
      title: '招牌甕缸雞',
      text: '原木柴火現烤出爐，外皮金黃焦香、雞肉軟嫩帶汁，附贈精華雞油與胡椒鹽。',
    },
    {
      num: '02',
      title: '道地各式熱炒',
      text: '除了招牌烤雞，更供應山產海味、經典台式熱炒、季節時蔬與暖胃湯品。',
    },
    {
      num: '03',
      title: '家庭溫馨聚餐',
      text: '寬敞大圓桌與半戶外微風座位，長輩小孩都能自在享用豐盛合菜。',
    },
    {
      num: '04',
      title: '公司聚會辦桌',
      text: '承接團體聚餐、慶功尾牙與客製合菜辦桌，歡迎提前來電洽詢預約。',
    },
  ],

  phones: [
    { label: '(07) 891-2788', tel: '+88678912788' },
    { label: '0918-290492', tel: '+886918290492' },
  ],

  hours: [
    {
      label: '星期一、三、四',
      time: '下午 4:00 – 晚上 12:00',
      days: ['Monday', 'Wednesday', 'Thursday'],
      opens: '16:00',
      closes: '23:59',
    },
    {
      label: '星期五、六、日',
      time: '上午 11:30 – 晚上 12:00',
      days: ['Friday', 'Saturday', 'Sunday'],
      opens: '11:30',
      closes: '23:59',
    },
  ],
  closedNote: '星期二公休',
  holidayNote: '遇國定假日連假不休',

  // ── 地點與座標（已比對 Google 地圖與店家粉絲專頁；留空字串即自動隱藏） ──
  address: {
    city: '高雄市',
    district: '小港區',
    street: '大平路79號',
    postalCode: '812',
    landmark: '鄰近大坪頂高坪公園・附設停車場',
  },
  geo: {
    lat: 22.5648704,
    lng: 120.3855735,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/%E5%93%84%E5%93%84%E9%A6%99%E7%94%95%E7%BC%B8%E9%9B%9E/@22.5648753,120.3829986,17z/data=!3m1!4b1!4m6!3m5!1s0x346e1cf9b6c17723:0x346686d1931eee63!8m2!3d22.5648704!4d120.3855735!16s%2Fg%2F1pzpq4b0s',
  facebook: 'https://www.facebook.com/profile.php?id=61578722343176',

  // ── 尚未取得 ──
  line: '', // 例：https://line.me/R/ti/p/@xxxx
}
