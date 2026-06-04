import { allNetFunctions } from "./Net.js";
import { GameObject } from "./Main.js";

const allEvents = {
  playerColor: "none",
  init() {
    document.querySelector(".loginBtn").onclick = async function () {
      let userName = document.querySelector(".loginInput").value;
      allEvents.playerColor = await allNetFunctions.loginUser(userName);
    };
    document.querySelector(".resetBtn").onclick = function () {
      console.log("resetBt");
      allNetFunctions.resetUsers();
    };
  },
  showFullRoomScreen() {
    document.querySelector(".loadingDiv").style.display = "flex";
  },
  showUserExistsScreen() {
    document.querySelector(".userExists").style.display = "flex";
    setTimeout(() => {
      document.querySelector(".userExists").style.display = "none";
    }, 1000);
  },
  hideLoginPopup() {
    document.querySelector(".loginPopup").style.display = "none";
  },
  showWaitingForOpponentScreen() {
    document.querySelector(".waitingForOpponent").style.display = "flex";
  },
  hideWaitingForOpponentScreen() {
    document.querySelector(".waitingForOpponent").style.display = "none";
    document
      .querySelector("#root")
      .addEventListener("click", GameObject.handleRaycaster);
  },
};

export { allEvents };
