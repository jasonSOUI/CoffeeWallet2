# Duck Neo-Brutalism 設計系統規範（可跨專案復用版）

> 萃取自 `duck-job-app` 專案的視覺設計語言。本文件設計為「可直接複製貼上至新專案或提供給 AI Agent／Stitch 參考」的獨立設計憲法。

---

## 1. 設計哲學與視覺識別

**風格名稱**：Duck Neo-Brutalism（溫暖新粗獷主義／普普貼紙風）

### 核心特徵
1. **暖紙點陣畫布**：以溫暖米白 (`#FAF8F5`) 搭配 22px 規則點陣背景，營造手帳／工作台般的親切觸感，避免純白刺眼。
2. **粗墨黑邊框 + 零模糊硬陰影**：所有卡片、按鈕、輸入框、徽章皆採用 `2px solid #18181B`（主要分界線 `3px`）與純黑位移陰影 (`4px 4px 0px #18181B`)，不使用柔化高斯陰影。
3. **普普粉彩貼紙層次**：以 **Duck Yellow (`#FACC15`)** 作為第一視覺焦點，搭配薄荷綠、天空藍、珊瑚粉、丁香紫、暖杏橘等粉彩塊面區分功能模組與分類。
4. **物理按壓微互動**：按鈕與互動卡片在 Hover 時向左上浮起（陰影放大），Active 點擊時向右下壓平（陰影縮小至 `1px`），提供明確的實體鍵帽回饋。
5. **三層字體階層**：幾何展示字體（大標題／大數字）+ 現代無襯線（中文內文）+ 等寬字體（系統標籤／時間／金額／徽章）。

---

## 2. 色彩系統（Color Tokens）

### 基礎畫布與文字
| 角色 | Token 名稱 | Hex 色碼 | 用途說明 |
| :--- | :--- | :--- | :--- |
| 頁面畫布 | `--bg-canvas` | `#FAF8F5` | 全站背景底色（搭配 `#D4D0C8` 點陣） |
| 卡片純白 | `--card-bg` | `#FFFFFF` | 一般內容卡片、輸入框、白色內嵌小卡 |
| 奶油表面 | `--pop-cream` | `#FFFDF9` | 側邊欄、次級容器、底部導覽列底色 |
| 主文字／邊框 | `--text-main` / `--border-color` | `#18181B` | 所有標題、粗邊框、硬陰影色 |
| 次要文字 | `--text-muted` | `#52525B` | 副標題、說明文字、未選取導覽項目 |

### 品牌主色與互動高亮
| 角色 | Token 名稱 | Hex 色碼 | 用途說明 |
| :--- | :--- | :--- | :--- |
| 品牌主黃 | `--duck-yellow` | `#FACC15` | 主要 CTA 按鈕、品牌標頭、Active 狀態、焦點主卡 |
| 主黃懸停 | `--duck-yellow-hover` | `#EAB308` | 主按鈕 Hover 狀態 |
| 淡黃高亮 | `yellow-hover-bg` | `#FEF9C3` | 卡片 Hover 背景、次級強調底色 |
| 極淡黃輸入 | `yellow-focus-bg` | `#FEFCE8` | 輸入框 Focus 狀態背景 |

### 普普粉彩貼紙色（分類／模組／狀態）
| 色系 | 粉彩底色（卡片／徽章） | 飽和強調色（圖表／狀態） | 建議用途 |
| :--- | :--- | :--- | :--- |
| **Mint 薄荷綠** | `#A7F3D0` | `#34D399` / `#10B981` | 成功狀態、系統上線、正向加購、拿鐵／清新分類 |
| **Sky 天空藍** | `#BAE6FD` | `#38BDF8` | 資訊分析、帳單／統計、美式分類 |
| **Coral 珊瑚粉** | `#FECDD3` | `#FB7185` / `#E11D48` | 刪除／登出／警告、重要金額、特調分類 |
| **Lilac 丁香紫** | `#E9D5FF` | `#C084FC` | 紀錄單／訂閱／特殊分類 |
| **Amber 奶油黃** | `#FDE68A` | `#FBBF24` | 收藏、精選標籤 |
| **Peach 暖杏橘** | `#FED7AA` | `#FB923C` | 濃萃／購物／管理分類 |
| **Lime 青檸綠** | `#D9F99D` | `#84CC16` | 系統設定、輔助標籤 |
| **Indigo 粉靛紫** | `#C7D2FE` | `#818CF8` | 遊戲／帳號／輔助分類 |

---

## 3. 字體排版規範（Typography）

### Google Fonts 載入
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;700;800&family=JetBrains+Mono:wght@500;600;700;800&family=Noto+Sans+TC:wght@400;500;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

### 字體分工規則
| 層級 | Font Family | 字重 | 使用場景 |
| :--- | :--- | :--- | :--- |
| **Display / 標題與巨型數字** | `'Bricolage Grotesque', 'Noto Sans TC', sans-serif` | `700` / `800` | App 品牌名、頁面主標題、KPI 大數字、卡片餘額 |
| **Body / 介面與繁體中文** | `'Plus Jakarta Sans', 'Noto Sans TC', sans-serif` | `500` / `700` / `800` | 卡片標題、說明內文、按鈕文字、表單標籤 |
| **Mono / 數據與貼紙徽章** | `'JetBrains Mono', monospace` | `700` / `800` | 全大寫副標 (`PERSONAL OS`)、時間戳、百分比、金額、膠囊徽章 |

---

## 4. 圓角、邊框與硬陰影（Shape & Elevation）

### 邊框標準
* 一般元件（卡片、按鈕、輸入框、徽章）：`2px solid #18181B`
* 結構性大分隔線（側邊欄右界、頁首底線、Bottom Sheet 頂線）：`3px solid #18181B`

### 硬陰影階層（Tailwind `boxShadow`）
```ts
boxShadow: {
  'brutal-xs': '1px 1px 0px #18181B',
  'brutal-sm': '2px 2px 0px #18181B',
  'brutal':    '4px 4px 0px #18181B',
  'brutal-lg': '6px 6px 0px #18181B',
  'brutal-xl': '8px 8px 0px #18181B',
}
```

### 圓角標準
* 小型圖示方塊／徽章：`8px` (`rounded-lg`) 或膠囊 `9999px` (`rounded-full`)
* 按鈕／輸入框／小型項目：`12px` (`rounded-xl`) 或 `9999px` (`rounded-full`)
* 主卡片／KPI 卡片：`16px`–`24px` (`rounded-2xl` / `rounded-[24px]`)

---

## 5. 可直接複製的共用 CSS Utility

```css
/* 點陣手帳畫布 */
.nb-canvas {
  background-color: #FAF8F5;
  background-image: radial-gradient(#D4D0C8 1.35px, transparent 1.35px);
  background-size: 22px 22px;
  color: #18181B;
}

/* 標準新粗獷卡片 */
.nb-card {
  background: #FFFFFF;
  border: 2px solid #18181B;
  border-radius: 16px;
  box-shadow: 4px 4px 0px #18181B;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.nb-card-hover:hover {
  background-color: #FEF9C3;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #18181B;
}

/* 按壓手感按鈕 */
.nb-btn {
  border: 2px solid #18181B;
  box-shadow: 3px 3px 0px #18181B;
  font-weight: 700;
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
}

.nb-btn:hover:not(:disabled) {
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0px #18181B;
}

.nb-btn:active:not(:disabled) {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0px #18181B;
}

/* 新粗獷輸入框 */
.nb-input {
  background-color: #FFFFFF;
  border: 2px solid #18181B;
  box-shadow: 2px 2px 0px #18181B;
  color: #18181B;
  transition: all 0.15s ease;
}

.nb-input:focus {
  outline: none;
  background-color: #FEFCE8;
  box-shadow: 4px 4px 0px #18181B;
}

/* 貼紙徽章 */
.nb-badge {
  border: 2px solid #18181B;
  box-shadow: 2px 2px 0px #18181B;
  font-weight: 700;
}
```

---

## 6. 下次新專案快速套用 Prompt（給 AI / Stitch 使用）

> 可直接將以下這段話貼給 AI 助理或 Stitch，即可在新專案中快速還原這套風格：

```text
請採用 Duck Neo-Brutalism（溫暖新粗獷主義／普普貼紙風）設計本專案 UI：
- 畫布背景：暖米白 #FAF8F5 搭配 22px 間距的 #D4D0C8 點陣背景紋理。
- 邊框與陰影：所有卡片、按鈕、輸入框與徽章皆使用 2px solid #18181B 粗墨黑邊框與零模糊硬陰影（4px 4px 0px #18181B，按鈕 3px 3px 0px #18181B），點擊時向右下按壓位移並縮小陰影。
- 配色系統：品牌主色為 Duck Yellow #FACC15（主按鈕與焦點卡），輔以高辨識度普普粉彩貼紙色（薄荷綠 #A7F3D0、天空藍 #BAE6FD、珊瑚粉 #FECDD3、丁香紫 #E9D5FF、暖杏橘 #FED7AA）區分模組與分類，主文字與線條皆為 #18181B。
- 字體組合：標題與大數字使用 Bricolage Grotesque、內文使用 Plus Jakarta Sans + Noto Sans TC、數據標籤與膠囊徽章使用 JetBrains Mono。
```
