// QuickPick is a native compact overlay; the answer is a separate action.
const vscode=require("vscode");
async function show(entry){const a=entry.answer;const items=[{label:"What",detail:a.what,kind:vscode.QuickPickItemKind.Default},...a.breakdown.map(p=>({label:p.part,detail:p.meaning})),{label:"Why",detail:a.why},{label:"Unslop question",detail:a.question},{label:"$(eye) See answer",reveal:true}];const chosen=await vscode.window.showQuickPick(items,{title:"Unslop",placeHolder:"Understand what you ship",ignoreFocusOut:false,matchOnDetail:true});if(chosen?.reveal)await reveal(entry);}
async function reveal(entry){await vscode.window.showQuickPick([{label:"Answer",detail:entry.answer.answer}],{title:"Unslop answer",placeHolder:entry.answer.question});}
module.exports={show,reveal};
