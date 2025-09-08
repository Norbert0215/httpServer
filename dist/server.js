import http from "node:http";
import { env } from "node:process";
import * as url from "node:url";
import * as path from "node:path";
import * as fs from "node:fs/promises";
const PORT = process.env.PORT || 3000;
const LOCALHOST = process.env.LOCALHOST || "localhost";
const server = http.createServer(async (req, res) => {
    console.log("keres url-je", req.url);
    console.log("keres fejléce", req.headers);
    console.log("keres methodusa", req.method);
    console.log("projekt server.js fajl url-je", import.meta.url);
    const __filename = url.fileURLToPath(import.meta.url);
    console.log("fileame", __filename);
    const __dirname = path.dirname(__filename);
    const indexPath = path.join(__dirname, "index.html");
    const html = await fs.readFile(indexPath);
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, "jó mi???", { "content-type": "text/html charset=utf-8" });
        res.end(html);
    }
    else {
        res.statusCode = 404;
        res.end("page not found");
    }
});
server.listen(PORT, () => {
    console.log(`Helllllloooooooo http://${LOCALHOST}:${PORT}`);
});
//# sourceMappingURL=server.js.map