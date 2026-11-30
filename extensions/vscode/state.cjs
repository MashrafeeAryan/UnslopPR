// Hold recent answers only in the active extension session.
const {randomUUID}=require("node:crypto");
class State{constructor(){this.byId=new Map();this.byRange=new Map();}
 key(doc,range){return JSON.stringify([doc.uri.toString(),doc.version,range.start.line,range.start.character,range.end.line,range.end.character]);}
 get(doc,range){const id=this.byRange.get(this.key(doc,range));return id?this.byId.get(id):undefined;}
 put(doc,range,answer){const key=this.key(doc,range),id=randomUUID();const prior=this.byRange.get(key);if(prior)this.byId.delete(prior);const entry={id,key,answer};this.byId.set(id,entry);this.byRange.set(key,id);while(this.byId.size>64){const oldest=this.byId.keys().next().value;const e=this.byId.get(oldest);this.byId.delete(oldest);this.byRange.delete(e.key);}return entry;}
 clear(){this.byId.clear();this.byRange.clear();}}
module.exports={State};
