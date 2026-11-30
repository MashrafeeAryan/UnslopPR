// Reveal the answer only when the reader explicitly asks.
import {el,button,section} from "./dom.js";
export function render(panel,answer){
 section(panel,"What",answer.what);
 if(Array.isArray(answer.breakdown)&&answer.breakdown.length){panel.append(el("strong","Breakdown"));const list=el("ul");for(const part of answer.breakdown){list.append(el("li",part.part+" — "+part.meaning));}panel.append(list);}
 section(panel,"Why",answer.why);section(panel,"Unslop question",answer.question);
 const detail=el("p",answer.answer,"answer");detail.hidden=true;
 const reveal=button("See answer",()=>{detail.hidden=!detail.hidden;reveal.textContent=detail.hidden?"See answer":"Hide answer";reveal.setAttribute("aria-expanded",String(!detail.hidden));});
 reveal.setAttribute("aria-expanded","false");panel.append(reveal,detail);
}
