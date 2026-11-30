// Keep user preferences separate from source collection.
const vscode=require("vscode");
function settings(){const c=vscode.workspace.getConfiguration("unslop");const p=c.get("port",43127);return {port:Number.isInteger(p)&&p>=1024&&p<=65535?p:43127,hover:c.get("hover",true),contextLines:Math.max(0,Math.min(100,Math.floor(c.get("contextLines",30))))};}
module.exports={settings};
