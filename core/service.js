// Deduplicate concurrent requests and cache validated answers.
import { normalizeContext } from "./context.js";
import { cacheKey } from "./key.js";
import { ExplanationCache } from "./cache.js";
import { makePrompt } from "./prompt.js";
import { validateExplanation } from "./validate.js";
export class ExplanationService {
 constructor(provider){this.provider=provider;this.cache=new ExplanationCache();this.pending=new Map();}
 async explain(input){const context=normalizeContext(input);const key=cacheKey(context,this.provider.id);const hit=this.cache.get(key);if(hit)return hit;
 if(this.pending.has(key))return this.pending.get(key);
 const work=Promise.resolve().then(()=>this.provider.explain(makePrompt(context))).then(validateExplanation).then(value=>{this.cache.set(key,value);return value;}).finally(()=>this.pending.delete(key));
 this.pending.set(key,work);return work;}
}
