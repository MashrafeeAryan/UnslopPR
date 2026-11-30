// Store the pairing token using VS Code's SecretStorage.
const vscode=require("vscode");
const KEY="unslop.bridgeToken";
async function pair(context){const token=await vscode.window.showInputBox({title:"Pair Unslop",prompt:"Paste the token printed by npm run bridge",password:true,ignoreFocusOut:true,validateInput:v=>/^[a-zA-Z0-9_-]{32,256}$/.test(v)?"": "Enter a valid pairing token."});if(!token)return false;await context.secrets.store(KEY,token);return true;}
async function token(context){return context.secrets.get(KEY);}
async function disconnect(context){await context.secrets.delete(KEY);}
module.exports={pair,token,disconnect};
