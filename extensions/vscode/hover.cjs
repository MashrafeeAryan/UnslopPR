// Avoid spending model allowance on accidental mouse movement.
const vscode=require("vscode");
const {settings}=require("./settings.cjs");
const {target,encodeRange}=require("./range.cjs");
const {markdown,actionLink}=require("./markdown.cjs");
function register(state){return vscode.languages.registerHoverProvider([{scheme:"file"},{scheme:"untitled"}],{provideHover(doc,pos){if(!settings().hover||!vscode.workspace.isTrusted)return;const range=target(doc,pos,vscode.window.activeTextEditor?.document===doc?vscode.window.activeTextEditor.selection:undefined);if(range.isEmpty)return;const hit=state.get(doc,range);return new vscode.Hover(hit?markdown(hit.answer,hit.id):actionLink({uri:doc.uri.toString(),version:doc.version,range:encodeRange(range)}),range);}});}
module.exports={register};
