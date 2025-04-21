/* fragment shader with conditional color logic */

varying vec2 v_uv;

uniform float length;

uniform float x_length;
uniform float y_length;
uniform float z_length;
void main()
{
    float x = v_uv.x * x_length;
    float y = v_uv.y * z_length;

    float i = mod(floor(x), 3.0); // Calculate i % 2 using mod and floor

    vec4 black = vec4(0.0, 0.0, 0.0, 1.0); // Black color
    vec4 original = vec4(0.2159, 0.2159, 0.2159, 1.0); // Original color

    if (!(y >= 1.55 && y <= 1.95)) {
        i = 1.0; // Set i to 1.0 if y is in the range [1.5, 2.5]
    }
    
    vec4 color = mix(original, black, 1.0 - step(1.0, i) * step(i, 1.0)); // Make it black if i % 4 == 1

    gl_FragColor = color;
}
