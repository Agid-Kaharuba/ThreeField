uniform vec3 vectorfield[32768];
uniform vec3 vectorfield_size;
uniform float vectorfield_strength;

vec3 getAt(int x, int y, int z) {
    int index = int(x + vectorfield_size.y * (y + vectorfield_size.z * z));
    return vectorfield[index];
}

vec3 getForceAt(vec3 pos) {
    // As a safeguard, return no force when outside the vector field.
    //if ((x < 0 || x > vectorfield_size.x - 1) || (y < 0 || y > vectorfield_size.y - 1) || (z < 0 || z > vectorfield_size.z - 1)) {
        //return vec3(0, 0, 0);


    int lowerX = int(floor(pos.x));
    int lowerY = int(floor(pos.y));
    int lowerZ = int(floor(pos.z));

    int higherX = int(ceil(pos.x));
    int higherY = int(ceil(pos.y));
    int higherZ = int(ceil(pos.z));

    vec3 p000 = getAt(lowerX, lowerY, lowerZ);
    vec3 p100 = getAt(higherX, lowerY, lowerZ);
    vec3 p010 = getAt(lowerX, higherY, lowerZ);
    vec3 p110 = getAt(higherX, higherY, lowerZ);
    vec3 p001 = getAt(lowerX, lowerY, higherZ);
    vec3 p101 = getAt(higherX, lowerY, higherZ);
    vec3 p011 = getAt(lowerX, higherY, higherZ);
    vec3 p111 = getAt(higherX, higherY, higherZ);

    return normalize(trilinearInterpolation(p000, p100, p010, p110, p001, p101, p011, p111)) * vectorfield_strength;
}

vec3 bilinearInterpolation(vec3 p00, vec3 p01, vec3 p10, vec3 p11) {
    return mix(p00, p10, 0.5) + mix(p01, p11, 0.5);
}

vec3 trilinearInterpolation(vec3 p000, vec3 p100, vec3 p010, vec3 p110, vec3 p001, vec3 p101, vec3 p011, vec3 p111) {
    vec3 c0 = bilinearInterpolation(p000, p001, p100, p101);
    vec3 c1 = bilinearInterpolation(p010, p011, p110, p111);
    return mix(c0, c1, 0.5);
}
