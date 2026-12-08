# 喵屋 MEOW HOUSE 網站初稿

這是可部署到 Cloudflare Pages 的靜態網站檔案。

## 檔案
- `index.html`：網站內容
- `style.css`：品牌色彩、排版、手機版樣式
- `script.js`：手機導覽選單與 Google 地圖連結
- `images/`：放入喵屋實際商品與店面照片

## 上傳 GitHub
1. 在 GitHub 建立 `meow-house-website` 儲存庫（建議 Private）。
2. 進入儲存庫，選 Add file → Upload files。
3. 解壓縮本 ZIP，將 `index.html`、`style.css`、`script.js`、`README.md` 和 `images` 資料夾上傳（不要只上傳 ZIP）。
4. 按 Commit changes。

## 發布建議
因為這是營業品牌的行銷網站，建議使用 Cloudflare Pages 發布，而非把 GitHub Pages 當作商業網站主機。
1. 登入 Cloudflare，進入 Workers & Pages。
2. Create application → Pages → Connect to Git。
3. 選擇 GitHub 與 `meow-house-website`。
4. Framework preset 選 None，Build command 留空，Build output directory 設為 `/`（若介面要求相對路徑則填 `.`）。
5. 部署完成後會取得 `*.pages.dev` 網址。

## 公開前請補齊
- `index.html` 的地址、營業時間、電話或 LINE。
- `script.js` 的 `googleMapsUrl`。
- 用喵屋實際商品照片替換目前 CSS 示意圖。

## 配方保密
目前文案只描述香氣、茶韻與文化背景，不揭露實際香料種類、比例、配方、製程或供應商。

## 價格提醒
網站價格目前沿用規劃區間：厚片 NT$40–45、香料拿鐵 NT$60–70、小歇組合 NT$85–100。正式公開前請確認實際售價。
