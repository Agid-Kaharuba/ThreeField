<template>
    <div id="top-bar" class="tool-panel">
        <DropdownMenu label="File" :content="[
            'Save',
            'Load',
            null,
            'Import FGA',
            'Export FGA',
            'Import VF',
            'Export VF',]"
          @select-item="onFileMenuSelect"
        />
    </div>
</template>

<script>
    import DropdownMenu from "./DropdownMenu";
    import FGAParser from "../vectorfield/FGAParser";
    import VFR from "../vectorfield/VFR";
    import FileIO from "../util/FileIO";
    import VFParser from "../vectorfield/VFParser";
    import nodeEditor from "../nodeEditor";

    export default {
        name: "TopBar",
        components: {
            DropdownMenu
        },

        methods: {
            async onFileMenuSelect(item, index) {
                if (index === 0) {
                    let data = nodeEditor.saveData();
                    let blob = new Blob([JSON.stringify(data)], { type: "application/json" });
                    FileIO.runFileDownload(blob, "editor.json");
                }

                if (index === 1) {
                    let textData = await FileIO.runTextFileUpload();
                    let data = JSON.parse(textData);
                    await nodeEditor.loadData(data);
                }

                if (index === 3) {
                    let data = await FileIO.runTextFileUpload();
                    VFR.vectorfield = FGAParser.readString(data);
                    VFR.createArrows();
                }

                if (index === 4) {
                    let blob = FGAParser.writeBlob(VFR.vectorfield);
                    FileIO.runFileDownload(blob, "vectorfield.fga");
                }

                if (index === 6) {
                    let blob = VFParser.writeBlob(VFR.vectorfield);
                    FileIO.runFileDownload(blob, "vectorfield.vf");
                }

                if (index === 5) {
                    let blob = await FileIO.runFileUpload();
                    VFR.vectorfield = await VFParser.readBlob(blob);
                    VFR.createArrows();
                }
            }
        }
    }
</script>

<style scoped>
    #top-bar {
        overflow: hidden;
        display: flex;
    }
</style>