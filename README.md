# 夢想智賦顧問服務 landing page

推廣[夢想智賦](https://dreamrich.com.tw/)顧問服務的單頁網站，主推企業內訓和顧問諮詢。訪客可以依問題找顧問，再填需求表、加官方 LINE 或免費註冊會員。

預覽版：https://dreamrich-consulting.vercel.app

預覽版和這個 repo 的 `index.html` 有兩點不同：需求表只模擬送出，資料不會進後台；另外設定了不讓搜尋引擎收錄。

## 檔案

| 路徑 | 內容 |
|---|---|
| `index.html` | 整個頁面，CSS 和 JavaScript 都寫在裡面，不需要建置 |
| `images/` | 授課和陪跑照片、logo |
| `images/consultants/` | 27 位顧問頭像，檔名是官網的顧問 ID |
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

- **需求表**：送到官網「合作留資」用的同一支 API（`collaborationContact/store`），網址寫在 `<form>` 的 `action`。有指定顧問時送 `type=3`，否則送 `type=0`。這支 API 允許跨網域呼叫，放在子網域也能送出。
- **免費諮詢名額**：頁面開啟時讀取官網的顧問 API，只顯示當月名額。讀取失敗時不會顯示名額。
- **顧問名單**：寫死在 HTML 裡。官網增減顧問時，要手動改 `index.html` 並補上頭像。
- **追蹤**：沒有放官網的 GTM，上線時請自行加上。頁面會推送 `cta_click` 和 `generate_lead` 兩個 dataLayer 事件。
- **分享預覽圖**：上線後請把 `og:image` 改成完整網址，並補上 canonical。

## 內容來源

顧問介紹、授課和陪跑案例、照片都取自夢想智賦官網的顧問頁和最新消息。
