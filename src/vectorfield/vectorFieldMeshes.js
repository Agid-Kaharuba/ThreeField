import {Color, Euler, Group, InstancedMesh, Matrix4, MeshBasicMaterial} from "three";

const MagnitudeIncrement = 0.1;

export default class VectorFieldMeshes {

    constructor(geometry) {
        this.geometry = geometry;
    }

    generate(meshSize) {
        // Generate colors.
        this.meshStates = {};
        this.group = new Group();

        for (let i = 0; i <= 1; i += MagnitudeIncrement) {
            let m = this.getNearestIndex(i);
            let hue = m * 270;
            let color = new Color(`hsl(${hue}, 100%, 40%)`);

            let material = new MeshBasicMaterial({color: color, opacity: 0.5, transparent: true});
            let mesh = new InstancedMesh(this.geometry, material, meshSize);
            this.group.add(mesh);

            let matrix = new Matrix4();
            let translationMatrix = new Matrix4();
            let rotationMatrix = new Matrix4();

            this.meshStates[m] = {
                index: 0,
                mesh: mesh,

                setState(vec, x, y, z) {
                    translationMatrix.makeTranslation(x, y, z);
                    rotationMatrix.makeRotationFromEuler(new Euler(vec.x, vec.y, vec.z, "XYZ"));
                    matrix.multiplyMatrices(translationMatrix, rotationMatrix);
                    this.mesh.setMatrixAt(this.index++, matrix);
                }
            };
        }
    }

    findClosestMeshState(normal) {
        let length = normal.lengthSq() / 3;
        let index = this.getNearestIndex(length);
        return this.meshStates[index];
    }

    getNearestIndex(value) {
        return Math.round(value * 10) / 10;
    }
}