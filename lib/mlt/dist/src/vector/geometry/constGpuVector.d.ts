import { SelectionVector } from "../filter/selectionVector";
import { GpuVector } from "./gpuVector";
import { SINGLE_PART_GEOMETRY_TYPE } from "./geometryType";
import TopologyVector from "./topologyVector";
export declare class ConstGpuVector extends GpuVector {
    private readonly _numGeometries;
    private readonly _geometryType;
    constructor(_numGeometries: number, _geometryType: number, triangleOffsets: Int32Array, indexBuffer: Int32Array, vertexBuffer: Int32Array, topologyVector?: TopologyVector | null);
    static create(numGeometries: number, geometryType: number, triangleOffsets: Int32Array, indexBuffer: Int32Array, vertexBuffer: Int32Array, topologyVector?: TopologyVector | null): GpuVector;
    geometryType(index: number): number;
    get numGeometries(): number;
    filter(geometryType: SINGLE_PART_GEOMETRY_TYPE): SelectionVector;
    filterSelected(geometryType: SINGLE_PART_GEOMETRY_TYPE, selectionVector: SelectionVector): void;
    containsSingleGeometryType(): boolean;
}
