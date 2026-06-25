import IntWrapper from './intWrapper';
import { StreamMetadata } from '../metadata/tile/streamMetadata';
export declare function decodeFloatStream(data: Uint8Array, offset: IntWrapper, streamMetadata: StreamMetadata): Float32Array;
export declare function decodeDoubleStream(data: Uint8Array, offset: IntWrapper, streamMetadata: StreamMetadata): Float32Array;
