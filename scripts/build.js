// Copy the source extensions into distributable directories.
import {mkdir,cp,rm} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {join} from "node:path";
const root=fileURLToPath(new URL("../",import.meta.url));
await mkdir(join(root,"dist"),{recursive:true});
for(const name of ["chrome","vscode"]){const dest=join(root,"dist",name);await rm(dest,{recursive:true,force:true});await cp(join(root,"extensions",name),dest,{recursive:true});}
console.log("Extensions staged in dist/chrome and dist/vscode.");
