import { VariableSizeVector } from "../variableSizeVector";
import BitVector from "../flat/bitVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class StringDictionaryVector extends VariableSizeVector<Uint8Array, string> {
    private readonly indexBuffer;
    private readonly textEncoder;
    constructor(name: string, indexBuffer: Int32Array, offsetBuffer: Int32Array, dictionaryBuffer: Uint8Array, nullabilityBuffer?: BitVector);
    protected getValueFromBuffer(index: number): string;
    filter(testValue: string): SelectionVector;
    match(testValues: string[]): SelectionVector;
    filterSelected(testValue: string, selectionVector: SelectionVector): void;
    matchSelected(testValues: string[], selectionVector: SelectionVector): void;
    filterNotEqual(testValue: string): SelectionVector;
    filterNotEqualSelected(testValue: string, selectionVector: SelectionVector): void;
    noneMatch(testValues: string[]): SelectionVector;
    noneMatchSelected(testValues: string[], selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: string): SelectionVector;
    greaterThanOrEqualToSelected(value: string, selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: string): SelectionVector;
    smallerThanOrEqualToSelected(value: string, selectionVector: SelectionVector): void;
    private findDictionaryIndex;
}
