import BaseShape from "./BaseShape";
import { Vector3 } from "three";

export default class CubeShape extends BaseShape {
    /**
     * @param {Vector3} center
     * @param {Vector3} size
     */
    constructor(center, size) {
        super();
        this.center = center;
        this.size = size;
        console.log(center.x, center.y, center.z);
        console.log(size.x, size.y, size.z);
    }

    get minX() {
        return this.center.x - this.size.x;
    }

    get maxX() {
        return this.center.x + this.size.x;
    }

    get minY() {
        return this.center.y - this.size.y;
    }

    get maxY() {
        return this.center.y + this.size.y;
    }

    get minZ() {
        return this.center.z - this.size.z;
    }

    get maxZ() {
        return this.center.z + this.size.z;
    }

    isInBounds(pos) {
        let isInCube = pos.x >= this.minX && pos.x <= this.maxX
            && pos.y >= this.minY && pos.y <= this.maxY
            && pos.z >= this.minZ && pos.z <= this.maxZ;

        if (isInCube)
            console.log(pos, isInCube, this.maxX, this.maxY, this.maxZ);

        return pos.x >= this.minX && pos.x <= this.maxX
            && pos.y >= this.minY && pos.y <= this.maxY
            && pos.z >= this.minZ && pos.z <= this.maxZ;
    }

    getClosestPoint(pos) {
        let closestPoint = pos.clone();
        let testPos = pos.clone();

        // if (this.isInBounds(pos)) {
        //     let distances = [];
        //     distances.push([this.minX, "x", Math.abs(closestPoint.x - this.minX)]);
        //     distances.push([this.maxX, "x", Math.abs(closestPoint.x - this.maxX)]);
        //
        //     distances.push([this.minY, "y", Math.abs(closestPoint.y - this.minY)]);
        //     distances.push([this.maxY, "y", Math.abs(closestPoint.y - this.maxY)]);
        //
        //     distances.push([this.minZ, "z", Math.abs(closestPoint.z - this.minZ)]);
        //     distances.push([this.maxZ, "z", Math.abs(closestPoint.z - this.maxZ)]);
        //
        //     let [target, axis] = distances.reduce((previousValue, currentValue) => {
        //         let [previousTarget, previousAxis, previousDistance] = previousValue;
        //         let [currentTarget, currentAxis, currentDistance] = currentValue;
        //
        //         if (currentDistance === previousDistance) {
        //             closestPoint[currentAxis] = currentTarget;
        //         }
        //         return currentDistance < previousDistance ? currentValue : previousValue;
        //     });
        //
        //     closestPoint[axis] = target;
        // } else {
        //     // Clamp the position to the boundaries of the cube.
        //     closestPoint.x = Math.max(this.minX, Math.min(this.maxX, pos.x));
        //     closestPoint.y = Math.max(this.minY, Math.min(this.maxY, pos.y));
        //     closestPoint.z = Math.max(this.minZ, Math.min(this.maxZ, pos.z));
        // }

        if (this.isInBounds(testPos)) {
            testPos.sub(this.center)
                .normalize()
                .multiplyScalar(this.size.manhattanLength())
                .add(this.center);
        }

        // Clamp the position to the boundaries of the cube.
        closestPoint.x = Math.max(this.minX, Math.min(this.maxX, testPos.x));
        closestPoint.y = Math.max(this.minY, Math.min(this.maxY, testPos.y));
        closestPoint.z = Math.max(this.minZ, Math.min(this.maxZ, testPos.z));

        return closestPoint;
    }
}