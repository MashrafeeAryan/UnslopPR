// Use the documented CLI, not private ChatGPT endpoints.
export function codexArgs({schemaPath,outputPath,model}){
 const args=["--ask-for-approval","never","exec","--skip-git-repo-check","--sandbox","read-only","--ephemeral","--output-schema",schemaPath,"--output-last-message",outputPath];
 if(model)args.push("--model",model);
 return [...args,"-"];
}
