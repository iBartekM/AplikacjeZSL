const szachownica = [
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
];

const pionki = [
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [2, 0, 2, 0, 2, 0, 2, 0],
  [0, 2, 0, 2, 0, 2, 0, 2],
];

import { Scene, Raycaster, Vector2, Color, AmbientLight } from "three";
import Renderer from "./Renderer.js";
import Camera from "./Camera.js";
import Ico from "./Ico.js";
import Pawn from "./Pawn.js";
import { allEvents } from "./UI.js";

const container = document.getElementById("root");
const scene = new Scene();
const light = new AmbientLight(0x404040, 3);
scene.add(light);
const renderer = new Renderer(scene, container);
const camera = new Camera(renderer.threeRenderer);
// const controls = new OrbitControls(
//   camera.threeCamera,
//   renderer.threeRenderer.domElement
// );

for (let i = 0; i < 8; i += 1) {
  for (let j = 0; j < 8; j += 1) {
    if (j % 2 == 0) {
      if (i % 2 == 0) {
        const ico = new Ico(scene, 1 * i, 1 * j, 0x000000);
        if (i < 3) {
          const pawn = new Pawn(scene, 1 * i, 1 * j, 0xffffff);
        } else if (i > 4) {
          const pawn = new Pawn(scene, 1 * i, 1 * j, 0x333333);
        }
      } else {
        const ico = new Ico(scene, 1 * i, 1 * j, 0xffffff);
      }
    } else {
      if (i % 2 == 0) {
        const ico = new Ico(scene, 1 * i, 1 * j, 0xffffff);
      } else {
        const ico = new Ico(scene, 1 * i, 1 * j, 0x000000);
        if (i < 3) {
          const pawn = new Pawn(scene, 1 * i, 1 * j, 0xffffff);
        } else if (i > 4) {
          const pawn = new Pawn(scene, 1 * i, 1 * j, 0x333333);
        }
      }
    }
  }
}
const GameObject = {
  render() {
    renderer.render(scene, camera.threeCamera);
    // controls.update();
    requestAnimationFrame(GameObject.render);
  },
  setPlayerCameraPosition(playerColor) {
    if (playerColor == "white") {
      camera.threeCamera.position.set(-2, 4, 3.5);
    } else if (playerColor == "black") {
      camera.threeCamera.position.set(9, 4, 3.5);
    }
    camera.threeCamera.lookAt(3.5, 0, 3.5);
  },
  selectedPawn: false,
  resetPawns(color) {
    scene.children.forEach((child) => {
      if (child.name == `${color}Pawn`) {
        child.material.color = new Color(0xffffff);
      }
    });
  },
};
export { GameObject };
