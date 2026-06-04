class Room {
  // new Room(1, 1, "You are inside a brimstone mine", "rgb(235,211,64)"),
  constructor(y, x, name, color) {
    this.y = y;
    this.x = x;
    this.name = name;
    this.color = color;
    this.items = [];
  }

  see() {
    let visibleElements = "You see nothing";
    if (this.items.length > 0) {
      visibleElements =
        "You see: " + this.items.map((item) => item.name).join(", ");
    }
    document.querySelector(".visible-elements").innerText = visibleElements;
  }

  // div class="game-container"
  //       div class="location-container"
  //         <div class="top-text"></div>
  //         <div class="images">
  //           <div class="location-image-container">
  //             <img src="./images/11.gif" alt="" class="location-image" />
  //           </div>
  //           <div class="compass-container">
  //             <img src="./images/kompas.bmp" alt="" class="compass-image" />
  //           </div>
  //         </div>
  //         <div class="possible-directions"></div>
  //         <br />
  //         <div class="bottom-text">
  //           <div class="visible-elements">Nothing in sight.</div>
  //           <br />
  //           <div class="carried-items">No items carried.</div>
  //           <br />
  //           <div class="info-text"></div>
  //           <br />
  //         </div>
  //         <span class="prompt-text">What next?</span>
  //         <input type="text" class="user-input" />
  //       </div>
  //     </div>
  location() {
    document.querySelector(".top-text").innerText = this.name;
    document.querySelector(".location-image").src =
      `./images/${this.y}${this.x}.gif`;
    document.querySelector(".location-image").alt = this.name;
    document.querySelector(".location-image").style.backgroundColor =
      this.color;
    this.see();
  }
}

export default Room;
