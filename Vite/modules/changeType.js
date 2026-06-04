// modules/changeType.js
function changeType(buttonType, wallsButton, treasureButton, lightButton) {
  let currentType = buttonType;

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

  return currentType;
}

export default changeType;
