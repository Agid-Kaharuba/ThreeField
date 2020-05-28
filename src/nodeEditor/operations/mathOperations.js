import { Vector3 } from "three";

export const MathOperations = {
    add(v1, v2) {
        if (typeof v1 === "number" && typeof v2 === "number") {
            return v1 + v2;
        }

        if (v1 instanceof Vector3 && typeof v2 === "number") {
            return v1.clone().addScalar(v2);
        }

        if (v1 instanceof Vector3 && v2 instanceof Vector3) {
            return v1.clone().add(v2);
        }

        if (typeof v1 === "number" && v2 instanceof Vector3) {
            return v2.clone().addScalar(v1);
        }

        console.log(`Cannot compute ${JSON.stringify(v1)} + ${JSON.stringify(v2)}`);
    },

    subtract(v1, v2) {
        if (typeof v1 === "number" && typeof v2 === "number") {
            return v1 - v2;
        }

        if (v1 instanceof Vector3 && typeof v2 === "number") {
            return v1.clone().subScalar(v2);
        }

        if (v1 instanceof Vector3 && v2 instanceof Vector3) {
            return v1.clone().sub(v2);
        }

        if (typeof v1 === "number" && v2 instanceof Vector3) {
            return v2.clone().subScalar(v1);
        }

        console.log(`Cannot compute ${JSON.stringify(v1)} - ${JSON.stringify(v2)}`);
    },

    multiply(v1, v2) {
        if (typeof v1 === "number" && typeof v2 === "number") {
            return v1 * v2;
        }

        if (v1 instanceof Vector3 && typeof v2 === "number") {
            return v1.clone().multiplyScalar(v2);
        }

        if (v1 instanceof Vector3 && v2 instanceof Vector3) {
            return v1.clone().multiply(v2);
        }

        if (typeof v1 === "number" && v2 instanceof Vector3) {
            return v2.clone().multiplyScalar(v1);
        }

        console.log(`Cannot compute ${JSON.stringify(v1)} * ${JSON.stringify(v2)}`);
    },

    divide(v1, v2) {
        if (typeof v1 === "number" && typeof v2 === "number") {
            return v1 / v2;
        }

        if (v1 instanceof Vector3 && typeof v2 === "number") {
            return v1.clone().divideScalar(v2);
        }

        if (v1 instanceof Vector3 && v2 instanceof Vector3) {
            return v1.clone().divide(v2);
        }

        if (typeof v1 === "number" && v2 instanceof Vector3) {
            return v2.clone().divideScalar(v1);
        }

        console.log(`Cannot compute ${JSON.stringify(v1)} / ${JSON.stringify(v2)}`);
    },

    sin(v) {
        if (typeof v === "number") {
            return Math.sin(v);
        }

        if (v instanceof Vector3) {
            return new Vector3(Math.sin(v.x), Math.sin(v.y), Math.sin(v.z));
        }
        console.log("Cannot compute Sin of ", v)
    },

    cos(v) {
        if (typeof v === "number") {
            return Math.cos(v);
        }

        if (v instanceof Vector3) {
            return new Vector3(Math.cos(v.x), Math.cos(v.y), Math.cos(v.z));
        }
        console.log("Cannot compute Cos of", v);
    },

    negate(v) {
        if (typeof v === "number") {
            return -v;
        }

        if (v instanceof Vector3) {
            return v.clone().negate();
        }
        console.log("Cannot compute Negate of", v);
    },

    power(v1, v2) {
        if (typeof v1 === "number" && typeof v2 === "number") {
            return v1 ** v2;
        }
        console.log(`Cannot compute ${JSON.stringify(v1)} / ${JSON.stringify(v2)}`);
    },

    sqrt(v) {
        if (typeof v === "number") {
            return Math.sqrt(v);
        }

        if (v instanceof Vector3) {
            return new Vector3(1, 1, 1).multiplyScalar(Math.sqrt(v));
        }
        console.log("Cannot compute Sqrt of", v);
    }
};