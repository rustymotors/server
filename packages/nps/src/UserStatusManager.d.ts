import { UserStatus } from "../messageStructs/UserStatus.js";
export declare class UserStatusManager {
    static newUserStatus(): UserStatus;
    static _instance: UserStatusManager;
    static getInstance(): UserStatusManager;
    private _userStatuses;
    addUserStatus(userStatus: UserStatus): void;
    removeUserStatus(customerId: number): void;
    getUserStatus(customerId: number): UserStatus | undefined;
    getUserStatuses(): UserStatus[];
    clearUserStatuses(): void;
    static addUserStatus(userStatus: UserStatus): void;
    static removeUserStatus(customerId: number): void;
    static getUserStatus(customerId: number): UserStatus | undefined;
    static getUserStatusBySessionId(sessionId: string): UserStatus | undefined;
    getUserStatuseByMachineIdAndIp(machineId: string, remoteIp: string): UserStatus | undefined;
    static getUserStatuses(): UserStatus[];
}
