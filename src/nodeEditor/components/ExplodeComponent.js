import { numberSocket, takeValue, vector3Socket } from "../sockets";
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
        let strengthInput = new CustomInput("strength", numberSocket, {extra: "Strength"});

        strengthInput.addAppropriateControl("strength", {initialValue: this.initialValue});

        node.addOutput(new CustomOutput("out", vector3Socket))
            .addInput(strengthInput);
    }

    worker(node, inputs, outputs, ...args) {
        let strength = inputs["strength"][0] !== undefined ? takeValue(inputs["strength"][0]) : node.data.strength;

        outputs["out"] = VFR.vectorfield.centerPos.clone()
            .sub(componentRegister.getPosition())
            .normalize()
            .negate()
            .multiplyScalar(strength);
    }
}