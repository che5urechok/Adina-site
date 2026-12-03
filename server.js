// Node.js 18+
// Run: BOT_TOKEN="..." CHAT_ID="..." node server.js
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;
const ROOT = __dirname;

const server = http.createServer(async (req, res) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  if (req.method === "OPTIONS") {
    res.writeHead(204, headers); return res.end();
  }

  if (req.method === "POST" && req.url === "/api/answers") {
    let body = "";
    req.on("data", chunk => { body += chunk; if (body.length > 10000) req.destroy(); });
    req.on("end", async () => {
      try {
        const data = JSON.parse(body || "{}");
        const safe = v => String(v || "көрсөткөн жок").slice(0, 300);
        const message =
          "💌 Адина сайттан жооп берди!\n\n" +
          "🎂 Туулган күнү: " + safe(data.birthday) + "\n" +
          "🌷 Жактырган гүлдөрү: " + safe(data.flowers) + "\n" +
          "💗 Кечирдиби: " + safe(data.forgave);

        if (!BOT_TOKEN || !CHAT_ID) throw new Error("Telegram settings are missing");
        const tg = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: CHAT_ID, text: message })
        });
        const result = await tg.json();
        if (!tg.ok || !result.ok) throw new Error("Telegram API error");
        res.writeHead(200, { ...headers, "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        res.writeHead(500, { ...headers, "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "Could not send answers" }));
      }
    });
    return;
  }

  const requested = req.url === "/" ? "/adina_apology.html" : decodeURIComponent(req.url.split("?")[0]);
  const file = path.join(ROOT, path.normalize(requested).replace(/^(\.\.[/\\])+/, ""));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    const ext = path.extname(file);
    const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(data);
  });
});
server.listen(PORT, () => console.log(`Listening on ${PORT}`));
