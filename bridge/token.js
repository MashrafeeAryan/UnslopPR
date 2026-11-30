// Pair clients without accessing the user's ChatGPT credentials.
import { randomBytes,timingSafeEqual } from "node:crypto";
export const newToken=()=>randomBytes(32).toString("hex");
export function tokenMatches(header,token){
 if(typeof header!=="string"||!header.startsWith("Bearer "))return false;
 const a=Buffer.from(header.slice(7)),b=Buffer.from(token);
 return a.length===b.length&&timingSafeEqual(a,b);
}
