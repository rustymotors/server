import type { DatabaseManager } from 'rusty-motors-shared';
import { Sequelize } from 'sequelize';
export declare function getDatabase(): Sequelize;
export declare const databaseManager: DatabaseManager;
export declare function getDatabaseManager(): DatabaseManager;
