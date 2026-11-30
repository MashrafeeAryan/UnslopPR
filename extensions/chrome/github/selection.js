// Require a real bounded selection entirely inside rendered source.
import {codeElement} from "./selectors.js";
export function selectionTarget(){const s=window.getSelection();if(!s||s.isCollapsed||s.rangeCount!==1)return null;const text=s.toString();if(!text.trim()||text.length>4000)return null;
 const start=codeElement(s.anchorNode),end=codeElement(s.focusNode);if(!start||!end)return null;
 const rect=s.getRangeAt(0).getBoundingClientRect();if(!rect.width&&!rect.height)return null;
 return {text,start,end,rect};}
