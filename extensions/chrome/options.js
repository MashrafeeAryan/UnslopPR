// Pair explicitly and validate connectivity without sending source code.
import {getSettings,saveSettings} from "./settings.js";
const $=id=>document.getElementById(id),status=$("status");
const initial=await getSettings();$("port").value=initial.port;$("token").value=initial.token;$("enabled").checked=initial.enabled;
$("settings").addEventListener("submit",async e=>{e.preventDefault();const port=Number($("port").value),token=$("token").value.trim();if(!/^[a-zA-Z0-9_-]{32,256}$/.test(token)){status.textContent="Invalid pairing token.";return;}await saveSettings({port,token,enabled:$("enabled").checked});status.textContent="Connecting…";try{const result=await chrome.runtime.sendMessage({type:"health"});status.textContent=result?.ok?"Connected. Select code on GitHub.":result?.error||"Could not connect.";}catch{status.textContent="Could not connect.";}});
$("disconnect").addEventListener("click",async()=>{await saveSettings({token:""});$("token").value="";status.textContent="Disconnected.";});
