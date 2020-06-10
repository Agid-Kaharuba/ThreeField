uniform float time;
uniform vec3 vectorfield[256];
uniform vec3 vectorfield_size;
uniform float vectorfield_strength;

#pragma loader: import {getForceAt} from './vectorfieldUtil.glsl'

void main()
{
  gl_PointSize = 2.5;

  vec3 force = getForceAt(position);
  vec3 newPosition = vec3(
    position.x + force.x * time,
    position.y + force.y * time,
    position.z + force.z * time);


  vec4 modelViewPosition = modelViewMatrix * vec4(newPosition, 1.0);
  gl_Position = projectionMatrix * modelViewPosition;
}
