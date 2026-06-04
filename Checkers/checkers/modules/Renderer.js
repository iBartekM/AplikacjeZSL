import { WebGLRenderer, TextureLoader } from "three";
import missing from "../src/missing.png";

export default class Renderer {
  constructor(scene, container) {
    this.scene = scene;
    this.container = container;
    this.threeRenderer = new WebGLRenderer({ antialias: true });
    this.texture = new TextureLoader().load(missing);
    // this.scene.background = this.texture;
    // this.scene.background = missing;
    // this.threeRenderer.setClearColor(0xfffff);
    this.container.appendChild(this.threeRenderer.domElement);
    this.updateSize();

    document.addEventListener(
      "DOMContentLoaded",
      () => this.updateSize(),
      false
    );
    window.addEventListener("resize", () => this.updateSize(), false);
  }

  updateSize() {
    this.threeRenderer.setSize(window.innerWidth, window.innerHeight);
  }

  render(scene, camera) {
    this.threeRenderer.render(scene, camera);
  }
}
