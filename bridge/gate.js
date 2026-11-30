// Bound resource usage across paired clients.
import { UnslopError } from "../core/errors.js";
export class Gate {
 constructor(max=2){this.max=max;this.active=0;}
 async run(fn){if(this.active>=this.max)throw new UnslopError("BUSY","Unslop is busy. Try again shortly.");this.active++;try{return await fn();}finally{this.active--;}}
}
