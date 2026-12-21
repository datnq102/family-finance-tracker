# Family Finance Tracker

Ứng dụng tĩnh theo dõi tài chính gia đình. Dữ liệu được lưu trong trình duyệt; dùng chức năng nhập/xuất trên trang để sao lưu hoặc chuyển dữ liệu.

Mã nguồn được tách thành `index.html` (cấu trúc), `styles.css` (giao diện) và `app.js` (logic). Giữ ba file ở cùng thư mục; không cần bước build.

## Chạy trên máy

```bash
npm run serve
```

Mở http://localhost:4173. Trang cần kết nối Internet để tải Chart.js từ CDN.

## GitHub Pages

1. Tạo repository mới và push nội dung thư mục này.
2. Trong Settings → Pages, chọn **Deploy from a branch**, nhánh `main` và thư mục `/ (root)`.
3. Trang sẽ có tại `https://<user>.github.io/<repo>/`.
