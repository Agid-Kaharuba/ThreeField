import BaseShape from "../shapes/BaseShape";
import CombinedShape from "../shapes/CombinedShape";

export const ShapeOperations = {

    combine(s1, s2) {
        if (s1 instanceof BaseShape && s2 instanceof BaseShape) {
            return new CombinedShape(s1, s2);
        }
    }
};