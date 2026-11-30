// Require a pairing token for every data-bearing route.
import { tokenMatches } from "./token.js";
import { allowedOrigin,corsHeaders } from "./origin.js";
import { send } from "./response.js";
import { readBody } from "./body.js";
import { publicError } from "../core/errors.js";
import { Gate } from "./gate.js";
export function routes({service,token,port}){
 const gate=new Gate();
 return async(req,res)=>{
  const origin=req.headers.origin,headers=corsHeaders(origin);
  if(req.headers.host!=="127.0.0.1:"+port||!allowedOrigin(origin))return send(res,403,{error:{message:"Origin not allowed."}});
  if(req.method==="OPTIONS"){res.writeHead(204,headers);return res.end();}
  if(!tokenMatches(req.headers.authorization,token))return send(res,401,{error:{message:"Pair Unslop with the local bridge."}},headers);
  if(req.method==="GET"&&req.url==="/health")return send(res,200,{ok:true},headers);
  if(req.method!=="POST"||req.url!=="/explain")return send(res,404,{error:{message:"Not found."}},headers);
  try{const body=await readBody(req);const answer=await gate.run(()=>service.explain(body));send(res,200,answer,headers);}
  catch(error){const safe=publicError(error);send(res,safe.code==="BUSY"?429:safe.code==="TIMEOUT"?504:400,{error:safe},headers);}
 };
}
