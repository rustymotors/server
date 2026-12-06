import { type ServerLogger, type UserRecordMini, type IAuthStore } from "rusty-motors-shared";
/**
 * Auth store implementation - manages authentication and local session cache
 * Uses SQLite for local session cache and PostgreSQL for login credentials
 */
export declare class AuthStore implements IAuthStore {
    private database;
    private pgPool;
    private logger;
    private postgresUrl;
    private _isDatabaseConnected;
    constructor(sqlitePath: string, postgresUrl?: string, logger?: ServerLogger);
    get isDatabaseConnected(): boolean;
    private initializeSchema;
    private ensurePostgresPool;
    private generatePasswordHash;
    registerNewUser(username: string, password: string, customerId: number): void;
    findUser(username: string, password: string): Promise<{
        customerId: number;
        userName: string;
        loginLevel: number;
    }>;
    updateSession(customerId: number, contextId: string, profileId: number): void;
    findCustomerByContext(contextId: string): UserRecordMini | undefined;
}
