import { createServer } from "node:http";
import { pathToFileURL } from "node:url";
import { findClashes } from "./rota.js";

const counts = { ok: 0, error: 0 };

function reply(res, status, body, type = "application/json") {
  counts[status < 500 ? "ok" : "error"]++;
  res.writeHead(status, { "content-type": type });
  res.end(type === "application/json" ? JSON.stringify(body) : body);
}

export const server = createServer(async (req, res) => {
  if (req.url === "/health") return reply(res, 200, { status: "ok" });

  if (req.url === "/metrics") {
    const text =
      "# TYPE http_requests_total counter\n" +
      `http_requests_total{result="ok"} ${counts.ok}\n` +
      `http_requests_total{result="error"} ${counts.error}\n`;
    return reply(res, 200, text, "text/plain; version=0.0.4");
  }

  if (req.url === "/clashes" && req.method === "POST") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try {
      return reply(res, 200, { clashes: findClashes(JSON.parse(raw)) });
    } catch {
      return reply(res, 400, { error: "body must be a JSON list of shifts" });
    }
  }
  reply(res, 404, { error: "not found" });
});

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  server.listen(3000, () => console.log("listening on 3000"));
  process.on("SIGTERM", () => server.close(() => process.exit(0)));
}
