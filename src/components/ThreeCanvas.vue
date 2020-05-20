<template>
    <div id="canvas"></div>
</template>

<script>
    import {attachToCanvas} from "../mainThree";

    export default {
        name: "ThreeCanvas",

        mounted() {
            attachToCanvas();
        }
    }
</script>

<style scoped>
    #canvas {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
    }
</style>