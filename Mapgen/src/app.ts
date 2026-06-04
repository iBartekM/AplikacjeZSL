
/**
* @file app.ts
* @summary Main file for the application
* @description This file contains the main logic for the application
* @version 1.0.0
*/

interface Spritee {
  x: number;
  y: number;
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  draw(): void;
}

/**
  * Klasa Sprite
  * @implements Spritee
  * @class
  * @constructor
  */
class Sprite implements Spritee {
  x: number;
  y: number;
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  constructor(x: number, y: number) {
    this.x = x * 48;
    this.y = y * 48;
    const canvas = document.createElement('canvas');
    this.canvas = canvas;
    canvas.style.position = 'absolute';
    canvas.style.left = `${x * 50}px`;
    canvas.style.top = `${y * 50}px`;
    canvas.style.border = '1px solid black';
    canvas.width = 50;
    canvas.height = 50;
    this.ctx = canvas.getContext('2d');
    this.draw();
    document.getElementById('sprite').appendChild(canvas);
  }
  draw() {
    const img = new Image();
    img.src = Bloczek.spriteSheet;
    img.onload = () => {
      this.ctx.drawImage(img, this.x, this.y, 50, 50, 0, 0, 50, 50);
    };
  }
}

interface SpriteHandler {
  sprite: Sprite;
}


class SpriteHandler implements SpriteHandler {
  sprite: Sprite;
  constructor(plansza: Plansza) {
    // 32 by 20 48 by 48 each 
    for (let i = 0; i < 32; i++) {
      for (let j = 0; j < 20; j++) {
        let sprite = new Sprite(i, j);
        sprite.canvas.addEventListener('click', () => {
          plansza.changeSprites({ x: i * 48, y: j * 48 });
        })
      }
    }
  }
}




import Zapis from './Zapis';
import Bloczek from './Bloczek';
import Plansza from './Plansza';

const plansza = new Plansza();
document.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'Delete') {
    plansza.selected.forEach(b => {
      b.unselect();
    })
    plansza.selected = [];
  }
})
document.addEventListener('mousemove', (e: MouseEvent) => {
  plansza.updateZaznaczenie(e);
})


const spriteHandler = new SpriteHandler(plansza);

const zapis = new Zapis(plansza);
