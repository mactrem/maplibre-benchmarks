/**
 * This code is based on the work previously done by
 * Daniel Lemire, http://lemire.me/en/
 */
import ByteBuffer from 'bytebuffer';
import { IntegerCODEC, SkippableIntegerCODEC } from "./codec";
export declare class FastPFOR implements IntegerCODEC, SkippableIntegerCODEC {
    static readonly OVERHEAD_OF_EACH_EXCEPT = 8;
    static readonly DEFAULT_PAGE_SIZE = 65536;
    static readonly BLOCK_SIZE = 256;
    pageSize: number;
    dataTobePacked: Uint32Array[];
    byteContainer: ByteBuffer;
    dataPointers: Uint32Array;
    private constructor();
    static default(): FastPFOR;
    headlessUncompress(model: {
        input: Uint32Array;
        inpos: number;
        output: Uint32Array;
        outpos: number;
        num: number;
    }): void;
    decodePage(model: {
        input: Uint32Array;
        inpos: number;
        output: Uint32Array;
        outpos: number;
        num: number;
    }): void;
    uncompress(model: {
        input: Uint32Array;
        inpos: number;
        inlength: number;
        output: Uint32Array;
        outpos: number;
    }): void;
}
