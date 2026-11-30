// Stop reading large or malformed requests before invoking the assistant.
import { LIMITS } from "../core/limits.js";
import { UnslopError } from "../core/errors.js";
export async function readBody(req){
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers["content-type"]||""))throw new UnslopError("CONTENT_TYPE","Expected JSON.");
 let size=0;const chunks=[];
 for await(const chunk of req){size+=chunk.length;if(size>LIMITS.body)throw new UnslopError("TOO_LARGE","Request is too large.");chunks.push(chunk);}
 try{return JSON.parse(Buffer.concat(chunks).toString("utf8"));}catch{throw new UnslopError("BAD_JSON","Invalid JSON.");}
}
