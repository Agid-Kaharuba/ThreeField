import { numberSocket, takeValue, vector3Socket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";
import componentRegister from "../componentRegister";
import { Vector3 } from "three";
import VFR from "../../vectorfield/VFR";

export default class RotateAroundComponent extends Rete.Component {
    constructor(initialValue) {
        super("Rotate Around");
        this.initialValue = initialValue || 1;
    }

    async builder(node) {
        let aroundPositionInput = new CustomInput("aroundPos", vector3Socket, {extra: "Around Position"});
        let axis = new CustomInput("axis", vector3Socket, {extra: "Axis"});
        let strengthInput = new CustomInput("strength", numberSocket, {extra: "Strength"});

        aroundPositionInput.addAppropriateControl("aroundPos", { initialValue: VFR.vectorfield.centerPos.clone() });
        axis.addAppropriateControl("axis", {initialValue: new Vector3(0, 1, 0)});
        strengthInput.addAppropriateControl("strength", {initialValue: this.initialValue});

        node.addOutput(new CustomOutput("out", vector3Socket))
            .addInput(aroundPositionInput)
            .addInput(axis)
            .addInput(strengthInput);
    }

    worker(node, inputs, outputs, ...args) {
        let aroundPos = takeValue(inputs["aroundPos"][0] || node.data.aroundPos);
        let strength = inputs["strength"][0] !== undefined ? takeValue(inputs["strength"][0]) : node.data.strength;
        let axis = takeValue(inputs["axis"][0] || node.data.axis);
        let relativeVector = aroundPos.clone().sub(componentRegister.getPosition());

        outputs["out"] = relativeVector.cross(axis.clone().normalize())
            .normalize()
            .multiplyScalar(strength);
    }
}