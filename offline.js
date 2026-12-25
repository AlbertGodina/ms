(function offlineUI(){
 const script=document.currentScript;
 document.addEventListener("DOMContentLoaded",()=>{
  const status=[...document.querySelectorAll("[data-offline-status]")],buttons=[...document.querySelectorAll("[data-offline-prepare]")];
  const set=(message,state)=>{status.forEach(n=>{n.textContent=message;n.dataset.state=state;});buttons.forEach(b=>{b.disabled=state==="working";b.textContent=state==="ready"?"Comprova la còpia":"Prepara l'ús sense connexió";});};
  if(location.protocol==="file:"){
    set("Còpia local: pots utilitzar aquest recurs sense connexió.","ready");
    buttons.forEach(b=>b.hidden=true);
    document.querySelectorAll("[data-online-download]").forEach(n=>n.hidden=true);
    document.querySelectorAll("[data-local-copy]").forEach(n=>n.hidden=false);
    return;
  }
  if(!("serviceWorker" in navigator)||!window.isSecureContext){set("El navegador no permet desar el web automàticament en aquesta adreça. Utilitza el ZIP.","error");buttons.forEach(b=>b.hidden=true);return;}
  const swURL=new URL("sw.js",script.src);
  let pending=false;
  async function check(repair=false){
    const controller=navigator.serviceWorker.controller;
    if(!controller)return false;
    return new Promise(resolve=>{
      const channel=new MessageChannel(),timer=setTimeout(()=>{channel.port1.close();resolve(false);},repair?30000:5000);
      channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data?.ready===true);};
      controller.postMessage({type:repair?"PREPARE_OFFLINE":"CHECK_OFFLINE"},[channel.port2]);
    });
  }
  function success(){set(navigator.onLine?"Preparat per treballar sense connexió.":"Sense connexió · còpia local disponible.","ready");}
  async function prepare(manual=false){
    if(pending)return;pending=true;
    try{
      if(await check()){success();if(manual){const reg=await navigator.serviceWorker.getRegistration(swURL.href);try{await reg?.update();}catch(e){}}return;}
      set("Desant la teoria i totes les activitats… Mantén la connexió fins que acabi.","working");
      const reg=await navigator.serviceWorker.register(swURL.href);
      if(manual)try{await reg.update();}catch(e){}
      if(navigator.onLine && navigator.serviceWorker.controller && await check(true)){success();return;}
      await Promise.race([navigator.serviceWorker.ready,new Promise(resolve=>setTimeout(resolve,20000))]);
      for(let i=0;i<15;i++){if(await check()){success();return;}await new Promise(r=>setTimeout(r,350));}
      set(navigator.onLine?"No s'ha pogut confirmar una còpia completa. Torna-ho a provar o descarrega el ZIP.":"No hi ha una còpia completa confirmada. Connecta't o utilitza el ZIP.","error");
    }catch(error){set("No s'ha pogut preparar la còpia del navegador. Si tens connexió, prova el ZIP.","error");}
    finally{pending=false;}
  }
  buttons.forEach(b=>b.addEventListener("click",()=>prepare(true)));
  navigator.serviceWorker.addEventListener("controllerchange",async()=>{if(await check())success();});
  window.addEventListener("online",()=>prepare());
  window.addEventListener("offline",async()=>{if(await check())success();else set("Sense connexió: no s'ha confirmat una còpia completa.","error");});
  prepare();
 });
})();
