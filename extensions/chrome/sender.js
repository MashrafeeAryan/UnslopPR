// Accept explanation requests only from the GitHub content script.
export function isGitHub(sender){try{return sender.id===chrome.runtime.id&&sender.frameId===0&&new URL(sender.url).origin==="https://github.com";}catch{return false;}}
export function isExtension(sender){try{return sender.id===chrome.runtime.id&&new URL(sender.url).origin===new URL(chrome.runtime.getURL("/")).origin&&sender.url.startsWith(chrome.runtime.getURL("/"));}catch{return false;}}
