import { StreamMetadata } from './streamMetadata';
import { PhysicalStreamType } from './physicalStreamType';
import { LogicalStreamType } from './logicalStreamType';
import { LogicalLevelTechnique } from './logicalLevelTechnique';
import { PhysicalLevelTechnique } from './physicalLevelTechnique';
import IntWrapper from "../../encodings/intWrapper";
export declare class MortonEncodedStreamMetadata extends StreamMetadata {
    private readonly num_bits;
    private readonly coordinate_shift;
    constructor(physicalStreamType: PhysicalStreamType, logicalStreamType: LogicalStreamType, logicalLevelTechnique1: LogicalLevelTechnique, logicalLevelTechnique2: LogicalLevelTechnique, physicalLevelTechnique: PhysicalLevelTechnique, numValues: number, byteLength: number, numBits: number, coordinateShift: number);
    static decode(tile: Uint8Array, offset: IntWrapper): MortonEncodedStreamMetadata;
    static decodePartial(streamMetadata: StreamMetadata, tile: Uint8Array, offset: IntWrapper): MortonEncodedStreamMetadata;
    numBits(): number;
    coordinateShift(): number;
}
