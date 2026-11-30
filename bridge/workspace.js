// Never run Codex inside the repository being reviewed.
import { mkdtemp,rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
export async function withWorkspace(fn){
 const dir=await mkdtemp(join(tmpdir(),"unslop-"));
 try{return await fn(dir);}finally{await rm(dir,{recursive:true,force:true});}
}
