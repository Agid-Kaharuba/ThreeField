import { Vector3 } from "three";

export default class Vectorfield {
    /**
     * @param {Vector3} resolution
     * @param {Vector3} size
     * @param {Number} strength
     */
    constructor(resolution, size, strength) {
        this.resolution = resolution;
        this.size = size || new Vector3(10, 10, 10);
        this.strength = strength || 1;
        this._totalSize = this.size.x * this.size.y * this.size.z;
        this._totalResolution = this.resolution.x * this.resolution.y * this.resolution.z;
        this._values = new Array(this.totalResolution)
            .fill(null)
            .map(e => new Vector3(0, 0, 0));
        this._centerPos = new Vector3(
            (this.size.x - 1) / 2,
            (this.size.y - 1) / 2,
            (this.size.z - 1) / 2
        );
        this._centerRealPos = new Vector3(
            (this.resolution.x - 1) / 2,
            (this.resolution.y - 1) / 2,
            (this.resolution.z - 1) / 2
        );
    }

    /**
     * @return {Vectorfield}
     */
    cloneProperties() {
        return new Vectorfield(this.resolution, this.size, this.strength);
    }

    /**
     * @param {Number[]} arr
     */
    fillFrom1DArray(arr) {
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
     * @return {Vector3}
     */
    get centerRealPos() {
        return this._centerRealPos;
    }

    /**
     * @return {Number}
     */
    get totalSize() {
        return this._totalSize;
    }

    /**
     * @return {Number}
     */
    get totalResolution() {
        return this._totalResolution;
    }

    /**
     * @return {Number[]}
     */
    getFloatArray() {
        let resultIndex = 0;
        let result = new Array(this._values.length * 3);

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
        return this._values[x + this.resolution.y * (y + this.resolution.z * z)];
    }

    /**
     * @return {Vector3}
     */
    getAtPos(vector) {
        return this.getAt(vector.x, vector.y, vector.z);
    }

    setAtIndex(index, vector) {
        this.getAtIndex(index).copy(vector);
    }

    setAt(x, y, z, vector) {
        this.getAt(x, y, z).copy(vector);
    }

    setAtPos(pos, vector) {
        this.getAtPos(pos).copy(vector);
    }

    setAll(vector) {
        this.forAllVectors((vec) => {
            vec.copy(vector);
        });
    }

    forAllPositions(callback) {
        for (let x = 0; x < this.resolution.x; x++) for (let y = 0; y < this.resolution.y; y++) for (let z = 0; z < this.resolution.z; z++) {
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
        this.forAllVectors((vec) => {
            vec.set((Math.random() * 2) - 1, (Math.random() * 2) - 1, (Math.random() * 2) - 1);
        });
    }

    /**
     * @param {Vector3} pos
     * @return {Vector3}
     */
    getForceAtPos(pos) {
        let realPos = this.toRealPos(pos);

        // For now, return no force when outside the vector field.
        if ((realPos.x < 0 || realPos.x > this.resolution.x - 1)
            || (realPos.y < 0 || realPos.y > this.resolution.y - 1)
            || (realPos.z < 0 || realPos.z > this.resolution.z - 1))
            return new Vector3(0, 0, 0);

        let lowerX = Math.floor(realPos.x);
        let lowerY = Math.floor(realPos.y);
        let lowerZ = Math.floor(realPos.z);

        let higherX = Math.ceil(realPos.x);
        let higherY = Math.ceil(realPos.y);
        let higherZ = Math.ceil(realPos.z);

        let p000 = this.getAt(lowerX, lowerY, lowerZ);
        let p100 = this.getAt(higherX, lowerY, lowerZ);
        let p010 = this.getAt(lowerX, higherY, lowerZ);
        let p110 = this.getAt(higherX, higherY, lowerZ);
        let p001 = this.getAt(lowerX, lowerY, higherZ);
        let p101 = this.getAt(higherX, lowerY, higherZ);
        let p011 = this.getAt(lowerX, higherY, higherZ);
        let p111 = this.getAt(higherX, higherY, higherZ);

        return trilinearInterpolation(p000, p100, p010, p110, p001, p101, p011, p111)
            .multiplyScalar(this.strength);
    }

    /**
     * @param {Number} x
     * @param {Number} y
     * @param {Number} z
     * @return {Vector3}
     */
    getForceAt(x, y, z) {
        let pos = new Vector3(x, y, z);
        return this.getForceAtPos(pos);
    }

    toRealPos(pos) {
        return pos.clone()
            .divide(this.size)
            .multiply(this.resolution);
    }

    fromRealPos(pos) {
        return pos.clone()
            .divide(this.resolution)
            .multiply(this.size);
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
