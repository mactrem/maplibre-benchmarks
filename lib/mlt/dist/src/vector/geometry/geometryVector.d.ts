import TopologyVector from "../../vector/geometry/topologyVector";
import { SelectionVector } from "../filter/selectionVector";
import Point from "./point";
import { SINGLE_PART_GEOMETRY_TYPE } from "./geometryType";
export type Geometry = Array<Array<Point>>;
export interface MortonSettings {
    numBits: number;
    coordinateShift: number;
}
export declare enum VertexBufferType {
    MORTON = 0,
    VEC_2 = 1,
    VEC_3 = 2
}
export declare abstract class GeometryVector implements Iterable<Geometry> {
    private readonly _vertexBufferType;
    private readonly _topologyVector;
    private readonly _vertexOffsets;
    private readonly _vertexBuffer;
    private readonly _mortonSettings?;
    protected constructor(_vertexBufferType: VertexBufferType, _topologyVector: TopologyVector, _vertexOffsets: Int32Array, _vertexBuffer: Int32Array, _mortonSettings?: MortonSettings);
    get vertexBufferType(): VertexBufferType;
    get topologyVector(): TopologyVector;
    get vertexOffsets(): Int32Array;
    get vertexBuffer(): Int32Array;
    [Symbol.iterator](): Iterator<Geometry>;
    getSimpleEncodedVertex(index: number): [number, number];
    getVertex(index: number): [number, number];
    getGeometries(): Geometry[];
    get mortonSettings(): MortonSettings | undefined;
    abstract containsPolygonGeometry(): boolean;
    abstract geometryType(index: number): number;
    abstract get numGeometries(): number;
    abstract filter(geometryType: SINGLE_PART_GEOMETRY_TYPE): SelectionVector;
    abstract filterSelected(geometryType: SINGLE_PART_GEOMETRY_TYPE, selectionVector: SelectionVector): any;
    abstract containsSingleGeometryType(): boolean;
}
