// Bind only to loopback and validate user-supplied settings.
export function config(env=process.env){
 const port=Number(env.UNSLOP_PORT||43127);
 if(!Number.isInteger(port)||port<1024||port>65535)throw new Error("Invalid UNSLOP_PORT");
 return {host:"127.0.0.1",port, executable:env.UNSLOP_CODEX||"codex",model:env.UNSLOP_MODEL||"",token:env.UNSLOP_TOKEN||""};
}
