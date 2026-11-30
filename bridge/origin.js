// Web pages cannot call the bridge; only paired extensions or native clients can.
export function allowedOrigin(origin){
 return origin===undefined || /^chrome-extension:\/\/[a-p]{32}$/.test(origin);
}
export function corsHeaders(origin){
 return origin&&allowedOrigin(origin)?{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST, GET, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type","Vary":"Origin","Access-Control-Max-Age":"600"}:{};
}
