export interface EnvSlide {
  id: string
  src: string
  width: number
  height: number
  period: '黃昏景致' | '夜間氛圍'
  title: string
  caption: string
  alt: string
  position?: string
  portrait?: boolean
}

export interface BanquetDish {
  name: string
  desc: string
  src: string
  width: number
  height: number
  position: string
}

/** 黃昏與夜間實拍用餐環境輪播資料（依黃昏至夜間順序排列，來源：referanceAssets 實拍照片） */
export const envSlides: EnvSlide[] = [
  {
    id: 'env-1',
    src: '/images/env/dusk-03.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '傍晚點燈的半戶外用餐區',
    caption: '夕陽西下時分亮起暖黃燈火，露天木桌與室內圓桌自由選擇，氣氛悠閒自在。',
    alt: '黃昏時分亮起燈串的哄哄香半戶外餐廳外觀',
    position: '50% 60%',
  },
  {
    id: 'env-2',
    src: '/images/env/dusk-01.jpg',
    width: 1108,
    height: 1477,
    period: '黃昏景致',
    title: '原木柴火古法大甕',
    caption: '遵循古法以原木慢火直燒大甕，高溫鎖住土雞鮮甜肉汁與金黃酥脆外皮。',
    alt: '燃燒著原木柴火的古法烤雞大甕實拍',
    position: '50% 50%',
    portrait: true,
  },
  {
    id: 'env-3',
    src: '/images/env/dusk-02.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '竹構屋頂與寬敞圓桌大廳',
    caption: '自然通風的竹造空間搭配竹編暖光吊燈，開闊窗景盡覽大坪頂綠意。',
    alt: '竹造屋頂與竹編吊燈下的寬敞大圓桌用餐區',
    position: '50% 55%',
  },
  {
    id: 'env-4',
    src: '/images/env/dusk-04.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '暮色藍調與大圓桌聚餐席',
    caption: '窗外暮色漸深、室內暖燈相映，寬敞大桌容納全家大小與團體聚會。',
    alt: '傍晚暮色藍調窗景與室內多張大圓桌座位',
    position: '50% 55%',
  },
  {
    id: 'env-5',
    src: '/images/env/dusk-05.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '古早味台式辦桌氛圍',
    caption: '紅磚竹簾與復古圓桌轉盤，保留最道地親切的台灣土雞城人情味。',
    alt: '設有大圓桌轉盤與傳統門簾的古早味用餐空間',
    position: '50% 55%',
  },
  {
    id: 'env-6',
    src: '/images/env/dusk-06.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '多人聚會空間與冰涼飲品櫃',
    caption: '備有多款冰涼茶飲、烏梅汁與啤酒，搭配熱騰騰現炒料理暢快解膩。',
    alt: '寬敞圓桌區與備有各式冷飲酒水的冰櫃',
    position: '50% 55%',
  },
  {
    id: 'env-7',
    src: '/images/env/dusk-07.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '鄰近大坪頂公園開闊草坪',
    caption: '坐落大坪頂半山腰、緊鄰綠意草坪，傍晚可遠眺高雄市區天際線。',
    alt: '餐廳旁大坪頂公園草坪與傍晚遠眺市區景色',
    position: '50% 55%',
  },
  {
    id: 'env-8',
    src: '/images/env/dusk-08.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '附設寬敞專屬停車場',
    caption: '餐廳旁即有大片專屬停車空間，家庭出遊或公司團體開車前來免煩惱。',
    alt: '哄哄香甕缸雞附設的寬敞專屬停車場',
    position: '50% 55%',
  },
  {
    id: 'env-9',
    src: '/images/env/dusk-09.jpg',
    width: 1477,
    height: 1108,
    period: '黃昏景致',
    title: '大平路醒目路邊招牌',
    caption: '沿著小港大平路行駛即可看見亮燈的哄哄香大招牌，順著箭頭轉入即達。',
    alt: '大平路旁亮起燈光的哄哄香甕缸雞大型路邊招牌',
    position: '50% 52%',
  },
  {
    id: 'env-10',
    src: '/images/env/night-01.jpg',
    width: 1477,
    height: 1108,
    period: '夜間氛圍',
    title: '夜色紅燈籠與庭園燈串',
    caption: '入夜後暖黃燈串與紅燈籠點亮庭園，大坪頂微風徐徐，最適合與親友舉杯暢談。',
    alt: '哄哄香甕缸雞夜間點亮燈串與紅燈籠的半戶外餐廳全景',
    position: '50% 55%',
  },
  {
    id: 'env-11',
    src: '/images/env/night-02.jpg',
    width: 1108,
    height: 1477,
    period: '夜間氛圍',
    title: '微風徐徐的夜間半戶外木桌',
    caption: '晚風吹拂、燈火通明的半戶外座位，三五好友點一隻烤雞配熱炒最對味。',
    alt: '夜間燈光明亮的半戶外木桌座位區',
    position: '50% 50%',
    portrait: true,
  },
]

/** 合菜菜色樣式實拍介紹（來源：referanceAssets/合菜8500，採圓形輪廓裁切展示） */
export const banquetDishes: BanquetDish[] = [
  {
    name: '古法原木甕缸雞',
    desc: '金黃酥亮外皮、鮮嫩多汁土雞肉，開桌必嚐鎮店招牌。',
    src: '/images/dishes/dish-01.jpg',
    width: 1078,
    height: 1029,
    position: '50% 50%',
  },
  {
    name: '迎賓五福冷盤拼',
    desc: '烏魚子、燻鴨肉、鮑魚沙拉、雞肉捲與蟹味棒澎湃上桌。',
    src: '/images/dishes/dish-02.jpg',
    width: 1108,
    height: 1477,
    position: '50% 58%',
  },
  {
    name: '櫻花蝦鹹蛋黃米糕',
    desc: '竹籠熱蒸彈牙油飯，鋪滿香酥櫻花蝦與金黃鹹蛋黃。',
    src: '/images/dishes/dish-03.jpg',
    width: 1108,
    height: 1477,
    position: '50% 56%',
  },
  {
    name: '蒜蓉清蒸鮮大蝦',
    desc: '開背鮮蝦佐滑嫩豆腐與濃郁蒜蓉醬汁，鮮甜彈牙。',
    src: '/images/dishes/dish-04.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '炭香蜜汁豬肋排',
    desc: '炙烤焦香入味、撒上白芝麻搭洋蔥與鮮檸檬解膩。',
    src: '/images/dishes/dish-05.jpg',
    width: 1108,
    height: 1477,
    position: '50% 54%',
  },
  {
    name: '破布子清蒸鮮魚',
    desc: '古早味甘醇樹子搭配薑絲蔥絲清蒸，保留魚肉細嫩鮮美。',
    src: '/images/dishes/dish-06.jpg',
    width: 1108,
    height: 1477,
    position: '50% 50%',
  },
  {
    name: '古早味海鮮羹',
    desc: '豐富蝦仁、白菜、木耳與鮮味食材慢火熬煮，經典辦桌味。',
    src: '/images/dishes/dish-07.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '藥膳養生全雞鍋',
    desc: '紅棗與溫潤中藥材文火燉煮，湯頭甘醇暖心暖胃。',
    src: '/images/dishes/dish-08.jpg',
    width: 1108,
    height: 1477,
    position: '50% 58%',
  },
  {
    name: '金勾鮮炒娃娃菜',
    desc: '大火快炒鎖住脆嫩清甜，清爽平衡整桌佳餚風味。',
    src: '/images/dishes/dish-09.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '季節鮮果拼盤',
    desc: '嚴選當季香甜紅龍果與爽脆芭樂，為聚餐畫下清爽句點。',
    src: '/images/dishes/dish-10.jpg',
    width: 1108,
    height: 1477,
    position: '48% 55%',
  },
]

export interface TakeawayPhoto {
  src: string
  width: number
  height: number
  tag: string
  alt: string
  position: string
}

/** 外帶手扒烤雞實拍（來源：referanceAssets/外帶手扒考雞） */
export const takeawayPhotos: TakeawayPhoto[] = [
  {
    src: '/images/takeaway/chicken.jpg',
    width: 1108,
    height: 1477,
    tag: '現烤全雞・錫箔鎖汁',
    alt: '剛出爐整隻金黃油亮的外帶手扒甕缸烤雞',
    position: '50% 52%',
  },
  {
    src: '/images/takeaway/box.jpg',
    width: 1108,
    height: 1477,
    tag: '喜氣大紅・手提禮盒',
    alt: '哄哄香甕缸雞大紅色品牌手提外帶禮盒',
    position: '50% 45%',
  },
]

/** 單點熱炒菜色實拍介紹（來源：referanceAssets/單點菜色，採圓形輪廓裁切展示） */
export const alaCarteDishes: BanquetDish[] = [
  {
    name: '古法甕缸雞（全雞）',
    desc: '整隻金黃酥亮現烤出爐，隨附防燙手扒手套與特調胡椒鹽。',
    src: '/images/alacarte/ac-14.jpg',
    width: 864,
    height: 1152,
    position: '50% 45%',
  },
  {
    name: '哄哄香豆腐（鐵板）',
    desc: '滋滋作響冒熱氣的嫩豆腐裹滿醬香，配飯必點招牌。',
    src: '/images/alacarte/ac-01.jpg',
    width: 1108,
    height: 1477,
    position: '50% 56%',
  },
  {
    name: '蔥爆嫩牛肉',
    desc: '大火快炒鎖住肉汁，青蔥與洋蔥香氣撲鼻下飯。',
    src: '/images/alacarte/ac-02.jpg',
    width: 1108,
    height: 1477,
    position: '50% 50%',
  },
  {
    name: '蔭豉海鮮蚵',
    desc: '飽滿鮮蚵搭滑嫩豆腐與古早味豆豉，鹹香濃郁。',
    src: '/images/alacarte/ac-03.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '塔香蚵仔酥',
    desc: '金黃酥脆鮮蚵佐香酥九層塔與古早味蝦餅、胡椒鹽。',
    src: '/images/alacarte/ac-04.jpg',
    width: 1108,
    height: 1477,
    position: '50% 48%',
  },
  {
    name: '金沙酥炸中卷',
    desc: '鮮彈中卷酥炸裹上鹹蛋黃金沙，鹹香涮嘴超下酒。',
    src: '/images/alacarte/ac-05.jpg',
    width: 1108,
    height: 1477,
    position: '50% 50%',
  },
  {
    name: '三杯杏鮑菇',
    desc: '老薑片、麻油與九層塔收汁入味，厚切多汁彈牙。',
    src: '/images/alacarte/ac-06.jpg',
    width: 1108,
    height: 1477,
    position: '50% 54%',
  },
  {
    name: '月亮蝦餅',
    desc: '外皮金黃薄脆、內餡飽滿彈牙，搭配酸甜泰式沾醬。',
    src: '/images/alacarte/ac-07.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '柴魚炸豆腐',
    desc: '酥炸雞蛋豆腐淋上甘醇醬汁，鋪滿舞動柴魚與蔥花。',
    src: '/images/alacarte/ac-08.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '香炸銀魚',
    desc: '酥脆鮮香小銀魚搭配繽紛蝦餅與胡椒鹽，大人小孩都愛。',
    src: '/images/alacarte/ac-09.jpg',
    width: 1108,
    height: 1477,
    position: '50% 48%',
  },
  {
    name: '古早味雞油麵線',
    desc: '拌入烤雞滴落精華雞油、蒜酥與油蔥，滑順濃香。',
    src: '/images/alacarte/ac-10.jpg',
    width: 1108,
    height: 1477,
    position: '50% 50%',
  },
  {
    name: '涼拌過貓沙拉',
    desc: '脆嫩翠綠過貓淋上滑順美乃滋與香酥花生粉，清爽開胃。',
    src: '/images/alacarte/ac-11.jpg',
    width: 1108,
    height: 1477,
    position: '50% 50%',
  },
  {
    name: '冷筍沙拉',
    desc: '爽脆清甜涼筍淋上經典美乃滋與繽紛巧克力米，消暑解膩。',
    src: '/images/alacarte/ac-16.jpg',
    width: 784,
    height: 803,
    position: '48% 50%',
  },
  {
    name: '鹹蛋炒苦瓜',
    desc: '白玉苦瓜清脆回甘，裹上濃香鹹蛋黃與蔥花，經典下飯。',
    src: '/images/alacarte/ac-15.jpg',
    width: 797,
    height: 855,
    position: '48% 50%',
  },
  {
    name: '破布子炒龍鬚菜',
    desc: '大火快炒保留龍鬚菜清脆鮮甜，佐甘醇樹子提味。',
    src: '/images/alacarte/ac-12.jpg',
    width: 1108,
    height: 1477,
    position: '50% 52%',
  },
  {
    name: '脆筍肚片湯',
    desc: '慢熬乳白鮮甜湯頭，軟嫩豬肚搭爽脆筍片溫潤解膩。',
    src: '/images/alacarte/ac-13.jpg',
    width: 1108,
    height: 1477,
    position: '50% 54%',
  },
]

