/**
 * One entry in the legacy MCO parts catalog. The original wire format is the
 * raw tab-separated line the legacy client parses; the structured fields are
 * a convenience for server-side consumers.
 *
 *   brandedPartId<TAB>abstractPartTypeId<TAB>modelId<TAB>partGradeId<TAB>partType
 */
export interface PartCatalogRow {
    readonly brandedPartId: number;
    readonly abstractPartTypeId: number;
    readonly modelId: number;
    readonly partGradeId: number;
    readonly partTypeName: string;
    /**
     * The original tab-separated line, preserved verbatim (minus trailing
     * whitespace) so the HTTP catalog endpoint can echo bytes the legacy
     * client expects.
     */
    readonly rawLine: string;
}
/**
 * Read-only view of the parts catalog. Implementations decide where the rows
 * come from (TSV file, DB table, network fetch).
 *
 * The catalog is "read-mostly": the legacy client fetches it at login and at
 * a few points during gameplay. Implementations should cache aggressively.
 */
export interface PartsCatalog {
    /**
     * @param abstractPartTypeId  When provided, returns only rows whose
     *   abstractPartTypeId matches. When omitted, returns all rows in
     *   declaration order.
     */
    getRows(abstractPartTypeId?: number): Promise<readonly PartCatalogRow[]>;
}
/**
 * Default location of the seeded TSV when running from this package's source
 * tree. Resolves relative to the compiled module location so it works for
 * both `tsx`/dev and a built `tsc` output.
 *
 * Module lives at `packages/database/src/services/PartsCatalog.ts` (source)
 * or `packages/database/dist/services/PartsCatalog.js` (compiled). Either
 * way, two levels up from the module's directory is the package root, where
 * `seed/parts-catalog.tsv` lives.
 */
export declare function defaultPartsCatalogTsvPath(): string;
/**
 * TSV-backed catalog. Reads `seed/parts-catalog.tsv` (or any path passed to
 * the constructor) once on first access, then serves all subsequent reads
 * from an in-memory cache.
 *
 * This is the implementation we ship today. To swap in a DB-backed catalog
 * later, implement {@link PartsCatalog} against the `BrandedPart` /
 * `AbstractPartType` / `PartGrade` tables and have {@link createPartsCatalog}
 * select it via env var — no changes to handlers or the HTTP route required.
 */
export declare class TsvPartsCatalog implements PartsCatalog {
    private readonly tsvPath;
    private cache;
    constructor(tsvPath: string);
    getRows(abstractPartTypeId?: number): Promise<readonly PartCatalogRow[]>;
    /** Test/dev hook to force a re-read on next access. */
    invalidate(): void;
    private loadRows;
}
/**
 * Returns the configured {@link PartsCatalog} singleton.
 *
 * Source selection (in order of precedence):
 *   1. `MCO_PARTS_CATALOG_SOURCE` env var: `"tsv"` (default) | `"db"`.
 *   2. For the TSV source, `MCO_PARTS_CATALOG_TSV` overrides the file path.
 *
 * The DB-backed implementation is intentionally not yet wired — when ready,
 * add a `DbPartsCatalog` class implementing {@link PartsCatalog} (read from
 * the `BrandedPart` / `AbstractPartType` tables) and add a `case "db":`
 * branch here. Callers won't change.
 */
export declare function createPartsCatalog(): PartsCatalog;
/** Test-only: reset the singleton so a fresh source can be installed. */
export declare function _resetPartsCatalogForTests(): void;
