import { SelectionVector } from "./selectionVector";
import { FlatSelectionVector } from "./flatSelectionVector";
import BitVector from "../flat/bitVector";
export declare function createSelectionVector(size: number): FlatSelectionVector;
export declare function createNullableSelectionVector(size: number, nullabilityBuffer: BitVector): FlatSelectionVector;
export declare function updateSelectionVector(selectionVector: SelectionVector, nullabilityBuffer: BitVector): void;
export declare function updateNullableSelectionVector(selectionVector: SelectionVector, nullabilityBuffer: BitVector): void;
