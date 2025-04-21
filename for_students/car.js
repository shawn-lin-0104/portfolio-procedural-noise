/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

// define your vehicles here - remember, they need to be imported
// into the "main" program
let i = 1;
export class Car extends GrObject {
    constructor(x = 0, y = 0, z = 0) {
        let group = new T.Group();

        let front_1 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let wheelMaterial = new T.MeshPhongMaterial({ color: "grey" });
        let frontMesh_1 = new T.Mesh(front_1, wheelMaterial);
        frontMesh_1.position.y = 0.5;
        frontMesh_1.position.x = -2;
        frontMesh_1.position.z = 1;
        frontMesh_1.rotation.x = Math.PI / 2;
        group.add(frontMesh_1);

        let front_2 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let frontMesh_2= new T.Mesh(front_2, wheelMaterial);
        frontMesh_2.position.y = 0.5;
        frontMesh_2.position.x = -2;
        frontMesh_2.position.z = -1;
        frontMesh_2.rotation.x = Math.PI / 2;
        group.add(frontMesh_2);

        let back_1 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let backMesh_1 = new T.Mesh(back_1, wheelMaterial);
        backMesh_1.position.y = 0.5;
        backMesh_1.position.x = 2;
        backMesh_1.position.z = 1;
        backMesh_1.rotation.x = Math.PI / 2;
        group.add(backMesh_1);

        let back_2 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let backMesh_2= new T.Mesh(back_2, wheelMaterial);
        backMesh_2.position.y = 0.5;
        backMesh_2.position.x = 2;
        backMesh_2.position.z = -1;
        backMesh_2.rotation.x = Math.PI / 2;
        group.add(backMesh_2);

        let body = new T.BoxGeometry(7, 1, 1.999);
        let bodyMaterial = new T.MeshPhongMaterial({ color: "#B19CD9" });
        let bodyMesh = new T.Mesh(body, bodyMaterial);
        bodyMesh.position.y = 1;
        group.add(bodyMesh);

        let body_2 = new T.BoxGeometry(4, 1, 1.999);
        let bodyMesh_2 = new T.Mesh(body_2, bodyMaterial);
        bodyMesh_2.position.y = 1.8;
        group.add(bodyMesh_2);

        let window = new T.BoxGeometry(1, 0.75, 1.5);
        
        let windowMaterial = new T.MeshPhongMaterial({ color: "black" });
        let windowMesh = new T.Mesh(window, windowMaterial);
        windowMesh.position.y = 1.8;
        windowMesh.position.x = -1.6;
        group.add(windowMesh);

        let window_back = new T.BoxGeometry(1, 0.75, 1.5);
        
        let windowMesh_back = new T.Mesh(window_back, windowMaterial);
        windowMesh_back.position.y = 1.8;
        windowMesh_back.position.x = 1.6;
        group.add(windowMesh_back);

        let window_2 = new T.BoxGeometry(0.75, 0.75, 2);
        let windowMesh_2 = new T.Mesh(window_2, windowMaterial);
        windowMesh_2.position.y = 1.8;
        windowMesh_2.position.x = -1;
        group.add(windowMesh_2);

        let window_3 = new T.BoxGeometry(0.75, 0.75, 2);
        let windowMesh_3 = new T.Mesh(window_3, windowMaterial);
        windowMesh_3.position.y = 1.8;
        windowMesh_3.position.x = 0;
        group.add(windowMesh_3);

        let window_4 = new T.BoxGeometry(0.75, 0.75, 2);
        let windowMesh_4 = new T.Mesh(window_4, windowMaterial);
        windowMesh_4.position.y = 1.8;
        windowMesh_4.position.x = 1;
        group.add(windowMesh_4);

        if (x < 0){
            let light = new T.SphereGeometry(0.25, 32, 32);
            let lightMaterial = new T.MeshPhongMaterial({ color: "yellow", shininess: 1000 });
            let lightMesh = new T.Mesh(light, lightMaterial);
            lightMesh.position.x = 3.5;
            lightMesh.position.y = 1;
            lightMesh.position.z = 0.5;
            group.add(lightMesh);

            let shine = new T.ConeGeometry(0.4, 3, 32);
            let lightMaterial_2 = new T.MeshPhongMaterial({ color: "yellow", transparent: true, opacity: 0.5, shininess: 1000 });
            let lightMesh_3 = new T.Mesh(shine, lightMaterial_2);
            lightMesh_3.position.x = 3.5;
            lightMesh_3.position.y = 1;
            lightMesh_3.position.z = 0.5;
            lightMesh_3.rotation.x = Math.PI / 2;
            lightMesh_3.rotation.z = Math.PI / 2;
            group.add(lightMesh_3);

            let light_2 = new T.SphereGeometry(0.25, 32, 32);
            let lightMesh_2 = new T.Mesh(light_2, lightMaterial);
            lightMesh_2.position.x = 3.5;
            lightMesh_2.position.y = 1;
            lightMesh_2.position.z = -0.5;
            group.add(lightMesh_2);

            let lightMesh_4 = new T.Mesh(shine, lightMaterial_2);
            lightMesh_4.position.x = 3.5;
            lightMesh_4.position.y = 1;
            lightMesh_4.position.z = -0.5;
            lightMesh_4.rotation.x = Math.PI / 2;
            lightMesh_4.rotation.z = Math.PI / 2;
            group.add(lightMesh_4);
        }
        else{
            let light = new T.SphereGeometry(0.25, 32, 32);
            let lightMaterial = new T.MeshPhongMaterial({ color: "yellow", shininess: 1000 });
            let lightMesh = new T.Mesh(light, lightMaterial);
            lightMesh.position.x = -3.5;
            lightMesh.position.y = 1;
            lightMesh.position.z = 0.5;
            group.add(lightMesh);
    
            let light_2 = new T.SphereGeometry(0.25, 32, 32);
            let lightMesh_2 = new T.Mesh(light_2, lightMaterial);
            lightMesh_2.position.x = -3.5;
            lightMesh_2.position.y = 1;
            lightMesh_2.position.z = -0.5;
            group.add(lightMesh_2);

            let shine = new T.ConeGeometry(0.4, 3, 32);
            let lightMaterial_2 = new T.MeshPhongMaterial({ color: "yellow", transparent: true, opacity: 0.5, shininess: 1000 });
            let lightMesh_3 = new T.Mesh(shine, lightMaterial_2);
            lightMesh_3.position.x = -3.5;
            lightMesh_3.position.y = 1;
            lightMesh_3.position.z = 0.5;
            lightMesh_3.rotation.z = -Math.PI / 2;
            group.add(lightMesh_3);

            let lightMesh_4 = new T.Mesh(shine, lightMaterial_2);
            lightMesh_4.position.x = -3.5;
            lightMesh_4.position.y = 1;
            lightMesh_4.position.z = -0.5;
            lightMesh_4.rotation.z = -Math.PI / 2;
            group.add(lightMesh_4);

        }
        

        
        group.position.set(x, y, z);
        group.scale.set(0.5, 0.5, 0.5);



        super(`car_${i++}`, group);
        //this.rideable = group;

        this.forward = true;
    }

    stepWorld(delta, timeOfDay) {
        let factor = delta / 20;
        if (this.objects[0].position.x < 0 && this.forward){
            this.objects[0].translateX(0.1 * factor);
        }
        if (this.objects[0].position.x >= 0 && this.forward){
            this.forward = false;
        }
        if (this.objects[0].position.x > -17 && !this.forward){
            this.objects[0].translateX(-0.1 * factor);
        }
        if (this.objects[0].position.x <= -17 && !this.forward){
            this.forward = true;
        }
        
    }
}