import Rete from "rete";
import CustomOutput from "../customOutput";


export default class ConstantComponent extends Rete.Component {
    constructor(name, socket, constant) {
        super(name);
        this.constant = constant;
        this.socket = socket;
    }

    async builder(node) {
        node.addOutput(new CustomOutput("out", this.socket));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = this.constant;
    }
}