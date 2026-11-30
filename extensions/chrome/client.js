// Keep tokens in the service worker, away from GitHub page scripts.
import {getSettings} from "./settings.js";
export async function request(path,body){
 const s=await getSettings();if(!s.enabled&&path!=="/health")throw new Error("Unslop is disabled.");
 if(!s.token)throw new Error("Open Unslop settings and pair your local bridge.");
 let response;try{response=await fetch("http://127.0.0.1:"+s.port+path,{method:body?"POST":"GET",headers:{Authorization:"Bearer "+s.token,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(100000)});}catch{throw new Error("Cannot reach the local bridge. Start npm run bridge.");}
 const data=await response.json();if(!response.ok)throw new Error(data.error?.message||"Bridge request failed.");return data;
}
