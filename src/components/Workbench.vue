<template>
    <div class="workbench">
<!--        <div v-for="(node, index) in nodes" :key="node.label + '#' + index">-->
<!--            <Node :label="node.label"/>-->
<!--        </div>-->
        <div class="node-editor tool-border">
            <div id="rete"/>
        </div>

        <div id="control-panel" class="tool-panel">
            <button @click="onDebugClicked" class="control-button">Debug</button>
            <button @click="onProcessClicked" class="control-button">Execute and Set</button>
        </div>
    </div>
</template>

<script>
    import nodeEditor from "../nodeEditor";
    import { Vector3 } from "three";

    export default {
        name: "Workbench",
        components: {},

        mounted() {
            nodeEditor.initialise();
        },

        data: () => ({

        }),

        methods: {

            async onDebugClicked() {
                console.log("Got debug", await nodeEditor.process(
                    new Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8)));
            },

            async onProcessClicked() {
                await nodeEditor.generateVectorfield();
            }
        }
    }
</script>

<style scoped>
    .workbench {
        display: flex;
    }

    #rete {
        background-color: lightgray;
        width: 100%;
        height: 100%;
    }

    .node-editor {
        width: 90%;
        height: 100%;
    }

    #control-panel {
        width: 10%;
        height: 100%;
        padding: 16px;
    }

    .control-button {
        margin: 8px;
    }
</style>