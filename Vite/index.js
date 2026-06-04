import { changeType } from './modules/data1';
import { hexagonPath } from './modules/grafiki';
import { saveDataOnServer } from './modules/save_server';
localStorage.removeItem("levels"); //Usuwam dane z poprzedniej sesji (bo zmiana size = refresh strony ale cookie zostają)

const storedLevels = localStorage.getItem("levels");

// Inicjalizacja levels sprawdzając czy są zapisane dane
let levels = storedLevels ? JSON.parse(storedLevels) : [];

document.addEventListener("DOMContentLoaded", function () {
  const hexyDiv = document.getElementById("hexy");
  const serverLewoDiv = document.getElementById("server_lewo");
  const wallsButton = document.getElementById("Walls");
  const treasureButton = document.getElementById("Treasure");
  const lightButton = document.getElementById("Light");
  

  document.getElementById("save_on_server").addEventListener("click", async function () {
    try {
      const success = await saveDataOnServer(levels);
      if (success) {
        console.log('Dane zostały pomyślnie zapisane na serwerze.');
        alert('Zapisano dane')
      } else {
        console.error('Błąd podczas zapisywania danych na serwerze.');
      }
    } catch (error) {
      console.error('Wystąpił błąd:', error);
    }
  });
  
  let counter = 0;
  let currentType = "Walls";
  let lastSize = null;

  function updateImages() {
    const currentVal = document.getElementById("liczby").value;

    if (lastSize !== null && lastSize === currentVal) {
      return;
    }

    lastSize = currentVal;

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
          img.id = imgId;

          img.addEventListener("click", function () {
            existingImgObject.dirIn = (existingImgObject.dirIn - 1 + 6);
            existingImgObject.dirOut = (existingImgObject.dirIn + 3) % 6;
            existingImgObject.x = i;
            existingImgObject.y = k;
            img.src = `${hexagonPath}_${existingImgObject.dirIn}.png`;
            displayLevelsOnPage();
          });
        } else {
          const img = document.createElement("img");
          img.id = imgId;

          img.addEventListener("click", function () {
            const newImgObject = currentLevel.level.find((item) => item.id === imgId); //Callbacki po wszystkich img.Id aż znajdzie takie samo id

            if (newImgObject) {
              newImgObject.dirIn = (newImgObject.dirIn + 1) % 6;
              newImgObject.dirOut = (newImgObject.dirIn + 3) % 6;
              newImgObject.x = i;
              newImgObject.z = k;
              img.src = `${hexagonPath}_${newImgObject.dirIn}.png`
              displayLevelsOnPage();
            } else {
              currentLevel.level.push({
                id: imgId,
                type: currentType,
                dirIn: 0,
                dirOut: 3,
                x: i,
                z: k,
              });
              img.src = `${hexagonPath}_0.png`;
              displayLevelsOnPage();
            }
          });

          img.src = `${hexagonPath}.png`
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
    console.log(levels);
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
