import Rete, {Output} from "rete";
import {numberSocket} from "../sockets";
import {NumberControl} from "../controls/NumberControl";

export default class NumberComponent extends Rete.Component {
    constructor() {
        super("Number");
    }

    async builder(node) {
        node.addOutput(new Output("out", "Number", numberSocket));
        node.addControl(new NumberControl("num"));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = parseInt(node.data.num);
    }
}