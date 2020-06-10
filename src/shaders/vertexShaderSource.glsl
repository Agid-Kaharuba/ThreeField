uniform float time;
uniform vec3[32768] vectorfield;
uniform vec3 vectorfield_size;
uniform float vectorfield_strength;

#pragma loader: import {getForceAt, getAt, bilinearInterpolation, trilinearInterpolation} from './src/shaders/vectorfieldUtil.glsl'

void main()
{
  gl_PointSize = 2.5;

  vec3 force = getForceAt(position.x, position.y, position.z);
  vec3 newPosition = vec3(
    position.x += force.x * time,
    position.y += force.y * time,
    position.z += force.z * time)


  vec4 modelViewPosition = modelViewMatrix * vec4(newPosition, 1.0);
  gl_position = projectionMatrix * modelViewPosition;
}
