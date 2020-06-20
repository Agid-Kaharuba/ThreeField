import BaseShape from "./BaseShape";

export default class CombinedShape extends BaseShape {
    /**
     * @param {BaseShape} shape1
     * @param {BaseShape} shape2
     */
    constructor(shape1, shape2) {
        super();
        this.shape1 = shape1;
        this.shape2 = shape2;
    }

    isInBounds(pos) {
        return this.shape1.isInBounds(pos) || this.shape2.isInBounds(pos);
    }

    getClosestPoint(pos) {
        let p1 = this.shape1.getClosestPoint(pos);
        let p2 = this.shape2.getClosestPoint(pos);

        return pos.distanceTo(p1) <= pos.distanceTo(p2) ? p1 : p2;
    }
}