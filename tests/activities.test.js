const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const G=Function(fs.readFileSync(path.join(root,'generators.js'),'utf8')+'\nreturn GENERATORS;')();
const LAB=Function(fs.readFileSync(path.join(root,'lab-models.js'),'utf8')+'\nreturn LAB;')();
function activityTests(G,LAB,assert){
 let n=0;
 for(const topic of Object.keys(G.TOPICS))for(const level of Object.keys(G.LEVELS))for(let i=0;i<100;i++){
   const q=G.generate(topic,level);
   assert(q.topic===topic&&q.level===level&&q.prompt.length>10&&q.hints.length===3&&q.steps.length>0,topic+level);
   for(const field of q.fields){
     assert(Number.isFinite(field.answer)&&field.answer>=0,"resultat no vàlid");
     if(field.options){assert(new Set(field.options).size===4&&field.answer<4&&field.answer>=0,"opcions");assert(G.check(field,String(field.answer)),"opció correcta");assert(!G.check(field,""),"opció buida");}
     else{assert(G.check(field,field.answer.toFixed(2).replace(".",",")),"arrodoniment");assert(!G.check(field,String(field.answer+1)),"error gran");}
   }n++;
 }
 for(const v of ["","abc","12 N","1e3","2,3.4","Infinity","--2"])assert(G.parse(v)===null,"entrada incorrecta "+v);
 assert(G.parse(" 12,5 ")===12.5&&G.parse("0.5")===0.5,"decimals");
 const near=(a,b)=>Math.abs(a-b)<0.00001;
 let scenarios=0;
 for(const [key,model] of Object.entries(LAB.models)){
   const defaults=Object.fromEntries(model.controls.map(c=>[c.id,c.value]));
   const cases=[defaults];
   for(const control of model.controls){for(const value of (control.choices?control.choices.map(x=>x[0]):[control.min,control.max]))cases.push({...defaults,[control.id]:value});}
   // All min/max combinations, including corners at steepest ramp.
   let combos=[{}];for(const c of model.controls)combos=combos.flatMap(a=>(c.choices?c.choices.map(x=>x[0]):[c.min,c.max]).map(value=>({...a,[c.id]:value})));
   cases.push(...combos);
   for(const a of cases){
     const x=model.calc(a);assert(x.rows.every(r=>Number.isFinite(r.value)&&r.value>=-0.000001),key);
     if(key==="palanca"){assert(near(x.F*a.df,a.R*a.dr),"moments");assert(near(x.AM,a.R/x.F),"AM");}
     if(key==="pla-inclinat"){assert(a.L>a.h&&near(x.w,a.R*a.h)&&near(x.win,x.w+a.fr*a.L)&&x.eta<=100.000001&&x.eta>0,"pla");}
     if(key==="politges"){assert(near(x.F*x.s,x.w)&&near(x.s,a.k*a.h),"polispast");}
     if(key==="rendiment"){assert(near(x.u+x.loss,a.E)&&near(x.u/a.E*100,a.eta),"balanç");}
     if(key==="potencia"){assert(near(x.P1*a.t1,x.w)&&near(x.P2*a.t2,x.w),"potències");}
     scenarios++;
   }
 }
 assert(Object.keys(LAB.models).length===5,"cinc laboratoris");
 return {generators:n,labScenarios:scenarios};
}
console.log('OK:',activityTests(G,LAB,assert));
