import {valueSocket} from "../sockets";
import Rete, {Input, Output} from "rete";

export default class SingleOperationComponent extends Rete.Component {
    constructor(name, operation) {
        super(name);
        this.operation = operation;
    }

    async builder(node) {
        node.addInput(new Input("in", "In", valueSocket, false));
        node.addOutput(new Output("out", "Out", valueSocket));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = this.operation(inputs["in"][0]);
    }
}