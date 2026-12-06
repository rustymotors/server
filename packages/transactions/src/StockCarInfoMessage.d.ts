/**
 * Object for providing information on stock cars
 */
type StockCar = import("./StockCar.js").StockCar;
export declare class StockCarInfoMessage {
    msgNo: number;
    starterCash: number;
    dealerId: number;
    brand: number;
    noCars: number;
    moreToCome: boolean;
    StockCarList: StockCar[];
    constructor(starterCash: number, dealerId: number, brand: number);
    addStockCar(car: StockCar): void;
    serialize(): Buffer;
    toString(): string;
}
export {};
