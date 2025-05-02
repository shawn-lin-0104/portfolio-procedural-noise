import * as THREE from "../libs/CS559-Three/build/three.module.js";

const canvasSize = 256;
const gridSize = 8;
const octaves = 1;

// UI elements
const scaleSlider = document.getElementById("Scale");
const octavesSlider = document.getElementById("Octaves");
const persistenceSlider = document.getElementById("Persistence")

// Perlin fade function
function fade(t) {
    return 6 * t ** 5 - 15 * t ** 4 + 10 * t ** 3;
}

// Gradient hash (basic permutation table)
const perm = [...Array(512)].map((_, i) => i & 255);
for (let i = 0; i < 256; i++) {
    const j = Math.floor(Math.random() * 256);
    [perm[i], perm[j]] = [perm[j], perm[i]];
}
perm.push(...perm);

// 2D gradient vectors
const grad2 = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [-1, 1], [1, -1], [-1, -1]
];

// Dot product of distance and gradient vectors
function grad(hash, x, y) {
    const g = grad2[hash % 8];
    return g[0] * x + g[1] * y;
}

// 2D Perlin noise at (x, y)
function perlin(x, y) {
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const xf = x - x0, yf = y - y0;
    const u = fade(xf), v = fade(yf);

    const aa = perm[perm[x0    & 255] + (y0    & 255)];
    const ab = perm[perm[x0    & 255] + ((y0+1) & 255)];
    const ba = perm[perm[(x0+1) & 255] + (y0    & 255)];
    const bb = perm[perm[(x0+1) & 255] + ((y0+1) & 255)];

    const x1 = THREE.MathUtils.lerp(grad(aa, xf, yf), grad(ba, xf - 1, yf), u);
    const x2 = THREE.MathUtils.lerp(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u);
    return THREE.MathUtils.lerp(x1, x2, v);
}

// Fractal Perlin with octaves 
function fractalPerlin(x, y, k = Number(octavesSlider.value), persistence = Number(persistenceSlider.value)) {
    let total = 0, frequency = 1, amplitude = 1, maxValue = 0;
    for (let i = 0; i < k; i++) {
        total += perlin(x * frequency, y * frequency) * amplitude;
        maxValue += amplitude;
        amplitude *= persistence;
        frequency *= 2;
    }
    return total / maxValue;
}

// Draw the texture
function drawNoise(scale = 10) {
    const canvas = document.createElement('canvas');
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(canvasSize, canvasSize);
    for (let y = 0; y < canvasSize; y++) {
        for (let x = 0; x < canvasSize; x++) {
            const value = fractalPerlin(x / scale, y / scale);
            const color = Math.floor((value + 1) * 128);
            const index = (x + y * canvasSize) * 4;
            image.data[index + 0] = color;
            image.data[index + 1] = color;
            image.data[index + 2] = color;
            image.data[index + 3] = 255;
        }
    }
    ctx.putImageData(image, 0, 0);
    document.getElementById('div1').innerHTML = '';
    document.getElementById('div1').appendChild(canvas);
}

// Initial render and event listener
drawNoise(Number(scaleSlider.value));
scaleSlider.addEventListener('input', () => {
    drawNoise(Number(scaleSlider.value));
});

octavesSlider.addEventListener('input', () => {
    drawNoise(Number(scaleSlider.value));
});

persistenceSlider.addEventListener('input', () => {
    drawNoise(Number(scaleSlider.value));
});
