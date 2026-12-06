import { type DatabasePool, createSqlTag } from "slonik";
export declare function getSlonik(): Promise<{
    slonik: DatabasePool;
    sql: ReturnType<typeof createSqlTag>;
}>;
export declare function getDatabase(): Promise<{
    slonik: DatabasePool;
    sql: import("slonik").SqlTag<Record<PropertyKey, import("@standard-schema/spec").StandardSchemaV1<unknown, unknown>>>;
}>;
