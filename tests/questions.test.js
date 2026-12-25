/* Execute with Node.js. The browser scripts expose lexical constants, so run
   them in a VM context, then retrieve their resulting question pools. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const context = vm.createContext({});
for (const name of ['questions-maquines.js','questions-energia.js','questions.js']) {
    vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'), context, {filename:name});
}
const { blocks, machine, energy } = vm.runInContext('({blocks:BLOCS,machine:questionsMaquines,energy:questionsEnergia})', context);
assert.equal(machine.length,66);
assert.equal(energy.length,39);
assert.equal(new Set([...machine,...energy].map(q=>q.id)).size,105);
for (const [key, block] of Object.entries(blocks)) {
    for (const [i,q] of block.preguntes.entries()) {
        const name = key + ' #' + (i+1);
        assert.match(q.id,/^(energia|maquines)-\d{3}$/);
        assert.equal(typeof q.question,'string',name);
        assert(['basic','mitja','avancat'].includes(q.nivell),name+' nivell');
        assert.equal(q.options.length,4,name);
        assert.equal(new Set(q.options.map(x=>x.trim().toLowerCase())).size,4,name);
        assert(Number.isInteger(q.correct) && q.correct>=0 && q.correct<4,name);
        assert(q.tags.some(t=>block.temes.includes(t)),name);
        assert(q.explanation.trim().length>0,name);
    }
    for (const topic of block.temes) assert(block.preguntes.some(q=>q.tags.includes(topic)),topic);
}
assert.equal(machine[1].correct,0);
assert.match(machine[1].options[0],/No: hauria de seure a 2,5 m/);
assert.equal(machine[23].options[machine[23].correct],'4/5 del pes');
assert.match(machine[65].options[machine[65].correct],/no estalvien treball/);
assert.match(energy[10].question,/potència elèctrica de 60 W/);
assert.match(energy[13].question,/El motor d'un ascensor/);
assert.equal(vm.runInContext('getRandomQuestions(5, questionsEnergia).length',context),5);
console.log('OK: 105 preguntes, set temes, estructura i regressions del banc.');
