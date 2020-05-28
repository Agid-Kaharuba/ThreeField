import {numberSocket, vector3Socket} from "./sockets";
import OutputComponent from "./components/OutputComponent";
import NumberComponent from "./components/NumberComponent";
import Vector3Component from "./components/Vector3Component";
import OperationComponent from "./components/OperationComponent";
import SingleOperationComponent from "./components/SingleOperationComponent";
import ConstantComponent from "./components/ConstantComponent";
import {Vector3} from "three";
import { MathOperations } from "./operations/mathOperations";
import SplitComponent from "./components/SplitComponent";
import { Vector3Operations } from "./operations/vector3Operations";

const componentRegister = {
    outputComponent: new OutputComponent(),
    positionComponent: new ConstantComponent("Position", vector3Socket, new Vector3()),
    single: [],
    primary: [],

    injectPosition(pos) {
        this.positionComponent.constant = pos;
    },

    getResult() {
        return this.outputComponent.data.vector;
    },

    getAllComponents() {
        return [...this.single, ...this.primary];
    },

    isSingledOut(component) {
        return this.single.includes(component);
    },

    initialise() {
        this.single = [
            this.outputComponent,
        ];

        this.primary = [
            this.positionComponent,
            new NumberComponent(),
            new Vector3Component(),
            new SplitComponent(),
            new OperationComponent("Add", MathOperations.add),
            new OperationComponent("Subtract", MathOperations.subtract),
            new OperationComponent("Multiply", MathOperations.multiply),
            new SingleOperationComponent("Sin", MathOperations.sin),
            new SingleOperationComponent("Cos", MathOperations.cos),
            new SingleOperationComponent("Normalize", Vector3Operations.normalize, {socket: vector3Socket}),
            new SingleOperationComponent("Length", Vector3Operations.length, {inSocket: vector3Socket, outSocket: numberSocket}),
            new ConstantComponent("PI", numberSocket, Math.PI),
        ];
    }
};

export default componentRegister;