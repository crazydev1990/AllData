
// ==========================================
// Node.js HTTP Module
// ==========================================
const http = require('http');
const createServer = http.createServer;
const host = "127.0.0.1";
// ==========================================
// SERVER 1: Send Plain Text Data
// ==========================================
const port = 3200;
const server = createServer((req, res) => {
    // Set HTTP Status Code and Response Header
    res.writeHead(200, {
        'Content-Type': 'text/plain'
    });
    // Send Plain Text Data to Client
    res.write("Welcome To NodeJs");
    // End Response
    res.end();
});

// Start Server 1
server.listen(port, host, () => {
    console.log(`Text Server is running on http://${host}:${port}`);
});


// ==========================================
// SERVER 2: Send Object Data (JSON)
// ==========================================
const port1 = 3203;
const server1 = createServer((req, res) => {
    // Set HTTP Status Code and Response Header
    res.writeHead(200, {
        'Content-Type': 'application/json'
    });
    // Create JavaScript Object
    const data = {
        name: "NodeJs",
        version: "v14.17.0",
        description: "NodeJs is a JavaScript runtime built on Chrome's V8 JavaScript engine.",
        author: "NodeJs Foundation",
        website: "https://nodejs.org"
    };
    // Convert JavaScript Object into JSON String
    const jsonData = JSON.stringify(data);
    // Send JSON Data to Client
    res.write(jsonData);
    // End Response
    res.end();
});

// Start Server 2
server1.listen(port1, host, () => {
    console.log(`JSON Server is running on http://${host}:${port1}`);
});
