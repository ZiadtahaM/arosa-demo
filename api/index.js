import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3999;
let ready;

function boot() {
  if (!ready) {
    process.env.PORT = String(PORT);
    process.env.WEB_DIR = path.resolve(here, "../web");
    process.env.NODE_ENV = "production";
    process.env.SESSION_SECRET ||= "vercel-demo-" + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    ready = import("../server.mjs").then(async () => {
      for (let i = 0; i < 120; i++) {
        const ok = await new Promise((r) => {
          http.get({ port: PORT, path: "/api/healthz" }, (res) => { res.resume(); r(res.statusCode === 200); }).on("error", () => r(false));
        });
        if (ok) return;
        await new Promise((r) => setTimeout(r, 250));
      }
      throw new Error("server did not start");
    });
  }
  return ready;
}

export default async function handler(req, res) {
  await boot();
  const p = http.request(
    { port: PORT, path: req.url, method: req.method, headers: { ...req.headers, host: "localhost:" + PORT } },
    (r) => { res.writeHead(r.statusCode || 502, r.headers); r.pipe(res); },
  );
  p.on("error", () => { res.statusCode = 502; res.end("bad gateway"); });
  req.pipe(p);
}
