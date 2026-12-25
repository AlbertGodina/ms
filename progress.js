/* Seguiment formatiu local. No identifica l'alumnat ni envia dades a servidors. */
const PROGRESS = (() => {
    const KEY = "fisica-en-accio.progres.v1";
    const VERSION = 1, MAX_ATTEMPTS = 4000, MAX_SESSIONS = 200, MAX_ERRORS = 126;
    const TOPICS = {
        energia: "Energia i transformacions", treball: "Treball mecànic", potencia: "Potència",
        rendiment: "Rendiment energètic", palanca: "Palanques", "pla-inclinat": "Pla inclinat", politges: "Politges i polispasts"
    };
    const LEVELS = { basic: "Bàsic", mitja: "Intermedi", avancat: "Avançat" };
    const TAGS = {
        "transformacions d'energia": "energia", treball: "treball", "potència": "potencia",
        rendiment: "rendiment", palanca: "palanca", "pla inclinat": "pla-inclinat", politja: "politges"
    };
    const MODES = { practice: "Pràctica", exam: "Autoavaluació", review: "Quadern d'errors", generated: "Problemes generatius" };
    const OUTCOMES = { correct: "Encert sense ajuda", guided: "Resolt amb ajuda", wrong: "Incorrecte", omitted: "En blanc", revealed: "Resolució consultada" };
    const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
    const empty = () => ({ version: VERSION, attempts: [], sessions: [], errors: {} });
    let fallback = empty(), persistent = true;
    const str = (v, max=2000) => typeof v === "string" ? v.slice(0,max) : "";
    const iso = v => typeof v==="string" && Number.isFinite(Date.parse(v)) ? new Date(v).toISOString() : "";
    const int = (v,min,max) => Number.isInteger(v) && v>=min && v<=max;
    const fixedId = id => typeof id==="string" && /^(energia|maquines)-\d{3}$/.test(id);
    const generatedId = (topic,level) => "gen-"+topic+"-"+level;
    function validIdentity(a) {
        return a && own(TOPICS,a.topic) && own(LEVELS,a.level) &&
            (a.kind==="fixed" ? fixedId(a.key) : a.kind==="generated" && a.key===generatedId(a.topic,a.level));
    }
    function cleanAttempt(a) {
        if (!validIdentity(a) || !own(MODES,a.mode) || !own(OUTCOMES,a.outcome) || !iso(a.date)) return null;
        return {key:a.key,kind:a.kind,topic:a.topic,level:a.level,mode:a.mode,outcome:a.outcome,date:iso(a.date),
            prompt:str(a.prompt,1200), given:str(a.given,500), expected:str(a.expected,500), solution:str(a.solution,2000),
            hints:int(a.hints,0,3)?a.hints:0};
    }
    function cleanSession(s) {
        if (!s || !iso(s.date) || !["energia","maquines"].includes(s.block) || !(s.level==="tots"||own(LEVELS,s.level)) ||
            ![5,10,15,20].includes(s.requested) || !int(s.total,1,20) || s.total>s.requested ||
            !int(s.correct,0,s.total) || !int(s.wrong,0,s.total) || !int(s.omitted,0,s.total) ||
            s.correct+s.wrong+s.omitted!==s.total || !Array.isArray(s.tags) || !Array.isArray(s.questions) || s.questions.length!==s.total) return null;
        let questions=s.questions.map(cleanAttempt);
        if(questions.some(a=>!a||a.mode!=="exam"||a.kind!=="fixed"||!["correct","wrong","omitted"].includes(a.outcome)) || new Set(questions.map(a=>a.key)).size!==s.total) return null;
        if(questions.filter(a=>a.outcome==="correct").length!==s.correct || questions.filter(a=>a.outcome==="wrong").length!==s.wrong) return null;
        return {date:iso(s.date),block:s.block,level:s.level,requested:s.requested,total:s.total,correct:s.correct,wrong:s.wrong,omitted:s.omitted,
            tags:s.tags.filter(t=>typeof t==="string").slice(0,20).map(t=>str(t,80)),questions};
    }
    function cleanError(e) {
        if(!validIdentity(e)||!iso(e.lastDate)||!int(e.times,1,1000000000)||typeof e.pending!=="boolean")return null;
        return {key:e.key,kind:e.kind,topic:e.topic,level:e.level,lastDate:iso(e.lastDate),times:e.times,pending:e.pending,
            lastOutcome:e.lastOutcome==="revealed"?"revealed":"wrong",resolvedDate:e.pending?"":iso(e.resolvedDate),
            prompt:str(e.prompt,1200),given:str(e.given,500),expected:str(e.expected,500),solution:str(e.solution,2000)};
    }
    function normalize(raw, strict=false) {
        if(!raw||raw.version!==VERSION||!Array.isArray(raw.attempts)||!Array.isArray(raw.sessions)||!raw.errors||typeof raw.errors!=="object"||Array.isArray(raw.errors)) return strict?null:empty();
        if(raw.attempts.length>MAX_ATTEMPTS||raw.sessions.length>MAX_SESSIONS||Object.keys(raw.errors).length>MAX_ERRORS) {
            if(strict)return null;
        }
        let attempts=raw.attempts.slice(-MAX_ATTEMPTS).map(cleanAttempt),sessions=raw.sessions.slice(-MAX_SESSIONS).map(cleanSession);
        if(strict&&(attempts.some(a=>!a)||sessions.some(s=>!s)))return null;
        const errors={};
        for(const [key,value] of Object.entries(raw.errors).slice(-MAX_ERRORS)){
            const e=cleanError(value);
            if(!e||e.key!==key){if(strict)return null;continue;}
            errors[key]=e;
        }
        return {version:VERSION,attempts:attempts.filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date)),sessions:sessions.filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date)),errors};
    }
    function read() {
        if(!persistent)return fallback;
        try{
            const raw=localStorage.getItem(KEY);
            fallback=raw?normalize(JSON.parse(raw)):empty();
        }catch(e){persistent=false;}
        return fallback;
    }
    function write(data) {
        fallback=data;
        try{
            localStorage.setItem(KEY,JSON.stringify(data));persistent=true;
        }catch(e){persistent=false;}
        return persistent;
    }
    function report(){return {persistent,file:typeof location!=="undefined"&&location.protocol==="file:"};}
    function fixed(q,answer,mode="practice",hints=0,date=new Date().toISOString()) {
        const topic=q.tags.map(t=>TAGS[t]).find(Boolean);
        if(!topic||!fixedId(q.id))throw Error("Pregunta sense identificador estable o tema");
        const omitted=answer===null;
        const outcome=omitted?"omitted":answer===q.correct?(hints?"guided":"correct"):"wrong";
        return {kind:"fixed",key:q.id,topic,level:q.nivell,mode,outcome,date,prompt:q.question,
            given:omitted?"No s'ha respost":q.options[answer]||"",expected:q.options[q.correct],solution:q.explanation,hints};
    }
    function generated(q,outcome,values,hints,date=new Date().toISOString()){
        const fmt = (f,i,result) => {
            const input=result?f.answer:values[i]; let val;
            if(input===undefined||input===null||input==="")val="Sense resposta";
            else if(f.options)val=f.options[Number(input)]||"Sense resposta";
            else val=result?Number(input.toFixed(2)).toLocaleString("ca-ES",{maximumFractionDigits:2}):String(input);
            return f.label+": "+val+(f.unit?" "+f.unit:"");
        };
        return {kind:"generated",key:generatedId(q.topic,q.level),topic:q.topic,level:q.level,mode:"generated",outcome,date,
            prompt:q.prompt,given:q.fields.map((f,i)=>fmt(f,i,false)).join(" · "),expected:q.fields.map((f,i)=>fmt(f,i,true)).join(" · "),solution:q.steps.join(" "),hints};
    }
    function apply(data,a){
        data.attempts.push(a);
        // Keep compact event facts for the history; detailed responses are stored only in errors and completed sessions.
        const entry=data.attempts[data.attempts.length-1];
        data.attempts[data.attempts.length-1]={...entry,prompt:"",given:"",expected:"",solution:""};
        if(data.attempts.length>MAX_ATTEMPTS)data.attempts.splice(0,data.attempts.length-MAX_ATTEMPTS);
        const existing=data.errors[a.key];
        if(a.outcome==="wrong"||a.outcome==="revealed") {
            data.errors[a.key]={key:a.key,kind:a.kind,topic:a.topic,level:a.level,lastDate:a.date,times:Math.min((existing?.times||0)+1,1000000000),pending:true,
                lastOutcome:a.outcome,resolvedDate:"",prompt:a.prompt,given:a.given,expected:a.expected,solution:a.solution};
        }else if(a.outcome==="correct"&&existing?.pending){
            existing.pending=false;existing.resolvedDate=a.date;
        }
    }
    function record(attempt){
        const valid=cleanAttempt(attempt);if(!valid)throw Error("Intent no vàlid");
        const d=read();apply(d,valid);return write(d);
    }
    function recordExam(questions,answers,config){
        const date=new Date().toISOString();
        const results=questions.map((q,i)=>fixed(q,answers[i],"exam",0,date));
        const count=outcome=>results.filter(r=>r.outcome===outcome).length;
        const session=cleanSession({date,block:config.block,level:config.level,requested:config.requested,tags:config.tags,total:results.length,
            correct:count("correct"),wrong:count("wrong"),omitted:count("omitted"),questions:results});
        if(!session)throw Error("Autoavaluació no vàlida");
        const d=read();session.questions.forEach(a=>apply(d,a));d.sessions.push({...session,questions:session.questions.map(a=>({...a,solution:""}))});
        if(d.sessions.length>MAX_SESSIONS)d.sessions.splice(0,d.sessions.length-MAX_SESSIONS);
        write(d);return session;
    }
    function stats(attempts){
        const count=outcome=>attempts.filter(a=>a.outcome===outcome).length;
        const correct=count("correct"),wrong=count("wrong"),guided=count("guided"),revealed=count("revealed"),omitted=count("omitted");
        const evaluated=correct+wrong+guided+revealed;
        return {correct,wrong,guided,revealed,omitted,evaluated,total:attempts.length,accuracy:evaluated?100*correct/evaluated:null};
    }
    function backup(){return JSON.stringify(read(),null,2);}
    function restore(json) {
        let data;
        try {data=normalize(JSON.parse(json),true);}catch(e){return false;}
        if(!data)return false;
        write(data);return true;
    }
    function merge(json){
        let incoming;
        try{incoming=normalize(JSON.parse(json),true);}catch(e){return false;}
        if(!incoming)return false;
        const current=read(), combined=empty();
        const unique=(list,key,limit)=>[...new Map(list.map(v=>[key(v),v])).values()].sort((a,b)=>a.date.localeCompare(b.date)).slice(-limit);
        combined.attempts=unique([...current.attempts,...incoming.attempts],a=>JSON.stringify([a.date,a.key,a.mode,a.outcome,a.hints]),MAX_ATTEMPTS);
        combined.sessions=unique([...current.sessions,...incoming.sessions],s=>JSON.stringify([s.date,s.questions.map(a=>[a.key,a.outcome,a.given])]),MAX_SESSIONS);
        for(const key of new Set([...Object.keys(current.errors),...Object.keys(incoming.errors)])){
            const a=current.errors[key],b=incoming.errors[key];
            if(!a||!b){combined.errors[key]={...(a||b)};continue;}
            const latest=a.lastDate>=b.lastDate?a:b;
            const resolved=[a.resolvedDate,b.resolvedDate].filter(Boolean).sort().pop()||"";
            const pending=!resolved||resolved<=latest.lastDate;
            const count=combined.attempts.filter(x=>x.key===key&&(x.outcome==="wrong"||x.outcome==="revealed")).length;
            combined.errors[key]={...latest,pending,resolvedDate:pending?"":resolved,times:Math.max(a.times,b.times,count)};
        }
        // If a correction from another, independent copy happened later, it can also close the imported error.
        for(const e of Object.values(combined.errors)){
            const latestCorrect=combined.attempts.filter(a=>a.key===e.key&&a.outcome==="correct").at(-1);
            if(latestCorrect&&latestCorrect.date>e.lastDate){e.pending=false;e.resolvedDate=latestCorrect.date;}
        }
        write(combined);return true;
    }
    function reset(){const d=empty();fallback=d;try{localStorage.removeItem(KEY);persistent=true;}catch(e){persistent=false;}return persistent;}
    function download(){
        const blob=new Blob([backup()],{type:"application/json"});
        const url=URL.createObjectURL(blob),a=document.createElement("a");
        a.href=url;a.download="fisica-en-accio-progres-"+new Date().toISOString().slice(0,10)+".json";
        document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
    }
    function bindImport(input,status,callback=()=>{}){
        input.addEventListener("change",async e=>{
            const file=e.target.files?.[0];if(!file)return;
            try{
                if(file.size>8*1024*1024){status.textContent="La còpia és massa gran.";return;}
                if(!merge(await file.text())){status.textContent="El fitxer no és una còpia de progrés vàlida.";return;}
                callback();
                status.textContent=report().persistent?"Còpia combinada amb l'historial local.":"Còpia oberta, però no s'ha pogut desar permanentment.";
            }catch(error){status.textContent="No s'ha pogut llegir el fitxer.";}
            finally{e.target.value="";}
        });
    }
    return {KEY,TOPICS,LEVELS,TAGS,MODES,OUTCOMES,read,record,fixed,generated,recordExam,stats,backup,restore,merge,reset,report,download,bindImport,limits:{attempts:MAX_ATTEMPTS,sessions:MAX_SESSIONS}};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=PROGRESS;
