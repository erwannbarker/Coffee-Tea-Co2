// A tiny web server for the tutorial. It needs only Node, so there is nothing to install.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./public", import.meta.url));
const port = Number(process.env.PORT) || 3001;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = normalize(join(root, path === "/" ? "index.html" : path));
    if (!file.startsWith(root + sep) || !types[extname(file)]) throw new Error("Not found");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)], "Cache-Control": "no-cache" });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Page not found");
  }
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. The tutorial may already be running at http://localhost:${port}`);
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

// Only this computer can open it.
server.listen(port, "localhost", () => {
  console.log(`\n  Tutorial: http://localhost:${port}`);
  console.log("  The shop runs separately: npm run dev, in the folder above.");
  console.log("  Press Ctrl+C to stop.\n");
});
