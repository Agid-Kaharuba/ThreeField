import { Vector3 } from "three";

export default class BaseShape {

    /**
     * Check if a position is inside the shape.
     * @param {Vector3} pos
     * @return {boolean}
     */
    isInBounds(pos) {
        return false;
    }

    /**
     * Get how far away a position is from to closest point of the shape.
     * @param {Vector3} pos
     * @return {number}
     */
    getClosestDistance(pos) {
        return Number.MAX_VALUE;
    }

    /**
     * Get a vector that is pointing towards the shape.
     * @param {Vector3} pos
     * @return {Vector3}
     */
    getTowards(pos) {
        return new Vector3(0, 0, 0);
    }

    /**
     * Get a vector that is pointing away from the shape.
     * @param {Vector3} pos
     * @return {Vector3}
     */
    getAway(pos) {
        return this.getTowards(pos).negate();
    }
}