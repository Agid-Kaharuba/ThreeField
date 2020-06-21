import BaseShape from "./BaseShape";
import { Vector3 } from "three";

export default class SphereShape extends BaseShape {
    /**
     * @param {Vector3} center
     * @param {Number} radius
     */
    constructor(center, radius) {
        super();
        this.center = center;
        this.radius = radius;
    }

    isInBounds(pos) {
        let distance = pos.clone().sub(this.center).length();
        return distance < this.radius;
    }

    getClosestPoint(pos) {
        return pos.clone()
            .sub(this.center)
            .normalize()
            .multiplyScalar(this.radius)
            .add(this.center);
    }
}