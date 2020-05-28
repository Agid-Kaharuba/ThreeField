import Rete from "rete";
import VueNumberControl from "./NumberControl.vue";

export class NumberControl extends Rete.Control {
    constructor(rkey, {label, readonly} = {}) {
        super(rkey);
        this.component = VueNumberControl;
        this.props = {rkey, label};
    }

    setValue(value) {
        this.vueContext.value = value;
    }
}