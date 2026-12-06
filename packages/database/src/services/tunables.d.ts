/**
 * Represents a class that holds tunable values for a game.
 * This class follows the Singleton design pattern.
 */
declare class Tunables {
    private static instance;
    private tunables;
    private constructor();
    static getInstance(): Tunables;
    private initializeTunables;
    getTunable(name: string): number;
    setTunable(name: string, value: number): void;
}
/**
 * Retrieves the tunables from the database.
 *
 * @returns The tunables object.
 */
export declare function getTunables(): Tunables;
export {};
