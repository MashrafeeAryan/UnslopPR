// Only contact the user's loopback bridge, never an arbitrary remote URL.
const {settings}=require("./settings.cjs");
const {token}=require("./pair.cjs");
async function request(context,path,body,signal){
 const secret=await token(context);if(!secret)throw new Error("Run Unslop: Pair Local Bridge first.");
 const timeout=AbortSignal.timeout(100000);const abort=signal?AbortSignal.any([signal,timeout]):timeout;
 let response;try{response=await fetch("http://127.0.0.1:"+settings().port+path,{method:body?"POST":"GET",headers:{Authorization:"Bearer "+secret,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,signal:abort});}catch{throw new Error("Cannot reach Unslop bridge, or request timed out. Start npm run bridge.");}
 const data=await response.json();if(!response.ok)throw new Error(data.error?.message||"Bridge request failed.");return data;
}
module.exports={request};
