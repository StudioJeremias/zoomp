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
// mapa em três distâncias
const mp=$(".mapa iframe");$$("[data-z]").forEach(b=>b.onclick=()=>{if(b.getAttribute("aria-pressed")=="true")return;$$("[data-z]").forEach(x=>x.setAttribute("aria-pressed",x==b));mp.src=mp.src.replace(/z=\d+/,"z="+b.dataset.z)});
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
