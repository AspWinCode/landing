const http = require("node:http");
const fixtures = require("./blog-fixtures.json").map(p => ({ ...p, excerpt: "Учебная статья для проверки переходов.", cover_image: null }));
http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let body = {};
  if (url.pathname === "/api/v1/public/blog/posts") body = fixtures;
  else if (url.pathname.startsWith("/api/v1/public/blog/posts/")) {
    const post = fixtures.find(p => p.slug === url.pathname.split("/").at(-1));
    if (!post) { res.writeHead(404); return res.end(); }
    body = { ...post, content: "<h2>Учебная теория</h2><p>Тестовое содержание, которое не заменяется карточкой.</p>", seo_title: null, seo_description: null, canonical: null, og_image: null };
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}).listen(4180, "127.0.0.1");
