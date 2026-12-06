import type { UserRecordMini } from "rusty-motors-shared";
export declare class DatabaseService {
    private static databaseInstance;
    private database;
    private logger;
    constructor(databasePath: string, logger?: import("@rustymotors/logging").ServerLogger);
    /**
     * Generates a hashed password using bcrypt
     * @param password - The plain text password to hash
     * @param saltRounds - Number of salt rounds for bcrypt (default: 10)
     * @returns The hashed password string
     */
    generatePasswordHash(password: string, saltRounds?: number): string;
    /**
         * Registers a new user in the database
         * @param username - Unique username for the new user
         * @param password - User's password (will be hashed)
         * @param customerId - Associated customer ID
         * @throws Error if registration fails for reasons other than duplicate username
         */
    registerNewUser(username: string, password: string, customerId: number): void;
    /**
     * Finds a user by username and password
     * @param database - The SQLite database instance
     * @param username - Username to search for
     * @param password - Password to verify
     * @returns UserRecordMini object containing user details
     * @throws Error if user is not found
     */
    findUser(username: string, password: string): Promise<{
        customerId: number;
        userName: string;
        loginLevel: number;
    }>;
    /**
     * Initializes the database schema by creating necessary tables and indexes
     * @param database - The SQLite database instance
     */
    initializeDatabase(databasePath: string): void;
    /**
     * Updates or creates a new session for a user
     * @param database - The SQLite database instance
     * @param customerId - Customer ID associated with the session
     * @param contextId - Unique context ID for the session
     * @param userId - ID of the user owning the session
     */
    updateSession(customerId: number, contextId: string, profileId: number): void;
    private findSessionByContext;
    get isDatabaseConnected(): boolean;
    findCustomerByContext(contextId: string): UserRecordMini | undefined;
}
export declare const getDatabaseService: () => DatabaseService;
export declare const findCustomerByContext: (contextId: string) => UserRecordMini;
export declare const findUser: (username: string, password: string) => Promise<{
    customerId: number;
    userName: string;
    loginLevel: number;
}>;
