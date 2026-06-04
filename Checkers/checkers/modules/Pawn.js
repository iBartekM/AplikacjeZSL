import {
  CylinderGeometry,
  MeshBasicMaterial,
  Mesh,
  TextureLoader,
} from "three";
import white from "../src/white.jpg";
import black from "../src/black.jpg";

export default class Pawn {
  constructor(scene, x, z, color) {
    this.scene = scene;
    this.geometry = new CylinderGeometry(0.25, 0.25, 0.2);
    // this.geometry = new BoxGeometry(1, 0.1, 1);
    // this.material = new MeshBasicMaterial({ color: 0x000000 });
    this.material = new MeshBasicMaterial({ color: 0xffffff });
    if (color == 0x333333) {
      this.texture = new TextureLoader().load(black);
    } else if (color == 0xffffff) {
      this.texture = new TextureLoader().load(white);
    }
    this.texture.repeat.set(1, 1);
    console.log(this.material);
    this.material.map = this.texture;
    this.mesh = new Mesh(this.geometry, this.material);
    if (color == 0x333333) {
      this.mesh.name = "blackPawn";
    } else if (color == 0xffffff) {
      this.mesh.name = "whitePawn";
    }
    this.scene.add(this.mesh);
    this.mesh.position.set(x, 0.1, z);
  }
  update() {
    // this.mesh.rotation.z += 1.01
  }
}
