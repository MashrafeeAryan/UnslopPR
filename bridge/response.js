// Prevent clients from caching or executing API responses.
export function send(res,status,value,headers={}){
 res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...headers});
 res.end(JSON.stringify(value));
}
