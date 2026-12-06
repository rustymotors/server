import type { GameMessage } from "../messageStructs/GameMessage.js";
import type { UserStatus } from "../messageStructs/UserStatus.js";
import type { GameSocketCallback } from "./index.js";
export declare function processCheckPlateText(_connectionId: string, _userStatus: UserStatus, message: GameMessage, socketCallback: GameSocketCallback): Promise<void>;
