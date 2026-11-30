// Load packaged modules in the isolated content-script world.
(async()=>{
 const [{pageInfo},{selectionTarget},{contextFor},{Popup}]=await Promise.all(["github/page.js","github/selection.js","github/context.js","ui/popup.js"].map(p=>import(chrome.runtime.getURL(p))));
 const popup=new Popup();let timer,route=location.href;
 function dismiss(){clearTimeout(timer);popup.close();}
 document.addEventListener("pointerdown",e=>{if(!popup.inside(e))dismiss();},true);
 document.addEventListener("keydown",e=>{if(e.key==="Escape")dismiss();});
 document.addEventListener("pointerup",e=>{if(popup.inside(e)||!pageInfo())return;clearTimeout(timer);timer=setTimeout(async()=>{const target=selectionTarget();if(!target)return;const context=contextFor(target);if(!context)return;const state=await chrome.runtime.sendMessage({type:"enabled"}).catch(()=>null);if(!state?.enabled||!target.start.isConnected)return;popup.trigger(target.rect,()=>popup.explain(target.rect,context));},100);},true);
 document.addEventListener("keyup",e=>{if(e.shiftKey&&e.key.startsWith("Arrow")){const target=selectionTarget();const context=target&&contextFor(target);if(context)popup.trigger(target.rect,()=>popup.explain(target.rect,context));}});
 window.addEventListener("scroll",()=>dismiss(),{capture:true,passive:true});
 window.addEventListener("resize",dismiss);
 new MutationObserver(()=>{if(route!==location.href){route=location.href;dismiss();}}).observe(document.documentElement,{childList:true,subtree:true});
})().catch(()=>{});
