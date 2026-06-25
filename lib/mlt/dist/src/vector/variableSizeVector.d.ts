import BitVector from "./flat/bitVector";
import Vector from "./vector";
export declare abstract class VariableSizeVector<T extends ArrayBuffer, K> extends Vector<T, K> {
    protected offsetBuffer: Int32Array;
    protected constructor(name: string, offsetBuffer: Int32Array, dataBuffer: T, sizeOrNullabilityBuffer: number | BitVector);
}
