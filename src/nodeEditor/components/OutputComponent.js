import Rete, {Input} from "rete";
import { takeVector3, vector3Socket } from "../sockets";
import { Vector3 } from "three";
import CustomInput from "../customInput";

export default class OutputComponent extends Rete.Component {
    constructor() {
        super("Output");
    }

    async builder(node) {
        node.addInput(new CustomInput("vector", vector3Socket));
    }

    async worker(node, inputs, outputs, ...args) {
        this.data.vector = takeVector3(inputs["vector"][0]);
    }
}