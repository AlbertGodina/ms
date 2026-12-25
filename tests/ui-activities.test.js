const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8');const G=Function(read('generators.js')+'\nreturn GENERATORS;')();const LAB=Function(read('lab-models.js')+'\nreturn LAB;')();
function testUI(sourceGen,sourceLab,G,LAB,assert){
 function mock(){
  const nodes=new Map(), ready=[];
  class El{
    constructor(tag){this.tagName=tag;this.children=[];this.handlers={};this.attributes={};this._value="";this.disabled=false;this.hidden=false;this.textContent="";this.style={};}
    set id(v){this._id=v;nodes.set(v,this);}get id(){return this._id;}
    set value(v){this._value=String(v);}get value(){return this._value;}
    append(...items){this.children.push(...items);}
    replaceChildren(...items){this.children=items;}
    add(option){if(!this.children.length)this.value=option.value;this.children.push(option);}
    addEventListener(name,fn){this.handlers[name]=fn;}
    setAttribute(k,v){this.attributes[k]=v;}
    querySelectorAll(){let out=[];for(const c of this.children){if(["input","select"].includes(c.tagName))out.push(c);if(c.querySelectorAll)out.push(...c.querySelectorAll());}return out;}
    fire(name){if(!this.disabled)this.handlers[name]?.({preventDefault(){}});}
    getContext(){return new Proxy({}, {get:(_,key)=>typeof key==="string"?()=>{}:undefined,set:()=>true});}
  }
  class Option{constructor(text,value){this.text=text;this.value=String(value);}}
  const get=id=>{if(!nodes.has(id)){const n=new El("div");n.id=id;}return nodes.get(id);};
  const document={documentElement:new El("html"),getElementById:get,createElement:t=>new El(t),addEventListener:(name,fn)=>ready.push(fn)};
  const location={search:""};
  class Params{constructor(s){this.s=s;}get(){return null;}}
  return {get,ready,document,Option,location,URLSearchParams:Params,window:{matchMedia:()=>({addEventListener(){}})},MutationObserver:class{observe(){}},getComputedStyle:()=>({getPropertyValue:()=>"#555"})};
 }
 let q;
 const a=mock(),gen={...G,generate:(...args)=>{q=G.generate(...args);return q;}};
 const k1=["document","Option","location","URLSearchParams"];
 const attempts=[], P={generated:(q,outcome)=>({q,outcome}),record:a=>{attempts.push(a);return true;},download(){},bindImport(){}};
 Function("GENERATORS","PROGRESS",...k1,sourceGen)(gen,P,...k1.map(k=>a[k]));a.ready.forEach(fn=>fn());
 assert(a.get("gen-title").textContent===q.prompt,"inici problema");
 for(let i=0;i<3;i++)a.get("gen-hint").fire("click");
 assert(a.get("gen-hints").children.length===3&&a.get("gen-hint").disabled,"tres pistes");
 q.fields.forEach((f,i)=>{a.get("answer-"+i).value=f.options?String(f.answer):f.answer.toFixed(2);});
 a.get("gen-form").fire("submit");
 assert(a.get("gen-check").disabled&&!a.get("gen-solution").hidden,"resolució correcta");assert.equal(attempts.at(-1).outcome,"guided");
 a.get("gen-new").fire("click");assert(!a.get("gen-check").disabled&&a.get("gen-hints").children.length===0,"nou problema");
 a.get("gen-topic").value="pla-inclinat";a.get("gen-topic").fire("change");
 a.get("gen-level").value="avancat";a.get("gen-level").fire("change");
 assert(q.topic==="pla-inclinat"&&q.fields.length===3,"tema i nivell");
 // Dynamic fields with the same id replace their older nodes.
 a.get("gen-form").fire("submit");assert(!a.get("gen-check").disabled,"resposta buida");
 a.get("gen-reveal").fire("click");assert(a.get("gen-check").disabled,"mostra resolució");assert.equal(attempts.at(-1).outcome,"revealed");
 const b=mock(),k2=["document","Option","location","URLSearchParams","window","MutationObserver","getComputedStyle"];
 Function("LAB",...k2,sourceLab)(LAB,...k2.map(k=>b[k]));b.ready.forEach(fn=>fn());
 for(const key of Object.keys(LAB.models)){
   b.get("lab-topic").value=key;b.get("lab-topic").fire("change");
   const spec=LAB.models[key].controls[0];
   b.get("lab-"+spec.id).value=spec.max;b.get("lab-"+spec.id).fire("input");
   assert(b.get("lab-results").children.length>=3&&b.get("lab-canvas").attributes["aria-label"].includes(LAB.models[key].title),"lab "+key);
   b.get("lab-reset").fire("click");
 }
 return "UI generadora i cinc controls de laboratori";
}
console.log('OK:',testUI(read('generatius.js'),read('lab.js'),G,LAB,assert));
