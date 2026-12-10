const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/api/hello") {
        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            message: "Hello from the backend!",
            service: "Node.js backend",
            port: 3000,
            receivedUrl: req.url
        }));

        return;
    }

    if (req.url === "/api/slow") {
        setTimeout(() => {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Finally responded!" }));
        }, 15000);

        return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(3000, "127.0.0.1", () => {
    console.log("Backend running on http://127.0.0.1:3000");
});
