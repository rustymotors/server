export declare class PurchaseStockCarMessage {
    dealerId: number;
    brandedPardId: number;
    skinId: number;
    tradeInCarId: number;
    deserialize(data: Buffer): this;
    toString(): string;
}
