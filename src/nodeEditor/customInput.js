import Rete from "rete";
import { numberSocket, valueSocket, vector3Socket } from "./sockets";
import NumberControl from "./controls/NumberControl";
import Vector3Control from "./controls/Vector3Control";

export default class CustomInput extends Rete.Input {
    constructor(key, socket, { multiConns, title, extra } = {}) {
        super(key, title || `${extra || ""} ${socket.name} In`, socket, multiConns || false);
        this.extra = extra;
    }

    addAppropriateControl(key, {label, initialValue} = {}) {
        if (this.socket === valueSocket || this.socket === numberSocket) {
            this.addControl(new NumberControl(key, {label: label || this.extra, initialValue}));
        }

        if (this.socket === vector3Socket) {
            this.addControl(new Vector3Control(key, {initialValue}));
        }
    }
}