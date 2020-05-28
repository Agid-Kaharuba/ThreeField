import Rete, {Output} from "rete";


export default class ConstantComponent extends Rete.Component {
    constructor(name, socket, constant) {
        super(name);
        this.constant = constant;
        this.socket = socket;
    }

    async builder(node) {
        node.addOutput(new Output("out", "Output", this.socket));
    }

    worker(node, inputs, outputs, ...args) {
        outputs["out"] = this.constant;
    }
}