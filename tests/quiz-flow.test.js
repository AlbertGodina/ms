/* Smoke test for the original quiz logic and the deep links, using a minimal
   DOM double. Does not replace a real browser visual/accessibility test. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');

function runFlow(search, expectedTopic, expectedBlock, extended=false) {
    class Element {
        constructor(tag='div') {
            this.tagName = tag;
            this.children = [];
            this.style = {};
            this.attributes = {};
            this.events = {};
            this.disabled = false;
            this.textContent = '';
            const classes = new Set();
            this.classList = {
                add: (...items) => items.forEach(item=>classes.add(item)),
                remove: (...items) => items.forEach(item=>classes.delete(item)),
                contains: item=>classes.has(item)
            };
        }
        set innerHTML(_) { this.children = []; }
        setAttribute(k,v) { this.attributes[k] = v; }
        getAttribute(k) { return this.attributes[k]; }
        appendChild(el) { this.children.push(el); return el; }
        replaceChildren() { this.children = []; }
        addEventListener(name,fn) { this.events[name] = fn; }
        click() { if (!this.disabled && this.events.click) this.events.click(); }
        focus() {}
        querySelectorAll(selector) { return this.children.filter(e=>'.'+e.className===selector); }
    }
    const ids = new Map(), progress = new Element();
    const get = id=>{if (!ids.has(id)) ids.set(id,new Element()); return ids.get(id);};
    const screenIds=['start-screen','practice-screen','exam-screen','results-screen'];
    let init;
    const window = {
        location:{search},
        matchMedia:()=>({matches:false}),
        addEventListener:(name,fn)=>{if(name==='DOMContentLoaded') init=fn;}
    };
    const document={
        documentElement:new Element(),
        getElementById:get,
        createElement:tag=>new Element(tag),
        querySelector:()=>progress,
        querySelectorAll:()=>screenIds.map(get)
    };
    const storage=new Map();
    const context=vm.createContext({window,document,URLSearchParams,console:{log:()=>{}},localStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)||null,removeItem:k=>storage.delete(k)}});
    for(const file of ['questions-maquines.js','questions-energia.js','questions.js','progress.js','script.js']) {
        vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
    }
    init();
    const blockButtons=get('block-selector').children;
    const selectedBlock=blockButtons.find(b=>b.attributes['aria-pressed']==='true');
    assert(selectedBlock, 'bloc seleccionat');
    assert.equal(blockButtons.indexOf(selectedBlock),expectedBlock==='energia'?1:0);
    const chips=get('tag-filter').children.flatMap(row=>row.children);
    const selected=chips.filter(c=>c.attributes['aria-pressed']==='true');
    if(expectedTopic) assert(selected.some(c=>c.textContent.startsWith(expectedTopic+' (')));
    else assert.equal(selected.length,0);
    get('practice-btn').click();
    assert(get('practice-screen').classList.contains('active'));
    assert.equal(get('practice-options').children.length,4);
    assert.equal(get('practice-options').children[0].tagName,'button');
    assert.equal(get('practice-theory').children.length,1);
    get('practice-hint').click();
    assert.equal(get('practice-hint-list').children.length,1);
    get('practice-hint').click();
    assert.equal(get('practice-hint-list').children.length,2);
    assert(get('practice-hint').disabled);
    get('practice-options').children[0].click();
    assert(get('practice-options').children.every(e=>e.disabled));
    assert.equal(get('practice-next').style.display,'block');
    get('practice-next').click();
    assert.equal(get('practice-options').children.length,4);
    get('practice-back').click();
    assert.equal(get('level-filter').children.length,4);
    if(extended)get('exam-count-filter').children[3].click();
    get('exam-btn').click();
    assert(get('exam-screen').classList.contains('active'));
    const count=Number(get('exam-question-number').textContent.split(' de ')[1]);
    assert(count>=1&&count<=(extended?20:5));
    if(extended){
        assert.equal(count,20);
        get('exam-question-nav').children[19].click();
        get('exam-next').click();assert(get('exam-screen').classList.contains('active'));
        assert.match(get('exam-finish-note').textContent,/20 preguntes/);
        get('exam-next').click();assert(get('results-screen').classList.contains('active'));
        const d=vm.runInContext('PROGRESS.read()',context);assert.equal(d.sessions[0].omitted,20);
        get('exam-next').click();assert.equal(vm.runInContext('PROGRESS.read().sessions.length',context),1);
        return;
    }
    for(let i=0;i<count;i++){
        get('exam-options').children[0].click();
        get('exam-next').click();
    }
    assert(get('results-screen').classList.contains('active'));
    assert.equal(get('results-list').children.length,count);
    const data=vm.runInContext('PROGRESS.read()',context);assert.equal(data.sessions.length,1);assert.equal(data.sessions[0].total,count);
    assert(get('results-list').children.every(e=>e.children[0].children.length===1));
}
for(const [bloc,tema] of [
    ['energia',"transformacions d'energia"],['energia','treball'],
    ['energia','potència'],['energia','rendiment'],['maquines','palanca'],
    ['maquines','pla inclinat'],['maquines','politja']
]) runFlow('?'+new URLSearchParams({bloc,tema}),tema,bloc);
runFlow('?bloc=invalid&tema=invalid',null,'maquines');
runFlow('?bloc=maquines',null,'maquines',true);
console.log('OK: set filtres, pràctica, autoavaluació, resultats, enllaços a teoria i paràmetres no vàlids.');
