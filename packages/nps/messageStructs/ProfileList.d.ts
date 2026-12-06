import type { ISerializable } from "rusty-motors-nps";
import type { GameProfile } from "./GameProfile.js";
import { NPSList } from "./NPSList.js";
export declare class ProfileList extends NPSList implements ISerializable {
    serialize(): Buffer;
    getByteSize(): number;
    maxProfiles: number;
    private profiles;
    getMaxProfiles(): number;
    addProfile(profile: GameProfile): void;
    toBytes(): Buffer;
    toString(): string;
    getSize(): number;
}
