import { SelectionVector } from "./selectionVector";
export declare class FlatSelectionVector implements SelectionVector {
    private _selectionVector;
    private _limit?;
    /**
     * @param _limit In write mode the limit of a Buffer is the limit of how much data you can write into the buffer.
     * In write mode the limit is equal to the capacity of the Buffer.
     */
    constructor(_selectionVector: number[], _limit?: number);
    getIndex(index: number): number;
    setIndex(index: number, value: number): void;
    setLimit(limit: number): void;
    selectionValues(): number[];
    get capacity(): number;
    get limit(): number;
}
