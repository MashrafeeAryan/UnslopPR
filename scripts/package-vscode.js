// Use the official VS Code packaging CLI on demand.
import {spawn} from "node:child_process";
import {mkdir} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {join} from "node:path";
const root=fileURLToPath(new URL("../",import.meta.url));
await mkdir(join(root,"dist"),{recursive:true});
const command=process.platform==="win32"?"npx.cmd":"npx";
const child=spawn(command,["--yes","@vscode/vsce","package","--allow-missing-repository","--out",join(root,"dist","unslop-pr.vsix")],{cwd:join(root,"extensions","vscode"),stdio:"inherit",shell:process.platform==="win32"});
child.on("error",error=>{console.error(error.message);process.exitCode=1;});
child.on("exit",code=>{process.exitCode=code??1;});
