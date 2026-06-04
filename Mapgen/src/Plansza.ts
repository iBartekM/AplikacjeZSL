import Bloczek from './Bloczek';
/**
* Klasa Plansza
* @class
* @constructor
* @description - plansza zawiera bloczki i obsługuje zaznaczanie bloczków
* @todo zrobic dobrze lepiej
*/
class Plansza {
  bloczki: Bloczek[] = [];
  selected: Bloczek[] = [];
  ctrl: boolean = false;
  last: Bloczek;
  automat: boolean = true;
  spritePosition: { x: number; y: number } = { x: 0, y: 0 };
  constructor() {
    for (let i = 0; i < 30; i++) {
      for (let j = 0; j < 30; j++) {
        let bloczek = new Bloczek(i, j);
        bloczek.canvas.addEventListener('mousedown', (e: MouseEvent) => {
          this.ctrl = e.ctrlKey;
          this.last = bloczek;
        })
        bloczek.canvas.addEventListener('mouseup', (e: MouseEvent) => {
          this.ctrl = e.ctrlKey;
          this.select(bloczek);
          this.last = null;
          this.updateZaznaczenie(e);
        })
        this.bloczki.push(bloczek);
      }
    }
  }

  /**
  * @param e - the mouse event
  * @returns void
  * @description - updates the zaznaczenie overlay
  * if the last bloczek is not set it will hide the overlay
  * @todo - refactor the function to be more readable
  */
  updateZaznaczenie(e: MouseEvent) {
    if (!this.last) {
      document.getElementById('zaznacz').style.display = 'none';
      return;
    }

    // get the x and y of the bloczek, multiply by 50 so its the actual coordinates on screen adjust for scrolll and get the dimensions 

    const x = Math.min(this.last.x, Math.floor(e.clientX / 50) + window.scrollX / 50);
    const y = Math.min(this.last.y, Math.floor(e.clientY / 50) + window.scrollY / 50);
    const mx = Math.max(this.last.x, Math.floor(e.clientX / 50) + window.scrollX / 50);
    const my = Math.max(this.last.y, Math.floor(e.clientY / 50) + window.scrollY / 50);
    const width = mx - x + 1;
    const height = my - y + 1;



    const overlay = document.getElementById('zaznacz');
    overlay.style.position = 'absolute';
    overlay.style.display = 'block';
    overlay.style.backgroundColor = 'yellow';
    overlay.style.opacity = '0.5';
    overlay.style.zIndex = '100';
    overlay.style.pointerEvents = 'none';
    overlay.style.left = `${x * 50}px`;
    overlay.style.top = `${y * 50}px`;
    overlay.style.width = `${width * 50}px`;
    overlay.style.height = `${height * 50}px`;
  }


  /**
  * @param spritePosition - the sprite position to change to
  * @returns void
  * @description - changes the sprite position of the selected bloczki
  * if automat is true it will select the next bloczek to the right of the last selected bloczek
  */
  changeSprites(spritePosition: { x: number; y: number }) {
    this.spritePosition = spritePosition;
    // automatyczne selectowanie ostatniego prawego dolnego
    const ostatni = this.selected.sort((a, b) => a.x - b.x).sort((a, b) => a.y - b.y)[this.selected.length - 1]
    let next = this.bloczki.find(b => b.x === ostatni.x + 1 && b.y === ostatni.y);
    if (!next) { next = this.bloczki.find(b => b.x === 0 && b.y === ostatni.y + 1) }
    // check if ostatni is at the edge if it is wrap around
    this.selected.forEach(b => {
      b.spritePosition = spritePosition;
      b.draw(spritePosition);
      b.unselect();
    })
    this.selected = [];
    if (this.automat) {
      next.select();
      this.selected = [next];
    }
  }


  /**
  * @param bloczek - the bloczek to select
  * @returns void
  * @description - selects the bloczek and appends it to the selected array
  */
  select(bloczek: Bloczek) {
    let bloczekX = bloczek.x as number;
    let bloczekY = bloczek.y as number;
    let lastX = this.last.x as number;
    let lastY = this.last.y as number;
    let x = Math.min(bloczekX, lastX);
    let y = Math.min(bloczekY, lastY);
    let width = Math.abs(bloczekX - lastX) + 1;
    let height = Math.abs(bloczekY - lastY) + 1;
    let selected = this.bloczki.filter(b => b.x >= x && b.x < x + width && b.y >= y && b.y < y + height);
    // check if the bloczek is the same
    if (this.ctrl && this.selected.includes(bloczek)) {
      this.selected = this.selected.filter(b => b !== bloczek);
      bloczek.unselect();
      return;
    }
    this.selected.forEach(b => b.unselect());
    this.selected = this.ctrl ? [...this.selected, ...selected] : selected;
    this.selected.forEach(b => b.select());
  }
}
export default Plansza;
