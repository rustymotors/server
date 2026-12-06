/**
 * @class
 * @property {number} msgNo
 * @property {number} toFrom
 * @property {number} appId
 * @property {number} msgReply
 * @property {Buffer} result
 * @property {Buffer} data
 * @property {Buffer} data2
 */
import { BytableBuffer } from "@rustymotors/binary";
export declare class GenericReply extends BytableBuffer {
    msgNo: number;
    msgReply: number;
    result: Buffer;
    data2: Buffer;
    rawBuffer: Buffer;
    constructor();
    serialize(): Buffer<ArrayBufferLike>;
    asJSON(): {
        msgNo: number;
        msgReply: number;
        result: string;
        data: string;
        data2: string;
    };
    toString(): string;
}
export declare class GenericReplyMessage extends BytableBuffer {
    msgNo: number;
    toFrom: number;
    appId: number;
    msgReply: number;
    result: Buffer;
    data2: Buffer;
    rawBuffer: Buffer;
    /**
     * One of
     *
     * * MC_SUCCESS = 101 : Used with GenericReply structure to indicate that the request succeeded
     *
     * * MC_FAILED = 102  : Used with GenericReply structure to indicate that the request failed
     *
     * * MC_GENERIC_REPLY : Used with GenericReply structure for messages that return data
     */
    constructor();
    /**
     * Setter data
     * @param {Buffer} value
     */
    setData(value: Buffer): void;
    /**
     * Setter data2
     * @param {Buffer} value
     */
    setData2(value: Buffer): void;
    /**
     *
     * @param {Buffer} buffer
     * @return {GenericReplyMessage}
     */
    static deserialize(buffer: Buffer): GenericReplyMessage;
    /**
     * @override
     * @return {Buffer}
     */
    serialize(): Buffer;
    /**
     *
     * @param {Buffer} buffer
     */
    setResult(buffer: Buffer): void;
    /**
     * DumpPacket
     * @return {string}
     */
    dumpPacket(): string;
    /**
     * @return {string}
     */
    toString(): string;
}
