/**
 * Interface representing a serializable object.
 */
export interface SerializableInterface {
	serialize(): Buffer;
	deserialize(data: Buffer): void;
	getByteSize(): number;
	toString(): string;
	toHexString(): string;
}

export interface SerializableServerMessage extends SerializableInterface {
	connectionId: string;

	messageId: number;
	sequence: number;
	messageSource: string;

	getDataBuffer(): Buffer;
	setDataBuffer(data: Buffer): void;
}

export class MessageSources {
	static CLIENT = "CLIENT";
	static LOGIN_SERVER = "LOGIN_SERVER";
	static PERSONA_SERVER = "PERSONA_SERVER";
	static CHAT_SERVER = "CHAT_SERVER";
	static GAME_SERVER = "GAME_SERVER";
	static TRANSACTION_SERVER = "TRANSACTION_SERVER";
}

export interface IServerMessage {
	/**
	 * The message content, excluding the header.
	 */
	get data(): Buffer;
	/**
	 * The message sequence number.
	 */
	get sequenceNumber(): number;
	/**
	 * Serialize the message to a buffer.
	 */
	serialize(): Buffer;
	/**
	 * Serialize the message to a hex string.
	 */
	toHexString(): string;
}
