// Bài tập 02 - Bt02: Trang chủ hiển thị họ tên và mã sinh viên với module http
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12

const http = require("node:http");

const PORT = 3000;
const sinhVien = {
  hoTen: "Phạm Ngọc Hiếu",
  mssv: "CDCNTT18B12",
};

const trangChu = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${sinhVien.hoTen} - ${sinhVien.mssv}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; font-family: "Segoe UI", Arial, sans-serif; line-height: 1.6; color: #1f2933; background: #ecf2fa; }
    main { width: 100%; max-width: 520px; padding: 36px 40px; background: #ffffff; border-top: 6px solid #1a5fb4; border-radius: 12px; box-shadow: 0 6px 20px rgb(31 41 51 / 0.1); }
    h1 { margin: 0 0 20px; font-size: 1.9rem; line-height: 1.25; color: #1a5fb4; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px 16px 12px 0; text-align: left; border-top: 1px solid #d9e2ec; }
    th { font-weight: 400; color: #52606d; }
    td { font-weight: 600; }
  </style>
</head>
<body>
  <main>
  <h1>Thông tin sinh viên</h1>
  <table>
    <tr><th>Họ và tên</th><td>${sinhVien.hoTen}</td></tr>
    <tr><th>Mã sinh viên</th><td>${sinhVien.mssv}</td></tr>
  </table>
  </main>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  const pathname = req.url.split("?")[0];

  if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(trangChu);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 - Không tìm thấy trang");
  }

  console.log(`${req.method} ${req.url} -> ${res.statusCode}`);
});

server.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
