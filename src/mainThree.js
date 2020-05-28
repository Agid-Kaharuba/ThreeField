import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import VFR from "./vectorfield/VFR";

let canvas;
let boundingRect;
let camera;
let renderer;

export function attachToCanvas() {
    // Get canvas from the dom.
    canvas = document.querySelector("#canvas");
    boundingRect = canvas.getBoundingClientRect();

    // Setup scene.
    let scene = new THREE.Scene();
    VFR.createScene(scene);
    // Setup camera.
    camera = new THREE.PerspectiveCamera(75, boundingRect.width / boundingRect.height, 0.1, 500);
    camera.position.z = 10;
    camera.position.x = 10;

    // Create renderer.
    renderer = new THREE.WebGLRenderer();
    renderer.setSize(boundingRect.width, boundingRect.height);

    // Add renderer to html dom.
    canvas.appendChild(renderer.domElement);

    // Orbit controls
    let controls = new OrbitControls(camera, renderer.domElement);

    let numParticles = 100000;
    let randomRange = 20;

    let vertices = new Float32Array(numParticles * 3);

    function fillRandomParticles() {
        for (let i = 0; i < numParticles; i++) {
            vertices[i] = THREE.MathUtils.randFloatSpread(randomRange);
            vertices[i + 1] = THREE.MathUtils.randFloatSpread(randomRange);
            vertices[i + 2] = THREE.MathUtils.randFloatSpread(randomRange);
        }
    }

    // Create particles {{{
    let geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    let particleMaterial = new THREE.PointsMaterial({color: 0xff0000});

    let points = new THREE.Points(geometry, particleMaterial);
    // scene.add(points);
    // }}}

    let clock = new THREE.Clock();
    let speed = 0.4;

    function moveVertices() {
        let delta = clock.getDelta();

        for (let i = 0; i < vertices.length; i++) {
            let isX = i % 3 == 0;
            let isY = i % 3 == 1;
            let isZ = i % 3 == 2;

            if (isX) {
                let x = vertices[i];
                let y = vertices[i] + 1;
                let z = vertices[i] + 2;

                // Pseudocode for vector field
                //
                //      Vector4 color = actualField(x, y, z);
                //      Vector3 vector = convert(color)
                //      field[x, y, z] = vector
                //
                //      let start;
                //      let force;
                //
                //      for (every direction) {
                //          field[x,y ,z ] + force;
                //          --force;
                //      }
                //      let vector = field[Vector3(x, y, z)];

                // let distance = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2) + Math.pow(z, 2));
                //
                // if (distance < 50) {
                //     vertices[i] += x * speed * delta;
                //     vertices[i + 1] += y * speed * delta;
                //     vertices[i + 2] += z * speed * delta;
                // }
            }


            // Bounded cube.
            if (vertices[i] < 50 && vertices[i] > -50) {
                vertices[i] += vertices[i] * speed * delta;
            }
        }
    }

    function animate() {

        // Update controls.
        controls.update();

        // Render.
        VFR.animate();
        moveVertices();
        // This forces the geometry to be re-rendered.
        geometry.dispose();
        renderer.render(scene, camera);

        requestAnimationFrame(animate)
    }

    window.addEventListener("resize", updateCanvasSize);

    fillRandomParticles();
    animate();
}

export function updateCanvasSize() {
    boundingRect = canvas.getBoundingClientRect();
    let width = boundingRect.width;
    let height = boundingRect.height;

    // Update Aspect ratio. Do this so the aspect ratio remains consistent.
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // Set canvas size to new size.
    renderer.setSize(width, height);
}