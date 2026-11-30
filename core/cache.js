// Keep explanations in memory only; never persist private source by default.
export class ExplanationCache {
 constructor(max=128, ttl=15*60*1000){this.max=max;this.ttl=ttl;this.entries=new Map();}
 get(key){const e=this.entries.get(key);if(!e)return undefined;if(Date.now()-e.time>this.ttl){this.entries.delete(key);return undefined;}this.entries.delete(key);this.entries.set(key,e);return e.value;}
 set(key,value){this.entries.delete(key);this.entries.set(key,{time:Date.now(),value});while(this.entries.size>this.max)this.entries.delete(this.entries.keys().next().value);}
 clear(){this.entries.clear();}
}
