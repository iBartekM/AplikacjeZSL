import {
    BoxGeometry,
    MeshNormalMaterial,
    Mesh,
} from "three";

export default class Ico {
    constructor(scene) {
        this.scene = scene;
        this.geometry = new BoxGeometry();
        this.material = new MeshNormalMaterial();
        this.mesh = new Mesh(this.geometry, this.material);
        this.mesh.scale.set(1, 0.02, 1)
        this.mesh.position.set(1, 1, 1.04)
        this.mesh.rotation.y = 0.785
        this.scene.add(this.mesh)
    }
}

