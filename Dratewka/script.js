import Game from "./game.js";
let a = new Game();

// a.go("s");
// a.go("n");
// a.take("KEY");
// a.tp(5, 6);
// a.use("key");
// a.tp(6, 7);
// a.use("axe");
// a.tp(4, 3);
// a.use("sticks");
// a.take("sheeplegs");
// a.go("e");
// a.go("w");
// a.go("w");
// a.tp(6, 4);
// a.take("spade");
// a.tp(1, 1);
// a.use("spade"); pomocniczo aby nie szukać cały czas  i testować tego samego


let on = true;
setInterval(() => {
  if (on) {
    document.querySelector("#cursor").style.display = "none";
  } else {
    document.querySelector("#cursor").style.display = "inline-block";
  }
  on = !on;
}, 250);
document.querySelector(".user-input").focus();
let capslock = true;
document.body.addEventListener("keydown", (event) => {
  if (
    event.key === "Tab" ||
    event.key === "ArrowUp" ||
    event.key === "ArrowDown" ||
    event.key === "Escape"
  ) {
    event.preventDefault();
  }

  if (event.key === "Left" || event.key === "Right") {
    e.preventDefault();
  }

  if (event.key === "CapsLock") {
    capslock = !capslock;
  }
  document.querySelector(".user-input").focus();
});
document.querySelector(".user-input").addEventListener("keydown", (event) => {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (event.key === "Enter") {
    a.processInput();
    document.querySelector(".prompt-input").textContent =
      document.querySelector(".user-input").value;
  } else {
    if (chars.includes(event.key.toUpperCase())) {
      event.preventDefault();
      if (capslock) {
        document.querySelector(".user-input").value += event.key.toUpperCase();
      } else {
        document.querySelector(".user-input").value += event.key.toLowerCase();
      }
    }
  }
});
document.querySelector(".user-input").addEventListener("keyup", () => {
  document.querySelector(".prompt-input").textContent =
    document.querySelector(".user-input").value;
});
