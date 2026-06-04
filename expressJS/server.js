const express = require('express');

const app = express();
const PORT = 4000;

app.use(express.static('public'));

app.get("/", (req, res) => {
  res.send("Hello World");
})

app.get("/home", (req, res) => {
  res.sendFile(__dirname + "/home.html");
})

app.get("/about", (req, res) => {
  res.sendFile(__dirname + "/about.html");
})

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/contact.html");
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}\nhttp://localhost:${PORT}`);
})
