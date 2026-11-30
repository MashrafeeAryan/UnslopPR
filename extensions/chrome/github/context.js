// Collect visible lines only; never fetch private repository files implicitly.
import {CODE,FILE} from "./selectors.js";
import {pageInfo} from "./page.js";
function text(el){return (el.innerText||el.textContent||"").trimEnd();}
export function contextFor(target){const page=pageInfo();if(!page)return null;
 const file=target.start.closest(FILE),other=target.end.closest(FILE);if(file!==other)return null;
 const root=file||target.start.closest("table, [role=grid], [data-testid=code-viewer]")||target.start.parentElement;
 const nodes=Array.from(root.querySelectorAll(CODE)).filter(e=>!e.querySelector(CODE));let i=nodes.findIndex(e=>e===target.start||target.start.contains(e)||e.contains(target.start));if(i<0)i=0;
 const nearby=nodes.slice(Math.max(0,i-25),i+26).map(text).join("\n");
 const path=file?.getAttribute("data-path")||file?.getAttribute("data-file-path")||page.path||page.owner+"/"+page.repo+" PR #"+page.pr;
 const line=Number(target.start.getAttribute("data-line-number")||target.start.closest("[data-line-number]")?.getAttribute("data-line-number"));
 return {selection:target.text,context:nearby.slice(0,12000),path,language:path.split(".").pop()?.slice(0,80)||"",line:Number.isSafeInteger(line)&&line>0?line:null,diff:page.kind==="diff"?nearby.slice(0,12000):""};}
