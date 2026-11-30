// Provide a quick disable switch and a link to pairing settings.
import {getSettings,saveSettings} from "./settings.js";
const enabled=document.getElementById("enabled"),status=document.getElementById("status");
const initial=await getSettings();enabled.checked=initial.enabled;status.textContent=initial.token?"Paired locally":"Not paired yet";
enabled.addEventListener("change",()=>saveSettings({enabled:enabled.checked}));
document.getElementById("settings").addEventListener("click",()=>chrome.runtime.openOptionsPage());
