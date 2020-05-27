<template>
    <div id="top-bar">
        <DropdownMenu label="File" :content="[
            'Save',
            'Load',
            null,
            'Save Vector Field',
            'Load Vector Field',]"
          @select-item="onFileMenuSelect"
        />
    </div>
</template>

<script>
    import DropdownMenu from "./DropdownMenu";
    import FGAParser from "../vectorfield/FGAParser";
    import VFR from "../vectorfield/VFR";
    import FileIO from "../util/FileIO";

    export default {
        name: "TopBar",
        components: {
            DropdownMenu
        },

        methods: {
            async onFileMenuSelect(item, index) {
                if (index === 4) {
                    let data = await FileIO.runFileUpload();
                    VFR.vectorfield = FGAParser.readString(data);
                    VFR.createArrows();
                    console.log("Done loading fga!");
                }
            }
        }
    }
</script>

<style scoped>
    #top-bar {
        overflow: hidden;
        background-color: #4e4e4e;
        display: flex;
    }
</style>