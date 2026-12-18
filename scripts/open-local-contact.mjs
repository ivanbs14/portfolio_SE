import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const port = Number(process.argv[2] ?? 3000);

if (process.platform !== "darwin" || !Number.isInteger(port) || port < 1 || port > 65535) {
  console.error("Use npm run contact:local -- <port> on macOS with Google Chrome installed.");
  process.exit(1);
}

const hostname = "portfolio.test";
const url = `http://${hostname}:${port}/pt/contact`;
const profile = join(tmpdir(), "portfolio-contact-chrome");
const browser = spawnSync("open", [
  "-na", "Google Chrome", "--args",
  `--user-data-dir=${profile}`,
  `--host-resolver-rules=MAP ${hostname} 127.0.0.1`,
  "--no-first-run",
  url,
], { stdio: "inherit" });

if (browser.error) console.error(browser.error.message);
process.exitCode = browser.status ?? 1;
