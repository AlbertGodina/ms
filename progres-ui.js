document.addEventListener("DOMContentLoaded",()=>{
    const P=PROGRESS, el=id=>document.getElementById(id);
    const all=new Map(Object.values(BLOCS).flatMap(b=>b.preguntes).map(q=>[q.id,q]));
    let historyLimit=10;
    const date=v=>v?new Date(v).toLocaleString("ca-ES",{dateStyle:"medium",timeStyle:"short"}):"";
    const percent=n=>n===null?"—":Math.round(n)+" %";
    function n(tag,txt,cls){const node=document.createElement(tag);if(txt!==undefined)node.textContent=txt;if(cls)node.className=cls;return node;}
    function link(txt,url,cls="text-link"){const a=n("a",txt,cls);a.href=url;return a;}
    function metric(label,value,caption){const box=n("div",undefined,"progress-metric");box.append(n("span",label),n("strong",String(value)),n("small",caption));return box;}
    function renderSummary(data){
      const s=P.stats(data.attempts),pending=Object.values(data.errors).filter(e=>e.pending).length;
      el("progress-metrics").replaceChildren(
        metric("Intents registrats",s.total,"Incloses les omissions"),
        metric("Encerts sense ajuda",percent(s.accuracy),s.correct+" de "+s.evaluated+" intents avaluats"),
        metric("Autoavaluacions",data.sessions.length,"Sessions completades"),
        metric("Errors pendents",pending,"Preguntes i tipus de problema")
      );
      const rows=el("topic-progress");rows.replaceChildren();
      for(const [key,label] of Object.entries(P.TOPICS)){
        const t=P.stats(data.attempts.filter(a=>a.topic===key));
        const row=n("div",undefined,"topic-progress-row"),top=n("div",undefined,"topic-progress-label");
        top.append(n("strong",label),n("span",t.evaluated?percent(t.accuracy)+" · "+t.evaluated+" intents":"Encara sense pràctica","activity-meta"));
        const bar=n("div",undefined,"topic-progress-bar");bar.setAttribute("role","img");
        bar.setAttribute("aria-label",t.evaluated?label+": "+t.correct+" encerts sense ajuda, "+t.guided+" resolts amb ajuda, "+(t.wrong+t.revealed)+" errors o resolucions":"Sense intents");
        if(t.evaluated){
          for(const [cls,x] of [["independent",t.correct],["assisted",t.guided],["missed",t.wrong+t.revealed]]){
            if(x){const seg=n("span",undefined,cls);seg.style.width=(100*x/t.evaluated)+"%";bar.append(seg);}
          }
        }
        row.append(top,bar);
        if(t.omitted)row.append(n("small",t.omitted+" en blanc","activity-meta"));
        rows.append(row);
      }
    }
    function renderHistory(data){
      const target=el("history-list");target.replaceChildren();
      const items=data.sessions.slice().reverse();
      if(!items.length){target.append(n("div","Encara no has completat cap autoavaluació.","empty-state"));}
      for(const s of items.slice(0,historyLimit)){
        const item=n("details",undefined,"history-item"),summary=n("summary",undefined,"history-summary"),info=n("span",undefined,"history-info");
        info.append(n("strong",s.block==="energia"?"Energia, treball i potència":"Màquines simples"),n("small",date(s.date)+" · "+(P.LEVELS[s.level]||"Tots els nivells")+(s.tags.length?" · "+s.tags.join(", "):""),"activity-meta"));
        const score=n("strong",s.correct+"/"+s.total+" · "+Math.round(100*s.correct/s.total)+" %","history-score");summary.append(info,score);
        item.append(summary);
        const body=n("div",undefined,"history-body");
        body.append(n("p","Encerts: "+s.correct+" · Errors: "+s.wrong+" · En blanc: "+s.omitted+(s.requested>s.total?" · Disponibles: "+s.total+" de "+s.requested:""),"activity-meta"));
        for(const [i,a] of s.questions.entries()){
          const q=all.get(a.key),entry=n("div",undefined,"session-question");
          entry.append(n("strong",(i+1)+". "+(a.prompt||q?.question||a.key)),n("p",P.OUTCOMES[a.outcome]+": "+a.given,a.outcome==="correct"?"good":"error"));
          if(a.outcome!=="correct")entry.append(n("p","Resposta correcta: "+a.expected));
          if(q&&a.outcome==="wrong")entry.append(link("Torna a practicar","practica.html?error="+encodeURIComponent(a.key)));
          body.append(entry);
        }
        item.append(body);target.append(item);
      }
      el("history-more").hidden=items.length<=historyLimit;
      const recent=el("recent-activity");recent.replaceChildren();
      const acts=data.attempts.filter(a=>a.mode!=="exam").slice(-20).reverse();
      if(!acts.length)recent.append(n("p","Encara no hi ha activitat de pràctica.","empty-state"));
      for(const a of acts){const row=n("div",undefined,"recent-row"),info=n("span");info.append(n("strong",P.TOPICS[a.topic]),n("small",date(a.date)+" · "+P.MODES[a.mode],"activity-meta"));row.append(info,n("span",P.OUTCOMES[a.outcome],a.outcome==="correct"?"good":a.outcome==="wrong"?"error":"activity-meta"));recent.append(row);}
    }
    function renderErrors(data){
      const allErrors=Object.values(data.errors),pending=allErrors.filter(e=>e.pending);
      el("error-count").textContent=pending.length+" pendents · "+(allErrors.length-pending.length)+" corregits";
      const reviewAll=el("review-all");reviewAll.hidden=!pending.some(e=>e.kind==="fixed"&&all.has(e.key));
      const status=el("error-status").value,topic=el("error-topic").value,kind=el("error-kind").value;
      const errors=allErrors.filter(e=>(status==="all"||(status==="pending"?e.pending:!e.pending))&&(topic==="all"||e.topic===topic)&&(kind==="all"||e.kind===kind)).sort((a,b)=>b.lastDate.localeCompare(a.lastDate));
      const list=el("error-list");list.replaceChildren();
      if(!errors.length){list.append(n("div",allErrors.length?"No hi ha errors amb aquests filtres.":"El quadern és buit. Els errors de la pràctica i de l’autoavaluació apareixeran aquí.","empty-state"));return;}
      for(const e of errors){
        const card=n("article",undefined,"notebook-item"),head=n("div",undefined,"notebook-meta");
        head.append(n("span",P.TOPICS[e.topic]+" · "+P.LEVELS[e.level]+" · "+(e.kind==="fixed"?"Test":"Generatiu"),"activity-meta"),n("span",e.pending?"Pendent":"Corregit",e.pending?"progress-badge pending":"progress-badge resolved"));
        card.append(head,n("h3",e.prompt||"Concepte a repassar"),n("p",e.times+" "+(e.times===1?"registre":"registres")+" · Últim: "+date(e.lastDate)+(e.resolvedDate?" · Corregit: "+date(e.resolvedDate):""),"activity-meta"));
        const details=n("details",undefined,"notebook-resolution");details.append(n("summary","Revisa l'últim error i la resolució"));
        details.append(n("p",(e.lastOutcome==="revealed"?"Resolució consultada. ":"La teva resposta: ")+(e.given||"Sense resposta")),n("p","Resposta correcta: "+e.expected,"good"),n("p",e.solution));card.append(details);
        const actions=n("div",undefined,"activity-actions");
        if(e.kind==="fixed"&&all.has(e.key))actions.append(link("Reintenta la pregunta","practica.html?error="+encodeURIComponent(e.key),"btn btn-primary"));
        if(e.kind==="generated")actions.append(link("Genera un problema similar","generatius.html?tema="+encodeURIComponent(e.topic)+"&nivell="+encodeURIComponent(e.level),"btn btn-primary"));
        actions.append(link("Consulta la teoria","teoria/"+e.topic+".html"));
        card.append(actions);list.append(card);
      }
    }
    function render(){
        const data=P.read(),report=P.report();
        el("storage-notice").textContent=report.persistent?(report.file?"Còpia local: el progrés pot quedar separat entre fitxers segons el navegador. Utilitza les còpies JSON si cal.":"Les dades es desen localment al teu navegador, també quan treballes sense connexió."):"No es pot utilitzar l'emmagatzematge del navegador. Exporta una còpia abans de sortir.";
        renderSummary(data);renderHistory(data);renderErrors(data);
    }
    for(const [key,label] of Object.entries(P.TOPICS))el("error-topic").add(new Option(label,key));
    ["error-status","error-topic","error-kind"].forEach(id=>el(id).addEventListener("change",()=>renderErrors(P.read())));
    el("history-more").addEventListener("click",()=>{historyLimit+=10;renderHistory(P.read());});
    el("progress-export").addEventListener("click",()=>P.download());
    el("progress-reset").addEventListener("click",()=>{
      if(!confirm("Vols esborrar totes les dades locals de progrés, l'historial i el quadern? Aquesta acció no es pot desfer."))return;
      const saved=P.reset();historyLimit=10;render();el("data-status").textContent=saved?"Dades locals esborrades.":"S'han esborrat les dades de la sessió, però no s'ha pogut confirmar l'esborrat persistent.";
    });
    el("progress-import").addEventListener("change",async e=>{
      const file=e.target.files?.[0];if(!file)return;
      if(file.size>8*1024*1024){el("data-status").textContent="La còpia és massa gran.";return;}
      try{
        const ok=P.merge(await file.text());
        if(!ok){el("data-status").textContent="El fitxer no és una còpia de progrés vàlida.";return;}
        render();el("data-status").textContent=P.report().persistent?"Còpia combinada amb l'historial local.":"Còpia oberta, però no s'ha pogut desar permanentment.";
      }catch(error){el("data-status").textContent="No s'ha pogut llegir el fitxer.";}
      finally{e.target.value="";}
    });
    window.addEventListener("storage",e=>{if(e.key===P.KEY||e.key===null)render();});
    render();
});
