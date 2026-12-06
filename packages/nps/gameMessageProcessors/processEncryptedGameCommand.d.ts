import { GameMessage } from "../messageStructs/GameMessage.js";
import type { GameSocketCallback } from "./index.js";
import type { UserStatus } from "../messageStructs/UserStatus.js";
export declare function processEncryptedGameCommand(connectionId: string, userStatus: UserStatus, message: GameMessage, socketCallback: GameSocketCallback): Promise<void>;
