//create server 
var http = require("http")
var a = 1000
var b = 2000

http.createServer(function (req, res) {
  res.writeHead(200, { 'Content-Type': 'text/html' })
  res.write("Hello Node.js")
  res.write("<br/><b>A Value is </b>" + a)
  res.write("<br/><b>B Value is </b>" + b)
  res.end("\n Byee!!")
}).listen(3000)
console.log("Server is running on port http://127.0.0.1:3000")