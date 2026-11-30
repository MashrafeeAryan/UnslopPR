// Ask the active language server for same-workspace definitions only.
const vscode=require("vscode");
async function definitions(document,position){
 try{const locations=await vscode.commands.executeCommand("vscode.executeDefinitionProvider",document.uri,position);const output=[];
 for(const loc of (locations||[]).slice(0,3)){const uri=loc.uri||loc.targetUri;const range=loc.range||loc.targetRange;if(!uri||!range||uri.scheme!=="file"||!vscode.workspace.getWorkspaceFolder(uri))continue;const doc=await vscode.workspace.openTextDocument(uri);const first=Math.max(0,range.start.line-2),last=Math.min(doc.lineCount-1,range.end.line+5);output.push(vscode.workspace.asRelativePath(uri)+":\n"+doc.getText(new vscode.Range(first,0,last,doc.lineAt(last).text.length)).slice(0,1500));}
 return output.join("\n");}catch{return "";}
}
module.exports={definitions};
