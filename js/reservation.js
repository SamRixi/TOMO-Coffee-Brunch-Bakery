// Réservation : nouveau design + date et heure à faire défiler
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
dialog#rdlg{width:min(94vw,470px);max-height:92dvh;overflow:auto;padding:0;border:0;border-radius:28px;background:var(--card);color:var(--ink)}
dialog#rdlg[open]{animation:rz .35s ease}
@keyframes rz{from{opacity:0;transform:translateY(30px)}}
dialog#rdlg h2{margin:0;padding:22px 24px;background:var(--ink);color:var(--bg);font-size:1.9rem;text-align:start}
dialog#rdlg .x{position:absolute;float:none;top:22px;inset-inline-end:18px;width:38px;height:38px;border-radius:50%;background:#ffffff24;color:var(--bg)}
#resa{display:grid;grid-template-columns:1fr;gap:16px;max-width:470px;margin:auto;padding:22px;border:0;background:var(--card);text-align:start}
#resa>*{grid-column:1/-1;margin:0}
#resa label,#resa .guests,#resa .wheel-title{display:grid;gap:6px;font-size:.9rem;font-weight:600}
#resa input{width:100%;min-width:0;padding:13px 16px;border:1px solid #331e1022;border-radius:14px;background:var(--bg)}
#resa .when{display:grid;grid-template-columns:3fr 2fr;gap:10px}
.wheel-title{margin-bottom:6px}
.wheel{box-sizing:border-box;height:160px;padding:60px 0;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;border-radius:18px;background:linear-gradient(transparent 60px,#a0622d2e 60px 100px,transparent 100px) var(--bg)}
.wheel::-webkit-scrollbar{display:none}
.wheel div{height:40px;line-height:40px;white-space:nowrap;text-align:center;scroll-snap-align:center;opacity:.35;transform:scale(.9);transition:.2s;cursor:pointer}
.wheel div.sel{opacity:1;transform:none;font-weight:700}
.stepper{display:flex;align-items:center;gap:10px}
.stepper button{flex:none;width:48px;height:48px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:22px}
#resa .stepper input{text-align:center;font-weight:700;appearance:textfield}
.stepper input::-webkit-inner-spin-button{display:none}
#resa .btn{width:100%;padding:15px}
dialog#rdlg #resa .btn,#resa .btn{background:var(--ink);border-color:var(--ink);color:var(--bg)}
#resa>p{text-align:center;font-size:.85rem;opacity:.75}
#resa #err:empty{display:none}
#resa #err{opacity:1;color:#a12b12}
dialog#rdlg #resa{box-sizing:border-box;width:100%;max-width:none;margin:0;padding:20px 22px 22px;grid-template-columns:1fr 1fr;gap:14px}
dialog#rdlg #resa>*{grid-column:1/-1}
dialog#rdlg #resa>.half{grid-column:auto;min-width:0}
@media(prefers-reduced-motion:reduce){dialog#rdlg[open]{animation:none}}
</style>`);
const pad=n=>String(n).padStart(2,'0');
// Créneaux de 15 min à l’heure d’Alger ; les heures passées n’apparaissent pas
function days(){
  const now=new Date(Date.now()+36e5),min=now.getUTCHours()*60+now.getUTCMinutes()+30,list=[];
  for(let i=0;i<45;i++){
    const d=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+i)),times=[];
    for(let m=(d.getUTCDay()===5?15:8)*60;m<21*60;m+=15) if(i||m>=min) times.push(pad(m/60|0)+':'+pad(m%60));
    if(times.length) list.push({i,d,value:d.toISOString().slice(0,10),times});
  }
  return list;
}
function wheel(el,onpick){
  let index=0;
  const mark=()=>[...el.children].forEach((c,i)=>{c.classList.toggle('sel',i===index);c.setAttribute('aria-selected',i===index)});
  const place=()=>{el.scrollTop=index*40};
  el.addEventListener('scroll',()=>{const i=Math.max(0,Math.min(el.children.length-1,Math.round(el.scrollTop/40)));if(i!==index){index=i;mark();onpick(i)}});
  el.addEventListener('click',e=>{const i=[...el.children].indexOf(e.target);if(i>=0)el.scrollTo({top:i*40,behavior:'smooth'})});
  el.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();el.scrollBy({top:e.key==='ArrowDown'?40:-40,behavior:'smooth'})}});
  new ResizeObserver(place).observe(el);
  return (labels,i)=>{el.innerHTML=labels.map(t=>`<div role="option">${t}</div>`).join('');index=i;mark();place()};
}
document.addEventListener('submit',e=>{
  const f=e.target;if(f.id!=='resa')return;
  e.preventDefault();e.stopPropagation();
  const v=n=>f.elements.namedItem(n).value;
  const msg=`Réservation TOMO\nNom : ${v('n')}\nTéléphone : ${v('tel')}\nDate : ${v('d')}\nHeure : ${v('t')}\nPersonnes : ${v('p')}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,'_blank');
},true);
document.querySelectorAll('#resa').forEach(f=>{
  const d=f.querySelector('[name=d]'),t=f.querySelector('[name=t]'),p=f.querySelector('[name=p]');
  const guests=p.closest('label'),when=document.createElement('div');
  when.className='when';
  const wheels=[d,t].map(input=>{
    const old=input.closest('label'),col=document.createElement('div'),title=old.querySelector('span'),w=document.createElement('div');
    title.className='wheel-title';w.className='wheel';w.tabIndex=0;w.setAttribute('role','listbox');
    input.type='hidden';col.append(title,w,input);when.append(col);old.remove();
    return w;
  });
  guests.before(when);
  const nameField=f.querySelector('[name=n]').closest('label'),phone=document.createElement('label');
  phone.innerHTML='<span></span><input name="tel" type="tel" dir="ltr" autocomplete="tel" placeholder="0555 00 00 00" pattern="[0-9+ ]{9,17}" required>';
  nameField.after(phone);nameField.className=phone.className='half';
  // Nombre de personnes avec − et +
  const g=document.createElement('div'),box=document.createElement('div');
  g.className='guests';box.className='stepper';
  box.innerHTML='<button type="button" data-step="-1" aria-label="−">−</button><button type="button" data-step="1" aria-label="+">+</button>';
  p.readOnly=true;box.insertBefore(p,box.lastChild);
  g.append(guests.querySelector('span'),box);guests.replaceWith(g);
  box.addEventListener('click',e=>{const s=+e.target.dataset.step;if(s)p.value=Math.max(1,Math.min(20,+p.value+s))});

  let list,day=0,wanted,lang=L;
  const setTime=wheel(wheels[1],i=>{wanted=t.value=list[day].times[i]});
  const showTimes=()=>{const a=list[day].times;let i=wanted?a.findIndex(x=>x>=wanted):0;if(i<0)i=a.length-1;setTime(a,i);t.value=a[i]};
  const setDate=wheel(wheels[0],i=>{day=i;d.value=list[i].value;showTimes()});
  function render(){
    phone.firstChild.textContent=['Téléphone','Phone','الهاتف'][L];
    list=days();day=Math.max(0,list.findIndex(x=>x.value===d.value));
    const fmt=new Intl.DateTimeFormat(['fr-FR','en-GB','ar-DZ'][L],{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
    setDate(list.map(x=>x.i===0?['Aujourd’hui','Today','اليوم'][L]:x.i===1?['Demain','Tomorrow','غدًا'][L]:fmt.format(x.d)),day);
    d.value=list[day].value;showTimes();
  }
  render();
  new MutationObserver(()=>{if(lang!==L){lang=L;render()}}).observe(document.documentElement,{attributeFilter:['lang']});
  const dlg=f.closest('dialog');
  if(dlg)new MutationObserver(()=>{if(dlg.open)render()}).observe(dlg,{attributeFilter:['open']});
});
})();
