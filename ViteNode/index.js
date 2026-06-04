// main.js
// Usunięcie danych z poprzedniej sesji
import { changeType } from './modules/data1';
// Usunięcie danych z poprzedniej sesji
localStorage.removeItem("levels");

// Pobranie danych z poprzedniej sesji
const storedLevels = localStorage.getItem("levels");

// Inicjalizacja tablicy levels, sprawdzając czy są zapisane dane
let levels = storedLevels ? JSON.parse(storedLevels) : [];

document.addEventListener("DOMContentLoaded", function () {
  const hexyDiv = document.getElementById("hexy");
  const serverLewoDiv = document.getElementById("server_lewo");
  const wallsButton = document.getElementById("Walls");
  const treasureButton = document.getElementById("Treasure");
  const lightButton = document.getElementById("Light");

  let counter = 0;
  let currentType = "Walls";
  let lastSize = null;

  function updateImages() {
    const currentVal = document.getElementById("liczby").value;

    // Sprawdź, czy wartość została faktycznie zmieniona
    if (lastSize !== null && lastSize === currentVal) {
      return;
    }

    lastSize = currentVal;

    // Usunięcie całej tablicy levels
    levels = [];
    
    while (hexyDiv.firstChild) {
      hexyDiv.removeChild(hexyDiv.firstChild);
    }

    counter = 0;

    let currentLevel = {
      size: currentVal,
      level: [],
    };
    levels.push(currentLevel);

    for (let k = 0; k < currentVal; k++) {
      const nowyDiv = document.createElement("div");
      nowyDiv.classList = "divy";
      nowyDiv.id = "div" + k;
      hexyDiv.appendChild(nowyDiv);

      for (let i = 0; i < currentVal; i++) {
        const imgId = "img" + counter;
        const existingImgObject =
          currentLevel.level.find((item) => item.id === imgId);

        if (existingImgObject) {
          const img = document.createElement("img");
          img.classList = "img1";
          img.id = imgId;
          img.src = '/modules/gfx/hexagon'

          img.addEventListener("click", function () {
            existingImgObject.dirIn = (existingImgObject.dirIn + 1) % 6;
            existingImgObject.dirOut = (existingImgObject.dirIn + 3) % 6;
            img.src = `/modules/gfx/hexagon_${existingImgObject.dirIn}.png`;
            displayLevelsOnPage();
          });

          img.src = `/modules/gfx/hexagon_${existingImgObject.dirIn}.png`;
          nowyDiv.appendChild(img);
        } else {
          const img = document.createElement("img");
          img.classList = "img1";
          img.id = imgId;

          img.addEventListener("click", function () {
            const newImgObject = currentLevel.level.find((item) => item.id === imgId);

            if (newImgObject) {
              newImgObject.dirIn = (newImgObject.dirIn + 1) % 6;
              newImgObject.dirOut = (newImgObject.dirIn + 3) % 6;
              img.src = `/modules/gfx/hexagon_${newImgObject.dirIn}.png`;
              displayLevelsOnPage();
            } else {
              currentLevel.level.push({
                id: imgId,
                type: currentType,
                dirIn: 0,
                dirOut: 3,
              });
              img.src = "/modules/gfx/hexagon_0.png";
              displayLevelsOnPage();
            }
          });

          img.src = "/modules/gfx/hexagon.png";
          nowyDiv.appendChild(img);
        }

        counter++;
      }
    }

    for (let y = 0; y < currentVal; y++) {
      if (y % 2 == 1) {
        document.getElementById("div" + y).style.marginTop = "35px";
      }
    }
  }

  function displayLevelsOnPage() {
    serverLewoDiv.innerHTML = JSON.stringify(levels, null, 2);
    console.log(levels); // Dodane consloe.log po każdym kliknięciu
  }

  document.getElementById("Walls").addEventListener("click", function () {
    currentType = changeType("Walls", wallsButton, treasureButton, lightButton);
    updateImages(currentType, wallsButton, treasureButton, lightButton);
  });
  
  document.getElementById("Treasure").addEventListener("click", function () {
    currentType = changeType("Treasure", wallsButton, treasureButton, lightButton);
    updateImages(currentType, wallsButton, treasureButton, lightButton);
  });
  
  document.getElementById("Light").addEventListener("click", function () {
    currentType = changeType("Light", wallsButton, treasureButton, lightButton);
    updateImages(currentType, wallsButton, treasureButton, lightButton);
  });
  
  document.getElementById("liczby").addEventListener("change", function () {
    updateImages(currentType, wallsButton, treasureButton, lightButton);
  });
  
  document.getElementById("liczby").addEventListener("input", function () {
    updateImages(currentType, wallsButton, treasureButton, lightButton);
  });

  updateImages();
});