// Fragment shader to render aqua color
uniform float opacity;
void main() {
    gl_FragColor = vec4(0.0, 0.5, 1.0, opacity); // RGBA for aqua color
}