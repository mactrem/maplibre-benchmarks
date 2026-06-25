import { SkippableIntegerCODEC } from "./codec";
export declare class SkippableComposition implements SkippableIntegerCODEC {
    F1: SkippableIntegerCODEC;
    F2: SkippableIntegerCODEC;
    constructor(f1: SkippableIntegerCODEC, f2: SkippableIntegerCODEC);
    headlessUncompress(model: {
        input: Uint32Array;
        inpos: number;
        inlength: number;
        output: Uint32Array;
        outpos: number;
        num: number;
    }): void;
}
export declare class FastPFORDecoder {
    codec: SkippableIntegerCODEC;
    constructor(codec: SkippableIntegerCODEC);
    static default(): FastPFORDecoder;
    uncompress(input: Uint32Array): Uint32Array;
}
