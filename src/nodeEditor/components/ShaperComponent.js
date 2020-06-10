import { numberSocket, shapeSocket, takeValue, vector3Socket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";
import componentRegister from "../componentRegister";

export default class ShaperComponent extends Rete.Component {
    constructor() {
        super("Shaper");
    }

    async builder(node) {
        let strengthInput = new CustomInput("strength", numberSocket, { extra: "Strength"});
        let shapeInput = new CustomInput("shape", shapeSocket);
        let positionInput = new CustomInput("position", vector3Socket, { extra: "Position" });
        let insideInput = new CustomInput("inside", vector3Socket, { extra: "Inside" });
        let outsideInput = new CustomInput("outside", vector3Socket, { extra: "Outside" });

        strengthInput.addAppropriateControl("strength", { initialValue: 1});

        node.addOutput(new CustomOutput("out", vector3Socket))
            .addInput(strengthInput)
            .addInput(shapeInput)
            .addInput(positionInput)
            .addInput(insideInput)
            .addInput(outsideInput);
    }

    worker(node, inputs, outputs, ...args) {
        /**
         * @type {BaseShape}
         */
        let shape = takeValue(inputs["shape"][0]);
        let position = inputs["position"][0] ? takeValue(inputs["position"][0]) : componentRegister.getPosition();
        let strength = inputs["strength"][0] ? takeValue(inputs["strength"][0]) : node.data.strength;

        let insideVector = inputs["inside"][0]
            ? takeValue(inputs["inside"][0]).multiplyScalar(strength)
            : shape.getAway(position).normalize().multiplyScalar(strength);
        let outsideVector = inputs["outside"][0]
            ? takeValue(inputs["outside"][0]).multiplyScalar(strength)
            : shape.getTowards(position).normalize().multiplyScalar(strength);

        outputs["out"] = shape.isInBounds(position) ? insideVector : outsideVector;
    }
}