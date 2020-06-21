import BaseShape from "./BaseShape";

export default class CombinedShape extends BaseShape {

    static Types = {
        union: "union",
        intersect: "intersect",
        difference: "difference"
    };

    /**
     * @param {BaseShape} shape1
     * @param {BaseShape} shape2
     * @param {CombinedShape.Type} type
     */
    constructor(shape1, shape2, type) {
        super();
        this.shape1 = shape1;
        this.shape2 = shape2;
        this.type = type || CombinedShape.Types.union;
    }

    isInBounds(pos) {
        let isInShape1 = this.shape1.isInBounds(pos);
        let isInShape2 = this.shape2.isInBounds(pos);

        if (this.type === CombinedShape.Types.union) {
            return isInShape1 || isInShape2;
        } else if (this.type === CombinedShape.Types.intersect) {
            return isInShape1 && isInShape2;
        } else if (this.type === CombinedShape.Types.difference) {
            return (isInShape1 || isInShape2) && !(isInShape1 && isInShape2);
        } else {
            throw new Error(`Invalid combined shape type ${this.type}`);
        }
    }

    getClosestPoint(pos) {
        let p1 = this.shape1.getClosestPoint(pos);
        let p2 = this.shape2.getClosestPoint(pos);

        return pos.distanceTo(p1) <= pos.distanceTo(p2) ? p1 : p2;
    }
}