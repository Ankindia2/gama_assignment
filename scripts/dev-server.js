const fs = require("fs");
const http = require("http");
const path = require("path");

const root = path.resolve(__dirname, "..");
const host = process.env.HOST || "127.0.0.1";
const preferredPort = Number(process.env.PORT || getArgValue("--port") || 5173);
const maxPortAttempts = 20;
let activePort = preferredPort;
let portAttempts = 1;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};

function getArgValue(name) {
  const arg = process.argv.find((item) => item.startsWith(`${name}=`));
  return arg ? arg.slice(name.length + 1) : null;
}

function safeFilePath(requestPath) {
  const decodedPath = decodeURIComponent(requestPath.split("?")[0]);
  const normalizedPath = decodedPath === "/" ? "/index.html" : decodedPath;
  const filePath = path.normalize(path.join(root, normalizedPath));

  if (!filePath.startsWith(root + path.sep) && filePath !== root) {
    return null;
  }

  return filePath;
}

const server = http.createServer((request, response) => {
  const filePath = safeFilePath(request.url || "/");

  if (!filePath) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("File not found");
      return;
    }

    const contentType = mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    response.writeHead(200, { "Content-Type": contentType });
    response.end(content);
  });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE" && portAttempts < maxPortAttempts) {
    const nextPort = activePort + 1;
    console.log(`Port ${activePort} is already in use. Trying ${nextPort}...`);
    activePort = nextPort;
    portAttempts += 1;
    server.listen(activePort, host);
    return;
  }

  console.error(error);
  process.exit(1);
});

server.on("listening", () => {
  const url = `http://${host}:${activePort}`;
  console.log(`Student portfolio is running at ${url}`);
  console.log("Press Ctrl+C to stop the server.");
});

server.listen(activePort, host);
