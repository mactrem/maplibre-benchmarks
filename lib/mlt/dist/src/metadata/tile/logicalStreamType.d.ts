import { DictionaryType } from './dictionaryType';
import { OffsetType } from './offsetType';
import { LengthType } from './lengthType';
export declare class LogicalStreamType {
    private readonly _dictionaryType?;
    private readonly _offsetType?;
    private readonly _lengthType?;
    constructor(_dictionaryType?: DictionaryType, _offsetType?: OffsetType, _lengthType?: LengthType);
    get dictionaryType(): DictionaryType | undefined;
    get offsetType(): OffsetType | undefined;
    get lengthType(): LengthType | undefined;
}
