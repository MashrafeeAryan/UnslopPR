// Never insert model or source strings as HTML.
export function el(tag,text,className){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node;}
export function button(text,onClick,className){const node=el("button",text,className);node.type="button";node.addEventListener("click",onClick);return node;}
export function section(parent,title,text){parent.append(el("strong",title),el("p",text));}
