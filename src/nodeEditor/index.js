import { Engine, NodeEditor } from "rete";
import ConnectionPlugin from "rete-connection-plugin";
import VueRenderPlugin from "rete-vue-render-plugin";
import ContextMenuPlugin from "rete-context-menu-plugin";
import componentRegister from "./componentRegister";
import { Vector3 } from "three";
import VFR from "../vectorfield/VFR";

const nodeEditor = {

    initialise() {
        const id = "threefield@0.1.0";
        const container = document.querySelector("#rete");
        this.editor = new NodeEditor(id, container);
        this.engine = new Engine(id);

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

        this.editor.on("process nodecreated noderemoved connectioncreated connectionremoved", async () => {
            await this.engine.abort();
            await this.engine.process(this.editor.toJSON());
        });

        this.engine.on("error", ({message, data}) => {
            console.log("Rete engine error ", message, "with data", data);
        });

        (async () => {
            let rect = container.getBoundingClientRect();

            // Create output node.
            this.mainOutputNode = await componentRegister.outputComponent.createNode();
            this.mainOutputNode.position = [rect.width / 2, rect.height / 2];
            this.editor.addNode(this.mainOutputNode);
        })();
    },

    async process(pos) {
        pos = pos || new Vector3(0, 0, 0);
        componentRegister.injectPosition(pos);
        await this.engine.abort();
        await this.engine.process(this.editor.toJSON());
        return componentRegister.getResult();
    },

    async processVectorField() {
        let vectorfield = VFR.vectorfield;
        componentRegister.generateConstants();

        for (let x = 0; x < vectorfield.resolution.x; x++) for (let y = 0; y < vectorfield.resolution.y; y++) for (let z = 0; z < vectorfield.resolution.z; z++) {
            let pos = new Vector3(x, y, z);
            let result = await this.process(pos.clone());
            vectorfield.setAtPos(pos, result);
        }
        VFR.createArrows();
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