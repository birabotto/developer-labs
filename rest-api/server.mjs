import {createServer} from 'node:http';
import {randomUUID,timingSafeEqual} from 'node:crypto';
import {pathToFileURL} from 'node:url';
export function createHandler(token=process.env.API_TOKEN){
const contacts=new Map();
return async(req,res)=>{
const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
const path=new URL(req.url,'http://localhost').pathname;
if(req.method==='GET'&&path==='/health')return send(200,{status:'ok'});
const supplied=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Bearer '+token);
if(!token||supplied.length!==expected.length||!timingSafeEqual(supplied,expected))return send(401,{error:'Unauthorized'});
const match=path.match(/^\/contacts(?:\/([a-f0-9-]+))?$/);
if(!match)return send(404,{error:'Not found'});
const id=match[1];
if(req.method==='GET')return id?(contacts.has(id)?send(200,contacts.get(id)):send(404,{error:'Not found'})):send(200,[...contacts.values()]);
if(req.method==='DELETE'&&id)return send(contacts.delete(id)?200:404,{deleted:!contacts.has(id)});
if((req.method==='POST'&&!id)||(req.method==='PUT'&&id)){
if(id&&!contacts.has(id))return send(404,{error:'Not found'});
try{let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>16384)return send(413,{error:'Too large'});}
const data=JSON.parse(body);if(typeof data.name!=='string'||!data.name.trim()||typeof data.email!=='string'||!data.email.includes('@'))return send(400,{error:'Invalid contact'});
const record={id:id||randomUUID(),name:data.name.trim(),email:data.email};contacts.set(record.id,record);return send(id?200:201,record);
}catch{return send(400,{error:'Invalid JSON'});}}
return send(405,{error:'Method not allowed'});
};}
export const handler=createHandler();
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)createServer(handler).listen(3000);
