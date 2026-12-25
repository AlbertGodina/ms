const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
function setup(storage=new Map(),disabled=false){
  const localStorage={getItem:k=>{if(disabled)throw Error('blocked');return storage.get(k)||null;},setItem:(k,v)=>{if(disabled)throw Error('blocked');storage.set(k,v);},removeItem:k=>{if(disabled)throw Error('blocked');storage.delete(k);}};
  const ctx=vm.createContext({localStorage,location:{protocol:'https:'}});
  for(const name of ['questions-maquines.js','questions-energia.js','questions.js','generators.js','progress.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx);
  return vm.runInContext('({P:PROGRESS,blocks:BLOCS,G:GENERATORS})',ctx);
}
const saved=new Map(),{P,blocks,G}=setup(saved),q=blocks.energia.preguntes[0],machine=blocks.maquines.preguntes[0];
let t=0;const now=()=>new Date(1700000000000+1000*t++).toISOString();
const wrong=(q.correct+1)%q.options.length;
P.record(P.fixed(q,wrong,'practice',0,now()));
assert(P.read().errors[q.id].pending);
P.record(P.fixed(q,q.correct,'review',2,now()));
assert(P.read().errors[q.id].pending);
P.record(P.fixed(q,q.correct,'review',0,now()));
assert(!P.read().errors[q.id].pending);
const corrected=P.backup();
P.record(P.fixed(q,wrong,'practice',0,now()));
assert.equal(P.read().errors[q.id].times,2);
assert(P.read().errors[q.id].pending);
assert(P.merge(corrected));
assert(P.read().errors[q.id].pending);
assert.equal(P.read().attempts.length,4);
const session=P.recordExam([q,blocks.energia.preguntes[1],blocks.energia.preguntes[2]],
    [q.correct,(blocks.energia.preguntes[1].correct+1)%4,null],{block:'energia',level:'tots',requested:5,tags:[]});
assert.equal(session.correct,1);assert.equal(session.wrong,1);assert.equal(session.omitted,1);
assert(!P.read().errors[q.id].pending);
assert(!P.read().errors[blocks.energia.preguntes[2].id]);
P.record(P.fixed(machine,(machine.correct+1)%4,'practice',0,now()));
for(const topic of Object.keys(G.TOPICS))for(const level of Object.keys(G.LEVELS)){
  const g=G.generate(topic,level),values=g.fields.map(f=>String(f.answer));
  const a=P.generated(g,'revealed',[],0,now());P.record(a);
  assert(P.read().errors[a.key].pending);
  P.record(P.generated(g,'guided',values,1,now()));assert(P.read().errors[a.key].pending);
  P.record(P.generated(g,'correct',values,0,now()));assert(!P.read().errors[a.key].pending);
}
const data=P.read();assert.equal(P.stats(data.attempts).omitted,1);assert.equal(P.stats(data.attempts).evaluated,data.attempts.length-1);
const backup=P.backup(),other=setup().P;
assert(other.merge(backup));assert(other.merge(backup));assert.equal(other.read().attempts.length,data.attempts.length);
assert.equal(other.read().sessions.length,1);assert(!other.read().errors[q.id].pending);
assert(!other.merge('{"version":123}'));assert(!other.merge('invalid'));assert.equal(other.read().attempts.length,data.attempts.length);
const invalid=JSON.parse(backup);invalid.attempts[0].key='__proto__';assert(!other.merge(JSON.stringify(invalid)));
const loaded=setup(saved).P;assert.equal(loaded.read().sessions.length,1);assert(loaded.read().errors[machine.id].pending);
const blocked=setup(new Map(),true).P;assert.equal(blocked.record(blocked.fixed(q,wrong)),false);assert.equal(blocked.read().attempts.length,1);assert.equal(blocked.report().persistent,false);assert.equal(blocked.reset(),false);assert.equal(blocked.read().attempts.length,0);
assert(loaded.reset());assert.equal(setup(saved).P.read().attempts.length,0);
console.log('OK: persistència, errors pendents i corregits, pistes, omissions, 21 tipus generatius, fusió idempotent, importació invàlida i emmagatzematge bloquejat.');
