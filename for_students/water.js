/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { shaderMaterial } from "../libs/CS559-Framework/shaderHelper.js";

export class Lake extends GrObject {
    constructor(x = 0, y = 0, z = 0) {
        const shape = new T.Shape();
        shape.moveTo(0, 0);
        shape.absarc(0, 0, 15, 0, Math.PI / 2, false); // from 0 to 90 degrees (in radians)
        shape.lineTo(0, 0);
        const geometry = new T.ShapeGeometry(shape, 25);
        //const geometry = new T.PlaneGeometry(30, 30, 25, 25);
        let material = shaderMaterial("./shader/water.vs", "./shader/water.fs", {
            side: T.DoubleSide,
            uniforms: {
                x_length: { value: 22.0 },
                y_length: { value: 0.5 },
                z_length: { value: 3.5 },
                opacity: { value: 0.6 },
                time: { value: 0.0 },
                amplitude: { value: 0.5 }
            }, 
            transparent: true
        });

        //const material = new T.MeshBasicMaterial({ color: "aqua", side: T.DoubleSide });
        const mesh = new T.Mesh(geometry, material);
        mesh.position.set(-20, 1, -20);
        mesh.rotateX(Math.PI / 2);
        super("Lake", mesh);
        this.material = material;
        this.elapsedTime = 0;

    }
    
    stepWorld(delta, timeOfDay) {
        this.elapsedTime += delta / 2500;
        this.material.uniforms.time.value = this.elapsedTime; // Update the time uniform
        
    }
}