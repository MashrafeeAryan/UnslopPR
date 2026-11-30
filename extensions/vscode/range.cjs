// Use the exact selected range, falling back to a hovered word or line.
const vscode=require("vscode");
function target(document,position,selection){if(selection&&!selection.isEmpty&&selection.contains(position))return selection;return document.getWordRangeAtPosition(position)||document.lineAt(position.line).range;}
function lineTarget(editor){return editor.selection.isEmpty?editor.document.lineAt(editor.selection.active.line).range:editor.selection;}
function encodeRange(range){return [range.start.line,range.start.character,range.end.line,range.end.character];}
function decodeRange(a){if(!Array.isArray(a)||a.length!==4||a.some(n=>!Number.isSafeInteger(n)||n<0))throw new Error("Invalid code range.");return new vscode.Range(...a);}
module.exports={target,lineTarget,encodeRange,decodeRange};
