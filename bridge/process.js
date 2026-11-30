// Stream prompt over stdin; cap output and terminate stalled subprocesses.
import { spawn } from "node:child_process";
import { UnslopError } from "../core/errors.js";
export function runProcess(command,args,{cwd,input="",timeout=90000}={}){
 return new Promise((resolve,reject)=>{
  const child=spawn(command,args,{cwd,stdio:["pipe","pipe","pipe"],windowsHide:true,shell:false});
  let out="",err="",size=0,done=false;
  const finish=(error,value)=>{if(done)return;done=true;clearTimeout(timer);error?reject(error):resolve(value);};
  const fail=(code,message)=>{child.kill();finish(new UnslopError(code,message));};
  const timer=setTimeout(()=>fail("TIMEOUT","The assistant took too long. Try a smaller selection."),timeout);
  child.on("error",()=>finish(new UnslopError("CODEX_MISSING","Install Codex CLI and run codex login.")));
  const collect=(target,chunk)=>{size+=chunk.length;if(size>1048576){fail("OUTPUT_LIMIT","Assistant output exceeded the limit.");return;}if(target==="out")out+=chunk.toString();else err+=chunk.toString();};
  child.stdout.on("data",c=>collect("out",c));child.stderr.on("data",c=>collect("err",c));
  child.stdin.on("error",()=>{});child.stdin.end(input);
  child.on("close",code=>{if(code===0)finish(null,{out,err});else finish(new UnslopError("CODEX_FAILED","Codex could not respond. Check codex login, model access and CLI version."));});
 });
}
