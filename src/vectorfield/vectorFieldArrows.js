import { Color, Group, InstancedMesh, Matrix4, MeshBasicMaterial, Quaternion, Vector3 } from "three";

export default class VectorFieldArrows {

    static arrowStartDirection = new Vector3(0, 1, 0);
    static maxStrength = 4;
    static minStrength = 0.25;
    static strengthRange = VectorFieldArrows.maxStrength - VectorFieldArrows.minStrength;
    static arrowVariety = 25;

    constructor(geometry) {
        this.geometry = geometry;
    }

    generate(meshSize) {
        // Generate colors.
        this.meshStates = {};
        this.group = new Group();

        for (let i = 0; i < VectorFieldArrows.arrowVariety; i++) {
            let m = i / VectorFieldArrows.arrowVariety;
            let hue = m * 300;
            let color = new Color(`hsl(${hue}, 100%, 40%)`);

            let material = new MeshBasicMaterial({ color: color });
            let mesh = new InstancedMesh(this.geometry, material, meshSize);
            this.group.add(mesh);

            let matrix = new Matrix4();
            let translationMatrix = new Matrix4();
            let rotationMatrix = new Matrix4();
            let quaternion = new Quaternion();
            let lookDirection = new Vector3();

            this.meshStates[i] = {
                index: 0,
                mesh: mesh,

                setState(vec, pos) {
                    translationMatrix.makeTranslation(pos.x, pos.y, pos.z);
                    lookDirection.copy(vec).normalize();
                    quaternion.setFromUnitVectors(VectorFieldArrows.arrowStartDirection, lookDirection);
                    rotationMatrix.makeRotationFromQuaternion(quaternion);
                    matrix.multiplyMatrices(translationMatrix, rotationMatrix);
                    this.mesh.setMatrixAt(this.index++, matrix);
                }
            };
        }
    }

    findClosestMeshState(vector) {
        let length = vector.length();
        let index = this.getNearestIndex(length);
        return this.meshStates[index];
    }

    getNearestIndex(length) {
        let potentialIndex = Math.floor(
            ((length - VectorFieldArrows.minStrength) / VectorFieldArrows.strengthRange) * VectorFieldArrows.arrowVariety);
        return Math.min(VectorFieldArrows.arrowVariety - 1, potentialIndex);
    }
}