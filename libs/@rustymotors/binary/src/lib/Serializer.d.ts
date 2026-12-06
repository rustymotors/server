import { Field } from "./types.js";
/**
 * Given a buffer, and a sequence of fields, deserialize the buffer into the fields
 * @param buffer The buffer to deserialize
 * @param fields The fields to deserialize into
 */
export declare function deserialize(buffer: Buffer, fields: Field[]): void;
/**
 * Serialize a set of fields into a buffer
 * @param fields The fields to serialize
 * @returns The serialized buffer
 */
export declare function serialize(fields: Field[]): Buffer;
/**
 * Get the size of a set of fields when serialized
 * @param fields The fields to get the size of
 * @returns The size of the fields when serialized
 */
export declare function serializeSize(fields: Field[]): number;
export declare function createEmptyField(): Field;
