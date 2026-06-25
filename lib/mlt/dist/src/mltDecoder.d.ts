import FeatureTable from "./vector/featureTable";
import { TileSetMetadata } from "./metadata/tileset/tilesetMetadata";
import GeometryScaling from "./encodings/geometryScaling";
export declare function decodeMetadata(buffer: Uint8Array): TileSetMetadata;
export declare function decodeTileAndMetadata(tile: Uint8Array, tilesetMetadata: Uint8Array): FeatureTable[];
/**
 *  Converts the specified tile from the MLT storage into the in-memory representation for efficient processing.
 *
 * @param [featureTableDecodingOptions] Can be used to partially decode a tile by specifying which FeatureTables
 *  and/or which property columns should be decoded. If not specified the full tile will be decoded.
 * @param [geometryScaling] Specifies how the vertices of the features should be scaled.
 * @param [idWithinMaxSafeInteger] Specifies if for performance reasons the id columns with Int64 data types are
 * limited to 53 bits so within the range of the max safe integer in js.
 */
export default function decodeTile(tile: Uint8Array, tileMetadata: TileSetMetadata, featureTableDecodingOptions?: Map<string, Set<string>>, geometryScaling?: GeometryScaling, idWithinMaxSafeInteger?: boolean): FeatureTable[];
