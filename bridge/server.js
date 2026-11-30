// Run the local bridge without an externally accessible listener.
import { createServer } from "node:http";
import { routes } from "./routes.js";
import { CodexProvider } from "./codex.js";
import { ExplanationService } from "../core/service.js";
export function startBridge(settings,token){
 const service=new ExplanationService(new CodexProvider(settings));
 const server=createServer(routes({service,token,port:settings.port}));
 server.requestTimeout=20000;server.headersTimeout=10000;
 return new Promise((resolve,reject)=>{server.once("error",reject);server.listen(settings.port,settings.host,()=>resolve(server));});
}
