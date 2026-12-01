(function(){
'use strict';
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];

/* ---------- Cardápio (fonte: cardápio digital Anota AI) ---------- */
const MENU={
 "Artesanais do Dera":[
  ["Costela Salada","Pão, hambúrguer de costela 160g, alface, tomate, presunto, queijo e molho especial.",38,"Novo"],
  ["Costela BIG","Pão, hambúrguer de costela 160g, rúcula, vinagrete, cebola, queijo e molho especial.",38,"Novo"],
  ["Costela Bacon","Pão, hambúrguer de costela 160g, alface, tomate, bacon, presunto, queijo e molho especial.",42,"Novo"],
  ["Costela Supremo","Pão, 2 hambúrgueres de costela 160g, rúcula, vinagrete, cebola, bacon, queijo e molho especial.",48,"Novo"],
  ["Costela Cheddar","Pão, hambúrguer de costela 160g, alface, tomate, bacon, cheddar, queijo e molho especial.",45,"Novo"],
  ["Costela Burguer","Pão, hambúrguer de costela 160g, presunto, queijo e molho especial.",35,"Novo"],
  ["Costela Crispy","Pão, hambúrguer de costela 160g, alface, tomate, bacon, cebola crispy, queijo e molho especial.",45,"Novo"],
  ["Chicken Salada","Pão, filé de frango empanado, alface, tomate, cebola roxa, queijo e molho especial.",40,"Novo"],
  ["Chicken Crispy","Pão, filé de frango empanado, alface, tomate, bacon, cebola crispy, queijo e molho especial.",42,"Novo"],
  ["Big Chicken","Pão, filé de frango empanado, rúcula, vinagrete, cebola roxa, bacon, queijo e molho especial.",42,"Novo"],
  ["Cheese Chicken","Pão, filé de frango empanado, alface, tomate, catupiry, queijo e molho especial.",42,"Novo"]],
 "Tradicionais":[
  ["X Burguer","Pão, hambúrguer 120g e queijo. Acompanha maionese da casa.",25],
  ["X Salada","Pão, hambúrguer 120g, mussarela, alface e tomate. Acompanha maionese da casa.",27],
  ["X Bacon","Pão, hambúrguer 120g, mussarela, bacon, alface e tomate. Acompanha maionese da casa.",30,"Top"],
  ["X Egg","Pão, hambúrguer 120g, mussarela, presunto, ovo, bacon, alface e tomate. Acompanha maionese da casa.",34,"Top"],
  ["X Tudo","Pão, 2 hambúrgueres 120g, mussarela, presunto, ovo, bacon, alface e tomate. Acompanha maionese da casa.",42,"Top"]],
 "Burguer's do Dera":[
  ["Dera Burguer","Pão, hambúrguer 120g, queijo, presunto, ovo, bacon, purê, catupiry, alface e tomate.",46,"Da casa"],
  ["Bacon Burguer","Pão, hambúrguer 120g, queijo, cebola e bacon.",32],
  ["Max Burguer","Pão, hambúrguer 120g, queijo, presunto, catupiry, ovo, alface e tomate.",36],
  ["Dera Supremo","Pão, 2 hambúrgueres 120g, queijo, presunto, ovo, bacon, purê, cebola, alface e tomate.",48],
  ["Classic Burguer","Pão, hambúrguer 120g, queijo, presunto, purê, bacon, alface e tomate.",38],
  ["Bacon Cheddar","Pão, hambúrguer 120g, queijo, bacon, cebola e cheddar.",35]],
 "Frango":[
  ["Frango Salada","Pão, frango, queijo, presunto, alface e tomate.",30],
  ["Frango Bacon","Pão, frango, queijo, bacon, catupiry, cebola, alface e tomate.",38],
  ["Frango Egg","Pão, filé de frango, queijo, presunto, bacon, ovo, alface e tomate.",34],
  ["Frango Purê","Pão, frango, queijo, purê, bacon, alface e tomate.",37],
  ["Frango Supremo","Pão, frango, queijo, presunto, purê, ovo, bacon, catupiry, alface e tomate.",43],
  ["Frango Cheddar","Pão, filé de frango, queijo, presunto, bacon, cheddar, alface e tomate.",37]],
 "Baguetes":[
  ["Churrasquinho","Baguete, contra filé, queijo, alface e tomate.",32],
  ["Churrasco Purê","Baguete, contra filé, queijo, presunto, purê, bacon, alface e tomate.",39],
  ["Churrasco Especial","Baguete, contra filé, queijo, presunto, bacon, cebola, ovo, alface e tomate.",41],
  ["Churrasco com Alho","Baguete, contra filé, alface, tomate, cebola, bacon, alho frito, presunto e queijo.",44],
  ["Churrasco da Casa","Baguete, contra filé, rúcula, vinagrete, cebola, queijo e molho especial.",39],
  ["Frango da Casa","Baguete, filé de frango, rúcula, vinagrete, cebola, queijo e molho especial.",36],
  ["Frango Especial","Baguete, filé de frango, alface, tomate, cebola, bacon, presunto e queijo.",38],
  ["Costela da Casa","Baguete, costela desfiada, rúcula, vinagrete, cebola, queijo e molho especial.",40],
  ["Costela Especial","Baguete, costela desfiada, vinagrete, cebola, bacon, presunto e queijo.",42],
  ["Pernil Especial","Baguete, pernil desfiado, vinagrete, cebola, bacon, presunto e queijo.",41],
  ["Pernil da Casa","Baguete, pernil desfiado, rúcula, vinagrete, cebola, queijo e molho especial.",39],
  ["Vegetariano Especial","Baguete, ovo, alho frito, queijo, catupiry, alface, tomate, vinagrete, cebola e molho especial.",38],
  ["Parmegiana Especial","Baguete, filé de frango empanado, molho de tomate e queijo.",40],
  ["Choripan Especial","Baguete, linguiça gourmet de costela, rúcula, vinagrete, cebola, queijo e molho especial.",42]],
 "Hot Dog":[
  ["Dog Clássico","Pão, salsicha, ketchup, maionese, vinagrete, milho, purê e batata palha.",25],
  ["Dog Frango","Salsicha, ketchup, maionese, vinagrete, milho, frango desfiado, catupiry, purê e batata palha.",30,"Top"],
  ["Dog Bacon","Salsicha, ketchup, maionese, vinagrete, milho, bacon, catupiry, purê e batata palha.",30],
  ["Dog Calabresa","Salsicha, ketchup, maionese, calabresa, catupiry, milho, vinagrete, purê e batata palha.",30],
  ["Dog Frango Cheddar","Salsicha, ketchup, maionese, frango desfiado, cheddar, milho, vinagrete, purê e batata palha.",33],
  ["Dog Bacon Cheddar","Salsicha, ketchup, maionese, bacon, cheddar, milho, vinagrete, purê e batata palha.",34],
  ["Dog Calabresa Cheddar","Salsicha, ketchup, maionese, calabresa, cheddar, milho, vinagrete, purê e batata palha.",33],
  ["Dog Costela Catupiry","Salsicha, ketchup, maionese, costela desfiada, catupiry, milho, vinagrete, purê e batata palha.",33]],
 "Porções":[
  ["Fritas Individual","130g",9],["Fritas Média","250g",19],["Fritas Grande","500g",35],
  ["Fritas Média c/ Cheddar e Bacon","",27],["Fritas Grande c/ Cheddar e Bacon","",45],
  ["Mini Coxinhas","15 unidades",26],["Mini Croquete","15 unidades",28],["Batata Sorriso","15 unidades",26],
  ["Mandioca Frita Média","250g",19],["Mandioca Frita Grande","500g",35],
  ["Torresmo","250g",48],["Torresmo c/ Mandioca","500g",62],["Costelinha Suína c/ Mandioca","750g",62],
  ["Tulipa de Frango","12 unidades",48],["Tulipa de Frango c/ Fritas","12 unidades",62],
  ["Contra Filé Acebolado","500g",69],["Contra Filé Acebolado c/ Fritas","750g",85],
  ["Filé de Tilápia","500g",66],["Filé de Porquinho","500g",65]],
 "Caldos":[
  ["Caldo de Costela","Acompanha torradas e queijo ralado.",36],
  ["Caldo de Feijão","Acompanha torradas, torresmo e queijo ralado.",36],
  ["Caldo de Quenga","Acompanha torradas e queijo ralado.",36]],
 "Kids":[
  ["Combo Kids X-Burguer","Pão kids, hambúrguer 56g e queijo + batata frita 150g + refrigerante 200ml.",29.9],
  ["Combo Kids X-Salada","Pão kids, hambúrguer 56g, alface, tomate e queijo + batata frita 150g + refrigerante 200ml.",31.9],
  ["Combo Kids Frango Salada","Pão kids, filé de frango, alface, tomate e queijo + batata frita 150g + refrigerante 200ml.",32.9]],
 "Bebidas":[
  ["Refrigerantes e sucos (lata/350ml)","Coca-Cola, Pepsi, Guaraná, Fanta, Sprite, Schweppes, Itubaína, Del Valle e mais.",8],
  ["H2O 500ml","Limão ou Limoneto.",8],
  ["Água mineral 500ml","Com ou sem gás.",5],
  ["Cervejas 350ml","Skol e Brahma R$ 7 · Original e Heineken a partir de R$ 8–10.",7],
  ["Docinhos","Sonho de Valsa e Ouro Branco.",2.5]]
};
const brl=n=>'R$ '+n.toFixed(2).replace('.',',');
const tabs=$('#tabs'), list=$('#menuList');
function render(cat){
  list.innerHTML='';
  MENU[cat].forEach((it,i)=>{
    const d=document.createElement('div');d.className='item';d.style.animationDelay=(i*45)+'ms';
    d.innerHTML=`<div class="item-top"><h4>${it[0]}${it[3]?`<span class="tag">${it[3]}</span>`:''}</h4><span class="dots"></span><b>${brl(it[2])}</b></div>${it[1]?`<p>${it[1]}</p>`:''}`;
    list.appendChild(d);
  });
}
Object.keys(MENU).forEach((c,i)=>{
  const b=document.createElement('button');b.className='tab'+(i?'':' on');b.textContent=c;b.setAttribute('role','tab');
  b.onclick=()=>{$$('.tab').forEach(t=>t.classList.remove('on'));b.classList.add('on');render(c)};
  tabs.appendChild(b);
});
render(Object.keys(MENU)[0]);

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
