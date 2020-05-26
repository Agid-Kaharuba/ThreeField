import Vectorfield from "./vectorfield";
import {OBJLoader} from "three/examples/jsm/loaders/OBJLoader";
import {BoxGeometry, Color, Group, InstancedMesh, Mesh, MeshBasicMaterial} from "three";
import {Matrix4} from "three/src/math/Matrix4";
import VectorFieldMeshes from "./vectorFieldMeshes";

export let vectorfield = new Vectorfield(8);
export let spacing = 2.5;
let scene;
let arrowGeometry;


export function createScene(incomingScene) {
    scene = incomingScene;
    const objLoader = new OBJLoader();
    vectorfield.randomizeAll();

    objLoader.load("/assets/arrow.obj", (arrowObj) => {
        let arrowMesh = arrowObj.children[0];
        arrowGeometry = arrowMesh.geometry.clone();
        arrowGeometry.scale(5, 5, 5);
        createArrows();
    });
}

export function animate() {

}

function createArrows() {
    let meshes = new VectorFieldMeshes(arrowGeometry);
    let length = vectorfield.size * spacing;
    let halfLength = length / 2;
    meshes.generate(vectorfield.size ** 3);

    vectorfield.forAllVectors((vec, x, y, z) => {
        let meshState = meshes.findClosestMeshState(vec);
        meshState.setState(vec, x * spacing, y * spacing, z * spacing);
    });

    console.log("added", meshes.group.children.length, " vector mesh arrows!");
    meshes.group.position.set(-halfLength, 0, -halfLength);
    scene.add(meshes.group);
}