// The CLI owns login and subscription usage; Unslop handles only code context.
import { writeFile,readFile } from "node:fs/promises";
import { join } from "node:path";
import { schema } from "../core/schema.js";
import { UnslopError } from "../core/errors.js";
import { codexArgs } from "./codex-args.js";
import { runProcess } from "./process.js";
import { withWorkspace } from "./workspace.js";
export class CodexProvider {
 constructor({executable="codex",model=""}={}){this.executable=executable;this.model=model;this.id="codex:"+model;}
 async explain(prompt){return withWorkspace(async dir=>{
 const schemaPath=join(dir,"schema.json"),outputPath=join(dir,"answer.json");
 await writeFile(schemaPath,JSON.stringify(schema),{mode:0o600});
 await runProcess(this.executable,codexArgs({schemaPath,outputPath,model:this.model}),{cwd:dir,input:prompt});
 try{return JSON.parse(await readFile(outputPath,"utf8"));}catch{throw new UnslopError("BAD_OUTPUT","Codex did not return a valid answer.");}
 });}
}
