import { numberSocket, takeValue, vector3Socket } from "../sockets";
import Rete from "rete";
import NumberControl from "../controls/NumberControl";
import { Vector3 } from "three";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";

export default class Vector3Component extends Rete.Component {
    constructor() {
        super("Vector3");
    }

    async builder(node) {
        let xInput = new CustomInput("x", numberSocket, { extra: "X" });
        let yInput = new CustomInput("y", numberSocket, { extra: "Y" });
        let zInput = new CustomInput("z", numberSocket, { extra: "Z" });

        xInput.addControl(new NumberControl("x", { label: "X" }));
        yInput.addControl(new NumberControl("y", { label: "Y" }));
        zInput.addControl(new NumberControl("z", { label: "Z" }));

        node.addInput(xInput)
            .addInput(yInput)
            .addInput(zInput)
            .addOutput(new CustomOutput("out", vector3Socket));
    }

    async worker(node, inputs, outputs, ...args) {
        let x = takeValue(inputs["x"][0] || node.data.x || 0);
        let y = takeValue(inputs["y"][0] || node.data.y || 0);
        let z = takeValue(inputs["z"][0] || node.data.z || 0);

        outputs["out"] = new Vector3(x, y, z);
    }
}