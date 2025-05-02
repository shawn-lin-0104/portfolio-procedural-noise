import * as THREE from "../libs/CS559-Three/build/three.module.js";
import { ImprovedNoise } from "./ImprovedNoise.js";
import { OrbitControls } from "../libs/CS559-Three/examples/jsm/controls/OrbitControls.js";

let scene, camera, renderer, controls, terrain;
let clock = new THREE.Clock();

init();
animate();

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 60, 120);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById("canvas-container").appendChild(renderer.domElement);


    controls = new OrbitControls(camera, renderer.domElement);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 2);
    scene.add(dirLight);
    scene.add(new THREE.AmbientLight(0x404040));

    terrain = buildTerrain();
    scene.add(terrain);

    window.addEventListener("resize", onWindowResize);
}

function buildTerrain() {
    const geom = new THREE.PlaneGeometry(200, 200, 200, 200);
    geom.rotateX(-Math.PI / 2);

    displaceVertices(geom, 0);

    const mat = new THREE.MeshStandardMaterial({
        color: 0x558b2f
    });

    return new THREE.Mesh(geom, mat);
}

function displaceVertices(geom, t) {
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);

        const n = ImprovedNoise.noise(
            x * 0.08,
            z * 0.08,
            t
        );

        pos.setY(i, n * 20);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
}

function animate() {
    requestAnimationFrame(animate);

    const t = clock.getElapsedTime() * 0.5;
    displaceVertices(terrain.geometry, t);

    controls.update();
    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
}
