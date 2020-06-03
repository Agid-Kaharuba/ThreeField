import Rete from "rete";
import VueVector3Control from "./Vector3Control.vue";

export default class Vector3Control extends Rete.Control {
    constructor(rkey, {readonly, initialValue} = {}) {
        super(rkey);
        this.component = VueVector3Control;
        this.props = {rkey, readonly, initialValue};
    }

    setValue(value) {
        this.vueContext.value = value;
    }
}