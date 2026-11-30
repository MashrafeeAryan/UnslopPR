// Position next to the selected code without overflowing the screen.
export function position(host,rect){const width=host.offsetWidth||350,height=host.offsetHeight||100;let top=rect.bottom+8;if(top+height>innerHeight-8)top=Math.max(8,rect.top-height-8);const left=Math.max(8,Math.min(rect.left,innerWidth-width-8));host.style.left=left+"px";host.style.top=top+"px";}
