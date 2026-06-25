import { GeometryVector, MortonSettings, VertexBufferType } from "./geometryVector";
import TopologyVector from "../../vector/geometry/topologyVector";
import { SelectionVector } from "../filter/selectionVector";
import { SINGLE_PART_GEOMETRY_TYPE } from "./geometryType";
export declare class ConstGeometryVector extends GeometryVector {
    private readonly _numGeometries;
    private readonly _geometryType;
    constructor(_numGeometries: number, _geometryType: number, vertexBufferType: VertexBufferType, topologyVector: TopologyVector, vertexOffsets: Int32Array, vertexBuffer: Int32Array, mortonSettings?: MortonSettings);
    static createMortonEncoded(numGeometries: number, geometryType: number, topologyVector: TopologyVector, vertexOffsets: Int32Array, vertexBuffer: Int32Array, mortonInfo: MortonSettings): ConstGeometryVector;
    static create(numGeometries: number, geometryType: number, topologyVector: TopologyVector, vertexOffsets: Int32Array, vertexBuffer: Int32Array): ConstGeometryVector;
    geometryType(index: number): number;
    get numGeometries(): number;
    containsPolygonGeometry(): boolean;
    filter(geometryType: SINGLE_PART_GEOMETRY_TYPE): SelectionVector;
    filterSelected(geometryType: SINGLE_PART_GEOMETRY_TYPE, selectionVector: SelectionVector): void;
    containsSingleGeometryType(): boolean;
}
