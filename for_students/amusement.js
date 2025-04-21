/**
 * CS559 Spring 2022 Example Solution
 * Written by CS559 course staff
 */

/*jshint -W008, esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { OBJLoader } from "../libs/CS559-Three/examples/jsm/loaders/OBJLoader.js"; // Import OBJLoader

let simpleRoundaboutObCtr = 0;
/**
 * @typedef SimpleRoundaboutProperties
 * @type {object}
 * @property {number} [x=0]
 * @property {number} [y=0]
 * @property {number} [z=0]
 * @property {number} [size=1]
 * @property {string} [objFile] - Path to the .obj file
 */
export class GrSimpleRoundabout extends GrObject {
  /**
   * @param {SimpleRoundaboutProperties} params
   */
  constructor(params = {}) {
    let simpleRoundabout = new T.Group();

    // Load .obj file if provided
    
    const loader = new OBJLoader();
  
    let base_geom = new T.CylinderGeometry(0.5, 1, 0.5, 16);
    let base_mat = new T.MeshStandardMaterial({
      color: "#888888",
      metalness: 0.5,
      roughness: 0.8
    });
    let base = new T.Mesh(base_geom, base_mat);
    base.position.set(-10, 0.25, 5);
    simpleRoundabout.add(base);

    let platform_geom = new T.CylinderGeometry(2, 1.8, 0.3, 8, 4);
    let platform_mat = new T.MeshStandardMaterial({
      color: "blue",
      metalness: 0.3,
      roughness: 0.6
    });

    let platform_group = new T.Group();
    base.add(platform_group);
    platform_group.scale.set(2,2,2);
    let platform = new T.Mesh(platform_geom, platform_mat);
    platform_group.add(platform);

    // note that we have to make the Object3D before we can call
    // super and we have to call super before we can use this
    super("carousel", simpleRoundabout);
    this.whole_ob = simpleRoundabout;
    this.platform = platform_group;
    this.up = []; 

    // put the object in its place
    this.whole_ob.position.x = params.x ? Number(params.x) : 0;
    this.whole_ob.position.y = params.y ? Number(params.y) : 0;
    this.whole_ob.position.z = params.z ? Number(params.z) : 0;
    let scale = params.size ? Number(params.size) : 1;
    simpleRoundabout.scale.set(scale, scale, scale);

    const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"];
    for (let i = 0; i < 8; i++) {
      let stick_blueprint = new T.CylinderGeometry(0.1, 0.1, 2, 16);
      let stick_mat = new T.MeshStandardMaterial({
        color: "#888888",
        metalness: 0.5,
        roughness: 0.8
      });
      let stick = new T.Mesh(stick_blueprint, stick_mat);
      stick.translateY(1);
      let x = Math.cos((i * Math.PI) / 4) * 1.5;
      let z = Math.sin((i * Math.PI) / 4) * 1.5;
      stick.translateX(x);
      stick.translateZ(z);
      
      let box = new T.BoxGeometry(0.3, 0.3, 0.3);
      let box_mat = new T.MeshStandardMaterial({
        color: "red",
        metalness: 0.3,
        roughness: 0.6
      });
      let box_mesh = new T.Mesh(box, box_mat);
      this.up.push(true);

      loader.load(
        "./horse.obj",
        (obj) => {
          let tmp = obj.children[0]
          tmp.scale.set(0.5, 0.5, 0.5);
          tmp.rotateX(-Math.PI / 2);
          tmp.rotateZ(Math.PI / 2);
          tmp.translateZ(1);
          //tmp.rotateZ(Math.PI / 2);
          tmp.position.set(0.5, 0, 0.5);
          //tmp.material.color = "red";
          //console.log(obj.children[0]);
          stick.add(tmp);

          //simpleRoundabout.add(obj);
        },
        undefined,
        (err) => {
          console.error("Error loading .obj file:", err);
        }
      );

      platform_group.add(stick);
    }

    let roof = new T.ConeGeometry(2, 1.2, 32);
    let roof_mat = new T.MeshStandardMaterial({
      color: "lightblue",
      metalness: 0.3,
      roughness: 0.8
    });
    let roof_mesh = new T.Mesh(roof, roof_mat);
    roof_mesh.translateY(2.5);
    platform_group.add(roof_mesh);
  }
  /**
   * StepWorld method
   * @param {*} delta 
   * @param {*} timeOfDay 
   */
  stepWorld(delta, timeOfDay) {
    this.platform.rotateY(0.001 * delta);
    //console.log(this.platform.children[0].children[0]);
    for (let i = 1; i < this.platform.children.length - 1; i++) {
      if (this.platform.children[i].children[0] === undefined) {
        continue;
      }
      if (this.up[i-1]) {
        this.platform.children[i].children[0].position.y += (0.001 * delta + i * 0.002);
      }
      else if (!this.up[i-1]) {
        this.platform.children[i].children[0].position.y += (-0.001 * delta - i * 0.002);
      }
      if (this.platform.children[i].children[0].position.y < -0.9) {
        this.up[i-1] = true;
      }
      else if (this.platform.children[i].children[0].position.y > 0.15) {
        //this.platform.children[i].children[0].position.y = -0.95;
        this.up[i-1] = false;
      }
      //console.log(0.001 * delta);
    }
    
  }

}

export class Tea extends GrObject {
  
  constructor(params = {}) {
    let teaGroup = new T.Group();

    // Load .obj file if provided
    
    const loader = new OBJLoader();
  
    let base_geom = new T.CylinderGeometry(0.5, 1, 0.5, 16);
    let base_mat = new T.MeshStandardMaterial({
      color: "#888888",
      metalness: 0.5,
      roughness: 0.8
    });
    let base = new T.Mesh(base_geom, base_mat);
    base.position.set(-10, 0.25, 5);
    teaGroup.add(base);

    let platform_geom = new T.CylinderGeometry(2, 1.8, 0.3, 8, 4);
    let platform_mat = new T.MeshStandardMaterial({
      color: "blue",
      metalness: 0.3,
      roughness: 0.6
    });

    let platform_group = new T.Group();
    base.add(platform_group);
    platform_group.scale.set(2,2,2);
    let platform = new T.Mesh(platform_geom, platform_mat);
    platform_group.add(platform);

    // note that we have to make the Object3D before we can call
    // super and we have to call super before we can use this
    super("Mad_Tea_Party", teaGroup);
    this.whole_ob = teaGroup;
    this.platform = platform_group;
    this.up = []; 

    // put the object in its place
    this.whole_ob.position.x = params.x ? Number(params.x) : 0;
    this.whole_ob.position.y = params.y ? Number(params.y) : 0;
    this.whole_ob.position.z = params.z ? Number(params.z) : 0;
    let scale = params.size ? Number(params.size) : 1;
    teaGroup.scale.set(scale, scale, scale);

    for (let i = 0; i < 5; i++) {
      
      let x = Math.cos((i * Math.PI) / 2.5) * 1.5;
      let z = Math.sin((i * Math.PI) / 2.5) * 1.5;
      /* stick.translateX(x);
      stick.translateZ(z); */
      
      const cupGeometry = new T.CylinderGeometry(2.5, 2, 4, 32);
      const cupMaterial = new T.MeshStandardMaterial({ color: 0x8A2BE2 });  // Purple cup
      const cup = new T.Mesh(cupGeometry, cupMaterial);

      // Create the handle (a torus)
      const handleGeometry = new T.TorusGeometry(1, 0.3, 16, 100);
      const handleMaterial = new T.MeshStandardMaterial({ color: 0x8A2BE2 });
      const handle = new T.Mesh(handleGeometry, handleMaterial);
      handle.position.set(2.5, 0, 0);
      handle.rotation.z = Math.PI / 2;  // Rotate the torus to form a handle
      cup.add(handle);
      cup.scale.set(0.2, 0.2, 0.2);
      cup.position.set(x, 0.5, z);

      if (i === 0) {
        this.rideable = cup;
      }
      platform_group.add(cup);
      
    }
    
    let stick_blueprint = new T.CylinderGeometry(0.3, 0.3, 2, 16);
    let stick_mat = new T.MeshStandardMaterial({
      color: "#888888",
      metalness: 0.5,
      roughness: 0.8
    });
    let stick = new T.Mesh(stick_blueprint, stick_mat);
    stick.translateY(1);

    platform_group.add(stick);

    let roof = new T.ConeGeometry(2, 1.2, 32);
    let roof_mat = new T.MeshStandardMaterial({
      color: "lightblue",
      metalness: 0.3,
      roughness: 0.8
    });
    let roof_mesh = new T.Mesh(roof, roof_mat);
    roof_mesh.translateY(2.5);
    platform_group.add(roof_mesh);

    
  }
  /**
   * StepWorld method
   * @param {*} delta 
   * @param {*} timeOfDay 
   */
  stepWorld(delta, timeOfDay) {
    this.platform.rotateY(0.001 * delta);
    //console.log(this.platform.children[0].children[0]);
    for (let i = 1; i < this.platform.children.length - 2; i++) {
      if (this.platform.children[i].children[0] === undefined) {
        continue;
      }
      
      this.platform.children[i].rotation.y += (0.005 * delta + i * 0.02);
    }
    
  }

}