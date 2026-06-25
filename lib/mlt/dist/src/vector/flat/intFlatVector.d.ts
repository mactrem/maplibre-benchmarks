import { FixedSizeVector } from "../fixedSizeVector";
import BitVector from "./bitVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class IntFlatVector extends FixedSizeVector<Int32Array, number> {
    constructor(name: string, dataBuffer: Int32Array, sizeOrNullabilityBuffer: number | BitVector);
    protected getValueFromBuffer(index: number): number;
    filter(value: number): SelectionVector;
    match(values: number[]): SelectionVector;
    filterSelected(testValue: number, selectionVector: SelectionVector): void;
    matchSelected(testValues: number[], selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: number): SelectionVector;
    greaterThanOrEqualToSelected(testValue: number, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: number): SelectionVector;
    smallerThanOrEqualToSelected(testValue: number, selectionVector: SelectionVector): void;
    filterNotEqual(value: number): SelectionVector;
    filterNotEqualSelected(testValue: number, selectionVector: SelectionVector): void;
    noneMatch(values: number[]): SelectionVector;
    noneMatchSelected(values: number[], selectionVector: SelectionVector): void;
}
