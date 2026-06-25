import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
/**
 * @generated from enum mlt.ColumnScope
 */
export declare enum ColumnScope {
    /**
     * 1:1 Mapping of property and feature -> id and geometry
     *
     * @generated from enum value: FEATURE = 0;
     */
    FEATURE = 0,
    /**
     * For M-Values -> 1:1 Mapping for property and vertex
     *
     * @generated from enum value: VERTEX = 1;
     */
    VERTEX = 1
}
/**
 * @generated from enum mlt.ScalarType
 */
export declare enum ScalarType {
    /**
     * @generated from enum value: BOOLEAN = 0;
     */
    BOOLEAN = 0,
    /**
     * @generated from enum value: INT_8 = 1;
     */
    INT_8 = 1,
    /**
     * @generated from enum value: UINT_8 = 2;
     */
    UINT_8 = 2,
    /**
     * @generated from enum value: INT_32 = 3;
     */
    INT_32 = 3,
    /**
     * @generated from enum value: UINT_32 = 4;
     */
    UINT_32 = 4,
    /**
     * @generated from enum value: INT_64 = 5;
     */
    INT_64 = 5,
    /**
     * @generated from enum value: UINT_64 = 6;
     */
    UINT_64 = 6,
    /**
     * @generated from enum value: FLOAT = 7;
     */
    FLOAT = 7,
    /**
     * @generated from enum value: DOUBLE = 8;
     */
    DOUBLE = 8,
    /**
     * @generated from enum value: STRING = 9;
     */
    STRING = 9
}
/**
 * @generated from enum mlt.ComplexType
 */
export declare enum ComplexType {
    /**
     * fixed size binary with 2 values of the same type either signed or unsigned Int8, Int32, Int64 as well as Float or Double
     *
     * @generated from enum value: VEC_2 = 0;
     */
    VEC_2 = 0,
    /**
     * fixed size binary with 2 values of the same type either signed or unsigned Int8, Int32, Int64 as well as Float or Double
     *
     * @generated from enum value: VEC_3 = 1;
     */
    VEC_3 = 1,
    /**
     * vec2<Int32> for the VertexBuffer stream with additional information (streams) about the topology
     *
     * @generated from enum value: GEOMETRY = 2;
     */
    GEOMETRY = 2,
    /**
     * vec3<Int32> for the VertexBuffer stream with additional information (streams) about the topology
     *
     * @generated from enum value: GEOMETRY_Z = 3;
     */
    GEOMETRY_Z = 3,
    /**
     * @generated from enum value: LIST = 4;
     */
    LIST = 4,
    /**
     * @generated from enum value: MAP = 5;
     */
    MAP = 5,
    /**
     * @generated from enum value: STRUCT = 6;
     */
    STRUCT = 6
}
/**
 * @generated from enum mlt.LogicalScalarType
 */
export declare enum LogicalScalarType {
    /**
     * physical type: Int64 -> number of milliseconds since Unix epoch
     *
     * @generated from enum value: TIMESTAMP = 0;
     */
    TIMESTAMP = 0,
    /**
     * physical type: Int32 -> number of days since Unix epoch
     *
     * @generated from enum value: DATE = 1;
     */
    DATE = 1,
    /**
     * physical type: String
     *
     * @generated from enum value: JSON = 2;
     */
    JSON = 2
}
/**
 * @generated from enum mlt.LogicalComplexType
 */
export declare enum LogicalComplexType {
    /**
     * physical type: list<UInt8>
     *
     * @generated from enum value: BINARY = 0;
     */
    BINARY = 0,
    /**
     * physical type: map<vec2<double, T>> -> special data structure which can be used for a efficient representation of linear referencing
     *
     * @generated from enum value: RANGE_MAP = 1;
     */
    RANGE_MAP = 1
}
/**
 * @generated from message mlt.TileSetMetadata
 */
export declare class TileSetMetadata extends Message<TileSetMetadata> {
    /**
     * @generated from field: int32 version = 1;
     */
    version: number;
    /**
     * @generated from field: repeated mlt.FeatureTableSchema featureTables = 2;
     */
    featureTables: FeatureTableSchema[];
    /**
     * @generated from field: optional string name = 3;
     */
    name?: string;
    /**
     * @generated from field: optional string description = 4;
     */
    description?: string;
    /**
     * @generated from field: optional string attribution = 5;
     */
    attribution?: string;
    /**
     * @generated from field: optional int32 minZoom = 6;
     */
    minZoom?: number;
    /**
     * @generated from field: optional int32 maxZoom = 7;
     */
    maxZoom?: number;
    /**
     * order left, bottom, right, top in WGS84
     *
     * @generated from field: repeated double bounds = 8;
     */
    bounds: number[];
    /**
     * order longitude, latitude in WGS84
     *
     * @generated from field: repeated double center = 9;
     */
    center: number[];
    constructor(data?: PartialMessage<TileSetMetadata>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.TileSetMetadata";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): TileSetMetadata;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): TileSetMetadata;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): TileSetMetadata;
    static equals(a: TileSetMetadata | PlainMessage<TileSetMetadata> | undefined, b: TileSetMetadata | PlainMessage<TileSetMetadata> | undefined): boolean;
}
/**
 * @generated from message mlt.FeatureTableSchema
 */
export declare class FeatureTableSchema extends Message<FeatureTableSchema> {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: repeated mlt.Column columns = 2;
     */
    columns: Column[];
    constructor(data?: PartialMessage<FeatureTableSchema>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.FeatureTableSchema";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): FeatureTableSchema;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): FeatureTableSchema;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): FeatureTableSchema;
    static equals(a: FeatureTableSchema | PlainMessage<FeatureTableSchema> | undefined, b: FeatureTableSchema | PlainMessage<FeatureTableSchema> | undefined): boolean;
}
/**
 * Column are top-level types in the schema
 *
 * @generated from message mlt.Column
 */
export declare class Column extends Message<Column> {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * specifies if the values are optional in the column and a present stream should be used
     *
     * @generated from field: bool nullable = 2;
     */
    nullable: boolean;
    /**
     * @generated from field: mlt.ColumnScope columnScope = 3;
     */
    columnScope: ColumnScope;
    /**
     * @generated from oneof mlt.Column.type
     */
    type: {
        /**
         * @generated from field: mlt.ScalarColumn scalarType = 4;
         */
        value: ScalarColumn;
        case: "scalarType";
    } | {
        /**
         * @generated from field: mlt.ComplexColumn complexType = 5;
         */
        value: ComplexColumn;
        case: "complexType";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<Column>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.Column";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): Column;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): Column;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): Column;
    static equals(a: Column | PlainMessage<Column> | undefined, b: Column | PlainMessage<Column> | undefined): boolean;
}
/**
 * @generated from message mlt.ScalarColumn
 */
export declare class ScalarColumn extends Message<ScalarColumn> {
    /**
     * @generated from oneof mlt.ScalarColumn.type
     */
    type: {
        /**
         * @generated from field: mlt.ScalarType physicalType = 4;
         */
        value: ScalarType;
        case: "physicalType";
    } | {
        /**
         * @generated from field: mlt.LogicalScalarType logicalType = 5;
         */
        value: LogicalScalarType;
        case: "logicalType";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<ScalarColumn>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.ScalarColumn";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ScalarColumn;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ScalarColumn;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ScalarColumn;
    static equals(a: ScalarColumn | PlainMessage<ScalarColumn> | undefined, b: ScalarColumn | PlainMessage<ScalarColumn> | undefined): boolean;
}
/**
 * The type tree is flattened in to a list via a pre-order traversal
 * Represents a column if it is a root (top-level) type or a child of a nested type
 *
 * @generated from message mlt.ComplexColumn
 */
export declare class ComplexColumn extends Message<ComplexColumn> {
    /**
     * @generated from oneof mlt.ComplexColumn.type
     */
    type: {
        /**
         * @generated from field: mlt.ComplexType physicalType = 4;
         */
        value: ComplexType;
        case: "physicalType";
    } | {
        /**
         * @generated from field: mlt.LogicalComplexType logicalType = 5;
         */
        value: LogicalComplexType;
        case: "logicalType";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * The complex type Geometry and the logical type BINARY have no children since there layout is implicit known.
     * RangeMap has only one child specifying the type of the value since the key is always a vec2<double>.
     *
     * @generated from field: repeated mlt.Field children = 6;
     */
    children: Field[];
    constructor(data?: PartialMessage<ComplexColumn>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.ComplexColumn";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ComplexColumn;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ComplexColumn;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ComplexColumn;
    static equals(a: ComplexColumn | PlainMessage<ComplexColumn> | undefined, b: ComplexColumn | PlainMessage<ComplexColumn> | undefined): boolean;
}
/**
 * Fields define nested or leaf types in the schema as part of a complex type definition
 *
 * @generated from message mlt.Field
 */
export declare class Field extends Message<Field> {
    /**
     * name and nullable are only needed in combination with a struct not for vec, list and map
     * Map -> has the order key type, value type
     *
     * @generated from field: optional string name = 1;
     */
    name?: string;
    /**
     * @generated from field: optional bool nullable = 2;
     */
    nullable?: boolean;
    /**
     * @generated from oneof mlt.Field.type
     */
    type: {
        /**
         * @generated from field: mlt.ScalarField scalarField = 3;
         */
        value: ScalarField;
        case: "scalarField";
    } | {
        /**
         * @generated from field: mlt.ComplexField complexField = 4;
         */
        value: ComplexField;
        case: "complexField";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<Field>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.Field";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): Field;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): Field;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): Field;
    static equals(a: Field | PlainMessage<Field> | undefined, b: Field | PlainMessage<Field> | undefined): boolean;
}
/**
 * @generated from message mlt.ScalarField
 */
export declare class ScalarField extends Message<ScalarField> {
    /**
     * @generated from oneof mlt.ScalarField.type
     */
    type: {
        /**
         * @generated from field: mlt.ScalarType physicalType = 1;
         */
        value: ScalarType;
        case: "physicalType";
    } | {
        /**
         * @generated from field: mlt.LogicalScalarType logicalType = 2;
         */
        value: LogicalScalarType;
        case: "logicalType";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<ScalarField>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.ScalarField";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ScalarField;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ScalarField;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ScalarField;
    static equals(a: ScalarField | PlainMessage<ScalarField> | undefined, b: ScalarField | PlainMessage<ScalarField> | undefined): boolean;
}
/**
 * @generated from message mlt.ComplexField
 */
export declare class ComplexField extends Message<ComplexField> {
    /**
     * @generated from oneof mlt.ComplexField.type
     */
    type: {
        /**
         * @generated from field: mlt.ComplexType physicalType = 1;
         */
        value: ComplexType;
        case: "physicalType";
    } | {
        /**
         * @generated from field: mlt.LogicalComplexType logicalType = 2;
         */
        value: LogicalComplexType;
        case: "logicalType";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * @generated from field: repeated mlt.Field children = 3;
     */
    children: Field[];
    constructor(data?: PartialMessage<ComplexField>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "mlt.ComplexField";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ComplexField;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ComplexField;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ComplexField;
    static equals(a: ComplexField | PlainMessage<ComplexField> | undefined, b: ComplexField | PlainMessage<ComplexField> | undefined): boolean;
}
