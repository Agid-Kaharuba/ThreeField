import { numberSocket, takeVector3, vector3Socket } from "../sockets";
import Rete, { Input } from "rete";
import { Vector3 } from "three";
import Vector3Control from "../controls/Vector3Control";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";

export default class SplitComponent extends Rete.Component {
    constructor() {
        super("Split");
    }

    async builder(node) {
        let vectorInput = new CustomInput("vector", vector3Socket);

        vectorInput.addControl(new Vector3Control("vector"));

        node.addInput(vectorInput)
            .addOutput(new CustomOutput("x", numberSocket, { extra: "X" }))
            .addOutput(new CustomOutput("y", numberSocket, { extra: "Y" }))
            .addOutput(new CustomOutput("z", numberSocket, { extra: "Z" }));
    }

    worker(node, inputs, outputs, ...args) {
        let input = takeVector3(inputs["vector"][0] || node.data.vector);

        outputs["x"] = input.x;
        outputs["y"] = input.y;
        outputs["z"] = input.z;
    }
}