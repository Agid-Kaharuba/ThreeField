<template>
    <div class="dropdown">
        <label class="dropdown-label">{{label || "Menu"}}</label>

        <div class="dropdown-content">
            <div v-for="(item, index) in content" :key="index">
                <button v-if="item" @click="$emit('select-item', item, index)">{{item}}</button>
                <div v-if="index < content.length - 1">
                    <div v-if="item" class="line"/>
                    <div v-else class="thick-line"/>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name: "DropdownMenu",
        props: {
            label: String,
            content: Array,
        }
    }
</script>

<style scoped>
    .dropdown {
        padding: 8px 16px;
    }

    .dropdown-label {
        color: whitesmoke;
        font-size: 12pt;
    }

    .dropdown:hover, .dropdown-content button:hover {
        background-color: #ee5d00;
    }

    .dropdown-content {
        display: none;
        position: absolute;
        left: 0;
        top: calc(19px + 12pt);
        border: solid 1px #4e4e4e;
        border-radius: 4px;
        z-index: 1;
        background-color: #4e4e4e;
        box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
    }

    .dropdown:hover .dropdown-content {
        display: block;
    }

    .dropdown-content button {
        width: 100%;
        background-color: #4e4e4e;
        border: none;
        color: lightgray;
        padding: 6px 20px;
        text-align: start;
        font-size: 10pt;
    }

    .line {
        border-bottom: solid rgba(1, 1, 1, 0.2) 1px;
    }

    .thick-line {
        border-bottom: solid rgba(1, 1, 1, 0.4) 0.1rem;
    }
</style>