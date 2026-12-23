# 哄哄香甕缸雞 官網

Nuxt 靜態網站，部署到 GitHub Pages。

## 開發
    npm install
    npm run dev
    npm run generate   # 輸出到 .output/public

## 要改什麼，改哪裡
| 內容 | 檔案 |
|---|---|
| 電話、時間、地址、LINE、Facebook | app/data/store.ts |
| 菜單 | app/data/menu.ts |
| 照片與尺寸 | app/data/media.ts、public/images/ |
| 顏色與字型 | app/assets/css/main.css 最上方的變數 |

## 部署
1. 推到 GitHub 的 main 分支
2. Settings → Pages → Source 選 **GitHub Actions**
3. 若第一次執行早於步驟 2 而失敗，到 Actions 分頁重跑

網址會由 workflow 自動帶入，不需在程式裡填帳號。

## 上線前待確認
- 介紹文字、英文店名、菜系分類待店家確認
- 目前圖片是從名片翻拍裁切，建議換成原始設計檔與實拍照
