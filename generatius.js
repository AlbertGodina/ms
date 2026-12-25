(function genUI(){
 document.addEventListener("DOMContentLoaded",()=>{
  const el=id=>document.getElementById(id),G=GENERATORS,topic=el("gen-topic"),level=el("gen-level"),form=el("gen-form"),fields=el("gen-fields"),status=el("gen-status"),hintList=el("gen-hints"),solution=el("gen-solution");
  const params=new URLSearchParams(location.search);
  for(const [key,label] of Object.entries(G.TOPICS))topic.add(new Option(label,key));
  for(const [key,label] of Object.entries(G.LEVELS))level.add(new Option(label,key));
  if(Object.prototype.hasOwnProperty.call(G.TOPICS,params.get("tema")))topic.value=params.get("tema");
  if(Object.prototype.hasOwnProperty.call(G.LEVELS,params.get("nivell")))level.value=params.get("nivell");
  let q,hi=0,finished=false,solved=0,total=0,hadWrong=false;
  const values=()=>q.fields.map((f,i)=>el("answer-"+i).value);
  function record(outcome){return PROGRESS.record(PROGRESS.generated(q,outcome,values(),hi));}
  function text(tag,value,cls){const n=document.createElement(tag);n.textContent=value;if(cls)n.className=cls;return n;}
  function finish(){finished=true;["gen-check","gen-hint","gen-reveal"].forEach(id=>el(id).disabled=true);fields.querySelectorAll("input,select").forEach(n=>n.disabled=true);}
  function count(){el("gen-count").textContent=solved+" resolts de "+total+" generats";}
  function load(){
   const previous=q?.prompt;let repeat=0;
   do{q=G.generate(topic.value,level.value);}while(q.prompt===previous&&++repeat<6);
   hi=0;finished=false;hadWrong=false;total++;count();
   el("gen-title").textContent=q.prompt;el("gen-difficulty").textContent=G.LEVELS[q.level];
   el("gen-theory").href="teoria/"+topic.value+".html";
   fields.replaceChildren();hintList.replaceChildren();solution.replaceChildren();solution.hidden=true;status.textContent="";status.className="activity-status";
   ["gen-check","gen-hint","gen-reveal"].forEach(id=>el(id).disabled=false);el("gen-hint").textContent="Mostra una pista";
   el("gen-instructions").textContent=q.fields.some(f=>!f.options)?"Escriu només el valor numèric (coma o punt); arrodoneix a dues decimals si cal.":"Tria una resposta.";
   q.fields.forEach((f,i)=>{
    const wrapper=document.createElement("div");wrapper.className="answer-field";
    const label=text("label",f.label);label.htmlFor="answer-"+i;wrapper.append(label);
    const row=document.createElement("div");row.className="answer-input-row";
    const input=document.createElement(f.options?"select":"input");input.id=label.htmlFor;input.name=label.htmlFor;
    if(f.options){input.add(new Option("Tria una resposta",""));f.options.forEach((v,j)=>input.add(new Option(v,String(j))));}else{input.type="text";input.inputMode="decimal";input.autocomplete="off";input.placeholder="Resultat numèric";}
    row.append(input);if(f.unit)row.append(text("span",f.unit,"input-unit"));wrapper.append(row);
    const fb=text("small","","field-feedback");fb.id="feedback-"+i;input.setAttribute("aria-describedby",fb.id);wrapper.append(fb);fields.append(wrapper);
   });
  }
  function showSolution(){solution.replaceChildren(text("h3","Resolució pas a pas"));const list=document.createElement("ol");q.steps.forEach(s=>list.append(text("li",s)));solution.append(list);solution.hidden=false;}
  form.addEventListener("submit",e=>{
    e.preventDefault();if(finished)return;let correct=0,invalid=false;
    q.fields.forEach((f,i)=>{
      const input=el("answer-"+i),fb=el("feedback-"+i),v=input.value,valid=f.options?v!=="":G.parse(v)!==null,ok=valid&&G.check(f,v);
      if(ok)correct++;if(!valid)invalid=true;
      fb.textContent=!valid?"Introdueix una resposta vàlida.":ok?"Correcte":"Revisa el càlcul o demana una pista.";
      fb.className="field-feedback "+(ok?"good":"error");input.setAttribute("aria-invalid",String(!ok));
    });
    if(correct===q.fields.length){
      const assisted=hadWrong||hi>0;
      const saved=record(assisted?"guided":"correct");
      solved++;count();status.textContent=assisted?"Molt bé! Has resolt l'exercici amb ajuda. Prova-ne un de similar sense pistes.":"Molt bé! Has resolt l'exercici sense ajuda.";
      if(!saved)status.textContent+=" El navegador no ha pogut desar-lo permanentment.";
      status.className="activity-status good";finish();showSolution();
    }
    else {
      if(!invalid&&!hadWrong){hadWrong=true;record("wrong");}
      status.textContent=invalid?"Completa totes les respostes.":correct+" de "+q.fields.length+" respostes correctes. Pots tornar-ho a provar. Error registrat al quadern.";
      status.className="activity-status error";
    }
  });
  el("gen-hint").addEventListener("click",()=>{if(finished||hi>=q.hints.length)return;hintList.append(text("li",q.hints[hi++]));el("gen-hint").textContent=hi===q.hints.length?"Has vist totes les pistes":"Pista següent";el("gen-hint").disabled=hi===q.hints.length;});
  el("gen-reveal").addEventListener("click",()=>{if(!finished){if(!hadWrong)record("revealed");finish();status.textContent="Revisa la resolució i genera un exercici similar. Concepte pendent al quadern.";showSolution();}});
  el("gen-export").addEventListener("click",()=>PROGRESS.download());
  PROGRESS.bindImport(el("gen-import"),el("gen-import-status"));
  el("gen-new").addEventListener("click",load);topic.addEventListener("change",load);level.addEventListener("change",load);load();
 });
})();
