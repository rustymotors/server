export declare function createNewCar(brandedPartId: number, skinId: number, newCarOwnerId: number): Promise<number>;
export type DBPart = {
    partId: number;
    parentPartId: number;
    brandedPartId: number;
    percentDamage: number;
    itemWear: number;
    attachmentPointId: number;
    ownerId: number;
    partName: string;
    repairCost: number;
    scrapValue: number;
};
export type PartEntry = {
    partId: number;
    parentPartId: number | null;
    brandedPartId: number;
    percentDamage: number;
    itemWear: number;
    attachmentPointId: number;
    ownerId: number;
    partName: string;
    repairCost: number;
    scrapValue: number;
};
export type VehicleRecord = {
    vehicleId: number;
    skinId: number;
    flags: number;
    class: number;
    infoSetting: number;
    damageInfo: number;
    ownerId: number;
    parts: PartEntry[];
};
export declare function getVehicleAndParts(vehicleId: number): Promise<VehicleRecord | null>;
export declare function getOwnedVehiclesForPerson(personId: number): Promise<{
    partId: number;
    parentPartId: number | null;
    brandedPartId: number;
    percentDamage: number;
    itemWear: number;
    attachmentPointId: number;
    ownerId: number;
    partName: string;
    repairCost: number;
    scrapValue: number;
}[]>;
