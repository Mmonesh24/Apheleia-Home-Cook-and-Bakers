// Produce an offline, double-click entry from Vite's output. Keep images in dist/.
import fs from "node:fs";
import path from "node:path";

const read = (file) => fs.readFileSync(path.join("dist", file), "utf8");
const assets = fs.readdirSync("dist/assets");
const js = assets.filter((f) => f.endsWith(".js"));
const css = assets.filter((f) => f.endsWith(".css"));
if (js.length !== 1 || css.length !== 1)
  throw Error("Expected one JS chunk and one CSS bundle.");
let source = read("assets/" + js[0]).replace(/<\/script/gi, "<\\/script");
let style = read("assets/" + css[0]);
for (const name of assets.filter((n) => n.endsWith(".woff2"))) {
  const data = fs.readFileSync("dist/assets/" + name).toString("base64");
  style = style.replaceAll("./" + name, "data:font/woff2;base64," + data);
}
const html = read("index.html")
  .replace(/<script[^>]*src=[^>]*><\/script>/g, "")
  .replace(
    /<link[^>]*rel="stylesheet"[^>]*>/g,
    () => "<style>" + style + "</style>",
  )
  .replace(
    "</body>",
    () => '<script type="module">' + source + "</script></body>",
  )
  .replaceAll("./images/", "./dist/images/")
  .replaceAll("./mark.svg", "./dist/mark.svg");
if (
  !html.includes("data:font/woff2") ||
  !html.includes("createRoot") ||
  !html.includes("<style>")
)
  throw Error("Incomplete offline bundle");
fs.writeFileSync("OPEN-DEMO.html", html);
