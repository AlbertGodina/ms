(function labUI(){
 document.addEventListener("DOMContentLoaded",()=>{
  const E=id=>document.getElementById(id),select=E("lab-topic"),controls=E("lab-controls"),canvas=E("lab-canvas"),ctx=canvas.getContext("2d");
  const {models,fmt}=LAB;
  for(const [key,m] of Object.entries(models))select.add(new Option(m.title,key));
  const param=new URLSearchParams(location.search).get("lab");if(Object.prototype.hasOwnProperty.call(models,param))select.value=param;
  let model,state={};
  function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
  function build(){
    model=models[select.value];state={};controls.replaceChildren();
    E("lab-description").textContent=model.intro;E("lab-formula").textContent=model.formula;E("lab-theory").href="teoria/"+model.theory+".html";
    E("lab-challenges").replaceChildren(...model.challenge.map(x=>node("li",x)));
    for(const spec of model.controls){
      state[spec.id]=spec.value;
      const wrap=node("div",undefined,"lab-control"),label=node("label",spec.label),out=node("output",fmt(spec.value)+(spec.unit?" "+spec.unit:""));label.htmlFor="lab-"+spec.id;out.htmlFor=label.htmlFor;
      const top=node("div",undefined,"lab-control-label");top.append(label,out);wrap.append(top);
      const input=node(spec.choices?"select":"input");input.id=label.htmlFor;
      if(spec.choices){spec.choices.forEach(([val,label])=>input.add(new Option(label,String(val))));input.value=String(spec.value);}
      else{input.type="range";input.min=String(spec.min);input.max=String(spec.max);input.step=String(spec.step);input.value=String(spec.value);}
      input.addEventListener("input",()=>{state[spec.id]=Number(input.value);out.textContent=fmt(state[spec.id])+(spec.unit?" "+spec.unit:"");render();});
      wrap.append(input);controls.append(wrap);
    }
    render();
  }
  function draw(key,a,o){
    if(!ctx)return;
    const c=ctx,W=760,H=325;
    const css=getComputedStyle(document.documentElement),ink=css.getPropertyValue("--ink").trim(),accent=css.getPropertyValue("--accent").trim(),muted=css.getPropertyValue("--muted").trim(),lineColor=css.getPropertyValue("--line-strong").trim(),ok=css.getPropertyValue("--ok").trim(),err=css.getPropertyValue("--err").trim();
    c.clearRect(0,0,W,H);c.lineCap="round";c.lineJoin="round";
    function line(x1,y1,x2,y2,color=ink,width=3){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
    function text(t,x,y,color=ink,size=20,align="center"){c.fillStyle=color;c.font=`600 ${size}px system-ui, sans-serif`;c.textAlign=align;c.textBaseline="middle";c.fillText(t,x,y);}
    function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
    function circle(x,y,r,color=muted){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=3;c.stroke();}
    function arrow(x1,y1,x2,y2,color=accent){line(x1,y1,x2,y2,color,3.5);const dir=Math.atan2(y2-y1,x2-x1);c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-13*Math.cos(dir-0.45),y2-13*Math.sin(dir-0.45));c.lineTo(x2-13*Math.cos(dir+0.45),y2-13*Math.sin(dir+0.45));c.closePath();c.fillStyle=color;c.fill();}
    function tri(x,y,size){c.beginPath();c.moveTo(x,y);c.lineTo(x-size,y+size);c.lineTo(x+size,y+size);c.closePath();c.fillStyle=muted;c.fill();}
    function dim(x1,y,x2,label){line(x1,y,x2,y,lineColor,1.5);line(x1,y-5,x1,y+5,lineColor,1.5);line(x2,y-5,x2,y+5,lineColor,1.5);text(label,(x1+x2)/2,y+20,muted,18);}
    if(key==="palanca"){
      const scale=570/(a.df+a.dr),left=95,pivot=left+a.dr*scale,right=left+(a.dr+a.df)*scale;
      line(left,150,right,150,muted,12);tri(pivot,158,30);line(pivot-50,190,pivot+50,190,lineColor,3);
      rect(left-24,111,48,32,err);arrow(left,52,left,106,err);arrow(right,52,right,141,accent);
      text("R = "+fmt(a.R)+" N",left,30,err,19);text("F = "+fmt(o.F)+" N",right,30,accent,19);
      dim(left,213,pivot,fmt(a.dr)+" m");dim(pivot,213,right,fmt(a.df)+" m");
      text("Moment: "+fmt(o.M)+" N·m a cada costat",W/2,285,ink,23);
    }else if(key==="pla-inclinat"){
      const base=520,rise=base*a.h/Math.sqrt(a.L*a.L-a.h*a.h),scale=Math.min(1,205/rise),bw=base*scale,bh=rise*scale;
      const x=95,y=255,x2=x+bw,y2=y-bh;
      c.beginPath();c.moveTo(x,y);c.lineTo(x2,y);c.lineTo(x2,y2);c.closePath();c.fillStyle=css.getPropertyValue("--accent-soft").trim();c.fill();
      line(x,y,x2,y2,accent,4);line(x,y,x2,y,lineColor,2);line(x2,y,x2,y2,lineColor,2);
      const ang=Math.atan2(y2-y,x2-x),bx=x+bw*0.52,by=y-bh*.52;
      c.save();c.translate(bx,by);c.rotate(ang);rect(-32,-42,64,40,muted);c.restore();
      arrow(bx,by-25,bx+Math.cos(ang)*105,by-25+Math.sin(ang)*105,accent);
      arrow(bx,by-10,bx,by+65,err);
      if(a.fr>0)arrow(bx-25,by-8,bx-25-Math.cos(ang)*75,by-8-Math.sin(ang)*75,muted);
      text("F = "+fmt(o.F)+" N",W/2,22,accent,22);text("R = "+fmt(a.R)+" N",140,295,err,19);text("L = "+fmt(a.L)+" m",420,295,muted,19);text("h = "+fmt(a.h)+" m",Math.min(x2+55,690),Math.max(46,(y+y2)/2),ink,18);
    }else if(key==="politges"){
      const top=70,bottom=203,blue=accent;
      line(70,23,690,23,muted,6);
      if(a.k===1){
        const x=380,rad=42;line(x,23,x,top,muted,5);circle(x,top,rad);
        c.beginPath();c.moveTo(x-rad,205);c.lineTo(x-rad,top);c.arc(x,top,rad,Math.PI,0);c.lineTo(x+rad,163);c.strokeStyle=blue;c.lineWidth=4;c.stroke();
        rect(x-rad-36,205,72,48,err);arrow(x+rad,163,x+rad,230,blue);text("R",x-rad,229,css.getPropertyValue("--on-accent").trim(),21);text("F",x+rad+28,230,blue,23);
      }else{
        const n=a.k,spacing=70,start=380-(n-1)*spacing/2,rad=spacing/2;
        line(start,23,start,top,muted,4);
        for(let i=0;i<n;i++){const x=start+i*spacing;line(x,top,x,bottom,blue,4);text(String(i+1),x,134,ink,18);}
        for(let i=0;i<n;i+=2){const cx=start+(i+.5)*spacing;circle(cx,bottom,rad);c.beginPath();c.arc(cx,bottom,rad,Math.PI,0,true);c.strokeStyle=blue;c.lineWidth=4;c.stroke();line(cx,bottom,cx,250,muted,3);}
        for(let i=1;i<n-1;i+=2){const cx=start+(i+.5)*spacing;circle(cx,top,rad);line(cx,23,cx,top,muted,3);c.beginPath();c.arc(cx,top,rad,Math.PI,0);c.strokeStyle=blue;c.lineWidth=4;c.stroke();}
        const last=start+(n-1)*spacing;arrow(last,top,last,39,blue);text("F",last+26,37,blue,22);
        line(start+rad,250,last-rad,250,muted,5);rect(342,250,76,45,err);text("R",380,273,css.getPropertyValue("--on-accent").trim(),21);
      }
      text("Trams = "+a.k,95,300,muted,20,"left");text("s = "+fmt(o.s)+" m",665,300,blue,20,"right");
    }else if(key==="rendiment"){
      // A flux with proportional output widths; at 100% the loss branch vanishes.
      const total=160,uy=total*a.eta/100,ly=total-uy,x1=75,x2=300,x3=660,y=82;
      rect(x1,y,x2-x1,total,muted);
      function ribbon(y0,th,targetY,color){if(th<=0)return;c.beginPath();c.moveTo(x2,y0);c.bezierCurveTo(420,y0,505,targetY,x3,targetY);c.lineTo(x3,targetY+th);c.bezierCurveTo(505,targetY+th,420,y0+th,x2,y0+th);c.closePath();c.fillStyle=color;c.fill();}
      ribbon(y,uy,45,ok);ribbon(y+uy,ly,240-ly/2,err);
      text(fmt(a.E)+" J",185,55,ink,21);text("Entrada",185,266,muted,20);
      text("Útil: "+fmt(o.u)+" J",620,22,ok,20,"right");
      text("No útil: "+fmt(o.loss)+" J",680,310,err,20,"right");
    }else{
      const data=[["Grua A",o.P1,a.t1],["Grua B",o.P2,a.t2]],max=Math.max(o.P1,o.P2);
      text("Treball útil de cadascuna: "+fmt(o.w)+" J",380,28,ink,23);
      data.forEach(([name,p,t],i)=>{const y=88+i*108; text(name,35,y,ink,21,"left");rect(160,y-15,440,30,lineColor);rect(160,y-15,440*p/max,30,i?muted:accent);text(fmt(p)+" W",747,y,ink,20,"right");text("Temps: "+fmt(t)+" s",160,y+38,muted,18,"left");});
      text("Longitud de barra proporcional a la potència",380,300,muted,18);
    }
  }
  function render(){
    const out=model.calc(state);
    E("lab-results").replaceChildren(...out.rows.map(r=>{const card=node("div",undefined,"lab-result");card.append(node("span",r.label),node("strong",fmt(r.value)+(r.unit?" "+r.unit:"")));return card;}));
    canvas.setAttribute("aria-label",model.title+". "+out.rows.map(r=>r.label+": "+fmt(r.value)+" "+r.unit).join(". "));
    draw(select.value,state,out);
  }
  select.addEventListener("change",build);E("lab-reset").addEventListener("click",build);
  new MutationObserver(()=>{if(model)render();}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  if(window.matchMedia)window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if(model)render();});
  build();
 });
})();
