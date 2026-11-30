// Render model text as plain text, with a trusted Unslop-only command link.
const vscode=require("vscode");
function markdown(answer,id){const m=new vscode.MarkdownString();m.isTrusted={enabledCommands:["unslop.answer"]};m.appendMarkdown("**Unslop**\n\n**What:** ");m.appendText(answer.what);
 if(answer.breakdown.length){m.appendMarkdown("\n\n**Breakdown**\n\n");for(const p of answer.breakdown){m.appendMarkdown("- ");m.appendText(p.part+" — "+p.meaning);m.appendMarkdown("\n");}}
 m.appendMarkdown("\n\n**Why:** ");m.appendText(answer.why);m.appendMarkdown("\n\n**Unslop question:** ");m.appendText(answer.question);
 m.appendMarkdown("\n\n[See answer](command:unslop.answer?"+encodeURIComponent(JSON.stringify([id]))+")");return m;}
function actionLink(payload){const m=new vscode.MarkdownString();m.isTrusted={enabledCommands:["unslop.explain"]};m.appendMarkdown("[Unslop: Explain this code](command:unslop.explain?"+encodeURIComponent(JSON.stringify([payload]))+")");return m;}
module.exports={markdown,actionLink};
