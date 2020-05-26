import {Vector3} from "three";

export default class Vectorfield {

    constructor(size) {
        this.size = size;
        this._values = new Array(size)
            .fill(null)
            .map(xArr => new Array(size)
                .fill(null)
                .map(yArr => new Array(size)
                .fill(new Vector3(0.5, 0.5, 0.5))));
    }

    getAt(x, y, z) {
        return this._values[x][y][z];
    }

    setAt(x, y, z, vector) {
        this.getAt(x, y, z).copy(vector);
    }

    setAll(vector) {
        this.forAllVectors((vec) => {
            vec.copy(vector);
        });
    }

    forAllPositions(callback) {
        for (let x = 0; x < this.size; x++) for (let y = 0; y < this.size; y++) for (let z = 0; z < this.size; z++) {
            callback(x, y, z);
        }
    }

    forAllVectors(callback) {
        this.forAllPositions((x, y, z) => {
            callback(this.getAt(x, y, z), x, y, z);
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