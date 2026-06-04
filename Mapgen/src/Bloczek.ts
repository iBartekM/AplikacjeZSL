/**
* @interface Bloczekk
* @description - interface for the bloczek class
* @property {number} x - the x position of the bloczek
* @property {number} y - the y position of the bloczek
* @property {boolean} selected - if the bloczek is selected
* @property {CanvasRenderingContext2D} ctx - the canvas context of the bloczek
* @property {HTMLCanvasElement} canvas - the canvas element of the bloczek
* @method draw - draws the bloczek
*/
interface Bloczekk {
  x: number;
  y: number;
  selected: boolean;

  ctx: CanvasRenderingContext2D;

  draw(spritePosition: { x: number; y: number }): void;

  select(): void;
}

class Bloczek implements Bloczekk {
  static spriteSheet: string = 'sprites.png'
  readonly x: number;
  readonly y: number;
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  selected: boolean;
  spritePosition: { x: number; y: number } = { x: -100, y: -100 };

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.selected = false;
    const canvas = document.createElement('canvas');
    this.canvas = canvas;
    canvas.style.position = 'absolute';
    canvas.style.left = `${x * 50}px`;
    canvas.style.top = `${y * 50}px`;
    canvas.style.border = '1px solid black';
    canvas.width = 50;
    canvas.height = 50;
    this.ctx = canvas.getContext('2d');
    this.draw(this.spritePosition);
    document.getElementById('plansza').appendChild(canvas);
  }

  draw(spritePosition: { x: number; y: number }) {
    const img = new Image();
    img.src = Bloczek.spriteSheet;
    img.onload = () => {
      this.ctx.drawImage(img, spritePosition.x, spritePosition.y, 48, 48, 0, 0, 50, 50);
    };
  }

  select(): void {
    this.ctx.save();
    this.ctx.clearRect(0, 0, 50, 50);
    this.ctx.globalAlpha = 0.5
    this.ctx.fillStyle = 'gray';
    this.draw(this.spritePosition);
    this.ctx.fillRect(0, 0, 50, 50);
  }
  public unselect() {
    this.ctx.restore();
    this.ctx.globalAlpha = 1
    this.ctx.clearRect(0, 0, 50, 50);
    this.draw(this.spritePosition);
  }
}

export default Bloczek;
