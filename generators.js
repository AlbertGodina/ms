// Plantilles de problemes, calculades en el navegador.
const GENERATORS = (function generatorModule() {
  const TOPICS={energia:"Energia i transformacions",treball:"Treball mecànic",potencia:"Potència",rendiment:"Rendiment energètic",palanca:"Palanques","pla-inclinat":"Pla inclinat",politges:"Politges i polispasts"};
  const LEVELS={basic:"Bàsic",mitja:"Intermedi",avancat:"Avançat"};
  const fmt=n=>Number(n.toFixed(2)).toLocaleString("ca-ES",{maximumFractionDigits:2,useGrouping:false});
  function generate(topic,level,rng=Math.random){
    const r=(a,b,s=1)=>a+s*Math.floor(rng()*(Math.floor((b-a)/s)+1));
    const pick=a=>a[r(0,a.length-1)];
    const f=(label,unit,answer)=>({label,unit,answer});
    const make=(prompt,fields,hints,steps)=>({topic,level,prompt,fields,hints,steps});
    // Common quantities are sampled from ranges designed to be physically possible.
    const m=r(10,80,5),h=r(1,5),g=10,R=m*g,d=r(4,20),F=r(20,120,10),t=r(5,25,5),
      eta=r(50,90,5),E=r(200,1500,100),p=r(100,600,50),k=pick([2,4,6]),dr=r(10,40,5),df=dr*r(2,5),
      L=h*r(2,5),fr=r(10,50,5),w=R*h,P=w/t,u=E*eta/100;
    switch(topic+"|"+level){
      case "energia|basic":{
        const scenarios=[
          ["Una pilota cau sense fregament amb l'aire.","Potencial gravitatòria → cinètica","Perd altura i guanya velocitat."],
          ["Una bateria alimenta un motor que fa girar una roda.","Química → elèctrica → mecànica","La bateria emmagatzema energia química i el motor produeix moviment."],
          ["Una bicicleta s'atura amb frens de fregament.","Cinètica → interna o tèrmica","El fregament escalfa les peces i l'entorn."],
          ["Un panell fotovoltaic rep llum solar.","Radiant → elèctrica","El panell converteix part de l'energia radiant en energia elèctrica."],
          ["Carreguem una bateria.","Elèctrica → química","S'emmagatzema energia mitjançant canvis químics."],
          ["Una goma estirada es deixa anar.","Potencial elàstica → cinètica","L'energia associada a la deformació causa moviment."],
          ["Un LED rep energia del circuit i il·lumina.","Elèctrica → radiant i tèrmica","La llum és el resultat útil; una part de l'energia s'associa a l'escalfament."]
        ];
        const s=pick(scenarios),opts=[s[1]],other=scenarios.filter(x=>x!==s).map(x=>x[1]);
        while(opts.length<4)opts.push(other.splice(r(0,other.length-1),1)[0]);
        for(let i=3;i>0;i--){const j=r(0,i);[opts[i],opts[j]]=[opts[j],opts[i]];}
        return make(s[0]+" Quina cadena de transformacions és la més adequada?",[{label:"Transformació",options:opts,answer:opts.indexOf(s[1])}],["Identifica la forma d'energia inicial.","Quin canvi produeix el dispositiu o el moviment?","Relaciona la forma inicial amb la final."],[s[2],s[1]+"."]);
      }
      case "energia|mitja":{
        const loss=r(20,100,10);
        return make(`Un aparell rep ${E} J i dissipa ${loss} J. Si no acumula energia, quanta energia útil proporciona?`,[f("Energia útil","J",E-loss)],["Separa l'energia útil de la no útil.","E entrada = E útil + E no útil.",`E útil = ${E} − ${loss}.`],[`E útil = ${E} − ${loss} = ${E-loss} J.`]);
      }
      case "energia|avancat":{
        const a=r(10,30,5),b=r(10,30,5),mid=E*(1-a/100),out=mid*(1-b/100);
        return make(`Una bateria transfereix ${E} J a un sistema. El primer dispositiu dissipa el ${a} % del que rep; un motor rep la resta i dissipa el ${b} % de la seva entrada. Calcula l'energia que rep el motor, l'energia útil final i la no útil total.`,[f("Entrada del motor","J",mid),f("Energia útil final","J",out),f("Energia no útil total","J",E-out)],["Cada percentatge s'aplica a l'entrada del seu dispositiu.","Multiplica cada entrada per 1 − percentatge/100.",`E motor = ${E} · ${fmt(1-a/100)}; aplica el segon percentatge a aquest resultat.`],[`E motor = ${E} · ${fmt(1-a/100)} = ${fmt(mid)} J.`,`E útil = ${fmt(mid)} · ${fmt(1-b/100)} = ${fmt(out)} J.`,`E no útil total = ${E} − ${fmt(out)} = ${fmt(E-out)} J.`]);
      }
      case "treball|basic":
        return make(`Arrossegues una caixa ${d} m amb una força constant de ${F} N paral·lela al moviment. Quin treball fa aquesta força?`,[f("Treball","J",F*d)],["Identifica força i desplaçament.","W = F · d.",`W = ${F} · ${d}.`],[`W = ${F} · ${d} = ${F*d} J.`]);
      case "treball|mitja":
        return make(`Per arrossegar una caixa ${d*100} cm has fet ${F*d} J de treball amb una força constant paral·lela al desplaçament. Quina força has aplicat?`,[f("Força","N",F)],["Passa cm a m.","F = W/d.",`d = ${d} m; F = ${F*d}/${d}.`],[`d = ${d*100}/100 = ${d} m.`,`F = ${F*d}/${d} = ${F} N.`]);
      case "treball|avancat":
        return make(`Eleves una caixa de ${m} kg ${h} m a velocitat constant. Després l'arrossegues ${d} m horitzontalment amb ${F} N en la direcció del moviment. Calcula els treballs de la força aplicada i el total. g = 10 m/s².`,[f("Treball vertical","J",w),f("Treball horitzontal","J",F*d),f("Treball total","J",w+F*d)],["El pes és m · g.","W vertical = m·g·h; W horitzontal = F·d.",`W vertical = ${m}·10·${h}; W horitzontal = ${F}·${d}.`],[`W vertical = ${w} J.`,`W horitzontal = ${F*d} J.`,`W total = ${w} + ${F*d} = ${w+F*d} J.`]);
      case "potencia|basic":
        return make(`Un motor fa ${p*t} J de treball útil en ${t} s. Quina potència mitjana desenvolupa?`,[f("Potència","W",p)],["Identifica treball i temps.","P = W/t.",`P = ${p*t}/${t}.`],[`P = ${p*t}/${t} = ${p} W.`]);
      case "potencia|mitja":{
        const min=r(2,8),kw=r(1,4,0.5);
        return make(`Un motor desenvolupa una potència mecànica constant de ${fmt(kw)} kW durant ${min} min. Quin treball realitza?`,[f("Treball","J",kw*1000*min*60)],["Passa kW a W i minuts a segons.","W = P · t.",`P = ${kw*1000} W; t = ${min*60} s.`],[`W = ${kw*1000} · ${min*60} = ${kw*1000*min*60} J.`]);
      }
      case "potencia|avancat":{
        const t2=t*r(2,3);
        return make(`Dues grues eleven sengles càrregues de ${m} kg fins a ${h} m a velocitat constant. Una tarda ${t} s i l'altra ${t2} s. Calcula el treball útil de cadascuna i les dues potències. g = 10 m/s².`,[f("Treball de cadascuna","J",w),f("Potència primera","W",w/t),f("Potència segona","W",w/t2)],["El treball útil contra el pes és igual en ambdós casos.","W = m·g·h; P = W/t.",`W = ${m}·10·${h}; divideix per cada temps.`],[`W = ${w} J.`,`P1 = ${w}/${t} = ${fmt(w/t)} W.`,`P2 = ${w}/${t2} = ${fmt(w/t2)} W.`]);
      }
      case "rendiment|basic":
        return make(`Una màquina rep ${E} J i proporciona ${fmt(u)} J útils. Quin rendiment té?`,[f("Rendiment","%",eta)],["Identifica l'energia consumida i la útil.","η = E útil/E consumida · 100.",`η = ${fmt(u)}/${E} · 100.`],[`η = ${eta} %.`]);
      case "rendiment|mitja":{
        const pin=r(1,4,0.5)*1000,pu=pin*eta/100;
        return make(`Un motor absorbeix ${fmt(pin/1000)} kW i té un rendiment del ${eta} %. Calcula la potència útil i no útil en watts.`,[f("Potència útil","W",pu),f("Potència no útil","W",pin-pu)],["Converteix kW en W i percentatge en nombre decimal.","P útil = P entrada·η/100; P no útil = P entrada − P útil.",`P entrada = ${pin} W; multiplica per ${fmt(eta/100)}.`],[`P útil = ${fmt(pu)} W.`,`P no útil = ${pin} − ${fmt(pu)} = ${fmt(pin-pu)} W.`]);
      }
      case "rendiment|avancat":
        return make(`Un muntacàrregues eleva ${m} kg a ${h} m en ${t} s a velocitat constant. Rendiment: ${eta} %. Calcula treball útil, potència útil mitjana i energia consumida. g = 10 m/s².`,[f("Treball útil","J",w),f("Potència útil","W",P),f("Energia consumida","J",w/(eta/100))],["Calcula l'augment d'energia potencial.","W útil = m·g·h; P útil = W/t; E entrada = E útil/(η/100).",`W útil = ${m}·10·${h}; divideix per ${t} o per ${fmt(eta/100)}.`],[`W útil = ${w} J.`,`P útil = ${fmt(P)} W.`,`E entrada = ${w}/${fmt(eta/100)} = ${fmt(w/(eta/100))} J.`]);
      case "palanca|basic":
        return make(`Una palanca ideal de primer grau equilibra ${R} N. El braç de resistència és ${dr} cm i el de força ${df} cm. Quina força perpendicular necessites?`,[f("Força aplicada","N",R*dr/df)],["Els braços es mesuren des del suport.","F·dF = R·dR.",`F = ${R}·${dr}/${df}.`],[`F = ${fmt(R*dr/df)} N.`]);
      case "palanca|mitja":
        return make(`Una càrrega de ${R} N és a ${dr} cm del suport. Apliques ${F} N perpendicularment al braç de força. Quin braç de força en metres permet equilibrar la palanca ideal?`,[f("Braç de força","m",R*dr/100/F)],["Converteix el braç de resistència a metres.","dF = R·dR/F.",`dF = ${R}·${fmt(dr/100)}/${F}.`],[`dR = ${fmt(dr/100)} m.`,`dF = ${fmt(R*dr/100/F)} m.`]);
      case "palanca|avancat":
        return make(`Una palanca ideal de primer grau equilibra ${m} kg amb un braç de resistència de ${dr} cm i un braç de força de ${df} cm. Calcula pes, força perpendicular i avantatge mecànic. g = 10 m/s².`,[f("Pes","N",R),f("Força aplicada","N",R*dr/df),f("Avantatge mecànic","",df/dr)],["Converteix massa en pes.","F·dF = R·dR; AM = R/F.",`R = ${m}·10; F = R·${dr}/${df}.`],[`R = ${R} N.`,`F = ${fmt(R*dr/df)} N.`,`AM = ${df}/${dr} = ${fmt(df/dr)}.`]);
      case "pla-inclinat|basic":
        return make(`Una caixa de ${R} N puja a velocitat constant per una rampa ideal de ${L} m que salva ${h} m d'altura. Quina força paral·lela al pla cal aplicar?`,[f("Força","N",R*h/L)],["L és la longitud del pendent.","F·L = R·h.",`F = ${R}·${h}/${L}.`],[`F = ${fmt(R*h/L)} N.`]);
      case "pla-inclinat|mitja":{
        const height=r(50,150,25),force=R/pick([2,4,5]);
        return make(`Una càrrega de ${R} N ha de superar ${height} cm de desnivell amb una força màxima de ${fmt(force)} N. Quina longitud mínima ha de tenir la rampa ideal?`,[f("Longitud","m",R*height/100/force)],["Converteix l'altura en metres.","L = R·h/F.",`L = ${R}·${fmt(height/100)}/${fmt(force)}.`],[`h = ${fmt(height/100)} m.`,`L = ${fmt(R*height/100/force)} m.`]);
      }
      case "pla-inclinat|avancat":{
        const real=R*h/L+fr,win=real*L;
        return make(`Una caixa de ${R} N puja a velocitat constant per una rampa de ${L} m i ${h} m d'altura. El fregament s'oposa al moviment amb ${fr} N constants. Calcula força total, treball d'entrada i rendiment.`,[f("Força total","N",real),f("Treball d'entrada","J",win),f("Rendiment","%",100*w/win)],["Suma el fregament a la força ideal.","F = R·h/L + fregament; W entrada = F·L; η = W útil/W entrada·100.",`F = ${R}·${h}/${L} + ${fr}.`],[`F = ${fmt(real)} N.`,`W entrada = ${fmt(win)} J; W útil = ${w} J.`,`η = ${fmt(100*w/win)} %.`]);
      }
      case "politges|basic":{
        const strands=pick([1,2,4,6]);
        return make(`Una càrrega de ${R} N s'equilibra amb un sistema ideal de ${strands} tram(s) de corda sustentador(s) vertical(s). Quina força cal aplicar?`,[f("Força","N",R/strands)],["Cada tram té la mateixa tensió.","F = R/k.",`F = ${R}/${strands}.`],[`F = ${fmt(R/strands)} N.`]);
      }
      case "politges|mitja":
        return make(`Un polispast ideal de ${k} trams sustentadors eleva ${R} N fins a ${h} m. Determina força i longitud de corda estirada.`,[f("Força","N",R/k),f("Corda estirada","m",k*h)],["Compta els trams sustentadors, no les rodes.","F = R/k; s = k·h.",`F = ${R}/${k}; s = ${k}·${h}.`],[`F = ${fmt(R/k)} N.`,`s = ${k*h} m.`]);
      case "politges|avancat":{
        const s=k*h,win=w/(eta/100);
        return make(`Un polispast de ${k} trams sustentadors i rendiment del ${eta} % eleva ${m} kg una altura de ${h} m a velocitat constant. Corda inextensible i politges de pes negligible. Calcula corda estirada, treball d'entrada i força real mitjana. g = 10 m/s².`,[f("Corda estirada","m",s),f("Treball d'entrada","J",win),f("Força real","N",win/s)],["La relació geomètrica s = k·h no canvia pel fregament.","W útil = m·g·h; W entrada = W útil/(η/100); F = W entrada/s.",`s = ${k}·${h}; W útil = ${m}·10·${h}.`],[`s = ${s} m.`,`W entrada = ${fmt(win)} J.`,`F = ${fmt(win/s)} N.`]);
      }
      default:throw Error("Tema o nivell no vàlid");
    }
  }
  function parse(input){const s=String(input).trim();if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s))return null;const n=Number(s.replace(",","."));return Number.isFinite(n)?n:null;}
  function check(field,value){if(field.options)return String(value)!==""&&Number.isInteger(Number(value))&&Number(value)===field.answer;const n=parse(value);return n!==null&&Math.abs(n-field.answer)<=0.005000001;}
  return {TOPICS,LEVELS,fmt,generate,parse,check};
})();
