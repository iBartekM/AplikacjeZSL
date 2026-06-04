import Plansza from './Plansza';
interface ZapisData {
  x: number;
  y: number;
  selected: { x: number; y: number };
}
interface Zapiszer {
  plansza: Plansza;
  save(): void;
  load(): void;
}
class Zapis implements Zapiszer {
  plansza: Plansza;
  constructor(plansza: Plansza) {
    this.plansza = plansza;
    document.getElementById('zapisz').addEventListener('click', () => {
      this.save();
    })
    document.getElementById('wczytaj').addEventListener('click', () => {
      this.load();
    })
  }
  save() {
    const data: ZapisData[] = this.plansza.bloczki.map(b => {
      return {
        x: b.x,
        y: b.y,
        selected: b.spritePosition
      }
    })
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plansza.json';
    a.click();
  }
  load() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.click();
    input.addEventListener('change', async () => {
      const file = input.files[0];
      const text = await file.text();
      const data = JSON.parse(text);
      // clear the boaord
      this.plansza.bloczki.forEach(b => {
        b.unselect();
        b.spritePosition = { x: -100, y: -100 };
        b.draw({ x: -100, y: -100 });
      })

      this.plansza.bloczki.forEach(b => {
        const d = data.find((d: ZapisData) => d.x === b.x && d.y === b.y);
        if (d) {
          b.spritePosition = d.selected;
          b.draw(d.selected);
        }
      })
    })
  }
}
export default Zapis;
