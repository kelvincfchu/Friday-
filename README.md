# Friday · 旅行小助手

純前端網頁 app，冇後台、冇 API key。每位使用者嘅旅程只存喺自己部機嘅瀏覽器（localStorage），朋友之間唔會見到對方資料。

## 放上網（揀一個）

### A. Netlify Drop（最快，約 1 分鐘）
1. 打開 https://app.netlify.com/drop
2. 將呢個資料夾成個拖落去
3. 得到網址，send 俾朋友。未登記帳戶嘅臨時網址約 1 小時後失效，登記免費帳戶認領就會保留

### B. GitHub Pages（免費、長期）
1. 喺 GitHub 開一個新 repo（例如 `friday`），設為 Public
2. 將呢個資料夾入面所有檔案（包括 `.github` 同 `.nojekyll`）上傳
3. Settings → Pages → Source 揀 "GitHub Actions"
4. 等 1–2 分鐘，網址係 `https://<你嘅用戶名>.github.io/friday/`

### C. Cloudflare Pages／Vercel
New project → Direct upload（或連 repo）→ 成個資料夾，Build command 留空，Output directory 用 `.`

## 朋友點用
- 手機開網址 → Safari「分享」→「加入主畫面」／Chrome「安裝 app」，就會以 Friday 圖示獨立開啟
- 想分享行程：app 入面「分享旅程」會產生分享碼，朋友喺「匯入分享碼」貼上

## 注意
- 地圖用 OpenStreetMap 公開圖塊，適合少量人試用；大量使用請換有 API key 嘅圖塊服務
- 景點價錢同交通費係約數，出發前請以官方資料為準
- 內置目的地：墨西哥城、東京、芝加哥；其他城市用網上資料搜尋（需要網絡）
