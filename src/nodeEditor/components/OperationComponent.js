import { numberSocket, valueSocket } from "../sockets";
import Rete, { Output } from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";
import NumberControl from "../controls/NumberControl";

export default class OperationComponent extends Rete.Component {
    constructor(name, operation, {inSocket1, inSocket2, outSocket, socket} = {}) {
        super(name);
        this.operation = operation;
        this.inSocket1 = inSocket1 || socket || valueSocket;
        this.inSocket2 = inSocket2 || socket || valueSocket;
        this.outSocket = outSocket || socket || valueSocket;
    }

    async builder(node) {
        let input1 = new CustomInput("input1", this.inSocket1);
        let input2 = new CustomInput("input2", this.inSocket2);

        input1.addAppropriateControl("v1");
        input2.addAppropriateControl("v2");

        node.addInput(input1)
            .addInput(input2)
            .addOutput(new CustomOutput("out", this.outSocket));
    }

    worker(node, inputs, outputs, ...args) {
        let v1 = inputs["input1"][0] || node.data.v1;
        let v2 = inputs["input2"][0] || node.data.v2;

        outputs["out"] = this.operation(v1, v2);
    }
}