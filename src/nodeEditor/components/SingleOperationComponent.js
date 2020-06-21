import { takeValue, valueSocket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";

export default class SingleOperationComponent extends Rete.Component {
    constructor(name, operation, {inSocket, outSocket, socket} = {}) {
        super(name);
        this.operation = operation;
        this.inSocket = inSocket || socket || valueSocket;
        this.outSocket = outSocket || socket || valueSocket;
    }

    async builder(node) {
        let input = new CustomInput("in", this.inSocket);

        input.addAppropriateControl("in");

        node.addInput(input)
            .addOutput(new CustomOutput("out", this.outSocket));
    }

    async worker(node, inputs, outputs, ...args) {
        outputs["out"] = this.operation(takeValue(inputs["in"][0] || node.data.in));
    }
}