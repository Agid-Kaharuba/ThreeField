import {Socket} from "rete";

export const numberSocket = new Socket("Number");
export const vector3Socket = new Socket("Vector3");

export const valueSocket = new Socket("Value Type");
valueSocket.combineWith(numberSocket);
valueSocket.combineWith(vector3Socket);
numberSocket.combineWith(valueSocket);
vector3Socket.combineWith(valueSocket);