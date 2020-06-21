import { Engine, NodeEditor } from "rete";
import ConnectionPlugin from "rete-connection-plugin";
import VueRenderPlugin from "rete-vue-render-plugin";
import ContextMenuPlugin from "rete-context-menu-plugin";
import componentRegister from "./componentRegister";
import { Vector3 } from "three";
import VFR from "../vectorfield/VFR";

let shouldProcessVectorfield;
let isProcessingVectorfield;
let processLock;

const nodeEditor = {

    initialise() {
        const id = "threefield@0.1.0";
        const container = document.querySelector("#rete");
        this.editor = new NodeEditor(id, container);
        this.engine = new Engine(id);
        this.processSpeed = 2000;

        this.editor.use(ConnectionPlugin);
        this.editor.use(VueRenderPlugin);
        this.editor.use(ContextMenuPlugin, {
            searchBar: true,
            delay: 10,

            allocate(component) {
                if (componentRegister.isSingledOut(component)) return null;

                let category = componentRegister.getCategory(component);
                return category ? [category] : [];
            }
        });

        componentRegister.initialise();
        componentRegister.getAllComponents().forEach(c => {
            this.editor.register(c);
            this.engine.register(c);
        });

        this.editor.on("showcontextmenu", ({node}) => {
           return !node || !componentRegister.isSingledOut(this.editor.getComponent(node.name))
        });

        this.engine.on("error", ({message, data}) => {
            console.log("Rete engine error ", message, "with data", data);
        });

        this.editor.on("process connectioncreated connectionremoved", async () => {
            console.log("process editor!");
            await this.abortVectorfieldProcess();
            await this.processVectorField();
        });

        (async () => {
            let rect = container.getBoundingClientRect();

            // Create output node.
            this.mainOutputNode = await componentRegister.outputComponent.createNode();
            this.mainOutputNode.position = [rect.width / 2, rect.height / 2];
            this.editor.addNode(this.mainOutputNode);
        })();
    },

    async processVectorField(speed) {
        // Make sure that there is no more than 1 process happening at the same time.
        if (processLock) return;
        processLock = true;

        shouldProcessVectorfield = true;
        isProcessingVectorfield = true;
        let vectorfield = VFR.vectorfield.cloneProperties();
        let pos = new Vector3();
        let editorData = this.editor.toJSON();
        let i = 0;
        let finalSpeed = speed || this.processSpeed / ((vectorfield.totalResolution / 1000) ** 2);

        for (let x = 0; x < vectorfield.resolution.x; x++) for (let y = 0; y < vectorfield.resolution.y; y++) for (let z = 0; z < vectorfield.resolution.z; z++) {
            pos.set(x, y, z);

            if (!shouldProcessVectorfield) {
                await this.engine.abort();
                break;
            }

            componentRegister.injectPosition(pos);
            await this.engine.abort();
            await this.engine.process(editorData, this.mainOutputNode.id);
            let result = componentRegister.getResult();
            vectorfield.setAtPos(pos, result);

            // Make sure to add a delay after every vector set so it runs asynchronously and we don't freeze the screen,
            if (i++ >= finalSpeed) {
                i = 0;
                await new Promise(res => setTimeout(res, 40));
            }
        }

        if (shouldProcessVectorfield) {
            VFR.vectorfield = vectorfield;
            VFR.createArrows();
            shouldProcessVectorfield = false;
        }
        isProcessingVectorfield = false;
        processLock = false;
    },

    async abortVectorfieldProcess() {
        shouldProcessVectorfield = false;

        while (isProcessingVectorfield) {
            await new Promise(res => setTimeout(res));
        }
    },

    /**
     * Generate a new vectorfield with new values and new random values.
     * @return {Promise<void>}
     */
    async generateVectorfield() {
        componentRegister.generateConstants();
        await this.abortVectorfieldProcess();
        await this.processVectorField(2000);
    },

    /**
     * Update the vectorfield based on changes on the vectorfield.
     * @return {Promise<void>}
     */
    async updateVectorfield() {
        await this.abortVectorfieldProcess();
        await this.processVectorField();
    },

    /**
     * Load JSON data representing the node editor.
     * @param {Object} data
     * @return {Promise<void>}
     */
    async loadData(data) {
        await this.editor.fromJSON(data);
    },

    /**
     * Save the current node editor in a JSON string format.
     * @return {Object} Saved data
     */
    saveData() {
        return this.editor.toJSON();
    },
};

export default nodeEditor;