import { type Serializable } from 'rusty-motors-shared';
export declare class OpenCommChannelRequest implements Serializable {
    private _connectionId;
    private _commId;
    private _protocol;
    private _riffName;
    private _password;
    private _channelData;
    private _key;
    private _flags;
    constructor();
    get sizeOf(): any;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    toString(): string;
}
