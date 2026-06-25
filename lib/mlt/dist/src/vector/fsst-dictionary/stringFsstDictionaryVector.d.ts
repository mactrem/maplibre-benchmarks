import { VariableSizeVector } from "../variableSizeVector";
import BitVector from "../flat/bitVector";
import { SelectionVector } from "../filter/selectionVector";
export declare class StringFsstDictionaryVector extends VariableSizeVector<Uint8Array, string> {
    private readonly indexBuffer;
    private readonly symbolOffsetBuffer;
    private readonly symbolTableBuffer;
    private readonly textEncoder;
    private symbolLengthBuffer;
    private lengthBuffer;
    private decodedDictionary;
    constructor(name: string, indexBuffer: Int32Array, offsetBuffer: Int32Array, dictionaryBuffer: Uint8Array, symbolOffsetBuffer: Int32Array, symbolTableBuffer: Uint8Array, nullabilityBuffer: BitVector);
    filter(value: string): SelectionVector;
    match(values: string[]): SelectionVector;
    filterSelected(value: string, selectionVector: SelectionVector): void;
    matchSelected(values: string[], selectionVector: SelectionVector): void;
    protected getValueFromBuffer(index: number): string;
    private offsetToLengthBuffer;
    filterNotEqual(value: string): SelectionVector;
    filterNotEqualSelected(value: string, selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: string): SelectionVector;
    greaterThanOrEqualToSelected(value: string, selectionVector: SelectionVector): void;
    noneMatch(values: string[]): SelectionVector;
    noneMatchSelected(values: string[], selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: string): SelectionVector;
    smallerThanOrEqualToSelected(value: string, selectionVector: SelectionVector): void;
}
