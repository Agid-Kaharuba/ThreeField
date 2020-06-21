<template>
    <div class="workbench">
<!--        <div v-for="(node, index) in nodes" :key="node.label + '#' + index">-->
<!--            <Node :label="node.label"/>-->
<!--        </div>-->
        <div class="node-editor tool-border">
            <div id="rete"/>
        </div>

        <div id="control-panel" class="tool-panel">
<!--            <button @click="onDebugClicked" class="control-button">Debug</button>-->
            <button @click="onProcessClicked" class="control-button">Generate</button>

            <div class="number-input">
                <label>Resolution</label>
                <input type="number" min="8" max="32" step="1" :value="resolution" @change="onResolutionChanged"/>
            </div>

            <div class="number-input">
                <label>Particles</label>
                <input type="number" step="1" v-model.number="particles" @change="onParticlesChanged"/>
            </div>
        </div>
    </div>
</template>

<script>
    import nodeEditor from "../nodeEditor";
    import { Vector3 } from "three";
    import VFR from "../vectorfield/VFR";
    import Vectorfield from "../vectorfield/vectorfield";
    import particlesystem from "../particles/particlesystem";

    export default {
        name: "Workbench",
        components: {},

        mounted() {
            nodeEditor.initialise();
        },

        data: () => ({
            particles: 2000
        }),

        computed: {
            resolution: () => VFR.vectorfield.resolution.x
        },

        methods: {

            async onDebugClicked() {
                console.log("Got debug", await nodeEditor.process(
                    new Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8)));
            },

            async onProcessClicked() {
                await nodeEditor.generateVectorfield();
            },

            async onResolutionChanged(event) {
                let newResValue = parseInt(event.target.value);
                let newResolution = new Vector3(newResValue, newResValue, newResValue);
                VFR.vectorfield = new Vectorfield(newResolution, VFR.vectorfield.size, VFR.vectorfield.strength);
                await nodeEditor.updateVectorfield();
            },

            async onParticlesChanged(event) {
                particlesystem.setNumParticles(this.particles);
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

    .number-input input {
        width: 6vw;
    }

    .number-input label {
        color: lightgray;
    }

    .number-input {
        margin: 4px;
    }
</style>