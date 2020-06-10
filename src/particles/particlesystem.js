import * as THREE from "three";
import VFR from "../vectorfield/VFR";
import vertexShaderSource from '../shaders/vertexShaderSource.glsl'
import fragmentShaderSource from '../shaders/fragmentShaderSource.glsl'

let geometry;
let vertices;
let velocity;
let lifetime;
let numParticles;
let color = 0xFFFFFF;
let clock = new THREE.Clock();

//object.material.color.setHex(0xff0000);

function animate()
{
   moveVertices();
   // This forces the geometry to be re-rendered
   geometry.dispose();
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


function initialise(scene)
{
    numParticles = 1000;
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

    function updateUni()
    {
      if(VFR.vectorfield.dirty)
      {
        points.particleMaterial.uniforms.vectorfield.value = VFR.vectorfield.getFloatArray();
        points.particleMaterial.uniforms.vectorfield_size.value = VFR.vectorfield;
        points.particleMaterial.uniforms.vectorfield_strength.value = VFR.vectorfield.strength;
        VFR.vectorfield.dirty = false;
      }
    }

    let uniforms = {
      vectorfield: {value: VFR.vectorfield.getVectorArray()},
      vectorfield_size: {type: 'vec3', value: VFR.vectorfield},
      vectorfield_strength: {type: 'f', value: VFR.vectorfield.strength}
    };
    // Create particles {{{
    let texture = new THREE.TextureLoader().load('/assets/particle1.png');
    geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    let particleMaterial = new THREE.ShaderMaterial({uniforms: uniforms,
    vertexShader: vertexShaderSource,
    fragmentShader: fragmentShaderSource
  });
    //particleMaterial.map = texture
    let points = new THREE.Points(geometry, particleMaterial);

    scene.add(points);
    // }}}

}

export default {initialise , animate}
