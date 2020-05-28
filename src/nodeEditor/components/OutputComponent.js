import Rete, {Input} from "rete";
import {vector3Socket} from "../sockets";
import { Vector3 } from "three";

export default class OutputComponent extends Rete.Component {
    constructor() {
        super("Output");
    }

    async builder(node) {
        node.addInput(new Input("vector", "Vector", vector3Socket, false));
    }

    async worker(node, inputs, outputs, ...args) {
        let input = inputs["vector"][0];

        if (typeof input === "number") {
            input = new Vector3(input, input, input);
        }
        this.data.vector = input;
    }
}