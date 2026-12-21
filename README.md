# Family Finance Tracker

Ứng dụng tĩnh theo dõi tài chính gia đình. Dữ liệu được lưu trong trình duyệt; dùng chức năng nhập/xuất trên trang để sao lưu hoặc chuyển dữ liệu.

Mã nguồn được tách thành `index.html` (cấu trúc), `styles.css` (giao diện) và `app.js` (logic). Giữ ba file ở cùng thư mục; không cần bước build.

Trong phần phân bổ thu nhập của vợ, Tiền nhà mặc định theo lịch chi thực tế: năm 2026 là 16,7 triệu vào tháng 4, 7, 10 (15 triệu tiền thuê trả trước 3 tháng + 1,7 triệu tiện ích) và 1,7 triệu các tháng còn lại. Từ năm 2027, trường Tiền nhà để trống để nhập số thực tế theo tháng. Khi mở dữ liệu cũ, ứng dụng phân bổ lại Tiền nhà theo lịch 2026 và giữ nguyên tổng chi tiêu; từ 2027 trở đi, dữ liệu đã có được giữ nguyên và backup cũ thiếu Tiền nhà không bị tự gán mức cố định.

## Chạy trên máy

```bash
npm run serve
```

Mở http://localhost:4173. Trang cần kết nối Internet để tải Chart.js từ CDN.

## GitHub Pages

1. Tạo repository mới và push nội dung thư mục này.
2. Trong Settings → Pages, chọn **Deploy from a branch**, nhánh `main` và thư mục `/ (root)`.
3. Trang sẽ có tại `https://<user>.github.io/<repo>/`.
