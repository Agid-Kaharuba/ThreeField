import * as THREE from "three";
import VFR from "../vectorfield/VFR";

let geometry;
let vertices;
let velocity;
let clock = new THREE.Clock();
function animate()
{
   moveVertices();
   // This forces the geometry to be re-rendered
   geometry.dispose();
}

function getForceBounded(i)
{
  if(vertices[i] > VFR.vectorfield.size.x -1 || vertices[i] < 0)
  {
    velocity[i] = vertices[i] < 0 ? 1 : -1;
  }
  if(vertices[i + 1] > VFR.vectorfield.size.y -1 || vertices[i + 1] < 0)
  {
    velocity[i + 1] = vertices[i + 1] < 0 ? 1 : -1;
  }
  if(vertices[i + 2] > VFR.vectorfield.size.z -1 || vertices[i + 2] < 0)
  {
    velocity[i + 2] = vertices[i + 2] < 0 ? 1 : -1;
  }
}

function moveVertices() {
    let delta = clock.getDelta();

    for (let i = 0; i < vertices.length; i+=3)
    {
        let forceVal = VFR.vectorfield.getForceAt(vertices[i],vertices[i+1],vertices[i+2]);
        velocity[i] = forceVal.x;
        velocity[i + 1] = forceVal.y;
        velocity[i + 2] = forceVal.z;
        getForceBounded(i);
        vertices[i] += velocity[i] * delta;
        vertices[i + 1] += velocity[i + 1] * delta;
        vertices[i + 2] += velocity[i + 2] * delta;
    }

}

function initialise(scene)
{
  let numParticles = 1000;
  vertices = new Float32Array(numParticles * 3);
  velocity = new Float32Array(numParticles * 3);
  for (let i = 0; i < numParticles; i++) {
      vertices[i] = Math.random() * (VFR.vectorfield.size.x -1);
      vertices[i + 1] = Math.random() * (VFR.vectorfield.size.y -1);
      vertices[i + 2] = Math.random() * (VFR.vectorfield.size.z -1);
      velocity[i] = 0;
      velocity[i + 1] = 0;
      velocity[i + 2] = 0;
  }


  // Create particles {{{
  //let texture = new THREE.TextureLoader().load('particle.png');
  geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  let particleMaterial = new THREE.PointsMaterial({color: 0xFFFFFF, size: 0.1});

  let points = new THREE.Points(geometry, particleMaterial);
  scene.add(points);
  // }}}

}

export default {initialise , animate}
