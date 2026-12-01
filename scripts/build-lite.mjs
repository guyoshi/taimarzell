import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve, extname } from "node:path";

const root = process.cwd();
const files = ["index.html", "styles.css", "pink-theme.css", "desktop.css", "themes.css", "seasonal.css", "app.js", "enhancements.js", "seasonal.js", "assets/botanical-corner.svg", "assets/card-back.svg", "assets/icon-192.png", "assets/icon-512.png"];
const type = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png" };
const assets = {};
for (const name of files) {
  const bytes = await readFile(resolve(root, "src", name));
  const isBinary = extname(name) === ".png";
  const path = name === "index.html" ? "/" : name.startsWith("assets/") ? `/${name}` : `/${name}`;
  assets[path] = { type: type[extname(name)], content: isBinary ? bytes.toString("base64") : bytes.toString("utf8"), base64: isBinary };
}
assets["/manifest.webmanifest"] = { type: "application/manifest+json", content: JSON.stringify({ name: "Tai Marzell", short_name: "Tai", start_url: "/", display: "standalone", background_color: "#FF007F", theme_color: "#FF007F", icons: [{ src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" }] }), base64: false };
assets["/sw.js"] = { type: "text/javascript; charset=utf-8", content: "self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));", base64: false };
const source = (await readFile(resolve(root, "src", "worker.js"), "utf8")).replace("__ASSETS__", JSON.stringify(assets));
await mkdir(resolve(root, "dist", "server"), { recursive: true });
await writeFile(resolve(root, "dist", "server", "index.js"), source);
console.log(`Worker: ${(Buffer.byteLength(source)/1024).toFixed(1)} KB, ${Object.keys(assets).length} assets`);

