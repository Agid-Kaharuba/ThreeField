<template>
    <div class="node">
        <svg class="main-node" :width="width" :height="height">
            <rect :width="width" :height="height" class="node-rect"/>

            <text x="10" y="30" class="label">{{label || "NODE"}}</text>

            <g v-for="(output, index) in outputs" :key="output"
               :transform="`translate(${(width - output.length * 11) - 10}, ${(index * 17) + pointsYOffset})`">
                <text y="0" class="point-text">{{output}}</text>
                <circle :cx="output.length * 11" cy="-3" r="5" fill="black"/>
            </g>

            <g v-for="(input, index) in inputs" :key="input" @click="outputClicked"
               :transform="`translate(10, ${(index * 17) + pointsYOffset})`">
                <circle cx="" cy="-3" r="5" fill="black"/>
                <text x="8" y="0" class="point-text">{{input}}</text>
            </g>
        </svg>
    </div>
</template>

<script>
    import interact from "interactjs";

    export default {
        name: "Node",

        props: {
            label: String
        },

        data: () => ({
            width: 200,
            height: 150,
            pointsYOffset: 55,
            inputs: ["vec", "no", "yes", "whatever", "sine"],
            outputs: ["vec", "no", "yes", "whatever", "sine"]
        }),

        mounted() {

            function dragMoveListener(event) {
                let lastX = parseFloat(event.target.getAttribute("x-move") || 0);
                let lastY = parseFloat(event.target.getAttribute("y-move") || 0);

                if (!event.target.hasAttribute("x-move") && event.target.style.transform) {
                    let currentTransform = event.target.style.transform
                        .replace("translate(", "")
                        .replace("px", "")
                        .split(",");
                    lastX = currentTransform[0];
                    lastY = currentTransform[1];
                }

                let x = lastX + event.dx;
                let y = lastY + event.dy;
                console.log("moving to ", x, y);

                event.target.style.transform = `translate(${x}px, ${y}px)`;
                event.target.setAttribute("x-move", x);
                event.target.setAttribute("y-move", y);
            }

            interact(".main-node")
                .draggable({

                    modifiers: [
                        // interact.modifiers.restrictRect({
                        //     restriction: "parent",
                        //     endOnly: true
                        // })
                    ],

                    listeners: {
                        move: dragMoveListener,
                    }
                });
        },

        methods: {

            outputClicked(event) {
                console.log("point clicked!")
            }
        }
    }
</script>

<style scoped>
    .node {
        position: relative;
        user-select: none;
        touch-action: none;
    }

    .label {
        fill: wheat;
        font-size: 14pt;
    }

    .main-node {

    }

    .point-text {
        font-size: 11px;
        fill: orange;
    }

    .node-rect {
        fill: dimgray;
        border: darkgray solid 1px;
        border-radius: 15px;
    }
</style>