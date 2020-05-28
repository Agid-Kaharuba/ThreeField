import Rete from "rete";

export class ComponentCategory {
    constructor(name) {
        this.name = name;
        this._components = {};
    }

    /**
     * @param {Rete.Component} component
     */
    register(component) {
        this._components[component.name] = component;
    }

    /**
     * @param {Rete.Component} component
     * @return {string|null}
     */
    validate(component) {
        return this.get(component.name) ? this.name : null;
    }

    /**
     * @param {string} name
     * @return {Rete.Component}
     */
    get(name) {
        return this._components[name];
    }

    /**
     * @return {Rete.Component[]}
     */
    getAll() {
        return Object.values(this._components);
    }
}