import { GameProfile } from "../messageStructs/GameProfile.js";
export declare const gameProfiles: GameProfile[];
export declare function getGameProfilesForCustomerId(customerId: number): GameProfile[];
export declare function getCustomerId(profileId: number): number;
export declare function gameProfileExists(profileName: string): boolean;
export declare function deleteGameProfile(profileId: number): void;
export declare function createGameProfile(): GameProfile;
