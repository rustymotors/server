import { BytableBuffer } from "@rustymotors/binary";
/**
 * A message listing the player's owned vehicles
 * This is the body of a MessageNode
 */
export declare class OwnedVehiclesMessage extends BytableBuffer {
    _msgNo: number;
    _numberOfVehicles: number;
    _vehicleList: OwnedVehicle[];
    constructor();
    size(): number;
    /**
     * Add a lobby to the list
     * @param {GameUrl} lobby
     */
    addVehicle(vehicle: OwnedVehicle): void;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
export declare class OwnedVehicle extends BytableBuffer {
    _vehicleId: number;
    _brandedPartId: number;
    constructor();
    size(): number;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
