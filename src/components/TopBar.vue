<template>
    <div id="top-bar">
        <DropdownMenu label="File" :content="[
            'Save',
            'Load',
            null,
            'Save Vector Field',
            'Load Vector Field',]"
        />
    </div>
</template>

<script>
    import DropdownMenu from "./DropdownMenu";

    export default {
        name: "TopBar",
        components: {
            DropdownMenu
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