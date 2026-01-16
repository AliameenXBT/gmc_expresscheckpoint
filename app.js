const express = require("express");
const app = express();

// middleware
const timeMiddleware = require("./middleware/timeMiddleware");

// serve static files (CSS)
app.use(express.static("public"));

// apply time middleware
app.use(timeMiddleware);

// routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/home.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/views/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/views/contact.html");
});

// server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
