# Saigon Town — bản đồ thu tiền chung cư

Live: https://tranchaungoclong-tech.github.io/saigon-town/

The 3D map reads **Số tiền đã đóng** from a Google Sheet.

- Amount **0** → red (unpaid)
- Amount **> 0** → green (paid)
- The page reloads the sheet about every 20 seconds. Google can lag 1–2 minutes after you type.

Do not change **Mã căn**. Only edit the money column.

## Link the Sheet (once)

1. Open `Thu-tien-can-ho.xlsx` (same 20/12 unit list).
2. Upload to Google Drive → Open with Google Sheets.
3. File → Share → Publish to web → tab **Thu tien** → **CSV** → Publish.
4. Paste that CSV link in the box on the live page, **or** put it in `sheet-config.js` (`window.SHEET_CSV`) and push.

After that: type money in Drive → unit turns green on GitHub.
