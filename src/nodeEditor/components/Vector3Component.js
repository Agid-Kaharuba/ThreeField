import { numberSocket, vector3Socket } from "../sockets";
import Rete, { Input } from "rete";
import NumberControl from "../controls/NumberControl";
import { Vector3 } from "three";

export default class Vector3Component extends Rete.Component {
    constructor() {
        super("Vector3");
    }

    async builder(node) {
        let xInput = new Input("x", "X In", numberSocket, false);
        let yInput = new Input("y", "Y In", numberSocket, false);
        let zInput = new Input("z", "Z In", numberSocket, false);

        xInput.addControl(new NumberControl("x", { label: "X" }));
        yInput.addControl(new NumberControl("y", { label: "Y" }));
        zInput.addControl(new NumberControl("z", { label: "Z" }));

        node.addInput(xInput)
            .addInput(yInput)
            .addInput(zInput)
            .addOutput(new Rete.Output("out", "Output", vector3Socket));
    }

    worker(node, inputs, outputs, ...args) {
        let x = inputs["x"][0] || node.data.x || 0;
        let y = inputs["y"][0] || node.data.y || 0;
        let z = inputs["z"][0] || node.data.z || 0;

        outputs["out"] = new Vector3(x, y, z);
    }
}