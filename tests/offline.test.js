const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8');
async function offlineTest(source,URLClass,assert){
 const handlers={},cacheMap=new Map();
 let online=true,claimed=false,skipped=false,networkCount=0;
 const scope="https://example.test/ms/";
 class Req{constructor(url,opts={}){this.url=String(url);this.method=opts.method||"GET";this.mode=opts.mode||"navigate";}}
 class Res{constructor(value,opts={}){this.value=value;this.status=opts.status||200;this.ok=this.status<400;}clone(){return new Res(this.value,{status:this.status});}static error(){return new Res("error",{status:500});}}
 const key=req=>String(typeof req==="string"?req:req.url);
 const caches={
   async open(name){
     if(!cacheMap.has(name))cacheMap.set(name,new Map());
     const map=cacheMap.get(name);
     return {
       async addAll(requests){if(!online)throw Error("offline");for(const req of requests)map.set(key(req),new Res(key(req)));},
       async match(req){return map.get(key(req));},
       async put(req,res){map.set(key(req),res);}
     };
   },
   async keys(){return [...cacheMap.keys()];},
   async delete(name){return cacheMap.delete(name);}
 };
 const self={registration:{scope},addEventListener:(name,fn)=>handlers[name]=fn,async skipWaiting(){skipped=true;},clients:{async claim(){claimed=true;}}};
 const fetch=async req=>{networkCount++;if(!online)throw Error("offline");return new Res(key(req));};
 Function("self","caches","fetch","URL","Request","Response",source)(self,caches,fetch,URLClass,Req,Res);
 async function event(name,data={}){let done;handlers[name]({...data,waitUntil:p=>{done=p;},respondWith:p=>{done=p;}});return done?await done:undefined;}
 await event("install");assert(skipped,"instal·lació completa");
 await event("activate");assert(claimed,"activació");
 online=false;
 const list=JSON.parse(source.match(/const PRECACHE = (\[[\s\S]*?\]);/)[1]);
 for(const path of list){const response=await event("fetch",{request:new Req(scope+path+"?tema=palanca")});assert(response?.ok&&response.value===scope+path,"còpia "+path);}
 const root=await event("fetch",{request:new Req(scope)});assert(root?.value===scope+"index.html","ruta arrel");
 assert(networkCount===0,"accés local");
 const external=await event("fetch",{request:new Req("https://other.test/logo.png")});assert(external===undefined,"no interceptar tercers");
 let result;await event("message",{data:{type:"CHECK_OFFLINE"},ports:[{postMessage:v=>{result=v;}}]});assert(result.ready&&result.count===list.length,"comprovació completa");
 const map=[...cacheMap.values()][0];map.delete(scope+"generatius.html");
 await event("message",{data:{type:"CHECK_OFFLINE"},ports:[{postMessage:v=>{result=v;}}]});assert(!result.ready,"detecta còpia incompleta");
 const fail=await event("fetch",{request:new Req(scope+"generatius.html")});assert(fail.status===503,"fallback honest");
 online=true;
 await event("message",{data:{type:"PREPARE_OFFLINE"},ports:[{postMessage:v=>{result=v;}}]});assert(result.ready,"reparació");
 online=false;
 const restored=await event("fetch",{request:new Req(scope+"generatius.html?tema=energia")});assert(restored.ok,"recuperació");
 return list.length;
}
offlineTest(source,URL,assert).then(n=>console.log('OK: '+n+' fitxers, navegació sense connexió, detecció i reparació de còpia incompleta.')).catch(e=>{console.error(e);process.exitCode=1;});
