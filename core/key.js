// Context changes invalidate cached explanations.
import { createHash } from "node:crypto";
import { PROMPT_VERSION } from "./prompt.js";
export const cacheKey = (context, provider="codex") => createHash("sha256").update(JSON.stringify([PROMPT_VERSION,provider,context])).digest("hex");
