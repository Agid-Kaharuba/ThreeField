uniform float time;
uniform vec3 vectorfield[512];
uniform vec3 vectorfield_size;
uniform float vectorfield_strength;
uniform sampler2D texturePosition;


#pragma loader: import {getForceAt} from './vectorfieldUtil.glsl'

void main()
{
    vec4 posTemp = texture2D( texturePosition, uv );
		vec3 pos = posTemp.xyz;

    vec4 mvPosition = modelViewMatrix * vec4( pos, 1.0 );
    gl_Position = projectionMatrix * mvPosition;
  /*gl_PointSize = 2.5;

  vec3 force = getForceAt(position);
  vec3 newPosition = vec3(
    position.x + 1.0 * time,
    position.y + 1.0 * time,
    position.z + 1.0 * time);*/
}
