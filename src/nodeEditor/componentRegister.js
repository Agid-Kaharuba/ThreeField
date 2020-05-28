import {numberSocket, vector3Socket} from "./sockets";
import OutputComponent from "./components/OutputComponent";
import NumberComponent from "./components/NumberComponent";
import Vector3Component from "./components/Vector3Component";
import OperationComponent from "./components/OperationComponent";
import SingleOperationComponent from "./components/SingleOperationComponent";
import ConstantComponent from "./components/ConstantComponent";
import {Vector3} from "three";
import { mathOperations } from "./operations/mathOperations";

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
            new OperationComponent("Add", mathOperations.add),
            new OperationComponent("Subtract", mathOperations.subtract),
            new OperationComponent("Multiply", mathOperations.multiply),
            new SingleOperationComponent("Sin", mathOperations.sin),
            new SingleOperationComponent("Cos", mathOperations.cos),
            new ConstantComponent("PI", numberSocket, Math.PI),
        ];
    }
};

export default componentRegister;