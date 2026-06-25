import { FixedSizeVector } from "../fixedSizeVector";
import BitVector from "./bitVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class LongFlatVector extends FixedSizeVector<BigInt64Array, bigint> {
    constructor(name: string, dataBuffer: BigInt64Array, sizeOrNullabilityBuffer: number | BitVector);
    protected getValueFromBuffer(index: number): bigint;
    filter(value: bigint): SelectionVector;
    match(values: bigint[]): SelectionVector;
    filterSelected(testValue: bigint, selectionVector: SelectionVector): void;
    matchSelected(testValues: bigint[], selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: bigint): SelectionVector;
    greaterThanOrEqualToSelected(testValue: bigint, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: bigint): SelectionVector;
    smallerThanOrEqualToSelected(testValue: bigint, selectionVector: SelectionVector): void;
    filterNotEqual(value: bigint): SelectionVector;
    filterNotEqualSelected(testValue: bigint, selectionVector: SelectionVector): void;
    noneMatch(values: bigint[]): SelectionVector;
    noneMatchSelected(values: bigint[], selectionVector: SelectionVector): void;
}
