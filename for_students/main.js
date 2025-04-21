/* import { SimpleHouse } from "./house.js";
import { CircularTrack, TrackCube, TrackCar } from "./track.js";
import { Helicopter, Helipad } from "./helicopter.js";
import { ShinySculpture } from "./shinySculpture.js";
import { MorphTest } from "./morph.js";
 */
import { House, House_Triangle} from "./house.js";
import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { Car } from "./car.js";
import { shaderMaterial } from "../libs/CS559-Framework/shaderHelper.js";
import * as SimpleObjects from "../libs/CS559-Framework/SimpleObjects.js";
import {GrSimpleRoundabout, Tea} from "./amusement.js";
import {Lake} from "./water.js";
import {Court} from "./court.js";
import { Bus } from "./bus.js";
import { OBJLoader } from "../libs/CS559-Three/examples/jsm/loaders/OBJLoader.js";

export function main(world) {
    world.renderer.shadowMap.enabled = true;

    // first layer of house
    for (let i = -19; i < -1; i += 3.5) {
        let house = new House();   
        house.objects[0].translateX(i);
        house.objects[0].translateZ(15.5);
        world.add(house);
    }

    // second layer of house
    for (let i = -19; i < -1; i += 3.5) {
        let house = new House();
        house.objects[0].translateX(i);
        house.objects[0].translateZ(7.5);
        world.add(house);
    }
    
    // road
    {
        // Add a rectangle to the scene
        let geometry = new T.BoxGeometry(22, 0.5, 3.5); // width, height, depth
        let rectangle = new T.Mesh(geometry, shaderMaterial("./shader/track.vs", "./shader/track.fs", {
            side: T.DoubleSide,
            uniforms: {
                x_length: { value: 22.0 },
                y_length: { value: 0.5 },
                z_length: { value: 3.5 },
            }
          }) );
        rectangle.position.set(-9, 0, 13.5); // Position it slightly above the ground
        rectangle.castShadow = true;
        rectangle.receiveShadow = true;
        world.scene.add(rectangle);

        // Add a rectangle to the scene
        let geometry_2 = new T.BoxGeometry(40, 0.5, 3.5); // width, height, depth
        let rectangle_2 = new T.Mesh(geometry_2, shaderMaterial("./shader/track.vs", "./shader/track.fs", {
            side: T.DoubleSide,
            uniforms: {
                x_length: { value: 40.0 },
                y_length: { value: 0.5 },
                z_length: { value: 3.5 },
            }
          }) );
        rectangle_2.rotateY(Math.PI / 2);
        rectangle_2.position.set(3.5, 0, 0); // Position it slightly above the ground
        rectangle.castShadow = true;
        rectangle.receiveShadow = true;
        world.scene.add(rectangle_2);
    }

    // cars
    {
        let car = new Car(-20, 0.25, 12.5);
        world.add(car);
        console.log(car);
        let car_2 = new Car(1, 0.25, 14.5);
        world.add(car_2);
    }
    
    // lake
    {
        let lake = new Lake();
        console.log(lake);
        world.add(lake);
    }
    
    // lake houses
    for (let i = 0; i < Math.PI / 2; i += Math.PI / 15) {
        let house = new House_Triangle();
        house.objects[0].position.set(16.5*Math.sin(i) - 20, 0.2, 16.5*Math.cos(i) - 20);
        house.objects[0].rotateY(i);
        world.add(house);
    }

    // sand rectangle
    {
        let sandShaderMat = shaderMaterial("./shader/sand.vs", "./shader/sand.fs", {
            side: T.DoubleSide,
        });

        let sandGeometry = new T.BoxGeometry(21.75, 0.5, 20); // width, height, depth
        let sandRectangle = new T.Mesh(sandGeometry, sandShaderMat);
        sandRectangle.position.set(-9.125, 0, -10); // Position it slightly above the ground
        sandRectangle.castShadow = true;
        sandRectangle.receiveShadow = true;
        world.scene.add(sandRectangle);
    }

    // volleyball court
    {
        let court = new Court();
        court.objects[0].scale.set(0.5, 0.5, 0.5);
        court.objects[0].rotateX(-Math.PI / 2);
        court.objects[0].position.set(-3.5, 0.3, -1);

        let stick_1 = new T.Mesh(
            new T.CylinderGeometry(0.2, 0.2, 3, 32),
            new T.MeshStandardMaterial({ color: "silver" })
        );
        stick_1.position.set(0, 9, 1.5);
        stick_1.rotateX(-Math.PI / 2);
        court.objects[0].add(stick_1);

        let stick_2 = new T.Mesh(
            new T.CylinderGeometry(0.2, 0.2, 3, 32),
            new T.MeshStandardMaterial({ color: "silver" })
        );
        stick_2.position.set(9, 9, 1.5);
        stick_2.rotateX(-Math.PI / 2);
        court.objects[0].add(stick_2);

        let net = new T.Mesh(
            new T.PlaneGeometry(9, 2),
            new T.MeshStandardMaterial({ color: "silver", side: T.DoubleSide, transparent: true, opacity: 0.5 })
        );
        net.position.set(4.5, 9, 2);
        net.rotateX(-Math.PI / 2);
        court.objects[0].add(net);

        world.add(court);
    }
    // amusement park
    {
        let carousel = new GrSimpleRoundabout({ x: -8, y: 0, z: 0 });
        carousel.setScale(0.7, 0.7, 0.7);
        world.add(carousel);
        let tea = new Tea({ x: 2, y: 0, z: 0 });
        tea.setScale(0.7, 0.7, 0.7);
        world.add(tea);
    }

    // tree
    {
        for (let x = 7; x <= 21; x += 3) {
            for (let z = -19; z <= 20; z += 3) {
            const tree = new T.Group();

            // Trunk
            const trunkHeight = 0.5 + Math.random() * 2.5; // Add randomness to the trunk height
            const trunkGeometry = new T.CylinderGeometry(0.2, 0.2, trunkHeight, 12);
            const trunkMaterial = new T.MeshStandardMaterial({ color: "brown" });
            const trunk = new T.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.y = trunkHeight / 2;
            tree.add(trunk);

            const points = [];
            points.push(new T.Vector2(0, 0));
            points.push(new T.Vector2(0.3, 0.2));
            points.push(new T.Vector2(0.7, 0.5));
            points.push(new T.Vector2(1.0, 2.0));
            points.push(new T.Vector2(0.7, 2.5));
            points.push(new T.Vector2(0, 4));

            const geometry = new T.LatheGeometry(points, 64);
            const material = new T.MeshStandardMaterial({ color: 0x66cc00, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.8 });
            const droplet = new T.Mesh(geometry, material);
            droplet.scale.set(trunkHeight / 1.5, trunkHeight / 1.5, trunkHeight/1.5)
            droplet.position.y = trunkHeight - 0.5; // Adjust droplet position based on trunk height
            tree.add(droplet);

            tree.position.set(x, 0, z);
            world.scene.add(tree);
            }
        }
    }
    
    // bus
    {
        let bus = new Bus();
        bus.objects[0].position.set(3.5, 1, -17.5);
        world.add(bus);
    }

    //stop sign
    {
        let stopSignPoleGeometry = new T.BoxGeometry(0.2, 1.25, 0.2);
        let stopSignPoleMaterial = new T.MeshStandardMaterial({ color: "white" });
        let stopSignPole = new T.Mesh(stopSignPoleGeometry, stopSignPoleMaterial);
        stopSignPole.position.set(1.45, 0.5, 11);
        world.scene.add(stopSignPole);

        let stopSignPlateGeometry = new T.CylinderGeometry(0.6, 0.6, 0.1, 8, 1, false);
        let stopSignPlateMaterial = new T.MeshStandardMaterial({ color: "red" });
        let stopSignPlate = new T.Mesh(stopSignPlateGeometry, stopSignPlateMaterial);
        stopSignPlate.position.set(1.45, 1.7, 11);
        stopSignPlate.rotateX(Math.PI / 2);
        stopSignPlate.rotateY(Math.PI / 8);
        world.scene.add(stopSignPlate);
    }


    world.groundplane.mesh.receiveShadow = true;
    let light = new T.DirectionalLight("white", 2);
    light.position.set(12, 12, 12);
    light.castShadow = true;
    world.scene.add(light);
}

