# iceboxi-studio.github.io

[iceboxi-studio](https://iceboxi-studio.github.io) 的官方網站，提供各 App 的介紹、支援和隱私權政策。

## 內容

| 檔案 | 用途 |
|---|---|
| `index.html` | 首頁與產品列表 |
| `tiny-pet-3d.html` | TinyPet3D |
| `price-cuter.html` | 夜市砍價王 |
| `timebank.html` | TimeBank |
| `clover-doodle.html` | 芊芊塗鴉 |
| `serialist-tracker.html` | Serialist Tracker |
| `descriptors.json` | 小說網站的解析規則 |
| `app-ads.txt` | 廣告賣方授權聲明 |
| `style.css`、`lang.js` | 共用樣式與語言切換 |

App Store 上架資料會連到這些頁面，改檔名或移除頁面前要先更新商店連結。

## 開發

純靜態網站，不需要建置：

```sh
python3 -m http.server 8000
```

打開 <http://localhost:8000> 預覽。推送到 `main` 後由 GitHub Pages 發佈。

這是 public repo，所有檔案和 commit 紀錄都會公開，不要放入金鑰、`.env` 或未公開的資料。
