import BitVector from "./bitVector";
import Vector from "../vector";
import { SelectionVector } from "../filter/selectionVector";
export declare class BooleanFlatVector extends Vector<Uint8Array, boolean> {
    private readonly dataVector;
    constructor(name: string, dataVector: BitVector, sizeOrNullabilityBuffer: number | BitVector);
    protected getValueFromBuffer(index: number): boolean;
    filter(value: boolean): SelectionVector;
    match(values: boolean[]): SelectionVector;
    filterSelected(value: boolean, selectionVector: SelectionVector): void;
    matchSelected(values: boolean[], selectionVector: SelectionVector): void;
    filterNotEqual(value: boolean): SelectionVector;
    filterNotEqualSelected(value: boolean, selectionVector: SelectionVector): void;
    greaterThanOrEqualTo(value: boolean): SelectionVector;
    greaterThanOrEqualToSelected(value: boolean, selectionVector: SelectionVector): void;
    noneMatch(values: boolean[]): SelectionVector;
    noneMatchSelected(values: boolean[], selectionVector: SelectionVector): void;
    smallerThanOrEqualTo(value: boolean): SelectionVector;
    smallerThanOrEqualToSelected(value: boolean, selectionVector: SelectionVector): void;
}
