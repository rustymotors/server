import { BytableMessage, BytableStructure } from './BytableMessage.js';
/**
 * NPS_RiffInfo wire format — variable length.
 *
 * Serialized via NPS_Pack::pack format string "pllpssssbsslc".
 * 'p' fields write strlen+1 as the 4-byte BE prefix, then that many bytes.
 * 'b' channelData is always 256 bytes raw (no prefix).
 *
 *   p  riffName:           4-byte BE length (strlen+1) + string+null
 *   l  protocol:           4 bytes BE
 *   l  commId:             4 bytes BE
 *   p  password:           4-byte BE length (strlen+1) + string+null
 *   s  channelType:        2 bytes BE
 *   s  connectedUsers:     2 bytes BE
 *   s  openChannels:       2 bytes BE
 *   s  userIsConnected:    2 bytes BE
 *   b  channelData:        256 bytes raw (no prefix)
 *   s  numReadyPlayers:    2 bytes BE
 *   s  maxReadyPlayers:    2 bytes BE
 *   l  channelOwnerId:     4 bytes BE
 *   c  gameServerIsRunning: 1 byte
 */
export declare class NpsRiffInfo extends BytableStructure {
    private riffName_;
    private protocol_;
    private commId_;
    private password_;
    private channelType_;
    private connectedUsers_;
    private openChannels_;
    private userIsConnected_;
    private channelData_;
    private numReadyPlayers_;
    private maxReadyPlayers_;
    private channelOwnerId_;
    private gameServerIsRunning_;
    private packString;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
    set riffName(val: string);
    set protocol(val: number);
    set commId(val: number);
    set password(val: string);
    set channelType(val: number);
    set connectedUsers(val: number);
    set openChannels(val: number);
    set userIsConnected(val: boolean);
    set channelData(val: Buffer);
    set numReadyPlayers(val: number);
    set maxReadyPlayers(val: number);
    set channelOwnerId(val: number);
    set gameServerIsRunning(val: number);
}
/**
 * NPS_RIFF_LIST packet (opcode 0x0401).
 * Wire format: [NPS header 4B][structSize 4B][numRiffs 4B][NpsRiffInfo × N]
 */
export declare class NpsRiffListMessage extends BytableMessage {
    private riffs_;
    constructor();
    set id(val: number);
    get id(): number;
    addRiff(riff: NpsRiffInfo): void;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
}
