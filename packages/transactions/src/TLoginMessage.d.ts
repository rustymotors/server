import { MessageNode } from "rusty-motors-shared";
import { BytableBuffer } from "@rustymotors/binary";
export declare class ListEntry extends BytableBuffer {
    constructor();
}
export declare class LoginCompleteMessage extends BytableBuffer {
    _msgNo: number;
    _serverTime: number;
    _firstTime: boolean;
    _paycheckWaiting: boolean;
    _clubInvitesWaiting: boolean;
    tallyInProgress: boolean;
    _secondsUntilShutdown: number;
    _shardGNP: number;
    _shardCarsSold: number;
    _shardAverageSalaries: number;
    _shardAverageCarsOwned: number;
    _shardAverageLevel: number;
    constructor();
}
export declare class TLoginMessage extends MessageNode {
    _size: number;
    _msgNo: number;
    _customerId: number;
    _personaId: number;
    _lotOwnerId: number;
    _brandedPartId: number;
    _skinId: number;
    _personaName: string;
    _mcVersion: string;
    constructor();
    /**
     * @param {Buffer} buffer
     */
    deserialize(buffer: Buffer): this;
    serialize(): Buffer<ArrayBuffer>;
    asJSON(): {
        msgNo: number;
        customerId: number;
        personaId: number;
        lotOwnerId: number;
        brandedPartId: number;
        skinId: number;
        personaName: string;
        mcVersion: string;
    };
    toString(): string;
}
