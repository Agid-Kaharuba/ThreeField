precision mediump sampler3D;
uniform sampler3D vectorfield;
uniform vec3 vectorfield_size;
uniform float vectorfield_strength;
uniform float delta;

#pragma loader: import getForceAt from './vectorfieldUtil.glsl'

void main()	{
	vec2 uv = gl_FragCoord.xy / resolution.xy;
	vec4 tmpPos = texture2D( texturePosition, uv );
	vec3 position = tmpPos.xyz;
  	vec3 force = getForceAt(position);
  	position += force * delta;

	gl_FragColor = vec4( position, 1.0 );
}
