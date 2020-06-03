<template>
    <div id="app">
        <TopBar/>
        <ThreeCanvas/>
        <ColorPicker/>
    </div>
</template>

<script>
    import ThreeCanvas from "./components/ThreeCanvas";
    import TopBar from "./components/TopBar";
    import ColorPicker from "./components/ColorPicker"
    export default {
        name: 'App',
        components: {
            ThreeCanvas,
            TopBar,
            ColorPicker,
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
    }
</style>
