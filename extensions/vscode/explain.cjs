// Validate document identity and require explicit action before sending code.
const vscode=require("vscode");
const {decodeRange,lineTarget}=require("./range.cjs");
const {collect}=require("./context.cjs");
const {definitions}=require("./definitions.cjs");
const {request}=require("./client.cjs");
const {show}=require("./panel.cjs");
async function explain(context,state,payload){
 if(!vscode.workspace.isTrusted)throw new Error("Unslop requires a trusted workspace.");
 const editor=vscode.window.activeTextEditor;if(!editor)throw new Error("Open a code file first.");
 const doc=editor.document;let range=lineTarget(editor);
 if(payload&&typeof payload.uri==="string"){if(doc.uri.toString()!==payload.uri||doc.version!==payload.version)throw new Error("Code changed. Select it again.");range=doc.validateRange(decodeRange(payload.range));}
 const hit=state.get(doc,range);if(hit)return show(hit);
 const version=doc.version;
 const answer=await vscode.window.withProgress({location:vscode.ProgressLocation.Notification,title:"Unslop: understanding code",cancellable:true},async(_,cancel)=>{
 const controller=new AbortController();const sub=cancel.onCancellationRequested(()=>controller.abort());try{const data=await collect(doc,range);const defs=await definitions(doc,range.start);if(defs)data.context=(data.context+"\nDefinitions:\n"+defs).slice(0,12000);return await request(context,"/explain",data,controller.signal);}finally{sub.dispose();}});
 if(doc.version!==version)return;return show(state.put(doc,range,answer));
}
module.exports={explain};
