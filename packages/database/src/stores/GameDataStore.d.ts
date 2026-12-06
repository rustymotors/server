import type { IGameDataStore, Player, VehicleRecord, OwnedVehicle } from "rusty-motors-shared";
/**
 * PostgreSQL-backed game data store implementation
 * Manages persistent game data: vehicles, parts, players
 */
export declare class GameDataStore implements IGameDataStore {
    private pool;
    private sqlTag;
    private databaseUrl;
    constructor(databaseUrl: string);
    private initSQL;
    private ensureConnection;
    getPlayer(playerId: number): Promise<Player>;
    getOwnedVehiclesForPerson(personId: number): Promise<OwnedVehicle[]>;
    getVehicleAndParts(vehicleId: number): Promise<VehicleRecord | null>;
    createNewCar(brandedPartId: number, skinId: number, ownerId: number): Promise<number>;
    purchaseCar(playerId: number, dealerId: number, brandedPartId: number, skinId: number, tradeInCarId: number): Promise<number>;
}
