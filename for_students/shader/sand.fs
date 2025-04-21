// fragment.glsl
precision mediump float;

varying vec2 v_uv;

// Simplex noise or random function (simplified noise)
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
    vec2 st = v_uv;

    float value = 0.0;
    float size = 800.0;
    value += random(st * size) * 0.5;
    value += random(st * size * 0.5) * 0.25;
    value += random(st * size * 2.0) * 0.25;
    
    // Blend between light tan and darker tan for "sand" feel
    vec3 sandColor = mix(vec3(0.95, 0.85, 0.55), vec3(0.76, 0.70, 0.42), value);

    gl_FragColor = vec4(sandColor, 1.0);
}