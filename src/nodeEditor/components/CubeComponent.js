import { shapeSocket, takeVector3, vector3Socket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";
import VFR from "../../vectorfield/VFR";
import CubeShape from "../shapes/CubeShape";
import { Vector3 } from "three";

export default class SphereComponent extends Rete.Component {
    constructor() {
        super("Cube");
    }

    async builder(node) {
        let centerInput = new CustomInput("center", vector3Socket, { extra: "Center" });
        let sizeInput = new CustomInput("size", vector3Socket, { extra: "Size" });

        centerInput.addAppropriateControl("center", { initialValue: VFR.vectorfield.centerPos.clone() });
        sizeInput.addAppropriateControl("size", { initialValue: new Vector3(1, 1, 1) });

        node.addOutput(new CustomOutput("out", shapeSocket))
            .addInput(centerInput)
            .addInput(sizeInput)
    }

    worker(node, inputs, outputs, ...args) {
        let center = takeVector3(inputs["center"][0] || node.data.center);
        let size = takeVector3(inputs["size"][0] || node.data.size);

        outputs["out"] = new CubeShape(center, size);
    }
}