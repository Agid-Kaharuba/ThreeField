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
     * Get the closest point on the shape to a position.
     * @param {Vector3} pos
     */
    getClosestPoint(pos) {
        return new Vector3();
    }

    /**
     * Get how far away a position is from to closest point of the shape.
     * @param {Vector3} pos
     * @return {number}
     */
    getClosestDistance(pos) {
        return this.getClosestPoint(pos).sub(pos).length();
    }

    /**
     * Get a vector that is pointing towards the shape.
     * @param {Vector3} pos
     * @return {Vector3}
     */
    getTowards(pos) {
        let closestPoint = this.getClosestPoint(pos);

        return this.isInBounds(pos)
            ? pos.clone().sub(closestPoint).normalize()
            : closestPoint.sub(pos).normalize();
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