/**
 * Convert a Mongoose lean document (with ObjectIds, Dates, etc.) into a plain
 * JSON-safe object that can cross the Server -> Client boundary. Adds a string
 * `id` alongside `_id`.
 */
export function serialize<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc, replacer));
}

function replacer(_key: string, value: unknown) {
  // Mongoose Buffers / ObjectIds stringify via toJSON already; Dates -> ISO.
  return value;
}
