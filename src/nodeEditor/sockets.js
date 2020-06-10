import { Socket } from "rete";
import { Vector3 } from "three";

export const numberSocket = new Socket("Number");
export const vector3Socket = new Socket("Vector3");
export const shapeSocket = new Socket("shape");

export const valueSocket = new Socket("Value");
valueSocket.combineWith(numberSocket);
valueSocket.combineWith(vector3Socket);
numberSocket.combineWith(valueSocket);
vector3Socket.combineWith(valueSocket);

export function takeVector3(value) {

    if (value instanceof Vector3) {
        return value;
    }

    if (typeof value === "number") {
        return new Vector3(value, value, value);
    }

    if (typeof value === "function") {
        console.log(value());
        return new Vector3(value(), value(), value());
    }

    return new Vector3(0, 0, 0);
}

export function takeValue(value) {
    if (typeof value === "function") {
        return value();
    }
    return value;
}