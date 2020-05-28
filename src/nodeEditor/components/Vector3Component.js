import {vector3Socket} from "../sockets";
import Rete from "rete";
import {NumberControl} from "../controls/NumberControl";
import {Vector3} from "three";

export default class Vector3Component extends Rete.Component {
    constructor() {
        super("Vector3");
    }

    async builder(node) {
        node.addControl(new NumberControl("x", {label: "X"}));
        node.addControl(new NumberControl("y", {label: "Y"}));
        node.addControl(new NumberControl("z", {label: "Z"}));

        node.addOutput(new Rete.Output("out", "Output", vector3Socket));
    }

    worker(node, inputs, outputs, ...args) {
        let x = parseFloat(node.data.x) || 0;
        let y = parseFloat(node.data.y) || 0;
        let z = parseFloat(node.data.z) || 0;

        outputs["out"] = new Vector3(x, y, z);
    }
}