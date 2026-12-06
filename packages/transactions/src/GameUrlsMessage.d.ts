import { BytableBuffer } from "@rustymotors/binary";
/**
 * A message listing the lobbies
 * This is the body of a MessageNode
 */
export declare class GameUrlsMessage extends BytableBuffer {
    _msgNo: number;
    _urlCount: number;
    _shouldExpectMoreMessages: boolean;
    _urlList: GameUrl[];
    constructor();
    size(): number;
    /**
     * Add a lobby to the list
     * @param {GameUrl} url
     */
    addURL(url: GameUrl): void;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
export declare class GameUrl extends BytableBuffer {
    _urlId: number;
    urlRef: string;
    constructor();
    size(): number;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
