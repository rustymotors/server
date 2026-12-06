import { Socket as SocketUDP } from 'node:dgram';
import EventEmitter from 'node:events';
import { Socket as SocketTCP } from 'node:net';
import type { IClientConnection } from './types.js';
import type { Cipheriv, Decipheriv } from 'crypto';
export declare class ClientConnection extends EventEmitter implements IClientConnection {
    personaName: string;
    personaId: number;
    ip: string;
    port: number;
    protocol: 'TCP' | 'UDP';
    socket: SocketTCP | SocketUDP;
    encryptionSetup: false;
    encryption: ({
        cmdEnc: Cipheriv;
        cmdDec: Decipheriv;
    } & {
        cmdEnc: Cipheriv;
        cmdDec: Decipheriv;
    }) | null;
    constructor(socket: SocketTCP | SocketUDP);
}
export declare function newConnection(socket: SocketTCP | SocketUDP): ClientConnection;
