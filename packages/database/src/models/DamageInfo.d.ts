export declare class DamageInfo {
    private _versionNumber;
    private _compressed;
    private _datasizeCompressed;
    private _datasizeUncompressed;
    private _governumber;
    private _numberVertices;
    private _decalFlags;
    private _compressedData;
    compress(): void;
    uncompress(): void;
    serialize(): Buffer<ArrayBuffer>;
    size(): number;
}
