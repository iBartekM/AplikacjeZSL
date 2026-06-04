import { BoxGeometry, MeshBasicMaterial, Mesh, TextureLoader } from "three";
import white from "../src/white.jpg";
import black from "../src/black.jpg";

export default class Ico {
  constructor(scene, x, z, color) {
    this.scene = scene;
    // this.geometry = new CylinderGeometry(1, 1, 0.7, 10);
    this.geometry = new BoxGeometry(1, 0.1, 1);
    this.material = new MeshBasicMaterial({ color: color });
    // this.material = new MeshBasicMaterial({ color: 0x000000 });
    if (color == 0x000000) {
      this.name = "blackTile";
      this.texture = new TextureLoader().load(black);
    } else if ((color = 0xffffff)) {
      this.name = "whiteTile";
      this.texture = new TextureLoader().load(white);
    }
    this.texture.repeat.set(1, 1);
    this.material.map = this.texture;
    this.mesh = new Mesh(this.geometry, this.material);
    this.mesh.name = this.name;
    this.scene.add(this.mesh);
    this.mesh.position.set(x, 0, z);
  }
  update() {
    // this.mesh.rotation.z += 1.01
  }
}
