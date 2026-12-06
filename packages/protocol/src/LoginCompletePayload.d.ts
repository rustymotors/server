import { MCOTSServerListEntry } from "./MCOTSServerListEntry.js";
import { ServerMessagePayload } from "./ServerMessagePayload.js";
import { SqlTimeStamp } from "./SqlTimeStamp.js";
export declare class LoginCompletePayload extends ServerMessagePayload {
    serverTime: number;
    firstTime: boolean;
    paycheckWaiting: boolean;
    clubInvitesWaiting: boolean;
    tallyInProcess: boolean;
    secondsTilShutdown: number;
    shardGNP: number;
    shardCarsSold: number;
    shardAverageSalary: number;
    shardAverageCarsOwned: number;
    shardAveragePlayerLevel: number;
    serverList: MCOTSServerListEntry[];
    cookie: number;
    nextTallyDate: SqlTimeStamp;
    nextPaycheckDate: SqlTimeStamp;
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): LoginCompletePayload;
    toString(): string;
}
