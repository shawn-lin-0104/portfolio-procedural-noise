import * as THREE from "../libs/CS559-Three/build/three.module.js";

// Scene and camera setup
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-10, 10, 5, -5, 0.1, 100);
camera.position.z = 10;

// Renderer with white background
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, 400);
renderer.setClearColor(0xffffff, 1); // white background
document.getElementById("div1").appendChild(renderer.domElement);

// Utility functions
function PerlinNoise(t) {
    return 6 * t ** 5 - 15 * t ** 4 + 10 * t ** 3;
}
function lerp(a, b, t) {
    return a + t * (b - a);
}

// Noise setup
let nUnique = 50;
let cells1d = [];

function updateGradients() {
    cells1d = [];
    for (let i = 0; i < nUnique; i++) {
        cells1d.push(Math.random() * 2 - 1); // random in [-1, 1]
    }
}

function noise1d(x) {
    const _x = Math.floor(x);
    const localX = x - _x;

    const g1 = cells1d[_x % nUnique];
    const g2 = cells1d[(_x + 1) % nUnique];

    return lerp(g1, g2, PerlinNoise(localX));
}

// Global references
let line;

// Draw the noise curve and markers
function drawNoiseCurve() {
    const samples = 200;
    const step = 20 / samples;
    const points = [];
    const xStart = 0;
    const xEnd = 20;
    const noiseScale = 0.5;

    // Clear previous
    if (line) scene.remove(line);


    // Draw noise curve
    for (let i = 0; i <= samples; i++) {
        const x = xStart + i * step;
        const y = noise1d(x * noiseScale);
        points.push(new THREE.Vector3(x - 10, y * 2, 0));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color: 0x000000 }); // black line
    line = new THREE.Line(geometry, material);
    scene.add(line);
}

// Animation
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

// Slider
document.getElementById("uniqueValues").addEventListener("input", (e) => {
    nUnique = parseInt(e.target.value);
    updateGradients();
    drawNoiseCurve();
});

// Init
updateGradients();
drawNoiseCurve();
animate();
