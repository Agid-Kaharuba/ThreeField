import { numberSocket, takeValue, valueSocket } from "../sockets";
import Rete from "rete";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";

export default class RandomComponent extends Rete.Component {
    constructor(name, { fixedValue } = {}) {
        super(name);
        this.fixedValue = fixedValue;
    }

    async builder(node) {
        let minInput = new CustomInput("min", numberSocket, { extra: "Min" });
        let maxInput = new CustomInput("max", numberSocket, { extra: "Max" });

        minInput.addAppropriateControl("min", { initialValue: -1 });
        maxInput.addAppropriateControl("max", { initialValue: 1 });

        node.addOutput(new CustomOutput("out", valueSocket))
            .addInput(minInput)
            .addInput(maxInput);
    }

    async worker(node, inputs, outputs, ...args) {
        let min = takeValue(inputs["min"][0] || node.data.min);
        let max = takeValue(inputs["max"][0] || node.data.max);

        if (this.fixedValue) {
            outputs["out"] = () => (this.fixedValue() * (max + Math.abs(min))) + min;
        } else {
            outputs["out"] = () => (Math.random() * (max + Math.abs(min))) + min;
        }
    }
}