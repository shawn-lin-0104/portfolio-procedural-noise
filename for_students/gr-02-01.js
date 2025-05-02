const canvas = document.createElement("canvas");
canvas.width = 400;
canvas.height = 400;
document.getElementById("div1").appendChild(canvas);

const ctx = canvas.getContext("2d");

const scaleSlider = document.getElementById("uniqueValues");

function drawNoise(scale) {
  const cols = Math.floor(canvas.width / scale);
  const rows = Math.floor(canvas.height / scale);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const value = Math.floor(Math.random() * 256);
      ctx.fillStyle = `rgb(${value}, ${value}, ${value})`;
      ctx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
}

scaleSlider.addEventListener("input", () => {
  drawNoise(parseInt(scaleSlider.value));
});

drawNoise(parseInt(scaleSlider.value));
