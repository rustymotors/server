import type { MCOTSMessage, Serializable } from './types.js';
export declare class MessageNodeBody implements Serializable {
    protected body_: Buffer;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get msgNumber(): number;
    set msgNumber(val: number);
    toString(): string;
}
export declare class MessageNode implements MCOTSMessage {
    protected connectionId_: string;
    protected msgLength_: number;
    protected signature_: string;
    protected sequence_: number;
    protected flags_: number;
    protected body_: MessageNodeBody;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get connectionId(): string;
    set connectionId(val: string);
    get length(): number;
    isSignatureValid(): boolean;
    get signature(): string;
    get sequence(): number;
    set sequence(val: number);
    isSequenceSet(): boolean;
    get flags(): number;
    isPayloadEncrypted(): boolean;
    isPayloadCompressed(): boolean;
    setPayloadEncryption(encrypted: boolean): void;
    setPayloadCompression(encrypted: boolean): void;
    getBody(): MessageNodeBody;
    setBody(body: MessageNodeBody): void;
    get msgNo(): number;
    set msgNo(val: number);
    toString(): string;
    /**
     * @deprecated
     *
     * see {@link signature} and {@link length}
     */
    get header(): {
        mcoSig: string;
        length: number;
    };
    /**
     * @deprecated
     *
     * see {@link sequence}
     */
    get seq(): number;
    /**
     * @deprecated
     *
     * see {@link getBody} and {@link setBody}
     */
    get data(): Buffer<ArrayBufferLike>;
    /**
     * @deprecated
     */
    getDataBuffer(): MessageNodeBody;
    /**
     * @deprecated
     */
    setDataBuffer(val: Buffer): void;
    /**
     * @deprecated
     */
    getByteSize(): number;
    /**
     * @deprecated
     */
    setSequence(val: number): void;
    /**
     * @deprecated
     */
    setLength(val: number): void;
    /**
     * @deprecated
     */
    setSignature(val: string): void;
    /**
     * @deprecated
     */
    getMessageId(): number;
    /**
     * @deprecated
     */
    setMessageId(val: number): void;
    /**
     * @deprecated
     */
    getLength(): number;
    /**
     * @deprecated
     */
    getSignature(): string;
    /**
     * @deprecated
     */
    getSequence(): number;
    /**
     * @deprecated
     */
    isValidSignature(): boolean;
    /**
     * @deprecated
     */
    ensureValidSignature(): void;
    /**
     * @deprecated
     */
    ensureNonZeroSequence(): void;
    /**
     * @deprecated
     */
    get messageId(): number;
    /**
     * @deprecated
     */
    get messageSource(): any;
    /**
     * @deprecated
     */
    get _data(): MessageNodeBody;
    /**
     * @deprecated
     */
    _assertEnoughData(): boolean;
    /**
     * @deprecated
     */
    _doDeserialize(_buffer?: Buffer): void;
    /**
     * @deprecated
     */
    _doSerialize(): void;
    /**
     * @deprecated
     */
    toHexString(): string;
    /**
     * @deprecated
     */
    get sequenceNumber(): number;
}
