import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import VFR from "./vectorfield/VFR";
import particlesystem from "./particles/particlesystem";

export function attachToCanvas() {

    // Setup scene.
    let scene = new THREE.Scene();
    VFR.createScene(scene);
    particlesystem.initialise(scene);

    // Setup camera.
    let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 500);
    camera.position.z = 10;
    camera.position.x = 10;

    // Create renderer.
    let renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Add renderer to html dom.
    let canvas = document.querySelector("#canvas");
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

    window.addEventListener("resize", () => {
        let width = window.innerWidth;
        let height = window.innerHeight;

        // Update Aspect ratio. Do this so the aspect ratio remains consistent.
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        // Set canvas size to new size.
        renderer.setSize(width, height);
    });

    animate();
}
