import { type ServerLogger } from "rusty-motors-shared";
import type { TBrand } from "./models/Brand.js";
import type { TPart } from "./models/Part.js";
export type TVehicle = {
    vehicle_id: number;
    skin_id: number;
    flags: number;
    class: number;
    info_setting: number;
    damage_info: Buffer | null;
};
export type VehiclePartTreeType = {
    vehicleId: number;
    skinId: number;
    flags: number;
    class: number;
    infoSetting: number;
    damageInfo: Buffer | null;
    isStock: boolean;
    ownedLotId: number | null;
    ownerID: number | null;
    partId: number;
    parentPartId: null;
    brandedPartId: number;
    partTree: {
        level1: {
            partId: number;
            parts: TPart[];
        };
        level2: {
            partId: number;
            parts: TPart[];
        };
    };
};
export type PartTreeType = {
    ownedLotId: number | null;
    ownerID: number | null;
    partId: number;
    parentPartId: null;
    brandedPartId: number;
    rootRepairPrice: number;
    rootJunkPrice: number;
    rootWear: number;
    rootAttachmentPoint: number;
    rootDamage: number;
    partTree: {
        level1: {
            partId: number;
            parts: TPart[];
        };
        level2: {
            partId: number;
            parts: TPart[];
        };
    };
};
export declare function partTreeToJSON(partTree: PartTreeType): string;
export declare function vehiclePartTreeToJSON(vehiclePartTree: VehiclePartTreeType): string;
export declare function getBrand(brandName: string): Promise<TBrand | undefined>;
export declare function getVehiclePartTree(vehicleId: number): Promise<VehiclePartTreeType | undefined>;
export declare function setVehiclePartTree(vehicleId: number, vehiclePartTree: VehiclePartTreeType): Promise<void>;
export declare function saveVehicle(vehiclePartTree: VehiclePartTreeType): Promise<void>;
export declare function saveVehiclePartTree(vehiclePartTree: VehiclePartTreeType): Promise<void>;
export declare function buildVehiclePartTreeFromDB(vehicleId: number): Promise<VehiclePartTreeType>;
export declare function savePart(part: TPart): Promise<void>;
export declare function buildVehiclePartTree({ brandedPartId, skinId, ownedLotId, ownerID, isStock, log }: {
    brandedPartId: number;
    skinId: number;
    ownedLotId?: number;
    ownerID?: number;
    isStock: boolean;
    log?: ServerLogger;
}): Promise<VehiclePartTreeType>;
export declare function dbBuyNewPart(personiaId: number, brandedPartId: number, _dealerId: number, _shouldChargePlayer: boolean): Promise<number>;
export declare function buildAssemblyPartTreeFromDB(partId: number): Promise<PartTreeType>;
export declare function invalidateVehiclePartTree(vehicleId: number): void;
export declare function getVehicleRootId(partId: number): Promise<number | null>;
export declare function dbInstallPart(partId: number, parentPartId: number, attachmentPointId: number, ownerId: number): Promise<void>;
export declare function dbRepairPart(partId: number, ownerId: number): Promise<void>;
export declare function dbRepairVehicleParts(vehicleId: number, ownerId: number): Promise<void>;
export declare function dbRemovePart(partId: number, ownerId: number): Promise<void>;
export declare function dbDestroyPart(partId: number, ownerId: number): Promise<void>;
