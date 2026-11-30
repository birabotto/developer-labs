import {createServer} from 'node:http';
export function handler(req,res){res.setHeader('Content-Type','application/json');if(req.method==='GET'&&req.url==='/health'){res.end(JSON.stringify({status:'ok'}));return;}res.writeHead(404);res.end(JSON.stringify({error:'Not found'}));}
if(process.argv[1]&&import.meta.url===new URL('file:'+process.argv[1]).href)createServer(handler).listen(3000);