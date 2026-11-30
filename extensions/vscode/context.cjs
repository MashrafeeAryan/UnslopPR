// Include a bounded surrounding excerpt and the relative filename.
const vscode=require("vscode");
const {settings}=require("./settings.cjs");
async function collect(document,range){const n=settings().contextLines;const first=Math.max(0,range.start.line-n),last=Math.min(document.lineCount-1,range.end.line+n);const selection=document.getText(range);if(!selection.trim()||selection.length>4000)throw new Error("Select between 1 and 4000 characters of code.");return {selection,context:document.getText(new vscode.Range(first,0,last,document.lineAt(last).text.length)).slice(0,12000),path:vscode.workspace.asRelativePath(document.uri),language:document.languageId,line:range.start.line+1};}
module.exports={collect};
