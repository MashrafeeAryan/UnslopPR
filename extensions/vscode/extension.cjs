// Wire the extension to its local bridge and native VS Code UI.
const vscode=require("vscode");
const {State}=require("./state.cjs");
const {register}=require("./hover.cjs");
const {explain}=require("./explain.cjs");
const {pair,disconnect}=require("./pair.cjs");
const {request}=require("./client.cjs");
const {reveal}=require("./panel.cjs");
function activate(context){const state=new State();const safe=fn=>async(...args)=>{try{await fn(...args);}catch(e){vscode.window.showErrorMessage("Unslop: "+e.message);}};
 context.subscriptions.push(register(state),vscode.commands.registerCommand("unslop.explain",safe(p=>explain(context,state,p))),vscode.commands.registerCommand("unslop.pair",safe(async()=>{if(await pair(context)){await request(context,"/health");vscode.window.showInformationMessage("Unslop paired.");}})),vscode.commands.registerCommand("unslop.answer",safe(id=>{const entry=state.byId.get(id);if(entry)return reveal(entry);throw new Error("Explanation expired. Select code again.");})),vscode.commands.registerCommand("unslop.disconnect",safe(async()=>{await disconnect(context);state.clear();vscode.window.showInformationMessage("Unslop disconnected.");})),{dispose:()=>state.clear()});}
module.exports={activate,deactivate(){}};
