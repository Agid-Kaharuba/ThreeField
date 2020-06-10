import { DataTexture3D, Vector3 } from "three";

export default class Vectorfield {

    constructor(size) {
        this.size = size;
        this.strength = 1;
        this.dirty = true;
        this._volumeSize = this.size.x * this.size.y * this.size.z;
        this._values = new Array(this.volumeSize)
            .fill(null)
            .map(e => new Vector3(0, 0, 0));
        this._centerPos = new Vector3(
            (this.size.x - 1) / 2,
            (this.size.y - 1) / 2,
            (this.size.z - 1) / 2
        );
    }

    /**
     * @param {Number[]} arr
     */
    fillFromFloatArray(arr) {
        let valuesIndex = 0;

        for (let i = 0; i < arr.length; i += 3) {
            let vector = new Vector3(arr[i], arr[i + 1], arr[i + 2]);
            this.setAtIndex(valuesIndex++, vector);
        }
    }

    /**
     * @return {Vector3}
     */
    get centerPos() {
        return this._centerPos;
    }

    /**
     * @return {number}
     */
    get volumeSize() {
        return this._volumeSize;
    }

    /**
     * @return {DataTexture3D}
     */
    getTexture() {
        return new DataTexture3D(this.getFloatArray(), this.size.x, this.size.y, this.size.z);
    }

    /**
     * @return {Float32Array}
     */
    getFloatArray() {
        let resultIndex = 0;
        let result = new Float32Array(this._values.length * 3);

        for (let vector of this._values) {
            result[resultIndex++] = vector.x;
            result[resultIndex++] = vector.y;
            result[resultIndex++] = vector.z;
        }

        return result;
    }

    /**
     * @return {Vector3[]}
     */
    getVectorArray() {
        return this._values;
    }

    /**
     * @return {Vector3}
     */
    getAtIndex(index) {
        return this._values[index];
    }

    /**
     * @return {Vector3}
     */
    getAt(x, y, z) {
        return this._values[x + this.size.y * (y + this.size.z * z)];
    }

    /**
     * @return {Vector3}
     */
    getAtPos(vector) {
        return this.getAt(vector.x, vector.y, vector.z);
    }

    setAtIndex(index, vector) {
        this.dirty = true;
        this.getAtIndex(index).copy(vector);
    }

    setAt(x, y, z, vector) {
        this.dirty = true;
        this.getAt(x, y, z).copy(vector);
    }

    setAtPos(pos, vector) {
        this.dirty = true;
        this.getAtPos(pos).copy(vector);
    }

    setAll(vector) {
        this.dirty = true;
        this.forAllVectors((vec) => {
            vec.copy(vector);
        });
    }

    forAllPositions(callback) {
        for (let x = 0; x < this.size.x; x++) for (let y = 0; y < this.size.y; y++) for (let z = 0; z < this.size.z; z++) {
            callback(new Vector3(x, y, z));
        }
    }

    forAllVectors(callback) {
        this.forAllPositions((pos) => {
            callback(this.getAtPos(pos), pos);
        });
    }

    /**
     * Useful for testing.
     */
    randomizeAll() {
        this.dirty = true;
        this.forAllVectors((vec) => {
            vec.set((Math.random() * 2) - 1, (Math.random() * 2) - 1, (Math.random() * 2) - 1);
        });
    }

    /**
     * @param {Vector3} pos
     * @return {Vector3}
     */
    getForceAtPos(pos) {
        return this.getForceAt(pos.x, pos.y, pos.z);
    }

    /**
     * @param {Number} x
     * @param {Number} y
     * @param {Number} z
     * @return {Vector3}
     */
    getForceAt(x, y, z) {
        // As a safeguard, return no force when outside the vector field.
        if ((x < 0 || x > this.size.x - 1) || (y < 0 || y > this.size.y - 1) || (z < 0 || z > this.size.z - 1)) return new Vector3(0, 0, 0);
        let lowerX = Math.floor(x);
        let lowerY = Math.floor(y);
        let lowerZ = Math.floor(z);

        let higherX = Math.ceil(x);
        let higherY = Math.ceil(y);
        let higherZ = Math.ceil(z);

        let p000 = this.getAt(lowerX, lowerY, lowerZ);
        let p100 = this.getAt(higherX, lowerY, lowerZ);
        let p010 = this.getAt(lowerX, higherY, lowerZ);
        let p110 = this.getAt(higherX, higherY, lowerZ);
        let p001 = this.getAt(lowerX, lowerY, higherZ);
        let p101 = this.getAt(higherX, lowerY, higherZ);
        let p011 = this.getAt(lowerX, higherY, higherZ);
        let p111 = this.getAt(higherX, higherY, higherZ);

        return trilinearInterpolation(p000, p100, p010, p110, p001, p101, p011, p111)
            .normalize()
            .multiplyScalar(this.strength);
    }

}

function linearInterpolation(p1, p2) {
    return new Vector3().lerpVectors(p1, p2, 0.5);
}

function bilinearInterpolation(p00, p01, p10, p11) {
    return linearInterpolation(p00, p10).add(linearInterpolation(p01, p11))
}

function trilinearInterpolation(p000, p100, p010, p110, p001, p101, p011, p111) {
    let c0 = bilinearInterpolation(p000, p001, p100, p101);
    let c1 = bilinearInterpolation(p010, p011, p110, p111);
    return linearInterpolation(c0, c1);
}
