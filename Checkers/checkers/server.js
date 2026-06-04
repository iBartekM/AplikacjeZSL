const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");
app.use(express.static("dist"));
app.use(express.json());
app.use(express.text());
let users = [];

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.post("/addUser", (req, res) => {
  let userName = req.body.userName;
  if (users.length >= 2) {
    res.send("full");
  } else if (users.includes(userName)) {
    res.send("userExists");
  } else {
    console.log(userName + " logged in");
    users.push(userName);
    if (users.length == 1) {
      res.send("white");
    } else {
      res.send("black");
    }
  }
});
app.get("/lookForOpponent", (req, res) => {
  if (users.length == 2) {
    res.send(true);
  } else {
    res.send(false);
  }
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
