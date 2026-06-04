const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");

app.use(express.static("dist"));
app.use(express.json());

app.post('/saveDataEndpoint', (req, res) => {
  const receivedData = req.body.levels;
  console.log('Otrzymane dane na serwerze:', JSON.stringify(receivedData, null, 2));
  res.json({ status: 'Dane zapisane pomyślnie' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
