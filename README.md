# CourseFlow L&D — 一站式企業課後培訓自動化平台

專為 HR 及 L&D 團隊設計的無紙化課後行政與審計合規平台，支援 **繁體中文 / English** 雙語即時切換。

## 檔案一覽
- **`index.html`**：專案總覽首頁（內嵌 1080p 廣東話介紹短片播放器及兩個版本快速入口，可直接啟用 GitHub Pages 分享）
- **`courseflow_l_d_demo_pro.html`**：**互動示範版（Demo Pro）** — 同屏展示 L&D 管理控制台與 iPhone 學員手機模擬器，預載完整示範課程數據
- **`courseflow_l_d_production_pro.html`**：**現實使用版（Production Pro）** — 支援真實手機鏡頭掃描 30 秒動態防代簽 QR Code、匯入 MS Forms CSV 名單、建立自訂課程及匯出報告
- **`CourseFlow_LD_Intro.mp4`**：Full HD `1920×1080` 廣東話產品介紹短片
- **`demo_photos/`**：4 張課堂實況示範相片（可用於測試系統「課堂相片存證」拖放上載功能）

## 核心功能亮點
1. **30 秒動態防代簽 QR Code**：每 30 秒自動換碼（換碼後舊碼保留 30 秒填寫緩衝），學員免登入輸入員工編號即可簽到，亦支援現場 **Walk-in** 即時補錄。
2. **即場 3 題 MC 測驗與滿意度評分**：完堂前解鎖測驗與 Level 1 評分，提交即時自動批改並標記補考名單。
3. **內部課堂相片存證與雙軌自動歸檔**：集齊出席、測驗及相片 `3/3` 紀錄後，支援自動觸發 Power Automate 轉存 SharePoint PDF 報告，並同步寫入按 PDPO 隔離的員工個人人事培訓檔案。
4. **一鍵生成視覺化課堂報告**：自動計算出席率、及格率、部門參與分佈圖表與智能行政總結，支援直接列印或另存 PDF。

## 啟用 GitHub Pages（讓其他人一撳即用）
1. 將此資料夾內所有檔案上載至新的 GitHub Repository。
2. 進入 Repository 的 **Settings → Pages**，在 **Branch** 選擇 `main`（`/root`）並按 **Save**。
3. 數十秒後即可透過 `https://<你的帳號>.github.io/<Repo名稱>/` 直接分享給其他人瀏覽短片、試玩互動示範版，甚至用真實手機鏡頭掃描 `Production Pro` 的動態 QR Code！
