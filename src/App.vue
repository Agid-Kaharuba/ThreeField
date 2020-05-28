<template>
    <!--Set the app's background so that when the canvas is extended, it doesn't look weird for now-->
    <div id="app" class="edge">
        <TopBar/>
        <div class="main">
            <ThreeCanvas class="full-width" :style="{ height: canvasHeight + '%'}"/>
            <div id="workbench-bar" class="edge"/>
            <Workbench class="full-width" :style="{ height: workbenchHeight + '%' }"/>
        </div>
    </div>
</template>

<script>
    import ThreeCanvas from "./components/ThreeCanvas";
    import TopBar from "./components/TopBar";
    import Workbench from "./components/Workbench";
    import interact from "interactjs";
    import { updateCanvasSize } from "./mainThree";

    export default {
        name: 'App',
        components: {
            Workbench,
            ThreeCanvas,
            TopBar,
        },

        data() {
            return {
                workbenchHeight: 8,
                canvasHeight: 90,
            }
        },

        mounted() {
            interact("#workbench-bar")
                .resizable({
                        edges: {
                            top: true,
                            bottom: true,
                        }
                    })
                    .on("resizemove", event => {
                        let delta = event.dy * 0.2;
                        let boundedCanvasHeight = Math.max(0, Math.min(94, this.canvasHeight + delta));
                        this.canvasHeight = boundedCanvasHeight;
                        this.workbenchHeight = 120 - boundedCanvasHeight;
                        updateCanvasSize();
                    });
        }
    }
</script>

<style>
    #app {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        overflow: hidden;
    }

    .main {
        width: 100%;
        height: 100%;
    }

    .full-width {
        width: 100%;
    }

    .edge {
        background-color: #9f5e00;
    }

    .tool-panel {
        background-color: #4e4e4e;
    }

    .tool-border {
        border: solid 1px #393939;
    }

    #workbench-bar {
        width: 100%;
        height: 2%;
    }
</style>
