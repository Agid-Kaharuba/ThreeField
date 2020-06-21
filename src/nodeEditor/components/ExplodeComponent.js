import { numberSocket, takeValue, takeVector3, vector3Socket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";
import componentRegister from "../componentRegister";
import VFR from "../../vectorfield/VFR";

export default class ExplodeComponent extends Rete.Component {
    constructor(initialValue) {
        super("Explode");
        this.initialValue = initialValue || 1;
    }

    async builder(node) {
        let centerInput = new CustomInput("center", vector3Socket, { extra: "Center" });
        let strengthInput = new CustomInput("strength", numberSocket, { extra: "Strength" });
        let distancing = new CustomInput("distancing", numberSocket, { extra: "Distancing"});

        strengthInput.addAppropriateControl("strength", { initialValue: this.initialValue });
        distancing.addAppropriateControl("distancing", { initialValue: 0 });

        node.addOutput(new CustomOutput("out", vector3Socket))
            .addInput(strengthInput)
            .addInput(distancing)
            .addInput(centerInput);
    }

    async worker(node, inputs, outputs, ...args) {
        let center = inputs["center"][0]
            ? VFR.vectorfield.toRealPos(takeVector3(inputs["center"][0]))
            : VFR.vectorfield.centerRealPos.clone();
        let strength = inputs["strength"][0] !== undefined ? takeValue(inputs["strength"][0]) : node.data.strength;
        let distancing = inputs["distancing"][0] !== undefined
            ? takeValue(inputs["distancing"][0])
            : node.data.distancing;

        let vector = center.sub(componentRegister.getPosition());
        let multiplier;

        if (distancing > 0) {
            multiplier = Math.pow(vector.length(), distancing);
        } else if (distancing < 0) {
            multiplier = 1 / Math.pow(vector.length(), Math.abs(distancing));
        } else {
            multiplier = 1;
        }

        outputs["out"] = vector
            .normalize()
            .negate()
            .multiplyScalar(multiplier)
            .multiplyScalar(strength);
    }
}