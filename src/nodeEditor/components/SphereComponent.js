import { numberSocket, shapeSocket, takeValue, takeVector3, vector3Socket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";
import VFR from "../../vectorfield/VFR";
import SphereShape from "../shapes/SphereShape";

export default class SphereComponent extends Rete.Component {
    constructor() {
        super("Sphere");
    }

    async builder(node) {
        let centerInput = new CustomInput("center", vector3Socket, { extra: "Center" });
        let radiusInput = new CustomInput("radius", numberSocket, { extra: "Radius" });

        centerInput.addAppropriateControl("center", { initialValue: VFR.vectorfield.centerPos.clone() });
        radiusInput.addAppropriateControl("radius", { initialValue: 1 });

        node.addOutput(new CustomOutput("out", shapeSocket))
            .addInput(centerInput)
            .addInput(radiusInput)
    }

    worker(node, inputs, outputs, ...args) {
        let center = takeVector3(inputs["center"][0] || node.data.center);
        let radius = inputs["radius"][0] !== undefined ? takeValue(inputs["radius"][0]) : node.data.radius;

        outputs["out"] = new SphereShape(center, radius);
    }
}