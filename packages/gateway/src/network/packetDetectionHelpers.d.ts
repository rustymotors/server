export declare function detectPacketLength(buffer: Buffer): number;
export declare function detectPacketStartIndex(buffer: Buffer, packetStartBytes: string): number;
export declare function extractPacketBuffer(testBuffer1: Buffer<ArrayBuffer>): Buffer<ArrayBuffer>;
export declare function ensureEnoughRemainingBytes(remainingBytesBuffer: Buffer<ArrayBufferLike>, packetLength: number): boolean;
export declare function popPacketFromBuffer(dataBuffer: Buffer<ArrayBufferLike>): {
    packet: Buffer;
    remainingBuffer: any;
};
