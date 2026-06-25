import BitVector from "../flat/bitVector";
import { SelectionVector } from "../filter/selectionVector";
import Vector from "../vector";
export declare class IntConstVector extends Vector<Int32Array, number> {
    constructor(name: string, value: number, sizeOrNullabilityBuffer: number | BitVector);
    filter(value: number): SelectionVector;
    match(values: number[]): SelectionVector;
    filterSelected(value: number, selectionVector: SelectionVector): void;
    matchSelected(values: number[], selectionVector: SelectionVector): void;
    protected getValueFromBuffer(index: number): number;
    greaterThanOrEqualTo(testValue: number): SelectionVector;
    greaterThanOrEqualToSelected(value: number, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: number): SelectionVector;
    smallerThanOrEqualToSelected(value: number, selectionVector: SelectionVector): void;
    filterNotEqual(value: number): SelectionVector;
    filterNotEqualSelected(value: number, selectionVector: SelectionVector): void;
    noneMatch(values: number[]): SelectionVector;
    noneMatchSelected(values: number[], selectionVector: SelectionVector): void;
}
