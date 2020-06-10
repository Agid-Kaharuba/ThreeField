<template>
    <div id="canvas"></div>
</template>

<script>
    import { attachToCanvas } from "../mainThree";

    export default {
        name: "ThreeCanvas",

        mounted() {
            attachToCanvas();
        }
    }
</script>

<style scoped>
    #canvas {
        background-color: black;
    }
</style>