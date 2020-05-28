<template>
    <div>
        {{label}}
        <input class="number-input" type="number" @dblclick.stop v-model="value" @input="change"/>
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
            "label"
        ],

        data() {
            return {
                value: 0,
            }
        },

        mounted() {
            if (!this.rkey) return;
            this.value = this.getData(this.rkey) || 0;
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
    .number-input {
        width: 60%;
        padding: 2px 8px;
        border: #303030 solid 2px;
        border-radius: 6px;
    }
</style>