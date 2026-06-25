import BitVector from "../flat/bitVector";
import { SelectionVector } from "../filter/selectionVector";
import Vector from "../vector";
export declare class LongConstVector extends Vector<BigInt64Array, bigint> {
    constructor(name: string, value: bigint, sizeOrNullabilityBuffer: number | BitVector);
    filter(value: bigint): SelectionVector;
    match(values: bigint[]): SelectionVector;
    filterSelected(value: bigint, selectionVector: SelectionVector): void;
    matchSelected(values: bigint[], selectionVector: SelectionVector): void;
    protected getValueFromBuffer(index: number): bigint;
    greaterThanOrEqualTo(value: bigint): SelectionVector;
    greaterThanOrEqualToSelected(value: bigint, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: bigint): SelectionVector;
    smallerThanOrEqualToSelected(value: bigint, selectionVector: SelectionVector): void;
    filterNotEqual(value: bigint): SelectionVector;
    filterNotEqualSelected(value: bigint, selectionVector: SelectionVector): void;
    noneMatch(values: bigint[]): SelectionVector;
    noneMatchSelected(values: bigint[], selectionVector: SelectionVector): void;
}
