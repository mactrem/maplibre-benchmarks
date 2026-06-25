import { VariableSizeVector } from "../variableSizeVector";
import BitVector from "./bitVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class StringFlatVector extends VariableSizeVector<Uint8Array, string> {
    private readonly textEncoder;
    constructor(name: string, offsetBuffer: Int32Array, dataBuffer: Uint8Array, nullabilityBuffer?: BitVector);
    protected getValueFromBuffer(index: number): string;
    filter(testValue: string): SelectionVector;
    match(testValues: string[]): SelectionVector;
    filterSelected(value: string, selectionVector: SelectionVector): void;
    matchSelected(values: string[], selectionVector: SelectionVector): void;
    filterNotEqual(testValue: string): SelectionVector;
    filterNotEqualSelected(value: string, selectionVector: SelectionVector): void;
    noneMatch(testValues: string[]): SelectionVector;
    noneMatchSelected(values: string[], selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: string): SelectionVector;
    greaterThanOrEqualToSelected(value: string, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: string): SelectionVector;
    smallerThanOrEqualToSelected(value: string, selectionVector: SelectionVector): void;
}
