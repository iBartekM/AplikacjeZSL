import { GameObject } from "./Main.js";
import { allEvents } from "./UI.js";

const allNetFunctions = {
  async loginUser(userName) {
    const response = await fetch("/addUser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName,
      }),
    });
    const data = await response.text();
    console.log(data);
    if (data == "full") {
      allEvents.showFullRoomScreen();
    } else if (data == "userExists") {
      allEvents.showUserExistsScreen();
    } else {
      allEvents.hideLoginPopup();
      allEvents.showWaitingForOpponentScreen();
      GameObject.setPlayerCameraPosition(data);
      const lookingForOpponent = setInterval(async () => {
        const response = await fetch("/lookForOpponent", { method: "GET" });
        const opponentFound = await response.json();
        if (opponentFound) {
          clearInterval(lookingForOpponent);
          allEvents.hideWaitingForOpponentScreen();
          console.log("2 players");
        }
      }, 1000);
      return data;
    }
  },
  resetUsers() {
    fetch("/resetUsers", options)
      .then((response) => response.json())
      .then((data) => {
        // działania po resecie
      })
      .catch((error) => console.log(error));
  },
};

export { allNetFunctions };
