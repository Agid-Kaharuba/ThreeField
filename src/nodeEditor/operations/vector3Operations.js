import { Vector3 } from "three";

export const Vector3Operations = {

    normalize(v) {
        if (v instanceof Vector3) {
            return v.clone().normalize();
        }
    },

    length(v) {
        if (v instanceof Vector3) {
            return v.clone().length();
        }
    },
};