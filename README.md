# Family Finance Tracker

Ứng dụng tĩnh theo dõi tài chính gia đình. Dữ liệu chính được lưu trên Firebase Firestore; chức năng nhập/xuất JSON có thể dùng để sao lưu hoặc chuyển dữ liệu.

Mã nguồn được tách thành `index.html` (cấu trúc), `styles.css` (giao diện) và `app.js` (logic). Giữ ba file ở cùng thư mục; không cần bước build.

## Chạy trên máy

```bash
npm run serve
```

Mở http://localhost:4173. Trang cần kết nối Internet để tải Chart.js từ CDN.

## GitHub Pages

1. Repository đã dùng GitHub Pages.
2. Trong Settings → Pages, chọn **Deploy from a branch**, nhánh `main` và thư mục `/ (root)`.
3. Trang sẽ có tại `https://datnq102.github.io/family-finance-tracker/`.

## Firebase Authentication + Firestore

1. Trong Firebase Console, tạo project mới.
2. Bật **Authentication > Sign-in method > Email/Password**.
3. Trong **Authentication > Users**, tạo hai tài khoản:
   - `chutrang190299@gmail.com`: tài khoản xem dữ liệu.
   - `datnq102@gmail.com`: tài khoản xem và sửa dữ liệu.
4. Bật **Firestore Database**, tạo database và deploy `firestore.rules` trong project.
5. Trong **Project settings > Your apps**, đăng ký Web app rồi mở **SDK setup and configuration**.
6. Dán Firebase Web app config vào `firebase-config.js`.
7. Trong **Authentication > Settings > Authorized domains**, thêm domain GitHub Pages:
   - `datnq102.github.io`
8. Commit và push lên `main`. GitHub Pages sẽ tải dữ liệu Firestore sau khi đăng nhập.

Tài khoản viewer chỉ được đọc. Tài khoản editor được đọc và ghi. Quyền truy cập cũng được chặn bởi `firestore.rules`, không chỉ được ẩn bằng giao diện.

## Nhập dữ liệu JSON lần đầu

Dùng tài khoản `datnq102@gmail.com`, đăng nhập vào trang GitHub Pages rồi chọn `Import`. Chọn file mới nhất:

- `fdata/finance-data-20261226-split-phuong.json`

Dữ liệu JSON này sẽ được ghi vào document `familyFinance/main` trên Firestore. Sau đó mọi thay đổi, tải lại trang và thiết bị đều lấy dữ liệu trực tiếp từ Firestore; dữ liệu tài chính không còn lưu trong `localStorage`.

## GitHub Pages deployment config

Firebase web configuration is public by design, but keep the repository free of copied API keys and use GitHub Actions secrets.

Create these secrets in the GitHub Environment named `github-pages`:

1. Open **Settings > Environments**
2. Open or create `github-pages`
3. Under **Environment secrets**, choose **Add secret**
4. Add:

- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_STORAGE_BUCKET`
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`

Optionally add `FIREBASE_MEASUREMENT_ID`.

In **Settings > Pages**, set **Source** to **GitHub Actions**. Pushes to `main` will generate `firebase-config.js` during deployment and will not store the Firebase API key in Git source.
