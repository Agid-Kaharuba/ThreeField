<template>
    <div class="vector3-control">
        <label>X</label>
        <input type="number" step="any"
               @dblclick.stop v-model.number="value.x" @input="change"/>
        <label>Y</label>
        <input type="number" step="any"
               @dblclick.stop v-model.number="value.y" @input="change"/>
        <label>Z</label>
        <input type="number" step="any"
               @dblclick.stop v-model.number="value.z" @input="change"/>
    </div>
</template>

<script>
    import nodeEditor from "../index";
    import { Vector3 } from "three";

    export default {
        name: "NumberControl",

        props: [
            "rkey",
            "getData",
            "putData",
            "initialValue",
        ],

        data() {
            return {
                value: this.initialValue || new Vector3(0, 0, 0)
            }
        },

        mounted() {
            if (!this.rkey) return;
            let savedData = this.getData(this.rkey);

            if (savedData) {
                this.value = new Vector3(savedData.x, savedData.y, savedData.z);
            }
            this.putData(this.rkey, this.value);
        },

        methods: {

            change(event) {
                if (!this.rkey) return;

                this.putData(this.rkey, this.value);
                nodeEditor.editor.trigger("process");
            }
        }
    }
</script>

<style scoped>
    .vector3-control {
        width: 18vw;
    }

    .vector3-control label {
        margin-right: 2px;
    }

    .vector3-control input {
        width: 3.2vw;
        margin-right: 4px;
        padding-top: 2px;
        padding-bottom: 2px;
        padding-left: 8px;
        border: #303030 solid 2px;
        border-radius: 6px;
        font-size: 11pt;
    }
</style>