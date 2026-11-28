import fs from "node:fs";
import { execSync } from "node:child_process";
const parts = fs.readdirSync("chunks").filter((f) => /^c\d+$/.test(f)).sort();
fs.writeFileSync("bundle.tgz", Buffer.from(parts.map((p) => fs.readFileSync("chunks/" + p, "utf8").trim()).join(""), "base64"));
execSync("tar xzf bundle.tgz", { stdio: "inherit" });
