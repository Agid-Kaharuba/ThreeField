import BaseShape from "./BaseShape";
import { Vector3 } from "three";

export default class CircleShape extends BaseShape {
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


    getClosestDistance(pos) {
        return pos.clone().sub(this.center).length() - this.radius;
    }

    getTowards(pos) {
        return this.center.clone().sub(pos);
    }
}