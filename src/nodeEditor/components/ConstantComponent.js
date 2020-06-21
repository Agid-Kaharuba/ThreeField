import Rete from "rete";
import CustomOutput from "../customOutput";
import { valueSocket } from "../sockets";


export default class ConstantComponent extends Rete.Component {
    constructor(name, constant, socket) {
        super(name);
        this.constant = constant;
        this.socket = socket || valueSocket;
    }

    async builder(node) {
        node.addOutput(new CustomOutput("out", this.socket));
    }

    async worker(node, inputs, outputs, ...args) {
        if (typeof this.constant === "function") {
            outputs["out"] = this.constant();
        } else {
            outputs["out"] = this.constant;
        }
    }
}