import fs from "node:fs";
import { execSync } from "node:child_process";
const parts = fs.readdirSync("chunks").filter((f) => /^c\d+$/.test(f)).sort();
fs.writeFileSync("bundle.tgz", Buffer.from(parts.map((p) => fs.readFileSync("chunks/" + p, "utf8").trim()).join(""), "base64"));
execSync("tar xzf bundle.tgz", { stdio: "inherit" });

// The bundled server enables a pino-pretty transport when NODE_ENV is not
// "production", but pino-pretty is not included in the bundle, so the process
// crashes on boot. Neutralize the pretty transport in the extracted server.
const srv = fs.readFileSync("server.mjs", "utf8");
const pretty = '{transport:{target:"pino-pretty",options:{colorize:!0}}}';
if (srv.includes(pretty)) {
  fs.writeFileSync("server.mjs", srv.replace(pretty, "{}"));
  console.log("patched: disabled missing pino-pretty transport");
}
