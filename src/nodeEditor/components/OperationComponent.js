import {valueSocket} from "../sockets";
import Rete, {Input, Output} from "rete";

export default class OperationComponent extends Rete.Component {
    constructor(name, operation) {
        super(name);
        this.operation = operation;
    }

    async builder(node) {
        let mainInput = new Input("main", "Main value", valueSocket, false);
        let secondaryInput = new Input("secondary", "Secondary value", valueSocket, false);

        node.addInput(mainInput)
            .addInput(secondaryInput)
            .addOutput(new Output("out", "Out", valueSocket));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = this.operation(inputs["main"][0], inputs["secondary"][0]);
    }
}