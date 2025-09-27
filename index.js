// Acquire Express to use it for making a server
const express = require("express");

// Create an Express application (server instance)
const app = express();

// Set the port for the server
let port = 3000;

// Start the server and listen for requests
app.listen(port, () => {
    console.log(`App is Listening on port ${port}`);
});

// Middleware to handle ALL requests (runs before specific routes)
// ⚠️ NOTE: This will override other routes if placed before them!
app.use((req, res) => {
    console.log("Yes! 69");
    res.send("<h1>F*ck u!</h1>");
});

// Handle GET request for /home
app.get("/home", (req, res) => {
    res.send("<h1>This is Your HomePage</h1>");
});

// Handle GET request for /
app.get("/", (req, res) => {
    res.send("<h1>F*ck U</h1>");
});

// Handle GET request with dynamic parameters :username and :id
// Example: /john/123 → req.params = { username: "john", id: "123" }
app.get("/:username/:id", (req, res) => {
    console.log(req.params);
    res.send("<h1>F*ck U</h1>");
});

// Handle GET request for /search with query string
// Example: /search?q=hello → req.query = { q: "hello" }
app.get("/search", (req, res) => {
    let { q } = req.query;
    res.send(`This is Your Search term ${q}`);
});
