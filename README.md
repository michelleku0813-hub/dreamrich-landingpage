# 夢想智賦顧問服務 landing page

推廣[夢想智賦](https://dreamrich.com.tw/)顧問服務的單頁網站，主推企業內訓和顧問諮詢。訪客可以依問題找顧問，再填需求表、加官方 LINE 或免費註冊會員。

正式版：https://dreamrich-consulting.vercel.app

放在 Vercel 的 `dreamrich-consulting` 專案，只上傳 `index.html` 和 `images/`。推送到 GitHub 不會自動更新網站，要另外部署。

## 檔案

| 路徑 | 內容 |
|---|---|
| `index.html` | 整個頁面，CSS 和 JavaScript 都寫在裡面，不需要建置 |
| `gmail-form.gs` | 把需求表寄到 Gmail 的 Google Apps Script |
| `images/` | 授課和陪跑照片、logo |
| `images/consultants/` | 顧問頭像，檔名是官網的顧問 ID。頁面只用到精選的幾位，其他留著之後新增用 |
| `.claude/skills/` | 製作時用的 Claude Code skill：frontend-design、copywriting、cro |
| `skills-lock.json` | 上面 3 個 skill 的來源和版本 |

## 在本機查看

直接用瀏覽器打開 `index.html`，或在這個資料夾執行：

```sh
python3 -m http.server 8000
```

再打開 http://localhost:8000。

## 上線

把 `index.html` 和 `images/` 放到任何靜態主機就能用，可以放進官網，也可以掛在子網域。

- **需求表**：寄到 Gmail，不會進官網後台。`<form>` 的 `action` 是一支 Google Apps Script，信會寄到部署它的 Google 帳號。改了 `gmail-form.gs` 之後，要貼回 script.google.com，再到「管理部署作業」發布新版本，網址才會維持不變。一般 Gmail 帳號一天約可寄 100 封。
- **免費諮詢名額**：頁面開啟時讀取官網的顧問 API，只顯示當月名額。讀取失敗時不會顯示名額。
- **顧問名單**：只放精選顧問，盡量一個專長一位，寫死在 `index.html`。新增時在對應的分組裡複製一個 `<li>`，改顧問 ID、姓名、專長、介紹和 LINE 預填訊息，需求表的選單會自動跟著更新。其他顧問寫好的介紹可以從 commit `985c7f4` 找回來。
- **追蹤**：沒有放官網的 GTM，上線時請自行加上。頁面會推送 `cta_click` 和 `generate_lead` 兩個 dataLayer 事件。
- **換網域**：請一起改 `canonical`、`og:url` 和 `og:image` 的網址。

## 內容來源

顧問介紹、授課和陪跑案例、照片都取自夢想智賦官網的顧問頁和最新消息。
