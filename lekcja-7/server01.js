const { log } = require("console");
const { json } = require("express");
const express = require("express");
const fs = require("fs");

app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static("static"));
app.use(express.static("static/ćwiczenia"));
app.use(express.static("static/mats"));

// fs.readdir(__dirname + "/static", function (err, files) {
//   if (err) {
//     return console.log(err);
//   }
//   console.log(files);
// });

app.get("/", function (req, res) {
  res.sendFile("index.html");
});

app.post("/getFileList", function (req, res) {
  console.log("ą");

  let fileArray = [];

  fs.readdir(__dirname + "/static/ćwiczenia", function (err, files) {
    if (err) {
      return console.log(err);
    }
    // console.log(files);
    for (let i = 0; i < files.length; i++) {
      //   console.log(files[i]);
      let folderObject = {
        folderName: files[i],
        innerFiles: [],
      };

      fs.readdir(
        __dirname + `/static/ćwiczenia/${files[i]}`,
        function (err, files2) {
          console.log(files2);

          // folderObject.innerFiles.push(files2);

          // console.log(folderObject);
          for (let j = 0; j < files2.length; j++) {
            // console.log(files2[i]);
            folderObject.innerFiles.push(files2[j]);

            if (i == files.length - 1 && j == files2.length - 1) {
              // fileArray.push(folderObject);
              let toSend = {
                fileList: fileArray,
              };

              console.log(JSON.stringify(toSend, null, 5));
              console.log(toSend);
              res.send(JSON.stringify(toSend, null, 5));
            }
          }

          console.log(folderObject);
        }
      );
      console.log(folderObject);
      fileArray.push(folderObject);
      //   console.log(fileArray);
    }
    // let toSend = {
    //   fileList: fileArray,
    // };

    // console.log(JSON.stringify(toSend, null, 5));
    // console.log(toSend);
    // res.send(JSON.stringify(toSend, null, 5));
  });

  // console.log(fileArray);
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
