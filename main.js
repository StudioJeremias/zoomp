const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5531998161852",calmo=matchMedia("(prefers-reduced-motion:reduce)");
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Zoomp e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.6);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// horário de Viçosa
const H=[null,[6,22],[6,22],[6,22],[6,22],[6,22],[8,12]],ND=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],MS=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],cap=s=>s[0].toUpperCase()+s.slice(1);
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,+x.value]));return{a:p.year,m:p.month-1,d:p.day,t:p.hour+p.minute/60,s:new Date(Date.UTC(p.year,p.month-1,p.day)).getUTCDay()}};
const estado=()=>{const{s:d,t}=agora(),o=H[d],on=!!o&&t>=o[0]&&t<o[1];let s;if(on)s=`até as ${o[1]}h de hoje`;else if(o&&t<o[0])s=`abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;s=`abre ${k==1?"amanhã":ND[(d+k)%7]} às ${H[(d+k)%7][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=cap(s);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on))};estado();setInterval(estado,30000);
// zoom: ano, mês, dia, hora
const palco=$("[data-palco]"),tit=$("[data-tit]"),menos=$("[data-menos]"),est={n:0};let origem=[[50,50],[50,50],[50,50]],conta;
const sem=(a,m,d)=>new Date(Date.UTC(a,m,d)).getUTCDay(),ult=(a,m)=>new Date(Date.UTC(a,m+1,0)).getUTCDate();
const horas=(a,m,d)=>{const h=agora(),o=H[sem(a,m,d)];if(!o)return[];const hoje=a==h.a&&m==h.m&&d==h.d;if(Date.UTC(a,m,d)<Date.UTC(h.a,h.m,h.d))return[];return[...Array(o[1]-o[0]).keys()].map(i=>o[0]+i).filter(x=>!hoje||x>h.t)};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bot=(x,fn,on=true)=>{const b=el("button","",x);b.type="button";b.disabled=!on;b.onclick=()=>fn(b);return b};
const nomeDia=()=>`${ND[sem(est.a,est.m,est.d)]}, ${est.d} de ${MS[est.m]}`,noDia=()=>([0,6].includes(sem(est.a,est.m,est.d))?"no ":"na ")+nomeDia();
const camada=[
()=>{const c=el("div","cam ano"),h=agora();for(let i=0;i<12;i++){const a=h.a+Math.floor((h.m+i)/12),m=(h.m+i)%12,dias=[...Array(ult(a,m)).keys()].map(d=>horas(a,m,d+1).length>0),b=bot(cap(MS[m]),b=>entra(1,b,{a,m}),dias.some(Boolean));b.setAttribute("aria-label",`${MS[m]} de ${a}`);const s=el("small");for(let v=0;v<sem(a,m,1);v++)s.append(el("i","v"));dias.forEach(d=>s.append(el("i",d?"":"n")));b.append(s);c.append(b)}return c},
()=>{const c=el("div","cam mes");["D","S","T","Q","Q","S","S"].forEach(x=>c.append(el("span","",x)));for(let d=1;d<=ult(est.a,est.m);d++){const b=bot(d,b=>entra(2,b,{d}),horas(est.a,est.m,d).length>0);b.setAttribute("aria-label",`${d} de ${MS[est.m]}, ${ND[sem(est.a,est.m,d)]}`);if(d==1)b.style.gridColumnStart=sem(est.a,est.m,1)+1;c.append(b)}return c},
()=>{const sab=sem(est.a,est.m,est.d)==6,c=el("div","cam dia"+(sab?" sab":"")),o=H[sem(est.a,est.m,est.d)],ok=horas(est.a,est.m,est.d);for(let h=o[0];h<o[1];h++)c.append(bot(h+"h",b=>entra(3,b,{h}),ok.includes(h)));return c},
()=>{const c=el("div","cam fecho"),a=el("a","btn btn--k","Mandar no WhatsApp");liga(a,`Olá! Vi o site da Zoomp. Quero fazer meu primeiro treino ${noDia()}, às ${est.h}h. Como funciona?`);c.append(el("b","",est.h+"h"),el("p","",cap(nomeDia())+"."),a);return c}];
const X=[1,12,365,8760],TT=[()=>"Os próximos 12 meses",()=>`${cap(MS[est.m])} de ${est.a}`,()=>cap(nomeDia()),()=>"O seu primeiro treino"];
const numero=(de,para)=>{cancelAnimationFrame(conta);const v=$("[data-x]"),f=n=>v.textContent=Math.round(n).toLocaleString("pt-BR");if(calmo.matches||de==para)return f(para);const i=performance.now(),q=t=>{const k=Math.max(0,Math.min(1,(t-i)/520));f(de*Math.pow(para/de,k));if(k<1)conta=requestAnimationFrame(q)};conta=requestAnimationFrame(q)};
const mostra=(n,inicio)=>{const antes=est.n,velho=$(".cam",palco);est.n=n;const novo=camada[n]();palco.append(novo);
if(velho){velho.inert=true;if(calmo.matches||inicio)velho.remove();else{const dentro=n>antes,o=origem[Math.min(n,antes)],op={duration:520,easing:"cubic-bezier(.5,0,.2,1)",fill:"both"};velho.style.transformOrigin=novo.style.transformOrigin=`${o[0]}% ${o[1]}%`;$$(".cam",palco).slice(0,-2).forEach(x=>x.remove());velho.animate([{transform:"none",opacity:1},{transform:`scale(${dentro?6:.16})`,opacity:0}],op).onfinish=()=>velho.remove();novo.animate([{transform:`scale(${dentro?.16:6})`,opacity:0},{transform:"none",opacity:1}],op)}}
tit.textContent=TT[n]();menos.hidden=!n;if(!inicio)tit.focus({preventScroll:true});numero(X[antes],X[n]);
const tr=$("[data-trilha]"),L=["O ano",n>0&&cap(MS[est.m]),n>1&&`Dia ${est.d}`,n>2&&est.h+"h"].filter(Boolean);tr.replaceChildren(...L.map((t,i)=>{const w=el("div");w.append(i<n?bot(t,()=>mostra(i)):el("span","",t));return w}))};
const entra=(n,b,v)=>{const r=palco.getBoundingClientRect(),q=b.getBoundingClientRect();origem[n-1]=[(q.left+q.width/2-r.left)/r.width*100,(q.top+q.height/2-r.top)/r.height*100];Object.assign(est,v);mostra(n)};
menos.onclick=()=>est.n&&mostra(est.n-1);mostra(0,true);
// lente do horário
const rg=$("[data-range]"),rs=$$(".riscos i"),lente=$(".lente");let dia=agora().s;
const foca=()=>{const v=+rg.value,o=H[dia],on=!!o&&v>=o[0]&&v<o[1],tx=`${Math.floor(v)}h${v%1?String(v%1*60).padStart(2,"0"):""}`;rs.forEach((r,i)=>{const h=5+i/4,a=!!o&&h>=o[0]&&h<=o[1],d=(h-v)/1.5;r.className=(a?"a":"")+(h==v?" p":"");r.style.setProperty("--h",((a?.34:.1)+(a?.66:.3)*Math.exp(-d*d)).toFixed(3))});
lente.style.setProperty("--p",(v-5)/18*100+"%");const u=$("[data-hora]");u.textContent=tx;u.append(el("small","",on?"aberta":"fechada"));rg.setAttribute("aria-valuetext",`${tx}, ${on?"aberta":"fechada"}`);$$("[data-d]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d==dia))};
{const{s:d,t}=agora(),o=H[d];if(o&&t>=o[0]&&t<o[1])rg.value=Math.floor(t*4)/4;else{if(!o||t>=o[1])do dia=(dia+1)%7;while(!H[dia]);rg.value=dia==6?10:18}}rg.oninput=foca;$$("[data-d]").forEach(b=>b.onclick=()=>{dia=+b.dataset.d;const o=H[dia];if(o&&(+rg.value<o[0]||+rg.value>=o[1]))rg.value=o[0];foca()});foca();
// mapa em três distâncias
const mp=$(".mapa iframe");$$("[data-z]").forEach(b=>b.onclick=()=>{if(b.getAttribute("aria-pressed")=="true")return;$$("[data-z]").forEach(x=>x.setAttribute("aria-pressed",x==b));mp.src=mp.src.replace(/z=\d+/,"z="+b.dataset.z)});
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
