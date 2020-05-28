import {valueSocket} from "../sockets";
import Rete, {Input, Output} from "rete";

export default class OperationComponent extends Rete.Component {
    constructor(name, operation) {
        super(name);
        this.operation = operation;
    }

    async builder(node) {
        node.addInput(new Input("main", "Main value", valueSocket, false));
        node.addInput(new Input("secondary", "Secondary value", valueSocket, false));

        node.addOutput(new Output("out", "Out", valueSocket));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = this.operation(inputs["main"][0], inputs["secondary"][0]);
    }
}