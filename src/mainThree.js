import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import VFR from "./vectorfield/VFR";
import particlesystem from "./particles/particlesystem";
import { Group } from "three";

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
    let visualizerGroup = new Group();
    VFR.initialise(visualizerGroup);
    particlesystem.initialise(visualizerGroup);
    visualizerGroup.position.copy(VFR.vectorfield.centerPos.clone().negate());
    scene.add(visualizerGroup);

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
    controls.target.set(((VFR.vectorfield.size.x - 1)/2), ((VFR.vectorfield.size.y - 2)/2), ((VFR.vectorfield.size.z - 1)/2));

    function animate() {
        // Update controls.
        controls.update();
        // Render.
        VFR.animate();
        particlesystem.animate();

        renderer.render(scene, camera);
        requestAnimationFrame(animate)
    }

    window.addEventListener("resize", updateCanvasSize);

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