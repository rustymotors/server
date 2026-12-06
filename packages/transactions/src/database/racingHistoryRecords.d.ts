export declare enum RaceType {
    RACES_TESTDRIVE = 14,
    RACES_SIM_STREET = 16,
    RACES_SIM_PRO = 17,
    RACES_SIM_DRAG = 18,
    RACES_SIM_TIMETRIAL = 19,
    RACES_ARC_STUNT = 23,
    RACES_ARC_TIMETRIAL = 25,
    RACES_TRADEWINDOW = 26
}
export type RacingHistoryRecord = {
    raceType: RaceType;
    numberOfRacesEntered: number;
    numberOfRacesFinished: number;
    numberOfRacesWon: number;
    numberOfCarsWon: number;
    numberOfCarsLost: number;
    numberOfChampionshipsWon: number;
    cashWon: number;
};
/**
 * Retrieves the racing history records for a given customer.
 *
 * @param customerId - The unique identifier of the customer.
 * @returns The racing history records for the customer.
 */
export declare function getRacingHistoryRecords(customerId: number): RacingHistoryRecord[];
/**
 * Sets the racing history records for a given customer.
 *
 * @param customerId - The unique identifier of the customer.
 * @param records - An array of racing history records to be associated with the customer.
 */
export declare function setRacingHistoryRecords(customerId: number, records: RacingHistoryRecord[]): void;
