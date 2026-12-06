import type { MessageHandlerArgs, MessageHandlerResult } from "./types.js";
export declare function getVehicleById(vehicleId: number): Promise<{
    personId: number;
    vehicleId: number;
    brandedPartId: number;
    skinId: number;
}>;
export declare function _getOwnedVehicles({ connectionId, packet, log, }: MessageHandlerArgs): Promise<MessageHandlerResult>;
export declare function addVehicle(personId: number, vehicleId: number, brandedPartId: number, skinId: number): void;
