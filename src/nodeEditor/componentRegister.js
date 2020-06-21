import { numberSocket, shapeSocket, vector3Socket } from "./sockets";
import OutputComponent from "./components/OutputComponent";
import NumberComponent from "./components/NumberComponent";
import Vector3Component from "./components/Vector3Component";
import OperationComponent from "./components/OperationComponent";
import SingleOperationComponent from "./components/SingleOperationComponent";
import ConstantComponent from "./components/ConstantComponent";
import { Vector3 } from "three";
import { MathOperations } from "./operations/mathOperations";
import SplitComponent from "./components/SplitComponent";
import { Vector3Operations } from "./operations/vector3Operations";
import Rete from "rete";
import { ComponentCategory } from "./componentCategory";
import VFR from "../vectorfield/VFR";
import ExplodeComponent from "./components/ExplodeComponent";
import RotateAroundComponent from "./components/RotateAroundComponent";
import VectorLerpComponent from "./components/VectorLerpComponent";
import RandomComponent from "./components/RandomComponent";
import SphereComponent from "./components/SphereComponent";
import ShaperComponent from "./components/ShaperComponent";
import CubeComponent from "./components/CubeComponent";
import CombinedShape from "./shapes/CombinedShape";

const componentRegister = {
    outputComponent: new OutputComponent(),
    positionComponent: new ConstantComponent("Position", new Vector3(), vector3Socket),
    single: new ComponentCategory("Single"),
    common: new ComponentCategory("Common"),
    vector: new ComponentCategory("Vector"),
    arithmetic: new ComponentCategory("Arithmetic"),
    input: new ComponentCategory("Input"),
    shape: new ComponentCategory("Shape"),

    injectPosition(pos) {
        this.positionComponent.constant = pos;
    },

    generateConstants() {
        this.randomConstant = Math.random();
    },

    getPosition() {
        return this.positionComponent.constant;
    },

    getResult() {
        return this.outputComponent.data.vector;
    },

    getAllComponents() {
        return [...this.single.getAll(),
            ...this.common.getAll(),
            ...this.vector.getAll(),
            ...this.arithmetic.getAll(),
            ...this.input.getAll(),
            ...this.shape.getAll()];
    },

    isSingledOut(component) {
        return Boolean(this.single.get(component.name));
    },

    initialise() {
        this.single.register(this.outputComponent);

        this.common.register(new NumberComponent());
        this.common.register(new Vector3Component());
        this.common.register(new ExplodeComponent());
        this.common.register(new RotateAroundComponent());
        this.common.register(new RandomComponent("Random"));
        this.common.register(new RandomComponent("Constant Random", { fixedValue: () => this.randomConstant }));

        this.vector.register(new SplitComponent());
        this.vector.register(new SingleOperationComponent("Normalize", Vector3Operations.normalize, { socket: vector3Socket }));
        this.vector.register(new SingleOperationComponent("Length", Vector3Operations.length, {
            inSocket: vector3Socket,
            outSocket: numberSocket
        }));
        this.vector.register(new VectorLerpComponent());

        this.arithmetic.register(new OperationComponent("Add", MathOperations.add));
        this.arithmetic.register(new OperationComponent("Subtract", MathOperations.subtract));
        this.arithmetic.register(new OperationComponent("Divide", MathOperations.divide));
        this.arithmetic.register(new OperationComponent("Multiply", MathOperations.multiply));
        this.arithmetic.register(new SingleOperationComponent("Sin", MathOperations.sin));
        this.arithmetic.register(new SingleOperationComponent("Cos", MathOperations.cos));
        this.arithmetic.register(new ConstantComponent("PI", Math.PI, numberSocket));
        this.arithmetic.register(new SingleOperationComponent("Negate", MathOperations.negate));
        this.arithmetic.register(new OperationComponent("Power", MathOperations.power, { socket: numberSocket }));
        this.arithmetic.register(new SingleOperationComponent("Square Root", MathOperations.sqrt, { socket: numberSocket }));

        this.input.register(new ConstantComponent("Center", () => VFR.vectorfield.centerRealPos.clone(), vector3Socket));
        this.input.register(this.positionComponent);

        this.shape.register(new ShaperComponent());
        this.shape.register(new SphereComponent());
        this.shape.register(new CubeComponent());
        this.shape.register(new OperationComponent("Union",
            (s1, s2) => new CombinedShape(s1, s2, CombinedShape.Types.union),
            { socket: shapeSocket }));
        this.shape.register(new OperationComponent("Intersect",
            (s1, s2) => new CombinedShape(s1, s2, CombinedShape.Types.intersect),
            { socket: shapeSocket }));
        this.shape.register(new OperationComponent("Difference",
            (s1, s2) => new CombinedShape(s1, s2, CombinedShape.Types.difference),
            { socket: shapeSocket }));
    },

    /**
     * @param {Rete.Component} component
     */
    getCategory(component) {
        return this.common.validate(component)
            || this.vector.validate(component)
            || this.arithmetic.validate(component)
            || this.input.validate(component)
            || this.shape.validate(component)
    }
};

export default componentRegister;