import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

let t1 = new T.TextureLoader().load("./house.png");
let r_count = 0;
let t_count = 0;
export class House extends GrObject {
    constructor() {
        let geometry = new T.BufferGeometry();

        const vertices = new Float32Array( [
            

            // Front face
            0, 0, 4,
            2, 0, 4,
            2, 2, 4,
            0, 0, 4,
            2, 2, 4,
            0, 2, 4,

            // Back face
            0, 0, 0,
            2, 0, 0,
            2, 2, 0,
            0, 0, 0,
            2, 2, 0,
            0, 2, 0,

            0, 2, 4,
            2, 2, 4,
            1, 3, 4,

            0, 2, 0,
            2, 2, 0,
            1, 3, 0,

            2.5, 1.5, 4,
            2.5, 1.5, 0,
            1, 3, 0,
            2.5, 1.5, 4,
            1, 3, 0,
            1, 3, 4,

            -0.5, 1.5, 0,
            -0.5, 1.5, 4,
            1, 3, 4,
            -0.5, 1.5, 0,
            1, 3, 4,
            1, 3, 0,


            // Right face
            0, 0, 0,
            0, 0, 4,
            0, 2, 4,
            0, 0, 0,
            0, 2, 4,
            0, 2, 0,

            // Left face
            2, 0, 4,
            2, 0, 0,
            2, 2, 0,
            2, 0, 4,
            2, 2, 0,
            2, 2, 4
        ]);

        geometry.setAttribute('position', new T.BufferAttribute(vertices, 3));
        geometry.computeVertexNormals();
        const uvs = new Float32Array( [
            //front
            /* 0, 0,
            0, 0,
            0, 0,
            0, 0,
            0, 0,
            0, 0, */
            0.1, 0,
            0.6, 0,
            0.6, 1/3,
            0.1, 0,
            0.6, 1/3,
            0.1, 1/3,

            //back
            1/3, 0,
            0.6, 0,
            0.6, 1/3,
            1/3, 0,
            0.6, 1/3,
            1/3, 1/3,

            0.65, 0.4,
            0.85, 0.4,
            0.75, 0.7,

            0.65, 0.4,
            0.85, 0.4,
            0.75, 0.7,
            
            0.4, 1/3,
            0.6, 1/3,
            0.6, 0.7,
            0.4, 1/3,
            0.6, 0.7,
            0.4, 0.7,

            0.4, 1/3,
            0.6, 1/3,
            0.6, 0.7,
            0.4, 1/3,
            0.6, 0.7,
            0.4, 0.7,

            //right
            0.1, 1/3,
            0.9, 1/3,
            0.9, 2/3,
            0.1, 1/3,
            0.9, 2/3,
            0.1, 2/3,

            //left
            0.12, 1/3,
            0.9, 1/3,
            0.9, 2/3,
            0.12, 1/3,
            0.9, 2/3,
            0.12, 2/3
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
        super(`rectangle_house_${r_count++}`, mesh);
    }

}

export class House_Triangle extends GrObject {
    constructor() {
        let geometry = new T.BufferGeometry();

        const vertices = new Float32Array( [
            

            // Front face
            0, 0, 2,
            2, 0, 2,
            2, 2, 2,
            0, 0, 2,
            2, 2, 2,
            0, 2, 2,

            // Back face
            0, 0, 0,
            2, 0, 0,
            2, 2, 0,
            0, 0, 0,
            2, 2, 0,
            0, 2, 0,

            0, 2, 2,
            2, 2, 2,
            1, 3, 1,

            0, 2, 0,
            2, 2, 0,
            1, 3, 1,

            0, 2, 0,
            0, 2, 2,
            1, 3, 1,

            2, 2, 0,
            2, 2, 2,
            1, 3, 1,
            


            // Right face
            0, 0, 0,
            0, 0, 2,
            0, 2, 2,
            0, 0, 0,
            0, 2, 2,
            0, 2, 0,

            // Left face
            2, 0, 2,
            2, 0, 0,
            2, 2, 0,
            2, 0, 2,
            2, 2, 0,
            2, 2, 2
        ]);

        geometry.setAttribute('position', new T.BufferAttribute(vertices, 3));
        geometry.computeVertexNormals();
        const uvs = new Float32Array( [
            //front
            /* 0, 0,
            0, 0,
            0, 0,
            0, 0,
            0, 0,
            0, 0, */
            0.1, 0,
            0.6, 0,
            0.6, 1/3,
            0.1, 0,
            0.6, 1/3,
            0.1, 1/3,

            //back
            1/3, 0,
            0.6, 0,
            0.6, 1/3,
            1/3, 0,
            0.6, 1/3,
            1/3, 1/3,

            
            0.4, 1/3,
            0.6, 1/3,
            0.6, 0.7,

            0.4, 1/3,
            0.6, 0.7,
            0.4, 0.7,

            0.4, 1/3,
            0.6, 0.7,
            0.4, 0.7,

            0.4, 1/3,
            0.6, 0.7,
            0.4, 0.7,

            

            //right
            0.15, 1/3,
            0.4, 1/3,
            0.4, 2/3,
            0.15, 1/3,
            0.4, 2/3,
            0.15, 2/3,

            //left
            0.15, 1/3,
            0.4, 1/3,
            0.4, 2/3,
            0.15, 1/3,
            0.4, 2/3,
            0.15, 2/3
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
        super(`square_house_${t_count++}`, mesh);
    }

}



