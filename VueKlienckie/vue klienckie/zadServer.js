const express = require("express")
const app = express()
const PORT = 4000;
const path = require("path")

const fs = require("fs")

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "/static/cwiczenia/zad_spr/l2z7.html"))
})

app.get("/test", function (req, res) {
    res.send([1, 2, 3, 4])
})

const filenames = fs.readdirSync(__dirname + "/static/cwiczenia");
console.log(filenames)

app.use(express.static('static'))
app.use(express.json());

app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})