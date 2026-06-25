import { SequenceVector } from "./sequenceVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class IntSequenceVector extends SequenceVector<Int32Array, number> {
    constructor(name: string, baseValue: number, delta: number, size: number);
    filter(value: number): SelectionVector;
    match(values: number[]): SelectionVector;
    filterSelected(value: number, selectionVector: SelectionVector): SelectionVector;
    matchSelected(values: number[], selectionVector: SelectionVector): SelectionVector;
    protected getValueFromBuffer(index: number): number;
    filterNotEqual(value: number): SelectionVector;
    filterNotEqualSelected(value: number, selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: number): SelectionVector;
    greaterThanOrEqualToSelected(value: number, selectionVector: SelectionVector): void;
    noneMatch(values: number[]): SelectionVector;
    noneMatchSelected(values: number[], selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: number): SelectionVector;
    smallerThanOrEqualToSelected(value: number, selectionVector: SelectionVector): void;
}
