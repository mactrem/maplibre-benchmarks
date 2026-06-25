import { IntegerCODEC, SkippableIntegerCODEC } from "./codec";
export declare class VarInt implements IntegerCODEC, SkippableIntegerCODEC {
    static default(): VarInt;
    private toNum;
    private readVarintRemainder;
    private uncompress_single;
    uncompress(model: {
        input: Uint32Array;
    }): Uint32Array;
    headlessUncompress(model: {
        input: Uint32Array;
        inpos: number;
        inlength: number;
        output: Uint32Array;
        outpos: number;
        num: number;
    }): void;
}
