// The service worker is the sole client of the paired bridge.
import {request} from "./client.js";
import {isGitHub,isExtension} from "./sender.js";
import {getSettings,restrictStorage} from "./settings.js";
restrictStorage().catch(()=>{});
chrome.runtime.onInstalled.addListener(()=>{restrictStorage().catch(()=>{});});
chrome.runtime.onMessage.addListener((message,sender,respond)=>{
 if(!message||typeof message!=="object")return false;
 const github=isGitHub(sender),extension=isExtension(sender);
 if(message.type==="enabled"&&github){getSettings().then(s=>respond({ok:true,enabled:s.enabled}),()=>respond({ok:false}));return true;}
 if(!(github&&message.type==="explain")&&!(extension&&message.type==="health"))return false;
 if(message.type==="explain"&&(typeof message.context?.selection!=="string"||message.context.selection.length>4000))return false;
 request(message.type==="health"?"/health":"/explain",message.type==="explain"?message.context:undefined).then(data=>respond({ok:true,data}),error=>respond({ok:false,error:error.message}));return true;
});
