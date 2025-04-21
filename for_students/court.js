import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

let t1 = new T.TextureLoader().load("./court.png");

export class Court extends GrObject {
    constructor() {
        let geometry = new T.BufferGeometry();

        const vertices = new Float32Array( [
            0, 0, 0,
            9, 0, 0,
            9, 18, 0,
            0, 0, 0,
            9, 18, 0,
            0, 18, 0
        ]);

        geometry.setAttribute('position', new T.BufferAttribute(vertices, 3));
        geometry.computeVertexNormals();
        const uvs = new Float32Array( [
            0, 0,
            1, 0,
            1, 1,
            0, 0,
            1, 1,
            0, 1
        ]);

        geometry.setAttribute('uv',new T.BufferAttribute(uvs,2));
        
        let material = new T.MeshStandardMaterial({
            color: "white",
            roughness: 1,
            metalness: 0.1,
            map: t1,

            side: T.DoubleSide
        });
        let mesh = new T.Mesh(geometry, material);
        //mesh.castShadow = true;
        mesh.receiveShadow = true;
        super("volleyball_court", mesh);
    }

}