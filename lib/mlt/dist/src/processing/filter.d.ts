import FeatureTable from "../vector/featureTable";
import { SelectionVector } from "../vector/filter/selectionVector";
import { ExpressionSpecification } from "@maplibre/maplibre-gl-style-spec";
export default function filter(featureTable: FeatureTable, expression: ExpressionSpecification): SelectionVector;
