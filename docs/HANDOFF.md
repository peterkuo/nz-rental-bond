# nz-rental-bond 接手紀錄

## 專案定位與地區標記
- **產品名稱**：NZ Rental Bond & Increase（中文：紐西蘭租屋押金與漲租核對）
- **Slug / 預定 Repo**：`nz-rental-bond` / `peterkuo/nz-rental-bond`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NZ`**（公開清單 `webApps` 標記 `data-region="NZ"`）。
- **語系政策**：產品內文 UI 支援 `[en]`（其餘語系自動回退 `en`）；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並附紐西蘭／NZ 標示。
- **目前版本**：`v002 · Beta`（`version.js` 為 `v002`，頁首低調純文字顯示 `v002 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生 PNG 圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為零 CDN 單檔離線包，保留 `#moreApps`（固定 `https://peterkuo.github.io/webApps/`）與 `#feedback`（固定前綴 `https://peterkuo.github.io/webApps/feedback/`）精確白名單外部連結，並內嵌完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-rental-bond --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-rental-bond
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：本機獨立 Git 已完成初始化（`main` 分支）與 `v001 · Beta` 乾淨提交，尚未建立 GitHub 遠端倉或推送。
- **待辦交接**：**待 GH 發布員統一建倉（`peterkuo/nz-rental-bond` Public）、推送 `main`、啟用 GitHub Pages（`main` `/` 根目錄）並投遞 `directory-queue`（標記 `data-region="NZ"` 與 `Beta` 標籤）。**
- **預定正式網址**：`https://peterkuo.github.io/nz-rental-bond/`
- **Local 測試清單**：已透過 `catalog.mjs --add nz-rental-bond "NZ Rental Bond & Increase"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 180 / 192 / 512 px 幾何屋頂與押金條 PNG 圖示）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：20/20 PASS（涵蓋 NZ RTA 4 週押金 + 2 週預付 + 2025-12-01 寵物押金 +2 週、12 個月閏年／月底日曆邊界、60 天／28 天通知與 s 136 送達工作天數、押金補差額、`[en]` 回退、18 語 `directory-names.json`、雙導流白名單與孤兒控件掃描）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-rental-bond --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-rental-bond`（`concurrency-gate` 保護下）：PASS（5/5 gates）
- 無頭 Edge 深度檢查（`1280x800` 與 `390x844`、Bond 與 Rent Increase 雙模式、`?` 說明彈窗、`Reset + Undo` Toast、`file://offline.html`）：PASS（0 水平溢位、0 控件遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據（2025–2026）
- 主畫面結果區與「？」說明頁皆明示本機試算參考免責聲明（非正式法律／財務意見）。
- 常數來源：NZ Residential Tenancies Act 1986 & Amendment Act 2024/2025、Tenancy Services (MBIE, `tenancy.govt.nz`) — 一般押金上限 4 週（s 18）、預付租金上限 2 週（s 23）、寵物押金上限 2 週（s 18A，2025-12-01 起生效，身心障礙輔助犬豁免）、漲租 12 個月週期與 60 天書面通知（寄宿屋 28 天，s 24 / s 66G）、送達工作天數（s 136：當面／Email ≤17:00 當日；Email >17:00 +1 工作日；信箱／門前 +2 工作日；NZ Post +4 工作日）。

## 已知限制與下一步
- 工作日計算採週一至週五（Mon–Fri），紐西蘭各區法定／地區週年假（Regional Anniversary Days）須由使用者依當地假日自行加計。
- 轉正（移除 `Beta` 標記）前須完成 5 角色黑盒假人驗貨（Persona QA）與實機 Safari / Chrome 安裝測試。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:36:56.035Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nz-rental-bond（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nz-rental-bond/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nz-rental-bond --sync --queue` 投遞至 `webApps` 待合批收錄。

## Wave 3 底線修繕紀錄（2026-12-27，`v002 · Beta`）
- `style.css` 補齊全域 `[hidden] { display: none !important }`（R105/R143）與 `#toast:not(:popover-open):not(.show) { display: none }`（R098/R154）。
- 將 `locales.js` 中 18 處貨幣符號＋佔位符（`${total}`/`${bond}`/`${adv}`/`${delta}`/`${topup}`/`${rent}`/`${maxBond}` 等）統一改為 `{token}`，並於 `app.js` 改傳 `formatNZD()`（消除 `placeholder-syntax-mismatch` error 與混合語法 warn，R149）。
- 驗證：`node --test tools/verify.mjs` 20/20 PASS、`stability-lint` 0 error / 6 warn、`stability-smoke` 8/8 gates PASS。
