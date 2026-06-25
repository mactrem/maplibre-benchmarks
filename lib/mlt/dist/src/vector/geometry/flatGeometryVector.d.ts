import { GeometryVector, MortonSettings, VertexBufferType } from "./geometryVector";
import TopologyVector from "../../vector/geometry/topologyVector";
import { SelectionVector } from "../filter/selectionVector";
import { SINGLE_PART_GEOMETRY_TYPE } from "./geometryType";
export declare class FlatGeometryVector extends GeometryVector {
    private readonly _geometryTypes;
    constructor(vertexBufferType: VertexBufferType, _geometryTypes: Int32Array, topologyVector: TopologyVector, vertexOffsets: Int32Array, vertexBuffer: Int32Array, mortonSettings?: MortonSettings);
    static createMortonEncoded(geometryTypes: Int32Array, topologyVector: TopologyVector, vertexOffsets: Int32Array, vertexBuffer: Int32Array, mortonInfo: MortonSettings): FlatGeometryVector;
    static create(geometryTypes: Int32Array, topologyVector: TopologyVector, vertexOffsets: Int32Array, vertexBuffer: Int32Array): FlatGeometryVector;
    geometryType(index: number): number;
    get numGeometries(): number;
    containsPolygonGeometry(): boolean;
    filter(geometryType: SINGLE_PART_GEOMETRY_TYPE): SelectionVector;
    filterSelected(predicateGeometryType: SINGLE_PART_GEOMETRY_TYPE, selectionVector: SelectionVector): void;
    containsSingleGeometryType(): boolean;
}
