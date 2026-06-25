import { FixedSizeVector } from "../fixedSizeVector";
import BitVector from "./bitVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class FloatFlatVector extends FixedSizeVector<Float32Array, number> {
    constructor(name: string, dataBuffer: Float32Array, sizeOrNullabilityBuffer: number | BitVector);
    protected getValueFromBuffer(index: number): number;
    filter(testValue: number): SelectionVector;
    match(testValues: number[]): SelectionVector;
    filterSelected(testValue: number, selectionVector: SelectionVector): void;
    matchSelected(testValues: number[], selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: number): SelectionVector;
    greaterThanOrEqualToSelected(testValue: number, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: number): SelectionVector;
    smallerThanOrEqualToSelected(testValue: number, selectionVector: SelectionVector): void;
    noneMatch(values: number[]): SelectionVector;
    noneMatchSelected(values: number[], selectionVector: SelectionVector): void;
    filterNotEqual(value: number): SelectionVector;
    filterNotEqualSelected(value: number, selectionVector: SelectionVector): void;
}
