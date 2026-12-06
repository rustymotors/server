import { GameMessage } from "rusty-motors-nps";
import type { GameSocketCallback } from "./index.js";
import type { UserStatus } from "rusty-motors-nps";
export declare function processGetProfileMaps(_connectionId: string, _userStatus: UserStatus, message: GameMessage, socketCallback: GameSocketCallback): Promise<void>;
