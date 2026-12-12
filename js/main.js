/* Penguin English: interacciones del sitio. Los datos de los planteles están en la constante B. */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const speak=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.82;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const replay=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
/* motion: never cut to zero, only shorter when the device asks for less motion */
const D=ms=>reduce?Math.min(ms,220):ms;
const canAnim=!!Element.prototype.animate;
const ease={out:t=>1-Math.pow(1-t,4),io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,sine:t=>-(Math.cos(Math.PI*t)-1)/2};
const tween=(dur,fn,step,done)=>{let id,t0;const f=now=>{if(t0===undefined)t0=now;const t=dur?Math.min(1,(now-t0)/dur):1;step(fn(t));if(t<1)id=requestAnimationFrame(f);else if(done)done()};id=requestAnimationFrame(f);return()=>cancelAnimationFrame(id)};
const swap=(box,html)=>{box.classList.add('sw');clearTimeout(box._t);box._t=setTimeout(()=>{box.firstElementChild.innerHTML=html;box.classList.remove('sw')},reduce?60:170)};

/* icons */
const ICO={
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4a9.6 9.6 0 0 0-8.2 14.6L2.5 21.6l4.7-1.3A9.6 9.6 0 1 0 12 2.4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.7 7.4c.2-.4.4-.4.7-.4h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.6.8c-.1.2-.2.4 0 .6.4.8 1 1.5 1.7 2.1.6.5 1.3.9 2 1.2.2.1.4 0 .6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.5-1.3 2-1 .5-2.3.4-3.8-.3a12 12 0 0 1-5.3-5.1c-.7-1.4-.8-2.7-.2-3.8z" fill="currentColor"/></svg>',
 medal:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="#ffc93c" stroke="#e5a400" stroke-width="1.6"/><path d="M12 6l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2L8.8 8.3 11 8z" fill="#fff"/><path d="M8.5 14l-1.5 7 5-2.5 5 2.5-1.5-7" fill="#1f7fd0"/></svg>',
 map:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/></svg>'};
const fillIcons=root=>root.querySelectorAll('svg[data-ico]').forEach(s=>{s.outerHTML=ICO[s.dataset.ico]});

/* penguin illustration */
const PENG='<svg class="peng" viewBox="0 0 240 260" aria-hidden="true">'+
 '<ellipse cx="120" cy="251" rx="66" ry="8" fill="#13215a" opacity=".15"/>'+
 '<ellipse cx="90" cy="240" rx="27" ry="11" fill="#ff9a1f"/><ellipse cx="150" cy="240" rx="27" ry="11" fill="#ff9a1f"/>'+
 '<path d="M48 120C20 142 14 184 26 208c15-9 27-38 31-66z" fill="#1b2238"/>'+
 '<path class="wr" d="M192 120c28 22 34 64 22 88-15-9-27-38-31-66z" fill="#1b2238"/>'+
 '<path d="M118 46c-4-17 7-27 19-23-8 2-10 10-6 22z" fill="#232b45"/>'+
 '<ellipse cx="120" cy="142" rx="84" ry="100" fill="#232b45"/>'+
 '<ellipse cx="86" cy="92" rx="18" ry="36" fill="#fff" opacity=".07" transform="rotate(-22 86 92)"/>'+
 '<ellipse cx="120" cy="172" rx="60" ry="64" fill="#fff"/>'+
 '<path d="M120 80C100 58 58 62 54 96c-4 30 24 44 66 44s70-14 66-44c-4-34-46-38-66-16z" fill="#fff"/>'+
 '<g class="eyes"><circle cx="96" cy="100" r="13" fill="#3b2414"/><circle cx="144" cy="100" r="13" fill="#3b2414"/><circle cx="100" cy="95" r="4.6" fill="#fff"/><circle cx="148" cy="95" r="4.6" fill="#fff"/><circle cx="92" cy="105" r="2" fill="#fff"/><circle cx="140" cy="105" r="2" fill="#fff"/></g>'+
 '<ellipse cx="73" cy="119" rx="12" ry="7" fill="#ff9fb3" opacity=".8"/><ellipse cx="167" cy="119" rx="12" ry="7" fill="#ff9fb3" opacity=".8"/>'+
 '<path d="M105 116c8-6 22-6 30 0-4 12-10 16-15 16s-11-4-15-16z" fill="#ff9a1f"/><path d="M107 117.5c8-4 18-4 26 0" stroke="#e07800" stroke-width="2" fill="none" stroke-linecap="round"/>'+
 '<path d="M48 150c30 17 114 17 144 0l2 23c-32 19-114 19-148 0z" fill="#ffc93c"/>'+
 '<path d="M48 150c30 17 114 17 144 0l.7 7c-31 18-114 18-145.4 0z" fill="#ffe08a"/>'+
 '<path d="M147 172h31l6 56-28 2z" fill="#ffc93c"/><path d="M149 181h30" stroke="#e5a400" stroke-width="2.2"/>'+
 '<path d="M160 231v8M167 230.5v8M174 230v8M181 229v8" stroke="#ffc93c" stroke-width="3.5" stroke-linecap="round"/>'+
 '</svg>';
$$('[data-peng]').forEach(el=>el.innerHTML=PENG);
fillIcons(document);

/* whatsapp */
const B=[
 ["Florida","José Alvarado 2601, Col. Florida","Florida","528134547601"],
 ["Juárez","Arturo B. de la Garza 106, Col. Centro Juárez","Los Encinos, Fuentes de Juárez, Paseo de Santa Fe","528116863219"],
 ["Linda Vista","Anillo Periférico y Av. Linda Vista","Linda Vista","528119413313"],
 ["Metroplex","Av. Metroplex 300A, esq. calle N17, frente al kínder","Misión de Fundadores, Valle de Apodaca 2, Villas Premiere","528117951088"],
 ["Rangel Frías","Plaza Rangel Frías 5901, Av. Raúl Rangel Frías","Valle de las Mitras, Valle Verde 1, 2 y 3, San Jorge","528115532305"],
 ["Tauro","C. Tauro 224, La Purísima, 67129 Guadalupe, N.L.","La Purísima, Guadalupe","528134547601"],
 ["Margaritas","Lobelia 69, esq. Av. Girasol, Hacienda las Margaritas, Apodaca, N.L.","Hacienda las Margaritas, Apodaca","528117590767"],
 ["Medicina","Av. Simón Bolívar 1318, Col. Mitras Centro, Monterrey, N.L.","Mitras Centro","528134547601"],
 ["Santa Catarina","San Francisco 173, Col. La Fama, Santa Catarina, N.L.","La Fama, Santa Catarina","528134547601"],
 ["Cumbres","Paseo de los Leones 2988, Cumbres 5to Sector, 64610 Monterrey, N.L.","Cumbres","528134547601"]];
const GEN="528134547601";
const wa=(num,msg)=>'https://wa.me/'+num+'?text='+encodeURIComponent(msg||'Hola Penguin English, quiero información.');
$$('a[data-wa="general"]').forEach(a=>a.href=wa(GEN,a.dataset.msg));

/* menu */
const hdr=$('#hdr'),menu=$('#menu');
menu.addEventListener('click',()=>{const o=hdr.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
const closeMenu=()=>{hdr.classList.remove('open');menu.setAttribute('aria-expanded',false)};
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hdr.classList.contains('open')){closeMenu();menu.focus()}});

/* hero */
const hp=$('#hpeng'),hb=$('#hbub');
const greet=[["Hello!","¡Hola!"],["Nice to meet you!","¡Mucho gusto!"],["Let's learn English!","¡Aprendamos inglés!"],["I'm a penguin!","¡Soy un pingüino!"]];let gi=0;
const wave=()=>{const g=greet[gi++%greet.length];hb.textContent=g[0];replay(hb,'pop');speak(g[0]);replay(hp,'wv');replay(hp,'hop')};
hp.addEventListener('click',wave);hp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();wave()}});
$$('.word').forEach(w=>w.addEventListener('click',()=>{w.classList.toggle('flip');speak(w.dataset.say);hb.textContent=w.dataset.say+'!';replay(hb,'pop');replay(hp,'hop')}));

/* levels */
const berg=$('#berg'),bw=56,gap=6,base=388;
let bl='';
for(let i=0;i<10;i++){const h=44+i*30,x=10+i*(bw+gap),y=base-h;
 bl+='<rect class="blk" data-i="'+i+'" x="'+x+'" y="'+y+'" width="'+bw+'" height="'+h+'" rx="6" style="fill:#2b4a9c"/><rect x="'+(x+4)+'" y="'+(y+4)+'" width="'+(bw-8)+'" height="12" rx="6" fill="#fff" opacity=".85"/><text x="'+(x+bw/2)+'" y="'+(base-14)+'" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="24" fill="#fff">'+(i+1)+'</text>'}
berg.innerHTML='<rect x="0" y="'+base+'" width="640" height="42" rx="14" fill="#1f7fd0"/><path d="M10 '+(base+20)+'q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#8fc8f2" stroke-width="3" fill="none"/>'+bl+
 '<g id="pg"><svg x="-25" y="-56" width="50" height="56" viewBox="0 0 240 260">'+PENG.replace(/^<svg[^>]*>/,'')+'</g>';
const pg=$('#pg');
/* the penguin hops block by block to the chosen level */
const pxy=i=>[10+i*(bw+gap)+bw/2,base-(44+i*30)];
let pAt=0,[px,py]=pxy(0),pStop=null;
const setPg=(x,y)=>{px=x;py=y;pg.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')')};
const hopTo=to=>{
 if(pStop)pStop();
 const dir=to>=pAt?1:-1,seq=reduce||to===pAt?[to]:Array.from({length:Math.abs(to-pAt)},(_,k)=>pAt+dir*(k+1));
 const next=()=>{
  if(!seq.length){pStop=null;return}
  const t=seq.shift(),x0=px,y0=py,[x1,y1]=pxy(t),h=24+Math.max(0,y0-y1)*.5;
  pStop=tween(D(seq.length?230:340),ease.sine,u=>setPg(x0+(x1-x0)*u,y0+(y1-y0)*u-h*4*u*(1-u)),()=>{pAt=t;next()});
 };
 next();
};
setPg(px,py);
const LV=[
 {r:[0,0],b:'Empieza en el nivel 1',t:'Desde cero y sin presión. El examen de nivel solo confirma su punto de partida.'},
 {r:[0,2],b:'Suele empezar en los primeros niveles',t:'Ya tiene una base. El examen mide qué domina para que no repita lo que ya sabe.'},
 {r:[3,5],b:'Puede saltarse varios niveles',t:'Con el examen se ubica en el nivel que le corresponde, a mitad del camino.'},
 {r:[6,9],b:'Va hacia los últimos niveles',t:'El examen lo ubica y puede apuntar a certificar su nivel de inglés.'},
 {r:[0,9],b:'Para eso está el examen',t:'Un especialista lo evalúa y te dice en cuál de los 10 niveles empieza.'}];
const LVN=['Nunca ha estudiado','Sabe lo básico','Intermedio','Avanzado','No lo sé'];
$('#opts').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,L=LV[k];
 $$('#opts button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('#berg .blk').forEach(r=>{const i=+r.dataset.i,on=i>=L.r[0]&&i<=L.r[1];r.style.transitionDelay=reduce?'0s':Math.abs(i-L.r[0])*45+'ms';r.style.fill=on?'#ffc93c':'#2b4a9c'});
 hopTo(k===4?0:L.r[0]);
 swap($('#verdict'),'<b>'+L.b+'</b><p>'+L.t+'</p><a class="btn wa sm" target="_blank" rel="noopener" href="'+wa(GEN,'Hola Penguin English, quiero agendar un examen de nivel. Experiencia de mi hijo con el inglés: '+LVN[k]+'.')+'">'+ICO.wa+'Agendar examen por WhatsApp</a>');
 $('#f-lv').selectedIndex=k;upd();
});

/* method: the 8 intelligences, explored in order */
const IN=[
 ["Cinestésico-corporal","Corporal","#6a4fa3","Aprende moviéndose: actuar, bailar, construir y jugar con el cuerpo.","Jueguen Simon says en inglés: touch your nose, jump, clap.",
  '<circle cx="60" cy="24" r="11" fill="#fff"/><path d="M60 37v32M60 46L38 34M60 46l24-16M60 69L44 96M60 69l20 25" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M88 18l6-6M94 30h8M22 28l-7-5" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>'],
 ["Intrapersonal","Intrapersonal","#f39a1e","Aprende reflexionando: conoce sus metas, sus gustos y cómo se siente.","Al final del día pregúntale: How do you feel today? Que conteste happy, tired o excited.",
  '<path d="M60 98C26 74 14 56 18 38c4-18 26-24 42-6 16-18 38-12 42 6 4 18-8 36-42 60z" fill="#fff"/><path d="M60 40l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f39a1e"/>'],
 ["Lógico-matemática","Lógica","#e2336b","Aprende buscando patrones, ordenando y resolviendo retos.","Cuenten juntos en inglés las escaleras o los juguetes: one, two, three.",
  '<rect x="14" y="62" width="28" height="28" rx="5" fill="#fff"/><rect x="46" y="44" width="28" height="46" rx="5" fill="#fff"/><rect x="78" y="24" width="28" height="66" rx="5" fill="#fff"/><path d="M20 40l14-12 12 8 16-14" stroke="#ffc93c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 ["Interpersonal","Interpersonal","#1f6f86","Aprende con otros: en equipo, conversando y ayudando.","Que le enseñe a alguien de la familia una palabra nueva en inglés.",
  '<circle cx="38" cy="34" r="12" fill="#fff"/><circle cx="82" cy="34" r="12" fill="#fff"/><path d="M18 96V70a20 20 0 0 1 40 0v26zM62 96V70a20 20 0 0 1 40 0v26z" fill="#fff"/><path d="M50 74h20" stroke="#ffc93c" stroke-width="7" stroke-linecap="round"/>'],
 ["Naturalista","Naturalista","#5fae3a","Aprende observando la naturaleza, los animales y su entorno.","En un paseo, nombren en inglés lo que ven: tree, bird, flower.",
  '<path d="M26 94C20 50 50 18 98 20c4 48-26 78-72 74z" fill="#fff"/><path d="M28 92C46 70 62 54 84 36" stroke="#5fae3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 66l-10-14M66 52l-4-16M62 70l16 2" stroke="#5fae3a" stroke-width="4" stroke-linecap="round"/>'],
 ["Espacial","Espacial","#e8483b","Aprende con imágenes, colores, mapas y dibujos.","Dibujen su casa y pongan etiquetas en inglés: door, window, roof.",
  '<circle cx="38" cy="40" r="20" fill="#fff"/><rect x="62" y="22" width="38" height="38" rx="5" fill="#ffc93c"/><path d="M60 64l26 36H34z" fill="#fff"/>'],
 ["Lingüística","Lingüística","#f2b705","Aprende con palabras: leer, escuchar historias, platicar y escribir.","Lean un cuento corto y que repita en voz alta las palabras nuevas.",
  '<path d="M60 36C46 26 28 26 14 30v60c14-4 32-4 46 6zM60 36c14-10 32-10 46-6v60c-14-4-32-4-46 6z" fill="#fff"/><path d="M60 36v60" stroke="#13215a" stroke-width="3"/><path d="M26 50h22M26 62h22M72 50h22M72 62h22" stroke="#f2b705" stroke-width="4" stroke-linecap="round"/>'],
 ["Musical","Musical","#2fa3dc","Aprende con canciones, ritmos y rimas.","Canten una canción en inglés y aplaudan al ritmo.",
  '<path d="M44 84V30l52-12v54" stroke="#fff" stroke-width="8" fill="none" stroke-linejoin="round"/><ellipse cx="34" cy="86" rx="14" ry="11" fill="#fff"/><ellipse cx="86" cy="74" rx="14" ry="11" fill="#fff"/><path d="M44 42l52-12" stroke="#fff" stroke-width="8"/>']];
const svgI=g=>'<svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+g+'</svg>';
const OK='<span class="ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const t8=$('#t8'),sin=$('#sin'),stage=$('#stage');
t8.innerHTML=IN.map(([,sh,c,,,g],i)=>'<button type="button" data-i="'+i+'" aria-pressed="false" style="--c:'+c+'"><span class="ti">'+svgI(g)+'</span>'+sh+OK+'</button>').join('');
const tiles=$$('#t8 button'),seen=new Set();let curI=-1;
const hc=c=>c==='#f2b705'?'#8f6b00':c==='#f39a1e'?'#a85a00':c;
const showI=(i,dir)=>{
 if(i===curI)return;
 const [n,,c,t,tip,g]=IN[i];curI=i;seen.add(i);
 stage.style.setProperty('--c',c);
 sin.innerHTML='<div class="art">'+svgI(g)+'</div><div><span class="num">'+(i+1)+' de 8</span><h3 style="color:'+hc(c)+'">'+n+'</h3><p>'+t+'</p><div class="tip"><b>Prueba en casa</b>'+tip+'</div></div>';
 sin.classList.remove('go-r','go-l');void sin.offsetWidth;if(dir)sin.classList.add(dir>0?'go-r':'go-l');
 tiles.forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.classList.toggle('seen',seen.has(j))});
 $('#seen').textContent=seen.size===8?'Las 8 descubiertas':seen.size+' de 8 descubiertas';
 $('#pfill').style.width=seen.size/8*100+'%';
 $('#done').classList.toggle('on',seen.size===8);
};
/* Siguiente goes to the next one not seen yet, so all 8 come up without repeats */
const nextI=()=>{for(let k=1;k<=8;k++){const j=(curI+k)%8;if(!seen.has(j)||seen.size===8)return j}return (curI+1)%8};
t8.addEventListener('click',e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;showI(i,i>curI?1:-1)}});
$('#next').addEventListener('click',()=>showI(nextI(),1));
$('#prev').addEventListener('click',()=>showI((curI+7)%8,-1));
$('#ex').addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();showI(nextI(),1)}else if(e.key==='ArrowLeft'){e.preventDefault();showI((curI+7)%8,-1)}});
showI(0,0);

/* game */
const A={
 sun:'<svg viewBox="0 0 100 100"><g stroke="#f5a400" stroke-width="7" stroke-linecap="round"><path d="M50 5v13M50 82v13M5 50h13M82 50h13M18 18l9 9M73 73l9 9M18 82l9-9M73 27l9-9"/></g><circle cx="50" cy="50" r="25" fill="#ffc93c"/><circle cx="42" cy="47" r="3" fill="#13215a"/><circle cx="58" cy="47" r="3" fill="#13215a"/><path d="M42 57q8 7 16 0" stroke="#13215a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
 fish:'<svg viewBox="0 0 100 70"><path d="M8 35Q38-2 70 35Q38 72 8 35Z" fill="#ff7a2f"/><path d="M68 35L96 13L90 35L96 57Z" fill="#ffa25e"/><circle cx="26" cy="30" r="5" fill="#13215a"/><path d="M42 18q9 17 0 34" stroke="#d9561b" stroke-width="4" fill="none"/></svg>',
 apple:'<svg viewBox="0 0 100 100"><path d="M50 30C20 14 6 46 17 71c10 24 28 22 33 16 5 6 23 8 33-16 11-25-3-57-33-41z" fill="#e8322b"/><path d="M50 30q2-16 10-23" stroke="#6b3b1a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q16-12 26-2-14 10-26 2z" fill="#2fb36a"/><ellipse cx="31" cy="48" rx="6" ry="10" fill="#ff8a80"/></svg>',
 star:'<svg viewBox="0 0 100 100"><path d="M50 5l12 32h34L68 57l11 35-29-20-29 20 11-35L4 37h34z" fill="#ffc93c" stroke="#e5a400" stroke-width="4" stroke-linejoin="round"/></svg>',
 house:'<svg viewBox="0 0 100 100"><path d="M8 48L50 10l42 38z" fill="#ff6b4a"/><rect x="18" y="46" width="64" height="46" fill="#ffd9a0"/><rect x="42" y="62" width="16" height="30" rx="2" fill="#1f7fd0"/><rect x="24" y="56" width="13" height="13" fill="#9fd4f5"/><rect x="63" y="56" width="13" height="13" fill="#9fd4f5"/></svg>',
 tree:'<svg viewBox="0 0 100 100"><rect x="44" y="60" width="12" height="34" rx="3" fill="#8a5a2b"/><circle cx="50" cy="38" r="28" fill="#2fb36a"/><circle cx="32" cy="52" r="17" fill="#239257"/><circle cx="68" cy="52" r="17" fill="#239257"/></svg>',
 ball:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#1f7fd0"/><path d="M10 50q40-20 80 0" stroke="#fff" stroke-width="8" fill="none"/><path d="M50 10q-20 40 0 80" stroke="#ffc93c" stroke-width="8" fill="none"/></svg>',
 moon:'<svg viewBox="0 0 100 100"><path d="M64 8a42 42 0 1 0 28 60A33 33 0 1 1 64 8z" fill="#ffc93c"/><circle cx="40" cy="58" r="5" fill="#e5a400"/><circle cx="54" cy="76" r="4" fill="#e5a400"/></svg>',
 cake:'<svg viewBox="0 0 100 100"><rect x="16" y="50" width="68" height="40" rx="7" fill="#ffd9a0"/><path d="M16 59q12 9 23 0t23 0 22 0V50H16z" fill="#ff5a8a"/><rect x="47" y="27" width="6" height="23" rx="2" fill="#7fc0ec"/><path d="M50 12q8 9 0 15-8-6 0-15z" fill="#ff7a2f"/></svg>',
 car:'<svg viewBox="0 0 100 70"><path d="M6 46V34q2-8 12-8l12-15h36l14 15q12 2 12 10v10z" fill="#ff6b4a"/><path d="M34 15h14v11H27zM52 15h13l9 11H52z" fill="#cfe7fb"/><circle cx="28" cy="48" r="10" fill="#13215a"/><circle cx="72" cy="48" r="10" fill="#13215a"/><circle cx="28" cy="48" r="4" fill="#fff"/><circle cx="72" cy="48" r="4" fill="#fff"/></svg>',
 book:'<svg viewBox="0 0 100 80"><path d="M50 14C38 6 20 6 6 10v62c14-4 32-4 44 4z" fill="#1f7fd0"/><path d="M50 14c12-8 30-8 44-4v62c-14-4-32-4-44 4z" fill="#2fa3dc"/><path d="M50 14v62" stroke="#13215a" stroke-width="3"/></svg>',
 cat:'<svg viewBox="0 0 100 100"><path d="M22 30L28 6l18 18h8l18-18 6 24c8 10 10 22 8 32-4 22-20 30-36 30S18 84 14 62c-2-10 0-22 8-32z" fill="#f39a1e"/><circle cx="38" cy="50" r="5" fill="#13215a"/><circle cx="62" cy="50" r="5" fill="#13215a"/><path d="M46 62h8l-4 5z" fill="#ff5a8a"/><path d="M50 67q-6 7-12 3M50 67q6 7 12 3" stroke="#13215a" stroke-width="2.5" fill="none"/><g stroke="#13215a" stroke-width="2"><path d="M30 62H12M30 66l-16 6M70 62h18M70 66l16 6"/></g></svg>'};
const splat=c=>'<svg viewBox="0 0 100 100"><path d="M50 8c8 0 10 12 18 10s16-6 18 4-8 12-4 20 16 10 12 20-14 4-18 12 4 18-8 20-12-10-20-8-14 14-22 8 0-16-6-22-18-2-18-12 12-10 10-18-12-14-4-20 16 2 20-4S42 8 50 8z" fill="'+c+'" stroke="'+(c==='#ffffff'?'#c9d6e6':'rgba(0,0,0,.12)')+'" stroke-width="3"/><circle cx="84" cy="80" r="6" fill="'+c+'" stroke="'+(c==='#ffffff'?'#c9d6e6':'none')+'" stroke-width="2"/></svg>';
const SETS={
 things:[["sun","sol"],["fish","pez"],["apple","manzana"],["star","estrella"],["house","casa"],["tree","árbol"],["ball","pelota"],["moon","luna"],["cake","pastel"],["car","coche"],["book","libro"],["cat","gato"]],
 colors:[["red","rojo","#e8322b"],["blue","azul","#1f7fd0"],["green","verde","#2fb36a"],["yellow","amarillo","#ffc93c"],["pink","rosa","#ff7aa8"],["purple","morado","#7b4fc9"],["orange","naranja","#ff7a2f"],["brown","café","#8a5a2b"],["black","negro","#14161c"],["white","blanco","#ffffff"]]};
const cheer=[["Great job!","¡Muy bien!"],["Awesome!","¡Increíble!"],["You did it!","¡Lo lograste!"],["Super!","¡Súper!"]];
const oops=[["Try again!","¡Inténtalo otra vez!"],["Almost!","¡Casi!"]];
const idle=[["Let's play!","¡Vamos a jugar!"],["Hello, friend!","¡Hola, amigo!"],["I love English!","¡Me encanta el inglés!"],["Ready?","¿Listo?"]];
const fishSvg=(o,c)=>'<svg viewBox="0 0 100 60"'+(c?' class="new"':'')+' style="opacity:'+o+'"><path d="M6 30Q36-2 66 30Q36 62 6 30Z" fill="#ffc93c"/><path d="M64 30L94 10L88 30L94 50Z" fill="#ffc93c"/></svg>';
const N=8;let mode='pick',cat='things',deck=[],cur=0,score=0,streak=0,miss=0,lock=false,fill=0;
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=a=>a[Math.random()*a.length|0];
const gp=$('#gp');
const say=([en,es],anim)=>{$('#say').innerHTML=en+'<small>'+es+'</small>';replay($('#say'),'pop');if(anim==='hop'){replay(gp,'hop');replay(gp,'wv')}else if(anim)replay(gp,anim)};
const art=w=>cat==='colors'?splat(w[2]):A[w[0]];
function hud(fresh){$('#count').textContent=Math.min(cur+1,N)+' de '+N;$('#bar').style.width=(cur/N*100)+'%';$('#streak').textContent='Racha '+streak;$('#fish').innerHTML=Array.from({length:N},(_,i)=>fishSvg(i<score?1:.2,fresh&&i===score-1)).join('')}
/* new round slides in */
const enter=()=>{replay($('#art'),'in-pic');$$('#play button').forEach((b,k)=>{b.style.animationDelay=(reduce?0:k*45)+'ms';b.classList.add('in-up')})};
/* a letter flies from its tile to its slot */
const fly=(from,to,txt,done)=>{
 if(!canAnim||reduce){done();return}
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),f=document.createElement('span');
 f.className='fly';f.textContent=txt;
 Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',fontSize:getComputedStyle(from).fontSize});
 document.body.appendChild(f);
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 const an=f.animate([{transform:'translate(0,0)'},{transform:'translate('+dx/2+'px,'+(dy/2-34)+'px) scale(1.1)',offset:.5},{transform:'translate('+dx+'px,'+dy+'px) scale(.9)',backgroundColor:'rgba(255,201,60,0)'}],{duration:360,easing:'cubic-bezier(.3,.6,.3,1)'});
 an.onfinish=()=>{f.remove();done()};
};
function start(){deck=sh(SETS[cat].slice()).slice(0,N);cur=0;score=0;streak=0;$('#end').classList.remove('on');say(rnd(idle));show()}
function show(){
 lock=false;miss=0;hud();const w=deck[cur];$('#art').innerHTML=art(w);
 if(mode==='pick'){
  const opts=sh([w[0],...sh(SETS[cat].filter(x=>x[0]!==w[0])).slice(0,2).map(x=>x[0])]);
  $('#play').innerHTML='<div class="choices">'+opts.map(o=>'<button type="button" data-w="'+o+'">'+o+'</button>').join('')+'</div>';
  enter();
 }else{
  fill=0;const L=w[0].split('');let sc=sh(L.slice());if(sc.join('')===w[0]&&L.length>1)sc.reverse();
  $('#play').innerHTML='<div class="slots">'+L.map(()=>'<span></span>').join('')+'</div><div class="tiles">'+sc.map(l=>'<button type="button" data-l="'+l+'">'+l+'</button>').join('')+'</div><div class="row"><button class="small" type="button" id="hint">Pista</button></div>';
  enter();
 }
}
function win(){lock=true;score++;streak++;const w=deck[cur];
 say(streak>=3?["Streak of "+streak+"!","¡Racha de "+streak+"!"]:rnd(cheer),'hop');speak(w[0]);
 $('#say').innerHTML+='<small><b>'+w[0]+'</b> = '+w[1]+'</small>';hud(true);setTimeout(next,1400)}
function next(){cur++;if(cur<N)show();else finish()}
function finish(){hud();$('#bar').style.width='100%';const s=score>=7?3:score>=4?2:1;
 const st=on=>'<svg viewBox="0 0 100 100"><path d="M50 5l12 32h34L68 57l11 35-29-20-29 20 11-35L4 37h34z" fill="'+(on?'#ffc93c':'#e3e9f2')+'" stroke="'+(on?'#e5a400':'#cfd8e6')+'" stroke-width="4" stroke-linejoin="round"/></svg>';
 $('#stars').innerHTML=st(1)+st(s>1)+st(s>2);$('#endt').textContent=score+' de '+N+' palabras';
 $('#endp').textContent=s===3?'¡Eres un campeón del Spelling Bee!':s===2?'¡Muy bien! Una ronda más y llegas a 3 estrellas.':'¡Buen comienzo! Juega otra vez para ganar más estrellas.';
 $('#end').classList.add('on');say(["Well done!","¡Bien hecho!"],'hop')}
$('#play').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||lock)return;const w=deck[cur];
 if(b.dataset.w){
  if(b.dataset.w===w[0]){b.classList.add('ok');if(miss)streak=0;win()}
  else{b.classList.add('no');b.disabled=true;miss++;streak=0;say(rnd(oops),'sad');hud()}
 }else if(b.dataset.l){
  if(b.dataset.l===w[0][fill]){const sl=$$('.slots span')[fill],L=b.dataset.l;b.disabled=true;fill++;const all=fill===w[0].length;if(all)lock=true;
   fly(b,sl,L,()=>{sl.textContent=L;sl.classList.add('f');if(all){if(miss)streak=0;win()}})}
  else{replay(b,'no');miss++;streak=0;say(rnd(oops),'sad');hud();setTimeout(()=>b.classList.remove('no'),400)}
 }else if(b.id==='hint'){const t=$$('.tiles button').find(x=>!x.disabled&&x.dataset.l===w[0][fill]);if(t){miss++;t.click()}}
});
const thumb=g=>{const b=g.querySelector('[aria-pressed=true]'),t=g.querySelector('.thumb');if(b){t.style.width=b.offsetWidth+'px';t.style.transform='translateX('+(b.offsetLeft-4)+'px)'}};
const thumbs=()=>$$('.seg').forEach(g=>{const t=g.querySelector('.thumb');t.style.transition='none';thumb(g);void t.offsetWidth;t.style.transition=''});
thumbs();addEventListener('resize',thumbs);if(document.fonts)document.fonts.ready.then(thumbs);
$('#mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;$$('#mode button').forEach(x=>x.setAttribute('aria-pressed',x===b));thumb($('#mode'));start()});
$('#cat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('#cat button').forEach(x=>x.setAttribute('aria-pressed',x===b));thumb($('#cat'));start()});
$('#listen').addEventListener('click',()=>deck[cur]&&speak(deck[cur][0]));
$('#again').addEventListener('click',start);
const poke=()=>{const p=rnd(idle);say(p,'hop');speak(p[0])};
gp.addEventListener('click',poke);gp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();poke()}});
start();

/* branches */
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
$('#blist').innerHTML=B.map(([n,a,z,num])=>'<article class="br" data-s="'+esc(norm(n+' '+a+' '+z))+'"><h3>'+esc(n)+'</h3><div class="ad"><p>'+esc(a)+'</p><p class="z">Zona: '+esc(z)+'</p></div><div class="acts"><a class="btn wa sm" target="_blank" rel="noopener" href="'+wa(num,'Hola Penguin English '+n+', quiero información.')+'">'+ICO.wa+'WhatsApp</a><a class="btn ghost sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Penguin English '+n+', '+a)+'">'+ICO.map+'Cómo llegar</a></div></article>').join('');
$('#q').addEventListener('input',e=>{const q=norm(e.target.value).trim();let n=0;
 $$('.br').forEach(c=>{const ok=!q||c.dataset.s.includes(q),was=c.style.display!=='none';c.style.display=ok?'':'none';if(ok){if(!was||q){c.style.animationDelay=(reduce?0:n*35)+'ms';replay(c,'show')}n++}});
 $('#none').style.display=n?'none':'block'});
$('#f-br').innerHTML='<option value="">El que me quede más cerca</option>'+B.map((b,i)=>'<option value="'+i+'">'+esc(b[0])+'</option>').join('');

/* questions open and close smoothly */
$$('.qs details').forEach(d=>{const sm=d.querySelector('summary');
 sm.addEventListener('click',e=>{
  if(!canAnim)return;e.preventDefault();
  const from=d.getBoundingClientRect().height,wantOpen=d._a?d._closing:!d.open;
  if(d._a){d._a.onfinish=null;d._a.cancel()}
  d._closing=!wantOpen;d.classList.toggle('closing',!wantOpen);d.open=true;
  const to=wantOpen?d.offsetHeight:sm.offsetHeight+(d.offsetHeight-d.clientHeight);
  d.style.overflow='hidden';
  d._a=d.animate({height:[from+'px',to+'px']},{duration:D(320),easing:'cubic-bezier(.2,.75,.25,1)'});
  d._a.onfinish=()=>{d._a=null;d.style.overflow='';if(d._closing){d.open=false;d.classList.remove('closing')}};
 })});

/* form */
const v=id=>$(id).value.trim();
function msg(){const name=v('#f-name'),tel=v('#f-tel'),age=v('#f-age'),bi=$('#f-br').value,m=v('#f-msg');
 const br=bi===''?'el plantel que me quede más cerca':'el plantel '+B[bi][0];
 return 'Hola Penguin English, soy '+(name||'[tu nombre]')+'. Quiero agendar un examen de nivel en '+br+'.'+(age?' El alumno tiene '+age+' años.':'')+' Experiencia con el inglés: '+$('#f-lv').value+'.'+(tel?' Mi teléfono es '+tel+'.':'')+(m?' '+m:'')}
function upd(){const t=msg(),bi=$('#f-br').value;$('#prevt').textContent=t;$('#send').href=wa(bi===''?GEN:B[bi][3],t);if(v('#f-name')&&v('#f-tel'))$('#err').textContent=''}
$('#form').addEventListener('input',upd);$('#form').addEventListener('change',upd);
$('#form').addEventListener('submit',e=>e.preventDefault());
$('#send').addEventListener('click',e=>{if(!v('#f-name')||!v('#f-tel')){e.preventDefault();$('#err').textContent='Escribe tu nombre y tu teléfono para enviar el mensaje.';(v('#f-name')?$('#f-tel'):$('#f-name')).focus()}});
upd();
}
