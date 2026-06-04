// script.js

export function changeType(newType, wallsButton, treasureButton, lightButton) {
  // Przekazywanie newType jako argument funkcji
  let currentType = newType;

  wallsButton.style.backgroundColor = "white";
  treasureButton.style.backgroundColor = "white";
  lightButton.style.backgroundColor = "white";

  switch (currentType) {
    case "Walls":
      wallsButton.style.backgroundColor = "blue";
      break;
    case "Treasure":
      treasureButton.style.backgroundColor = "blue";
      break;
    case "Light":
      lightButton.style.backgroundColor = "blue";
      break;
    default:
      break;
  }

  // Zwrócenie aktualnej wartości currentType
  return currentType;
}
