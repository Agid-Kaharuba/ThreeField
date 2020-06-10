import * as THREE from "three";
import {getRenderer} from "../mainThree.js";
import VFR from "../vectorfield/VFR";
import vertexShaderSource from '../shaders/vertexShaderSource.glsl'
import fragmentShaderSource from '../shaders/fragmentShaderSource.glsl'
import fragmentShaderPosition from '../shaders/fragmentShaderPosition.glsl'
import {GPUComputationRenderer} from 'three/examples/jsm/misc/GPUComputationRenderer'

let gpuCompute;
let renderer;
let uniforms;
let points;
let particleMaterial;
let geometry;
let vertices;
let velocity;
let lifetime;
let numParticles = 10000;
let color = 0xFFFFFF;
let clock = new THREE.Clock();
let time;
let velocityVariable;
let positionVariable;
let positionUniforms;
let velocityUniforms;

//object.material.color.setHex(0xff0000);



function initComputeRenderer()
{
  gpuCompute = new GPUComputationRenderer(100, 100, getRenderer());

  var dtPosition = gpuCompute.createTexture();
  //var dtVelocity = gpuCompute.createTexture();

  fillTexture(dtPosition);

  //velocityVariable = gpuCompute.addVariable( "textureVelocity", fragmentShaderPosition, dtVelocity);
  positionVariable = gpuCompute.addVariable( "texturePosition", fragmentShaderPosition, dtPosition);

  gpuCompute.setVariableDependencies( positionVariable, [ positionVariable ] );
  //gpuCompute.setVariableDependencies( positionVariable, [ positionVariable, velocityVariable ] );

  positionUniforms = positionVariable.material.uniforms;
	//velocityUniforms = velocityVariable.material.uniforms;

	positionUniforms[ "delta" ] = { value: 0.0 };
	//velocityUniforms[ "delta" ] = { value: 0.0 };
  var error = gpuCompute.init();
  if(error != null)
  {
    console.error(error);
  }
}

function fillTexture(texturePos)
{
  var posArray = texturePos.image.data;
  for(let i = 0, k = posArray.length; i < k; i+=3)
  {
    posArray[i] = Math.random() * (VFR.vectorfield.size.x -1);
    posArray[i + 1] = Math.random() * (VFR.vectorfield.size.y -1);
    posArray[i + 2] = Math.random() * (VFR.vectorfield.size.z -1);
  }
}
function animate()
{
    var delta = clock.getDelta();
    positionUniforms[ "delta" ].value = delta;
    //console.log(VFR.vectorfield);
    gpuCompute.compute();
    updateVF();
    uniforms["texturePosition"].value = gpuCompute.getCurrentRenderTarget(positionVariable).texture;
    //uniforms["textureVelocity"].value = gpuCompute.getCurrentRenderTarget(velocityVariable).texture;


   //moveVertices();
   // This forces the geometry to be re-rendered
   //geometry.dispose();
}





function resetParticles() // click to reset particle
{
  let numPart = numParticles;
  for (let i = 0; i < numPart; i+=3)
  {
      vertices[i] = Math.random() * 5;
      vertices[i + 1] = Math.random() * 5;
      vertices[i + 2] = Math.random() * 5;
    }
}


function getForceBounded(i)
{
  if(vertices[i] > VFR.vectorfield.size.x -1 || vertices[i] < 0)
  {
    vertices[i] = Math.random() * (VFR.vectorfield.size.x -1);
    velocity[i] = vertices[i] < 0 ? 1 : -1;
  }
  if(vertices[i + 1] > VFR.vectorfield.size.y -1 || vertices[i + 1] < 0)
  {
    vertices[i + 1] = Math.random() * (VFR.vectorfield.size.y -1);
    velocity[i + 1] = vertices[i + 1] < 0 ? 1 : -1;
  }
  if(vertices[i + 2] > VFR.vectorfield.size.z -1 || vertices[i + 2] < 0)
  {
    vertices[i + 2] = Math.random() * (VFR.vectorfield.size.z -1);
    velocity[i + 2] = vertices[i + 2] < 0 ? 1 : -1;
  }
}

function moveVertices() {
    let delta = clock.getDelta();
    for (let i = 0; i < vertices.length; i+=3)
    {
      if(lifetime[i] >= 5)
      {
        vertices[i] = Math.random() * (VFR.vectorfield.size.x -1);
        vertices[i + 1] = Math.random() * (VFR.vectorfield.size.y -1);
        vertices[i + 2] = Math.random() * (VFR.vectorfield.size.z -1);
        lifetime[i] = 0;
      }
        let forceVal = VFR.vectorfield.getForceAt(vertices[i],vertices[i+1],vertices[i+2]);
        velocity[i] = forceVal.x;
        velocity[i + 1] = forceVal.y;
        velocity[i + 2] = forceVal.z;
        getForceBounded(i);
        vertices[i] += velocity[i] * delta;
        vertices[i + 1] += velocity[i + 1] * delta;
        vertices[i + 2] += velocity[i + 2] * delta;
        lifetime[i] += delta;
    }

}

function updateVF()
{
  if(VFR.vectorfield.dirty)
  {
    //console.log(points.particleMaterial);
    points.material.uniforms.vectorfield.value = VFR.vectorfield.getVectorArray();
    points.material.uniforms.vectorfield_size.value = VFR.vectorfield.size;
    points.material.uniforms.vectorfield_strength.value = VFR.vectorfield.strength;
    positionUniforms["vectorfield"] = {value: VFR.vectorfield.getVectorArray()};
    positionUniforms["vectorfield_size"] = {value: VFR.vectorfield.size};
    positionUniforms["vectorfield_strength"] = {value: VFR.vectorfield.strength};
    VFR.vectorfield.dirty = false;
  }
}

function initialise(scene)
{

    //numParticles = 1000;
    lifetime = new Float32Array( numParticles );
    vertices = new Float32Array(numParticles * 3);
    velocity = new Float32Array(numParticles * 3);
    for (let i = 0; i < numParticles; i++)
    {
        vertices[i] = Math.random() * (VFR.vectorfield.size.x -1);
        vertices[i + 1] = Math.random() * (VFR.vectorfield.size.y -1);
        vertices[i + 2] = Math.random() * (VFR.vectorfield.size.z -1);
        velocity[i] = 0;
        velocity[i + 1] = 0;
        velocity[i + 2] = 0;
        lifetime[i] = Math.random() * 4;
    }

    uniforms = {
      texturePosition: {value: null},
      textureVelocity: {value: null},
      vectorfield: {value: VFR.vectorfield.getVectorArray()},
      vectorfield_size: {type: 'vec3', value: VFR.vectorfield.size},
      vectorfield_strength: {type: 'f', value: VFR.vectorfield.strength}
    };
    // Create particles {{{
    let texture = new THREE.TextureLoader().load('/assets/particle1.png');
    geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    particleMaterial = new THREE.ShaderMaterial({uniforms: uniforms,
    vertexShader: vertexShaderSource,
    fragmentShader: fragmentShaderSource
  });
    //particleMaterial.map = texture
    points = new THREE.Points(geometry, particleMaterial);
    initComputeRenderer();
    scene.add(points);
    // }}}

}

export default {initialise , animate}
