const http = require("node:http");
const { readFile } = require("node:fs");
const path = require("node:path");

const files = {
  "/": ["tomir2_abschiedsvideo.html", "text/html; charset=utf-8"],
  "/tomir2_abschiedsvideo.html": ["tomir2_abschiedsvideo.html", "text/html; charset=utf-8"],
  "/tomir.png": ["tomir.png", "image/png"],
  "/activities.json": ["activities.json", "application/json; charset=utf-8"],
};

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  const pathname = new URL(request.url, "http://127.0.0.1").pathname;
  const file = Object.hasOwn(files, pathname) ? files[pathname] : null;
  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  readFile(path.join(__dirname, file[0]), (error, data) => {
    if (error) {
      console.error(`Datei ${file[0]} konnte nicht gelesen werden:`, error);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Datei konnte nicht gelesen werden");
      return;
    }
    response.writeHead(200, {
      "Content-Type": file[1],
      "Content-Length": data.length,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : data);
  });
});

server.on("error", (error) => {
  console.error("Der lokale Server konnte nicht gestartet werden:", error.message);
  process.exitCode = 1;
});

server.listen(8765, "127.0.0.1", () => {
  console.log("Seite im Browser öffnen: http://127.0.0.1:8765/");
  console.log("Dieses Fenster geöffnet lassen. Zum Beenden Strg+C drücken.");
});
