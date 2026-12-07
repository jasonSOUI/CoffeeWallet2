# ☕ CoffeeWallet v3.0 — Apple Wallet 風格超商寄杯手機應用

以 **Stitch** 設計、**Apple Wallet 卡片堆疊風**打造的行動優先（Mobile-First）咖啡寄杯與極速取杯 Web App（PWA）。
採用 **Vite + React + TypeScript + Tailwind CSS**，支援部署於 **Cloudflare Pages**，並以 **Supabase PostgreSQL**（含原子性 RPC 交易保護）作為後端資料庫。

---

## 🌟 核心特色

1. **Apple Wallet 卡片堆疊介面**：依咖啡系列（特選／濃萃／美式／拿鐵／特調）呈現不同實體卡片質感，點擊堆疊卡片可切換焦點卡，點擊主卡即展開大字餘額出示畫面。
2. **⚡ 每日特快取杯**：自動依最近使用紀錄置頂常喝品項，單手一鍵 `-1` 並提供 iOS Bottom Sheet 二次確認防手滑。
3. **♻️ 已喝完品項展開與再加購**：剩餘為 0 的品項自動收納於「顯示已喝完品項」折疊區，隨時可展開直接「再次加購」，不需重複建立同名品項。
4. **🛡️ Supabase RPC 原子性交易保護**：提供 `supabase_rpc.sql` 資料庫函式，將「杯數變動」與「歷程寫入／刪除」包在單一 Transaction 中；未執行前也會自動相容降級運作。
5. **🌗 深／淺色主題與 PWA 支援**：支援深色 OLED 質感與淺色暖瓷風格，並內建 `manifest.json` 方便手機「加入主畫面」。

---

## 🚀 本機開發

```bash
npm install
npm run dev
```

建置正式版本：

```bash
npm run build
```

---

## 🗄️ Supabase 設定步驟

1. **初次建表**（若為全新專案）：在 Supabase **SQL Editor** 執行 `supabase_setup.sql`。
2. **升級原子性交易保護（推薦）**：在 Supabase **SQL Editor** 執行 `supabase_rpc.sql`，建立以下 4 個 RPC 函式：
   - `cw_redeem_coffee`（取杯扣減 + 寫入紀錄）
   - `cw_topup_coffee`（加購累加 + 寫入紀錄）
   - `cw_create_coffee_item`（建立品項 + 寫入紀錄）
   - `cw_delete_coffee_log`（刪除紀錄 + 自動復原杯數）

---

## ☁️ 部署至 Cloudflare Pages

1. 將此分支（`feat/stitch-mobile-ui`）推送至 GitHub。
2. 登入 **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，選擇 `CoffeeWallet2` 儲存庫。
3. 設定建置參數：
   - **Framework preset**：`Vite`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node version**（選填環境變數）：`NODE_VERSION = 20`（或 `22`）
4. 點擊 **Save and Deploy**：
   - Cloudflare Pages 會自動為 `feat/stitch-mobile-ui` 產生專屬的 **Branch Preview URL**，可直接在手機開啟並測試「加入主畫面」。
   - 專案已內建 `public/_redirects`（`/* /index.html 200`）以支援 SPA 路由。

---

## 🔑 一鍵導入連線設定

支援跨裝置透過網址參數直接寫入連線資訊：

```text
https://<YOUR_PAGES_DOMAIN>/?setup_url=YOUR_SUPABASE_URL&setup_anon=YOUR_ANON_KEY
```
