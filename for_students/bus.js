/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

// define your vehicles here - remember, they need to be imported
// into the "main" program

export class Bus extends GrObject {
    createwheels(group, x, y, z){
        let front_1 = new T.CylinderGeometry(0.5, 0.5, 2, 32);
        let wheelMaterial = new T.MeshPhongMaterial({ color: "grey" });
        let frontMesh_1 = new T.Mesh(front_1, wheelMaterial);
        frontMesh_1.position.y = y;
        frontMesh_1.position.x = x;
        frontMesh_1.position.z = z;
        frontMesh_1.rotation.z = Math.PI / 2;
        group.add(frontMesh_1);
        let front_wheel_1 = new T.CylinderGeometry(1.1, 1.1, 1.9, 32);
        let tirelMaterial = new T.MeshPhongMaterial({ color: "black", shininess: 100, reflectivity: 0.5 });
        let wheel_mesh_1 = new T.Mesh(front_wheel_1, tirelMaterial);
        wheel_mesh_1.position.y = y;
        wheel_mesh_1.position.x = x;
        wheel_mesh_1.position.z = z;
        wheel_mesh_1.rotation.z = Math.PI / 2;
        group.add(wheel_mesh_1);
    }
    constructor() {
        let group = new T.Group();
        super("truck", group);

        let boxGeometry = new T.BoxGeometry(5, 5, 16);
        let boxMaterial = new T.MeshPhongMaterial({ color: "white" });
        let boxMesh = new T.Mesh(boxGeometry, boxMaterial);
        boxMesh.position.set(0, 3.1, -0.5);
        group.add(boxMesh);
       
        // wheels
        {
            this.createwheels(group, -2, -0.5, 6);
            this.createwheels(group, -2, -0.5, 4);
            this.createwheels(group, -2, -0.5, -5);
            this.createwheels(group, -2, -0.5, -3);

            this.createwheels(group, 2, -0.5, 6);
            this.createwheels(group, 2, -0.5, 4);
            this.createwheels(group, 2, -0.5, -5);
            this.createwheels(group, 2, -0.5, -3);

        }
        
        let headGeometry = new T.BoxGeometry(4, 4.9, 6);
        let headMaterial = new T.MeshPhongMaterial({ color: "white" });
        let headMesh = new T.Mesh(headGeometry, headMaterial);
        headMesh.position.set(0, 0, 10);
        group.add(headMesh);
        this.createwheels(group, -2, -0.5, 11);
        this.createwheels(group, 2, -0.5, 11);

        let windowGeometry = new T.BoxGeometry(4, 3, 3.5);
        let windowMaterial = new T.MeshPhongMaterial({ color: "black", opacity: 0.7, transparent: true });
        let windowMesh = new T.Mesh(windowGeometry, windowMaterial);
        windowMesh.position.set(0, 4, 8);
        group.add(windowMesh);

        group.scale.set(0.5, 0.5, 0.5);

        this.rideable = group;
        this.stoptime = 0;
        this.stopsign = 0;
        this.hasStop = false;
    }

    stepWorld(delta, timeOfDay) {
        let factor = delta / 20;
        console.log(factor);
        if (this.stoptime > 0){
            this.stoptime -= 1;
            if (this.stoptime == 0){
                this.objects[0].position.z = -22;
            }
            return;
        }
        if (this.stopsign > 0 && this.hasStop == false){
            this.stopsign -= 1;
            if (this.stopsign == 0){
                this.hasStop = true;
            }
            return;
        }
        if (this.objects[0].position.z < 20){
            this.objects[0].translateZ(0.1 * factor);
        }
        if (this.objects[0].position.z >= 19){
            this.objects[0].position.z = -200000000;
            this.stoptime = 100;
            this.hasStop = false;
        }
        if (this.objects[0].position.z >= 5 && this.objects[0].position.z <= 5.5 && this.hasStop == false){
            this.stopsign = 50;
        }
        /* if (this.objects[0].position.z > - && !this.forward){
            this.objects[0].translateZ(-0.1 * factor);
        }
        if (this.objects[0].position.z <= -17 && !this.forward){
            this.forward = true;
        } */
    }
}