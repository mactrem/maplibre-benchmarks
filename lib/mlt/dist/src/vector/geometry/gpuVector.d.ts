import { SelectionVector } from "../filter/selectionVector";
import { SINGLE_PART_GEOMETRY_TYPE } from "./geometryType";
import { Geometry } from "./geometryVector";
import TopologyVector from "./topologyVector";
export declare abstract class GpuVector implements Iterable<Geometry> {
    private readonly _triangleOffsets;
    private readonly _indexBuffer;
    private readonly _vertexBuffer;
    private readonly _topologyVector?;
    protected constructor(_triangleOffsets: Int32Array, _indexBuffer: Int32Array, _vertexBuffer: Int32Array, _topologyVector?: TopologyVector | null);
    abstract geometryType(index: number): number;
    abstract get numGeometries(): number;
    abstract filter(geometryType: SINGLE_PART_GEOMETRY_TYPE): SelectionVector;
    abstract filterSelected(geometryType: SINGLE_PART_GEOMETRY_TYPE, selectionVector: SelectionVector): any;
    abstract containsSingleGeometryType(): boolean;
    get triangleOffsets(): Int32Array;
    get indexBuffer(): Int32Array;
    get vertexBuffer(): Int32Array;
    get topologyVector(): TopologyVector | null;
    [Symbol.iterator](): Iterator<Geometry>;
}
