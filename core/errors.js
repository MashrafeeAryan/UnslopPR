// Errors with stable codes can safely cross the local bridge.
export class UnslopError extends Error {
  constructor(code, message) { super(message); this.name = "UnslopError"; this.code = code; }
}
export function publicError(error) {
  return error instanceof UnslopError ? { code: error.code, message: error.message } : { code: "INTERNAL", message: "Unslop could not complete the request." };
}
