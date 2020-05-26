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

    export default {
        name: "TopBar",
        components: {
            DropdownMenu
        },

        methods: {
            onFileMenuSelect(item, index) {

                if (item === "Load Vector Field") {
                    let input = document.createElement("input");
                    input.type = "file";
                    input.onchange = (event) => {
                        let reader = new FileReader();

                        reader.onloadend = (event) => {
                            console.log("finished loading!", JSON.stringify(event.target.result));
                        };

                        reader.readAsText(event.target.files[0]);
                    };
                    input.click();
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