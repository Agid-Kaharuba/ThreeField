import { numberSocket, takeValue, vector3Socket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";

export default class VectorLerpComponent extends Rete.Component {
    constructor() {
        super("Vector Lerp");
    }

    async builder(node) {
        let input1 = new CustomInput("input1", vector3Socket);
        let input2 = new CustomInput("input2", vector3Socket);
        let alphaInput = new CustomInput("alpha", numberSocket);

        input1.addAppropriateControl("v1");
        input2.addAppropriateControl("v2");
        alphaInput.addAppropriateControl("alpha");

        node.addInput(input1)
            .addInput(input2)
            .addInput(alphaInput)
            .addOutput(new CustomOutput("out", vector3Socket));
    }

    async worker(node, inputs, outputs, ...args) {
        let v1 = takeValue(inputs["input1"][0] || node.data.v1);
        let v2 = takeValue(inputs["input2"][0] || node.data.v2);
        let alpha = takeValue(inputs["alpha"][0] || node.data.alpha);

        outputs["out"] = v1.clone().lerp(v2, alpha);
    }
}