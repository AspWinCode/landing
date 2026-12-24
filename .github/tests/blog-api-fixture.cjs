const http = require("node:http");
const fixtures = require("./blog-fixtures.json").map(p => ({ ...p, excerpt: "Учебная статья для проверки переходов.", cover_image: null }));
http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (req.method === "POST") {
    if (url.pathname !== "/api/v1/public/leads/site-lead") { res.writeHead(404); return res.end(); }
    let raw = "";
    req.on("data", chunk => { raw += chunk; });
    req.on("end", () => {
      let lead;
      try { lead = JSON.parse(raw); } catch { res.writeHead(400); return res.end(); }
      const expected = {
        name: "Synthetic English QA parent", contact: "parent@example.com", track: "programmist",
        message: "Synthetic QA · English · America/Los_Angeles · +1 202 555 0123",
        utm_source: "qa", utm_medium: "test", utm_campaign: "english",
      };
      const matches = Object.keys(lead).length === Object.keys(expected).length && Object.keys(expected).every(key => lead[key] === expected[key]);
      res.writeHead(matches ? 201 : 422, { "Content-Type": "application/json" });
      return res.end(JSON.stringify(matches ? {lead_id: 1} : {detail: "Fixture payload mismatch"}));
    });
    return;
  }
  let body = {};
  if (url.pathname === "/api/v1/public/site-settings") body = { ga_measurement_id: "G-EXAMPLE000", ym_counter_id: "123456789" };
  if (url.pathname === "/api/v1/public/blog/posts") body = fixtures;
  else if (url.pathname.startsWith("/api/v1/public/blog/posts/")) {
    const post = fixtures.find(p => p.slug === url.pathname.split("/").at(-1));
    if (!post) { res.writeHead(404); return res.end(); }
    body = { ...post, content: "<h2>Учебная теория</h2><p>Тестовое содержание, которое не заменяется карточкой.</p>", seo_title: null, seo_description: null, canonical: null, og_image: null };
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}).listen(4180, "127.0.0.1");
