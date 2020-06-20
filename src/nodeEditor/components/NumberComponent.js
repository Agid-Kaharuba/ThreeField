import Rete from "rete";
import { numberSocket } from "../sockets";
import NumberControl from "../controls/NumberControl";
import CustomInput from "../customInput";
import CustomOutput from "../customOutput";

export default class NumberComponent extends Rete.Component {
    constructor() {
        super("Number");
    }

    async builder(node) {
        let numberInput = new CustomInput("in", numberSocket);

        numberInput.addControl(new NumberControl("num"));

        node.addInput(numberInput)
            .addOutput(new CustomOutput("out", numberSocket));
    }

    async worker(node, inputs, outputs, ...args) {
        outputs["out"] = node.data.num;
    }
}