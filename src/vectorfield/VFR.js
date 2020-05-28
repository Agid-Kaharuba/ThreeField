import Vectorfield from "./vectorfield";
import {OBJLoader} from "three/examples/jsm/loaders/OBJLoader";
import {Vector3} from "three";
import VectorFieldArrows from "./vectorFieldArrows";

const VFR = {createArrows, initialise, animate};
VFR.vectorfield = new Vectorfield(new Vector3(8, 8, 8));
VFR.spacing = 1;
VFR.arrowSize = 2.5;

let scene;
let arrowGeometry;
let lastArrowGroup;

function createArrows() {
    let arrows = new VectorFieldArrows(arrowGeometry);
    arrows.generate(VFR.vectorfield.volumeSize);

    VFR.vectorfield.forAllVectors((vec, pos) => {
        let meshState = arrows.findClosestMeshState(vec);
        if (meshState)
            meshState.setState(vec, pos.multiplyScalar(VFR.spacing));
    });

    console.log("Created vectorfield of volume", VFR.vectorfield.volumeSize, " with " , arrows.group.children.length, " vector mesh arrows!");
    addArrowsToScene(arrows.group);
}

function addArrowsToScene(obj) {
    console.log(scene, lastArrowGroup, obj);

    if (lastArrowGroup) {
        console.log("removing last group!");
        scene.remove(lastArrowGroup);
    }
    scene.add(obj);
    lastArrowGroup = obj;
}

function initialise(inScene) {
    scene = inScene;
    const objLoader = new OBJLoader();
    VFR.vectorfield.randomizeAll();

    objLoader.load("/assets/arrow.obj", (arrowObj) => {
        let arrowMesh = arrowObj.children[0];
        arrowGeometry = arrowMesh.geometry.clone();
        arrowGeometry.scale(VFR.arrowSize, VFR.arrowSize, VFR.arrowSize);
        createArrows();
    });
}

function animate() {

}

export default VFR;