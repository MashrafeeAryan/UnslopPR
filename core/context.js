// Accept only bounded text fields; never interpret source as instructions.
import { LIMITS } from "./limits.js";
import { UnslopError } from "./errors.js";
export function normalizeContext(input) {
  if (!input || typeof input !== "object" || typeof input.selection !== "string" || !input.selection.trim()) throw new UnslopError("NO_SELECTION", "Select some code first.");
  if (input.selection.length > LIMITS.selection) throw new UnslopError("TOO_LARGE", "Select a smaller piece of code.");
  const text = (v,n) => typeof v === "string" ? v.slice(0,n) : "";
  return { selection: input.selection, context: text(input.context,LIMITS.context), path: text(input.path,LIMITS.path), language: text(input.language,80), diff: text(input.diff,LIMITS.context), line: Number.isSafeInteger(input.line) && input.line > 0 ? input.line : null };
}
