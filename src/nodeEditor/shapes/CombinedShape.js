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

    getTowards(pos) {
        let dist1 = this.shape1.getClosestDistance(pos);
        let dist2 = this.shape2.getClosestDistance(pos);

        return dist1 <= dist2 ? this.shape1.getTowards(pos) : this.shape2.getTowards(pos);
    }
}