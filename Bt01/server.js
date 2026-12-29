// Bài tập 02 - Bt01: HTTP server bằng Node.js thuần
// Sinh viên: Phạm Ngọc Hiếu

const http = require("node:http");

const PORT = 3000;
const HO_TEN = "Phạm Ngọc Hiếu";

const trangChu = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bài tập 02 - ${HO_TEN}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; font-family: "Segoe UI", Arial, sans-serif; line-height: 1.6; color: #1f2933; background: #edf5ee; }
    main { width: 100%; max-width: 520px; padding: 36px 40px; background: #ffffff; border-top: 6px solid #2f7d32; border-radius: 12px; box-shadow: 0 6px 20px rgb(31 41 51 / 0.1); }
    h1 { margin: 0 0 20px; font-size: 1.9rem; line-height: 1.25; color: #2f7d32; }
    p { margin: 0 0 10px; }
  </style>
</head>
<body>
  <main>
  <h1>Xin chào từ Node.js!</h1>
  <p>Sinh viên: <strong>${HO_TEN}</strong></p>
  <p>Trang này được trả về từ HTTP server viết bằng Node.js thuần.</p>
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
