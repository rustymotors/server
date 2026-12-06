import { GameMessage } from "../messageStructs/GameMessage.js";
import type { GameSocketCallback } from "./index.js";
import type { UserStatus } from "../messageStructs/UserStatus.js";
export declare function processCheckProfileName(_connectionId: string, _userStatus: UserStatus, message: GameMessage, socketCallback: GameSocketCallback): Promise<void>;
