import type { ConnectionRecord, IRunningServerInfo, ISessionStore } from "rusty-motors-shared";
import type { UserInfo } from "rusty-motors-shared";
/**
 * In-memory session store implementation
 * Manages runtime connection sessions, user state, and game servers
 */
export declare class SessionStore implements ISessionStore {
    private sessions;
    private users;
    private connections;
    private gameServers;
    updateSessionKey(customerId: number, sessionKey: string, contextId: string, connectionId: string): Promise<void>;
    fetchSessionKeyByCustomerId(customerId: number): Promise<ConnectionRecord>;
    fetchSessionKeyByConnectionId(connectionId: string): Promise<ConnectionRecord>;
    updateUser(user: {
        userId: number;
        userInfo: UserInfo;
    }): Promise<void>;
    getUser(userId: number): Promise<UserInfo | undefined>;
    updateConnection(connectionId: string, userId: number): Promise<void>;
    findUserByConnectionId(connectionId: string): Promise<number | undefined>;
    updateGameServer(commId: number, gameServer: IRunningServerInfo): Promise<void>;
    getGameServers(): Promise<IRunningServerInfo[]>;
}
