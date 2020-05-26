import {Vector3} from "three";

export default class Vectorfield {

    constructor(size) {
        this.size = size;
        this._values = new Array(size.x)
            .fill(null)
            .map(xArr => new Array(size.y)
                .fill(null)
                .map(yArr => new Array(size.z)
                    .fill(null)
                    .map(zArr => new Vector3(0, 0, 0))));
    }

    get volumeSize() {
        return this.size.x * this.size.y * this.size.z;
    }

    getAt(x, y, z) {
        return this._values[x][y][z];
    }

    getAtPos(vector) {
        return this._values[vector.x][vector.y][vector.z];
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
        this.forAllVectors((vec) => {
            vec.set(Math.random(), Math.random(), Math.random());
        });
    }
}