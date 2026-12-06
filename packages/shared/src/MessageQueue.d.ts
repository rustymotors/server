import type { messageQueueItem } from 'rusty-motors-shared';
export declare class MessageQueue {
    private _queue;
    private _processItemCb;
    private _tickInterval;
    private _isRunning;
    private _counter;
    constructor(_name: string, interval: number, callback: (messageQueueItem: messageQueueItem) => Promise<void>);
    private _run;
    put(item: messageQueueItem): void;
    exit(): void;
}
