// Limit settings access to trusted extension contexts.
export const DEFAULT_PORT=43127;
export async function restrictStorage(){await chrome.storage.local.setAccessLevel({accessLevel:"TRUSTED_CONTEXTS"});}
export async function getSettings(){await restrictStorage();const s=await chrome.storage.local.get(["token","port","enabled"]);return {token:typeof s.token==="string"?s.token:"",port:Number.isInteger(s.port)&&s.port>=1024&&s.port<=65535?s.port:DEFAULT_PORT,enabled:s.enabled!==false};}
export async function saveSettings(s){await restrictStorage();await chrome.storage.local.set(s);}
