# PetPet 寵物資訊透明與服務整合平台 Demo

這是一個用於大學電子商務創業企劃報告展示的前端 Demo。網站不包含真實後端、資料庫、登入、金流、地圖 API 或活體交易功能，所有內容皆為前端假資料。

## 技術

- React
- Vite
- Tailwind CSS
- Lucide React icons

## 本機執行

請先安裝 Node.js 18 以上版本。

```bash
npm install
npm run dev
```

啟動後開啟終端機顯示的網址，通常是：

```bash
http://localhost:5173
```

## 建置

```bash
npm run build
```

建置結果會輸出到 `dist` 資料夾。

## 部署到 Vercel

1. 將此專案上傳到 GitHub。
2. 到 Vercel 新增 Project，選擇此 GitHub repository。
3. Framework Preset 選擇 `Vite`。
4. Build Command 使用 `npm run build`。
5. Output Directory 使用 `dist`。
6. 點選 Deploy。

## Demo 範圍

- 首頁 Hero、搜尋欄、核心價值與平台假數據
- 商家搜尋、分類篩選、Verified 與評分篩選
- 商家列表與假地圖展示區
- 商家詳情頁、認證資料、評論、收藏與預約 Modal
- 寵物資訊資料庫與品種資訊 Modal
- 我的收藏 / 預約中心
- 商家合作方案與 B2B 價值展示
