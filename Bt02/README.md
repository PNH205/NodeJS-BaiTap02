# Bài tập 02 – Bt02: Trang thông tin sinh viên với module `http`

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS-BaiTap02/tree/main/Bt02>

## Yêu cầu

1. Tạo ứng dụng Node.js sử dụng module `http`.
2. Server chạy tại cổng 3000.
3. Trang chủ trả về HTML có họ tên và mã sinh viên.

## Cấu trúc thư mục

```
NodeJS-BaiTap02/Bt02/
├── server.js             # Mã nguồn server
├── README.md             # Mô tả bài làm
└── images/
    ├── terminal.png      # Ảnh server đang chạy
    └── trinh-duyet.png   # Ảnh trang web trên trình duyệt
```

## Cách chạy

Cần cài sẵn Node.js và Git. Bài này không cần chạy `npm install`.

1. Tải mã nguồn và khởi động server:

   ```bash
   git clone https://github.com/PNH205/NodeJS-BaiTap02.git
   cd NodeJS-BaiTap02/Bt02
   node server.js
   ```

2. Mở trình duyệt và truy cập <http://localhost:3000>.
3. Nhấn `Ctrl + C` trong terminal để dừng server.

Nếu gặp lỗi `EADDRINUSE`, cổng 3000 đang bị chương trình khác sử dụng. Hãy tắt chương trình đó rồi chạy lại.

## Kết quả

Server chạy trong terminal và ghi lại từng yêu cầu nhận được:

![Server đang chạy trong terminal](images/terminal.png)

Trang chủ hiển thị họ tên và mã sinh viên:

![Trang chủ tại localhost:3000](images/trinh-duyet.png)

| Đường dẫn | Mã trạng thái | Nội dung trả về |
| --- | --- | --- |
| `/` | 200 | Trang HTML có họ tên và mã sinh viên |
| Đường dẫn khác, ví dụ `/abc` | 404 | Thông báo không tìm thấy trang |

Dòng `GET /favicon.ico -> 404` trong terminal là bình thường: trình duyệt tự động xin biểu tượng của trang, còn bài này không có biểu tượng.

## Mô tả

- `require("node:http")` nạp module HTTP có sẵn trong Node.js.
- Họ tên và mã sinh viên được lưu trong đối tượng `sinhVien`, sau đó chèn vào HTML bằng template string `${...}`.
- `http.createServer()` tạo server và xử lý từng yêu cầu. Chương trình kiểm tra đường dẫn: `/` thì trả về trang chủ, còn lại trả về lỗi 404.
- `Content-Type: text/html; charset=utf-8` giúp trình duyệt hiểu nội dung là HTML và hiển thị đúng tiếng Việt.
- `server.listen(3000)` cho server lắng nghe ở cổng 3000.
