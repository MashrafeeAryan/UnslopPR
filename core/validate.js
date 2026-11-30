// Validate model responses before displaying or caching them.
import { LIMITS } from "./limits.js";
import { UnslopError } from "./errors.js";
export function validateExplanation(value) {
 const bad = () => new UnslopError("BAD_OUTPUT","The assistant returned an invalid explanation. Try again.");
 const field=(v,max)=>{if(typeof v!=="string"||!v.trim())throw bad();return v.trim().slice(0,max);};
 if(!value || !Array.isArray(value.breakdown))throw bad();
 return {what:field(value.what,LIMITS.what), breakdown:value.breakdown.slice(0,LIMITS.parts).map(p=>({part:field(p?.part,80),meaning:field(p?.meaning,LIMITS.part)})), why:field(value.why,LIMITS.why), question:field(value.question,LIMITS.question), answer:field(value.answer,LIMITS.answer)};
}
