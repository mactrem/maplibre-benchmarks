import { StreamMetadata } from './streamMetadata';
import IntWrapper from "../../encodings/intWrapper";
export declare class StreamMetadataDecoder {
    static decode(tile: Uint8Array, offset: IntWrapper): StreamMetadata;
}
