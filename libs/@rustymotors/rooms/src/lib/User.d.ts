import { UserData, UserInfo } from 'rusty-motors-shared';
export declare class User {
    personaId: number;
    userId: number;
    userName: string;
    userData: UserData;
    connectionId: string;
    isInLobby: boolean;
    lobbyId: number;
    constructor(personaId: number, userId?: number);
    setFromUserInfo(userInfo: UserInfo): void;
}
