<template>
    <div class="number-control">
        <label>{{label}}</label>
        <input type="number" step="any"
               :readonly="readonly" @dblclick.stop v-model.number="value" @input="change"/>
    </div>
</template>

<script>
    import nodeEditor from "../index";

    export default {
        name: "NumberControl",

        props: [
            "rkey",
            "getData",
            "putData",
            "label",
            "readonly",
            "initialValue",
        ],

        data() {
            return {
                value: this.initialValue || 0,
            }
        },

        mounted() {
            if (!this.rkey) return;
            let savedData = this.getData(this.rkey);

            if (savedData) {
                this.value = savedData;
            } else {
                this.putData(this.rkey, this.value);
            }
        },

        methods: {

            change(event) {
                this.value = parseFloat(this.value);
                if (!this.rkey) return;

                this.putData(this.rkey, this.value);
                nodeEditor.editor.trigger("process");
            }
        }
    }
</script>

<style scoped>
    .number-control label {
        padding-right: 4px;
        width: 16vw;
    }

    .number-control input {
        width: 6vw;
        padding-top: 2px;
        padding-bottom: 2px;
        padding-left: 8px;
        border: #303030 solid 2px;
        border-radius: 6px;
    }
</style>