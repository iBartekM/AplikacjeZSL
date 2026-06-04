const express = require("express")
const app = express()
const PORT = 3000;
app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT )
})
const path = require("path")

app.use(express.static("dist"))