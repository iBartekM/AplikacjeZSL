const express = require("express");
const exphbs = require("express-handlebars");
const path = require("path");
const fs = require("fs").promises;
const { IncomingForm } = require("formidable");
const bodyParser = require('body-parser');

const app = express();
const port = 4000;

const hbs = exphbs.create({
  helpers: {
    eq: function (a, b) {
      //Dodałem helpera eq który sprawdza mi czy dwie wartości są równe, dzieki temu w filemanager.handlebars porównuje typ pliku z porządanym
      return a === b;
    },
    fileType: function(fileName) {
      const extension = fileName.toLowerCase().split('.').pop();
      switch (extension) {
        case 'jpg':
        case 'jpeg':
          return 'jpg';
        case 'png':
          return 'png';
        case 'txt':
          return 'txt';
        default:
          return 'default';
      }
    },
  },
});

let globalIdCounter = 1;
let globalSaveDate = new Date().toLocaleString();

app.engine("handlebars", hbs.engine);
app.set("view engine", "handlebars");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const uploadDir = path.join(__dirname, "pliki");

app.get("/", (req, res) => {
  res.render("fm_cz2");
});
const uploadedFiles = []; //Próbowałem stworzyć tablice do której dodawałbym nazwy plików i wted lenght tablicy = id pliku, ale, że asynchronizcznie upload leci to nie mogłem rozgryść tego

app.post("/upload", async (req, res) => {
  const form = new IncomingForm({
    encoding: "utf-8",
    allowEmptyFiles: false,
    uploadDir: uploadDir,
    filename: (name, ext, part, form) => {
      return part.originalFilename;
    },
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      res.status(400).json({ message: `${err}` });
      return;
    }

    const filePromises = Object.values(files).map(async (file) => {
      if (!file.path || !file.name) {
        console.error("Nieprawidłowe informacje o pliku:", file);
        return null;
      }

      const oldPath = file.path;
      const originalName = file.name;

      const newPath = path.join(uploadDir, originalName);

      try {
        await fs.rename(oldPath, newPath); //Przenosi ze starej ścieżki do nowej
        return {
          name: originalName,
          id: generateId(),
          savedate: globalSaveDate,
        };
      } catch (error) {
        console.error("Błąd podczas przenoszenia pliku:", error);
        return null;
      }
    });

    try {
      const originalNames = (await Promise.all(filePromises)).filter(Boolean); //Czeka na koniec operacji z plikami i filtruje wynik, ew. usuwa null

      originalNames.forEach((file) => {
        uploadedFiles.push(file.name);
      });
      console.log("tablica", uploadedFiles);
      console.log("Przesłane pliki:", originalNames);
    } catch (error) {
      console.error("Błąd podczas przenoszenia plików:", error);
      res.status(500).json({
        error: "Wystąpił błąd podczas przenoszenia plików na serwer.",
      });
      return;
    }

    console.log("Zawartość tablicy uploadedFiles po uploadzie:", uploadedFiles);

    res.redirect("/fm_cz2");
  });
});

app.get("/uploadedfiles", (req, res) => {
  res.render("uploadedfiles", { files: uploadedFiles });
});
app.get("/filemanager", async (req, res) => {
  try {
    const files = await fs.readdir(uploadDir); //Fs do asynchronicznego odczytu

    const filesWithInfo = await Promise.all(
      files.map(async (file) => {
        //Mapujemy tablice
        const filePath = path.join(uploadDir, file);
        const stats = await fs.stat(filePath); //Asyn. pobiera staty
        const fileType = getTypeFromExtension(file);

        return {
          name: file,
          size: stats.size,
          type: fileType,
          id: generateId,
        };
      })
    );

    res.render("filemanager", { files: filesWithInfo });
  } catch (error) {
    console.error("Błąd podczas odczytywania listy plików:", error);
    res.status(500).json({
      error: "Wystąpił błąd podczas odczytywania listy plików.",
    });
  }
});

app.get("/show/:name", (req, res) => {
  fs.readFile("/uploads/:name", function (err, data) {
    console.log(data);
  })

});

app.get("/download/:name", (req, res) => {
  const { name } = req.params;
  const filePath = path.join(uploadDir, name);

  res.download(filePath, name, (err) => {
    if (err) {
      console.error("Błąd podczas pobierania pliku:", err);
      res.status(500).send("Wystąpił błąd podczas pobierania pliku.");
    }
  });
});

app.get("/delete/:name", async (req, res) => {
  const { name } = req.params;
  const filePath = path.join(uploadDir, name);

  try {
    await fs.unlink(filePath); //Usuń file_path
    console.log(`Plik ${name} został usunięty.`);
    res.redirect("/filemanager");
  } catch (error) {
    console.error("Błąd podczas usuwania pliku:", error);
    res.status(500).send("Wystąpił błąd podczas usuwania pliku.");
  }
});

app.get("/info/:name", async (req, res) => {
  const { name } = req.params;
  const filePath = path.join(uploadDir, name);

  try {
    const stats = await fs.stat(filePath);
    const fileType = getTypeFromExtension(name);
    const data = new Date();
    data.setMinutes(data.getMinutes() - 2);
    const options = {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    const data1 = data.toLocaleString(undefined, options);
    const fileInfo = {
      id: generateId(),
      path: filePath,
      name,
      size: stats.size,
      type: fileType,
      savedate: data1,
    };

    res.render("fileinfo", { fileInfo });
  } catch (error) {
    console.error("Błąd podczas pobierania informacji o pliku:", error);
    res.status(500).json({
      error: "Wystąpił błąd podczas pobierania informacji o pliku.",
    });
  }
});


app.listen(port, () => {
  console.log(`Serwer działa na http://localhost:${port}`);
});

function getTypeFromExtension(fileName) {
  const extension = path.extname(fileName).toLowerCase();

  switch (extension) {
    case ".jpg":
      return "image/jpeg";
    case ".jpeg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    case ".txt":
      return "text/plain";
    default:
      return "Nieznane rozszerzenie";
  }
}

function generateId() {
  return globalIdCounter++; //Tu jest problem w moim id bo jest inkrementowane za każdym refreshem
}
app.get("/upload", (req, res) => {
  res.render("index");
});
app.get("/info", (req, res) => {
  res.render("info");
});
app.get("/nowy_folder", (req, res) => {
  res.render("nowy");
});
app.get("/nowy_plik_text", (req, res) => {
  res.render("nowy_txt");
});
app.post("/createfolder", async (req, res) => {
  const { folderName } = req.body; // Załóżmy, że nazwa folderu jest przesyłana w ciele żądania

  const folderPath = path.join(uploadDir, folderName);

  try {
    await fs.mkdir(folderPath); // Tworzy nowy folder
    console.log(`Utworzono folder o nazwie ${folderName}`);
    res.redirect("/fm_cz2"); // Przekierowuje użytkownika na widok fm_cz2
  } catch (error) {
    console.error("Błąd podczas tworzenia folderu:", error);
    res.status(500).send("Wystąpił błąd podczas tworzenia folderu.");
  }
});
app.get("/fm_cz2", async (req, res) => {
  try {
    const files = await fs.readdir(uploadDir);
    const directories = [];
    const otherFiles = [];

    for (const file of files) {
      const filePath = path.join(uploadDir, file);
      const stats = await fs.stat(filePath);

      if (stats.isDirectory()) {
        directories.push(file);
      } else {
        otherFiles.push(file);
      }
    }

    res.render("fm_cz2", { folders: directories, otherFiles: otherFiles });
  } catch (error) {
    console.error("Błąd podczas odczytywania listy katalogów:", error);
    res.status(500).json({
      error: "Wystąpił błąd podczas odczytywania listy katalogów.",
    });
  }
});

// Dodaj nowy endpoint dla usuwania foldera
app.get("/delete_dir/:name", async (req, res) => {
  const { name } = req.params;
  const dirPath = path.join(uploadDir, name);

  try {
    await fs.rmdir(dirPath, { recursive: true });
    console.log(`Folder ${name} został usunięty.`);
    res.redirect("/fm_cz2");
  } catch (error) {
    console.error("Błąd podczas usuwania foldera:", error);
    res.status(500).send("Wystąpił błąd podczas usuwania foldera.");
  }
});

// Dodaj nowy endpoint dla tworzenia nowego pliku tekstowego
app.post("/createtxt", async (req, res) => {
  const { txtName } = req.body;
  const fileName = `${txtName}.txt`; // Użyj nazwy wprowadzonej przez użytkownika w formularzu
  const filePath = path.join(uploadDir, fileName);

  try {
    await fs.writeFile(filePath, '');
    console.log(`Plik ${fileName} został utworzony.`);
    
    // Przekieruj użytkownika bezpośrednio do strony fm_cz2 po utworzeniu pliku
    res.redirect("/fm_cz2");
  } catch (error) {
    console.error("Błąd podczas tworzenia pliku tekstowego:", error);
    res.status(500).send("Wystąpił błąd podczas tworzenia pliku tekstowego.");
  }
});



// Dodaj nowy endpoint dla usuwania pliku tekstowego
app.get("/delete_txt/:name", async (req, res) => {
  const { name } = req.params;
  const filePath = path.join(uploadDir, name);

  try {
    await fs.unlink(filePath); // Usuń plik tekstowy
    console.log(`Plik ${name} został usunięty.`);
    res.redirect("/fm_cz2"); // Przekieruj użytkownika z powrotem do strony fm_cz2
  } catch (error) {
    console.error("Błąd podczas usuwania pliku tekstowego:", error);
    res.status(500).send("Wystąpił błąd podczas usuwania pliku tekstowego.");
  }
});



app.use(express.static(path.join(__dirname, "public")));