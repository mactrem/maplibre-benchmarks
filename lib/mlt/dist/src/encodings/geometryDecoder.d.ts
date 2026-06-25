import { GeometryVector } from "../vector/geometry/geometryVector";
import IntWrapper from "./intWrapper";
import { GpuVector } from "../vector/geometry/gpuVector";
import GeometryScaling from "./geometryScaling";
export declare function decodeGeometryColumn(tile: Uint8Array, numStreams: number, offset: IntWrapper, numFeatures: number, scalingData?: GeometryScaling): GeometryVector | GpuVector;
