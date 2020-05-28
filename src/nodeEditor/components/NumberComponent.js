import Rete, { Input, Output } from "rete";
import {numberSocket} from "../sockets";
import NumberControl from "../controls/NumberControl";

export default class NumberComponent extends Rete.Component {
    constructor() {
        super("Number");
    }

    async builder(node) {
        let numberInput = new Input("in", "In", numberSocket);

        numberInput.addControl(new NumberControl("num"));

        node.addInput(numberInput)
            .addOutput(new Output("out", "Number", numberSocket));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = parseInt(node.data.num);
    }
}