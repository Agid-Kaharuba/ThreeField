uniform sampler3D vectorfield;
uniform vec3 vectorfield_size;
uniform float vectorfield_strength;

vec3 getAt(int x, int y, int z) {
    int index = int(x + int(vectorfield_size.y) * (y + int(vectorfield_size.z) * z));
    vec3 pixel = texture(vectorfield, vec3(x, y, z)).xyz;
    return pixel;
}

vec3 bilinearInterpolation(vec3 p00, vec3 p01, vec3 p10, vec3 p11) {
    return mix(p00, p10, 0.5) + mix(p01, p11, 0.5);
}

vec3 trilinearInterpolation(vec3 p000, vec3 p100, vec3 p010, vec3 p110, vec3 p001, vec3 p101, vec3 p011, vec3 p111) {
    // vec3 c0 = bilinearInterpolation(p000, p001, p100, p101);
    vec3 c0 = mix(p000, p100, 0.5) + mix(p001, p101, 0.5);
    // vec3 c1 = bilinearInterpolation(p010, p011, p110, p111);
    vec3 c1 = mix(p010, p110, 0.5) + mix(p011, p111, 0.5);
    return mix(c0, c1, 0.5);
}
