(function(){
'use strict';
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];

/* ---------- Cardápio (fonte: cardápio digital Anota AI) ---------- */
let MENU={};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=n=>'R$ '+n.toFixed(2).replace('.',',');
const tabs=$('#tabs'), list=$('#menuList');
function render(cat){
  list.innerHTML='';
  MENU[cat].forEach((it,i)=>{
    const d=document.createElement('div');d.className='item';d.style.animationDelay=(i*45)+'ms';
    d.innerHTML=`<div class="item-top"><h4>${esc(it.nome)}${it.tag?`<span class="tag">${esc(it.tag)}</span>`:''}</h4><span class="dots"></span><b>${brl(+it.preco)}</b></div>${it.desc?`<p>${esc(it.desc)}</p>`:''}`;
    list.appendChild(d);
  });
}
fetch('menu.json',{cache:'no-cache'}).then(r=>r.json()).then(data=>{
  MENU=data;
  Object.keys(MENU).forEach((c,i)=>{
    const b=document.createElement('button');b.className='tab'+(i?'':' on');b.textContent=c;b.setAttribute('role','tab');
    b.onclick=()=>{$$('.tab').forEach(t=>t.classList.remove('on'));b.classList.add('on');render(c)};
    tabs.appendChild(b);
  });
  render(Object.keys(MENU)[0]);
}).catch(()=>{list.innerHTML='<p class="sub">Não foi possível carregar o cardápio agora. <a href="https://pedido.anota.ai/loja/dera-burguer?f=msa" target="_blank" rel="noopener" style="text-decoration:underline">Veja no app de pedidos</a>.</p>'});

/* ---------- Loader ---------- */
const hide=()=>$('#loader').classList.add('done');
window.addEventListener('load',()=>setTimeout(hide,1700));
setTimeout(hide,4000);

/* ---------- Nav ---------- */
const nav=$('#nav'),btn=$('#menuBtn'),navLinks=$('.nav nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40),{passive:true});
btn.onclick=()=>{const o=navLinks.classList.toggle('open');btn.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)};
$$('.nav nav a').forEach(a=>a.onclick=()=>{navLinks.classList.remove('open');btn.setAttribute('aria-expanded',false);document.body.classList.remove('lock')});

/* ---------- Aberto / Fechado (America/Sao_Paulo) ---------- */
function status(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  const g=t=>parts.find(p=>p.type===t).value;
  const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday'));
  const now=(+g('hour')%24)*60+(+g('minute'));
  const close=d=>(d===5||d===6)?4*60:60;           // sex/sáb 04h, demais 01h
  const opens=d=>d!==1;                              // segunda fechado
  const prev=(day+6)%7;
  let open=false,msg='';
  if(opens(day)&&now>=18*60){open=true;const c=close(day)+1440;msg='Aberto agora · fecha às '+String(close(day)/60).padStart(2,'0')+'h';}
  else if(opens(prev)&&now<close(prev)){open=true;msg='Aberto agora · fecha às '+String(close(prev)/60).padStart(2,'0')+'h';}
  if(!open){
    msg=(opens(day)&&now<18*60)?'Fechado · abre hoje às 18h':'Fechado · abre amanhã às 18h';
    if(day===0&&now>=18*60||day===1)msg=day===1?'Fechado · abre amanhã às 18h':'Fechado · abre amanhã às 18h';
    if(day===1)msg='Fechado hoje · abrimos amanhã às 18h';
  }
  const el=$('#status');el.className='status '+(open?'open':'closed');$('#statusTxt').textContent=msg;
}
status();setInterval(status,60000);

/* ---------- Reveal on scroll ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.reveal,.reveal-l,.reveal-r').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
$$('.card').forEach((c,i)=>{c.classList.add('reveal');c.style.transitionDelay=i*110+'ms';io.observe(c)});

/* ---------- Count-up ---------- */
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;co.unobserve(e.target);
  const el=e.target,end=+el.dataset.count,dec=+(el.dataset.dec||0),t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(f)})(t0);
}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));

/* ---------- Tilt 3D nos cards ---------- */
if(matchMedia('(hover:hover)').matches){
  $$('.tilt').forEach(c=>{
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`});
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
  const glow=$('.cursor-glow');
  addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true});
  /* parallax do hambúrguer */
  const hb=$('.hero-burger');
  $('.hero').addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5)*22,y=(e.clientY/innerHeight-.5)*22;hb.style.transform=`translate(${x}px,${y}px)`});
}

$('#year').textContent=new Date().getFullYear();
})();
