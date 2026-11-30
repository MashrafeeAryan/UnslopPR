// Print only the pairing information needed by the extension.
import { config } from "./config.js";
import { newToken } from "./token.js";
import { startBridge } from "./server.js";
try{
 const settings=config(),token=settings.token||newToken();
 if(!/^[a-zA-Z0-9_-]{32,256}$/.test(token))throw new Error("UNSLOP_TOKEN must be at least 32 URL-safe characters.");
 const server=await startBridge(settings,token);
 console.log("Unslop bridge: http://127.0.0.1:"+settings.port);
 console.log("Pairing token: "+token);
 console.log("Keep this terminal open. Paste the token into Unslop settings only.");
 for(const signal of ["SIGINT","SIGTERM"])process.on(signal,()=>server.close(()=>process.exit(0)));
}catch(error){console.error("Unslop bridge could not start: "+error.message);process.exitCode=1;}
