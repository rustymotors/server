export declare function joinChannel(connectionId: string, commId: number): void;
export declare function leaveChannel(connectionId: string, commId: number): void;
export declare function leaveAllChannels(connectionId: string): number[];
export declare function getChannelMembers(commId: number): string[];
export declare function getConnectionChannels(connectionId: string): number[];
export declare function setConnectionUserId(connectionId: string, userId: number): void;
export declare function getConnectionIdByUserId(userId: number): string | undefined;
/** Clear all state — for use in tests only. */
export declare function _resetChannelMembership(): void;
