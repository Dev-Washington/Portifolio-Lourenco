import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
http
  .createServer((req, res) => {
    let url;
    try {
      url = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (url === "/linkedin/") {
      const search = new URL(req.url, "http://localhost").search;
      res.writeHead(308, { Location: `/linkedin${search}` }).end();
      return;
    }
    if (url === "/" || url === "/linkedin") url = "/index.html";
    const file = path.resolve(root, "." + url);
    if (
      !file.startsWith(root + path.sep) ||
      !/^\/(index\.html|favicon\.ico|(?:style|cosmos)\.css|robots\.txt|sitemap\.xml|img\/(?:projects\/|technologies\/)?[^/]+|js\/[^/]+)$/.test(
        url,
      ) ||
      !fs.existsSync(file)
    ) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type":
        types[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    fs.createReadStream(file).pipe(res);
  })
  .listen(4173, "127.0.0.1", () => console.log("Local: http://127.0.0.1:4173"));
