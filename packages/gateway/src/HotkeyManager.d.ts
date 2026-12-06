import { type ServerLogger } from "rusty-motors-shared";
export declare class HotkeyManager {
    private rl;
    private GatewayServer;
    private readonly log;
    constructor(gatewayServer?: any, log?: ServerLogger);
    private setupHotkeys;
    private handleKeypress;
    private showHelp;
    private greetUser;
    private saveSessions;
    private exit;
}
