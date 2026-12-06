import { BaseSerializable } from "./BaseSerializable.js";
export declare class UserInfo extends BaseSerializable {
    private profileId;
    private _profileName;
    private userData;
    constructor(id: number, name: string);
    serialize(): Buffer;
    getByteSize(): number;
    toString(): string;
    getProfileName(): string;
}
