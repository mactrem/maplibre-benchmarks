import { SequenceVector } from "./sequenceVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class LongSequenceVector extends SequenceVector<BigInt64Array, bigint> {
    constructor(name: string, baseValue: bigint, delta: bigint, size: number);
    filter(value: bigint): SelectionVector;
    match(values: bigint[]): SelectionVector;
    filterSelected(value: bigint, selectionVector: SelectionVector): SelectionVector;
    matchSelected(values: bigint[], selectionVector: SelectionVector): SelectionVector;
    protected getValueFromBuffer(index: number): bigint;
    filterNotEqual(value: bigint): SelectionVector;
    filterNotEqualSelected(value: bigint, selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: bigint): SelectionVector;
    greaterThanOrEqualToSelected(value: bigint, selectionVector: SelectionVector): void;
    noneMatch(values: bigint[]): SelectionVector;
    noneMatchSelected(values: bigint[], selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: bigint): SelectionVector;
    smallerThanOrEqualToSelected(value: bigint, selectionVector: SelectionVector): void;
}
