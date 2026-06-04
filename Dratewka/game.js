import Data from "./data.js";
class Game {
  constructor() {
    this.itemdata = Data.itemdata;
    this.roomdata = Data.roomdata;
    this.connections = Data.connections;
    this.currentRoom = this.roomdata[9];
    this.currentItem = null;

    Object.keys(this.itemdata).forEach((id) => {
      let item = this.itemdata[id];
      if (item.spawnedAt) {
        const room = this.roomdata.find(
          (room) => room.y * 10 + room.x === item.spawnedAt,
        );
        room.items.push(item);
        console.log(room.items);
      }
    });
  }

  showCarriedItem() {
    let carriedItems = "You are carrying: nothing.";
    if (this.currentItem) {
      carriedItems = "You are carrying: " + this.currentItem.name;
    }
    document.querySelector(".carried-items").innerText = carriedItems;
  }

  canGo(direction) {
    direction = direction.toLowerCase().charAt(0);
    if (
      this.connections[this.currentRoom.y * 10 + this.currentRoom.x].includes(
        direction,
      )
    ) {
      return true;
    }
  }

  go(direction) {
    if (!this.canGo(direction)) {
      this.output("You cannot go this way");
      return;
    }

    const directionNames = {
      s: "south",
      n: "north",
      e: "east",
      w: "west",
    };
    const directions = {
      n: { y: -1, x: 0 },
      e: { y: 0, x: 1 },
      s: { y: 1, x: 0 },
      w: { y: 0, x: -1 },
    };

    const newRoom = this.roomdata.find(
      (room) =>
        room.y === this.currentRoom.y + directions[direction].y &&
        room.x === this.currentRoom.x + directions[direction].x,
    );
    if (newRoom.y === 4 && newRoom.x === 2) {
      this.output("You cannot go there");
      setTimeout(() => {
        this.output("dragon sleeps in a cave");
      }, 1000);
      return;
    }

    this.currentRoom = newRoom;
    this.refreshLocation();
    this.output("You you going " + directionNames[direction]);
  }

  output(output) {
    document.getElementById("input-container").style.display = "none";
    document.getElementById("output-container").style.display = "block";
    document.querySelector(".output-text").innerText = output;
    setTimeout(() => {
      document.getElementById("input-container").style.display = "block";
      document.getElementById("output-container").style.display = "none";
    }, 1000);
  }

  tp(y, x) {
    const newRoom = this.roomdata.find((room) => room.y === y && room.x === x);
    this.currentRoom = newRoom;
    this.refreshLocation();
  }

  refreshLocation() {
    this.currentRoom.location();
    this.showCarriedItem();
    this.coverDirections();
  }

  sayMessage(message) {
    const texts = message.split("(timeout)");
    for (let i = 0; i < texts.length; i++) {
      setTimeout(
        () => {
          this.output(texts[i]);
        },
        i * 1000 + i * 100,
      );
    }
  }

  use(itemName) {
    if (!itemName) {
      this.output("There is no such item");
      return;
    }
    if (
      !this.currentItem ||
      this.currentItem.key.toLowerCase() !== itemName.toLowerCase()
    ) {
      this.output("You are not carrying anything like that");
      return;
    }
    const item = this.currentItem;
    const room = this.roomdata.find((room) => room.y * 10 + room.x === item.at);
    if (this.currentRoom.x !== room.x || this.currentRoom.y !== room.y) {
      this.output("nothing happened");
      return;
    }
    const craftedItem = this.itemdata[this.currentItem.crafting];
    if (craftedItem.flag === 0) {
      this.currentItem = null;
      room.items.push(craftedItem);
    } else {
      this.currentItem = craftedItem;
    }
    this.showCarriedItem();
    room.see();
    this.sayMessage(item.message);
  }

  take(itemName) {
    if (!itemName) {
      this.output("There is no such item");
      return;
    }
    const item = this.currentRoom.items.find(
      (item) => item.key.toLowerCase() === itemName.toLowerCase(),
    );
    if (this.currentItem) {
      this.output("You already have an item");
      return;
    }
    if (!item) {
      this.output("There is no such item");
      return;
    }
    if (item.flag === 0) {
      this.output("You cannot take this item");
      return;
    }

    this.currentItem = item;
    this.currentRoom.items = this.currentRoom.items.filter((i) => i !== item);
    this.output("You took " + item.name);
    this.showCarriedItem();
    this.currentRoom.see();
  }

  drop(itemName) {
    if (!itemName) {
      this.output("There is no such item");
      return;
    }
    if (!this.currentItem) {
      this.output("You are not carrying anything");
      return;
    }
    if (this.currentItem.key.toLowerCase() !== itemName.toLowerCase()) {
      this.output("You are not carrying this item");
      return;
    }

    if (this.currentRoom.items.length >= 3) {
      this.output("You can not drop more items here.");
      return;
    }

    this.currentRoom.items.push(this.currentItem);
    this.output("You dropped " + this.currentItem.name);
    this.currentItem = null;
    this.showCarriedItem();
    this.currentRoom.see();
  }

  // Wiem mało pomysłowe ale ważne że własne
  coverDirections() {
    const offsets = {
      south: { top: "131px", left: "224px" },
      north: { top: "80px", left: "224px" },
      east: { top: "99px", left: "279px" },
      west: { top: "99px", left: "171px" },
    };
    const directions = ["north", "south", "east", "west"];
    document.querySelectorAll(".direction-cover").forEach((element) => {
      element.remove();
    });
    directions.forEach((direction) => {
      if (this.canGo(direction)) return;
      const element = document.createElement("div");
      element.classList.add("direction-cover");
      element.style.top = offsets[direction].top;
      element.style.left = offsets[direction].left;
      document.querySelector(".compass-container").appendChild(element);
    });
  }
//Komendy w zależności od inputa
  processInput() {
    const input = document.querySelector(".user-input").value.toUpperCase();
    const commands = input.split(" ");
    if (commands[0] === "TAKE" || commands[0] === "T") {
      this.take(commands[1]);
    } else if (commands[0] === "DROP" || commands[0] === "D") {
      this.drop(commands[1]);
    } else if (commands[0] === "USE" || commands[0] === "U") {
      this.use(commands[1]);
    } else if (
      commands[0] === "N" ||
      commands[0] === "NORTH" ||
      commands[0] === "S" ||
      commands[0] === "SOUTH" ||
      commands[0] === "E" ||
      commands[0] === "EAST" ||
      commands[0] === "W" ||
      commands[0] === "WEST"
    ) {
      this.go(commands[0].charAt(0).toLowerCase());
    } else {
      this.output("There is no command like that");
    }
    document.querySelector(".user-input").value = "";
  }


}

export default Game;
