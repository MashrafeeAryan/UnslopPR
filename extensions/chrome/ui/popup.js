// Keep one accessible overlay and discard stale async responses.
import {styles} from "./styles.js";
import {el,button} from "./dom.js";
import {position} from "./position.js";
import {render} from "./render.js";
export class Popup{
 constructor(){this.host=null;this.version=0;}
 close(){this.version++;this.host?.remove();this.host=null;}
 inside(event){return !!this.host&&event.composedPath().includes(this.host);}
 mount(rect){this.close();const host=el("div");host.id="unslop-pr-overlay";const shadow=host.attachShadow({mode:"closed"});const css=el("style",styles);shadow.append(css);document.documentElement.append(host);this.host=host;return {host,shadow,rect};}
 trigger(rect,run){const {host,shadow}=this.mount(rect);const b=button("Unslop",()=>run(),"trigger");b.addEventListener("pointerdown",e=>e.preventDefault());shadow.append(b);position(host,rect);}
 async explain(rect,context){const {host,shadow}=this.mount(rect);const version=this.version;const panel=el("section",undefined,"panel");panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Unslop code explanation");const header=el("header");header.append(el("span","unslop"),button("×",()=>this.close(),"close"));panel.append(header);const status=el("p","Understanding code…","muted");status.setAttribute("role","status");panel.append(status);shadow.append(panel);position(host,rect);
 try{const response=await chrome.runtime.sendMessage({type:"explain",context});if(version!==this.version)return;if(!response?.ok)throw new Error(response?.error||"Explanation failed.");status.remove();render(panel,response.data);}
 catch(error){if(version!==this.version)return;status.textContent=error.message||"Explanation failed.";}
 if(version===this.version)position(host,rect);}
}
