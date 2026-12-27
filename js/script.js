// Collez ici les liens de vos réseaux (vide = masqué)
const SOCIAL={Instagram:"https://www.instagram.com/tomo_coffee_brunch_bakery/",TikTok:"https://www.tiktok.com/@tomo.coffee.brunch",Facebook:""};
const T={discover:["Découvrir le menu","Discover the menu","اكتشف القائمة"],v3d:["Voir en 3D","View in 3D","عرض ثلاثي الأبعاد"],soon:["Voir l’intérieur à 360°","Look inside in 360°","شاهد الداخل 360°"],hrs:["Horaires","Opening hours","أوقات العمل"],book:["Réservation","Reservation","الحجز"],name:["Nom","Name","الاسم"],date:["Date","Date","التاريخ"],time:["Heure","Time","الساعة"],people:["Nombre de personnes","Guests","عدد الأشخاص"],send:["Réserver par WhatsApp","Book on WhatsApp","احجز عبر واتساب"],closed:["Nous sommes fermés à cette heure.","We are closed at that time.","نحن مغلقون في هذا الوقت."],wa:["La réservation est confirmée après notre réponse.","Your booking is confirmed once we reply.","يتأكد الحجز بعد ردنا."],call:["Appeler","Call","اتصل"],contact:["Contact","Contact","التواصل"],place:["Hydra, Alger","Hydra, Algiers","حيدرة، الجزائر"],search:["Qu’est-ce que tu veux commander ?","What would you like to order?","ماذا تريد أن تطلب؟"],none:["Aucun résultat","No results","لا توجد نتائج"],menu:["Le menu","Menu","القائمة"],infos:["Adresse","Address","العنوان"],home:["Accueil","Home","الرئيسية"],mine:["Ma commande","My order","طلبي"],spot:["Le lieu","The space","المكان"],route:["Itinéraire","Directions","الاتجاهات"],show:["Montrez votre commande au serveur.","Show your order to your server.","أرِ طلبك للنادل."],back:["Fermer","Close","إغلاق"],total:["Total indicatif","Estimated total","المجموع التقريبي"],
hours:["Samedi à jeudi : 8h à 21h\nVendredi : 15h à 21h","Saturday to Thursday: 8am to 9pm\nFriday: 3pm to 9pm","السبت إلى الخميس: 8:00 – 21:00\nالجمعة: 15:00 – 21:00"]};
const MENU=[
[["Café chaud","Hot coffee","قهوة ساخنة"],`
Espresso|450
Espresso lungo|450
Double espresso|600
Café capsule|400
Americano|600
Cappuccino|500
Cortado|600
Mochaccino|700
Tomo latte|700|Latte macchiato, avec ou sans nos sirops
Tomo pistachio latte|800
Vanilla & cream latte|750
Caramel & cream latte|750
Tiramisu latte|800
Tomo coconut latte|750
Spanish latte|750
Tomo Bueno latte|800
Peanut butter latte|750
Biscoff latte|750
Chocolat chaud|800
Thé infusion|400
Hot milk|300`],
[["Café glacé","Iced coffee","قهوة مثلجة"],`
Iced Americano|600
Iced chocolate viennois|800
Iced Tomo latte|700
Iced pistachio latte|800
Iced vanilla & cream latte|750
Iced caramel & cream latte|750
Iced tiramisu latte|800
Iced coconut latte|750
Iced Spanish latte|750
Iced Tomo Bueno latte|800
Iced peanut butter latte|750
Iced Biscoff latte|750
Cold brew coffee|700|Fait maison
Mont Blanc coffee|750
Cold milk|300`],
[["Matcha bar","Matcha bar","ماتشا"],`
Matcha latte|800|Avec sirop de vanille
Cloud matcha latte|850|Chantilly artisanale en topping
Strawberry matcha latte|850
Coconut matcha latte|800
Mango matcha latte|850
Sunrise matcha|800|Jus d’orange, purée de fraise, matcha
Salted honey matcha latte|800`],
[["Refreshers","Refreshers","مشروبات منعشة"],`
Mojito classique|700
Mojito fraise|800
Sunrise|700
Pink lemonade|750
Watermelon lemonade|750
Yuzu passion lemonade|750
Tropical lemonade|750
Iced tea pêche|650
Berry iced tea|650
Lattea pêche|700|Iced tea, chantilly vanille
Lattea berry|700
Jus d’orange|650
Jus de fruits de saison|700
Eau pétillante|150
Eau|100`],
[["Milkshakes","Milkshakes","ميلك شيك"],`
Milkshake banane|750
Milkshake fraise|750
Milkshake chocolat|750
Milkshake Oreo|800
Milkshake cheesecake fraise|800
Healthy milkshake|800`],
[["Brunch sucré","Sweet brunch","برانش حلو"],`
Apple pie brioche|2000|Brioche perdue fourrée, pomme caramélisée, caramel beurre salé, amandes caramélisées, glace vanille
Tiramisu brioche|2000|Brioche perdue fourrée au chocolat, crème mascarpone, crème au café
Pavlova fruits rouges|1800|Meringue, crème mascarpone, compote de fruits rouges
Strawberry lemon pancake|1700|Pancakes au citron, compote de fraise, chantilly
Crumble aux pommes|1600|Pommes caramélisées, caramel beurre salé, glace vanille
Crêpe chocolat|1200/1500|Au choix : fraise, banane
Crêpe apple pie|1500|Pommes caramélisées, chantilly, amandes effilées`],
[["Brunch salé","Savoury brunch","برانش مالح"],`
Avocado toast|1800|Sourdough, cream cheese, avocat, œuf poché, feta
Burrata Caprese|2000|Roquette, tomates cerises, burrata, pesto
Burrata sweet|2000|Salade frisée, grenade, burrata, bresaola, pistache
Benedict brioche|2200|Brioche perdue, saumon, avocat, œuf poché, sauce hollandaise
Croissant brunch|1700|Croissant au beurre, fromage, jambon, œuf
Potato fritter|1600|Galette de pomme de terre, roquette, saumon, œuf, feta
Mix bruschettas|1500|Saumon avocat / œufs brouillés champignons / burrata tomates confites / camembert pécan`],
[["Healthy","Healthy","صحي"],`
Banana chocolate porridge|1200|Flocons d’avoine, banane caramélisée, chocolat, noix
Granola bowl|1400|Yaourt grec, granola maison, fruits
Coconut chia pudding|1200|Chia, noix de coco, granola maison, kiwi, framboises`]];
const PHOTO={"Matcha latte":"images/matcha.jpg","Crêpe chocolat":"images/crepe.jpg"};
const C=MENU.map(x=>x[0]);
const M=MENU.flatMap((x,c)=>x[1].trim().split('\n').map(l=>{const [n,p,d]=l.split('|');return [c,n,p,d||'',PHOTO[n]]}));
let L=0,cat=0,S={};
try{S=JSON.parse(localStorage.getItem('sel2'))||{}}catch(e){}
try{L=+localStorage.getItem('lang')||0}catch(e){}
const $=id=>document.getElementById(id);
let find='';
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/’/g,"'");
// Photo d’un article : images/menu/nom-de-l-article.jpg
const slug=n=>n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function row(i,q){const [,n,p,d]=M[i],price=`<em dir="ltr">${p.replace('/',' / ')} DA</em>`,add=`<button class="add" data-a="${i}" aria-label="+ ${n}">+</button>`;
if(q)return `<li><span dir="auto">${n}</span>${price}<button class="add" data-d="${i}" aria-label="−">−</button><b>${q}</b>${add}</li>`;
return `<li class="card"><div class="pic"><img src="images/menu/${slug(n)}.jpg" alt="${n}" loading="lazy" onerror="this.remove()"></div><span dir="auto">${n}${d?`<small>${d}</small>`:''}</span><div class="foot">${price}${add}</div></li>`}
function draw(){
document.documentElement.lang=['fr','en','ar'][L];document.documentElement.dir=L==2?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t][L]);
document.querySelectorAll('[data-l]').forEach(e=>e.classList.toggle('on',+e.dataset.l==L));
if($('tabs'))$('tabs').innerHTML=C.map((c,i)=>`<button data-c="${i}" class="${i==cat&&!find?'on':''}">${c[L]}</button>`).join('');
if($('items')){
const w=norm(find.trim()),key=cat+'-'+L+'-'+w,hit=M.map((m,i)=>(w?norm([m[1],m[3],...C[m[0]]].join(' ')).includes(w):m[0]==cat)?i:-1).filter(i=>i>=0);
$('ct').textContent=w?(hit.length?'':T.none[L]):C[cat][L];
if($('items').dataset.k!=key)$('items').dataset.k=key,$('items').innerHTML=hit.map(i=>row(i)).join('')}
if($('search'))$('search').placeholder=$('search').ariaLabel=T.search[L];
const k=Object.keys(S).filter(i=>M[i]);$('sel').innerHTML=k.map(i=>row(+i,S[i])).join('');
const count=k.reduce((a,i)=>a+S[i],0);$('n').textContent=count;
document.querySelectorAll('.links [data-open]').forEach(b=>b.dataset.count=count||'');
const t=k.reduce((a,i)=>a+S[i]*parseInt(M[i][2]),0);$('total').textContent=t?`${T.total[L]} : ${t} DA`:''}
// Retour visuel quand on ajoute un article
function plusOne(b){const r=b.getBoundingClientRect(),s=document.createElement('span');
s.className='plus1';s.textContent='+1';s.setAttribute('aria-hidden','true');
s.style.left=r.left+r.width/2+'px';s.style.top=r.top+'px';
(b.closest('dialog')||document.body).appendChild(s);setTimeout(()=>s.remove(),900)}
function bump(){if(calm)return;const kf=[{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}];
$('n').animate(kf,400);
document.querySelectorAll('.links [data-open]').forEach(b=>b.animate(kf,{duration:400,pseudoElement:'::after'}))}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.l)L=+d.l;if(d.c){cat=+d.c;find='';if($('search'))$('search').value=''}if(d.a){S[d.a]=(S[d.a]||0)+1;plusOne(b)}if(d.d&&!--S[d.d])delete S[d.d];
if(b.id=='open'||'open' in d)$('dlg').showModal();if('x' in d)$('dlg').close();
try{localStorage.setItem('sel2',JSON.stringify(S));localStorage.setItem('lang',L)}catch(x){}draw();if(d.a)bump()});
draw();
if($('search'))$('search').addEventListener('input',e=>{find=e.target.value;draw()});
document.querySelectorAll('.socials').forEach(p=>p.innerHTML=Object.entries(SOCIAL).filter(x=>x[1]).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i class="fa-brands fa-${n.toLowerCase()}" aria-hidden="true"></i></a>`).join(' '));

// Réservation : ouvre WhatsApp avec le message prêt
const WHATSAPP="213555018356";
const f=$('resa');
if(f){
  const now=new Date();
  f.d.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const open=new Date(f.d.value+'T12:00').getDay()==5?'15:00':'08:00';
    if(f.t.value<open||f.t.value>='21:00'){$('err').textContent=T.closed[L];return}
    $('err').textContent='';
    const msg=`Réservation TOMO\nNom : ${f.elements.n.value}\nDate : ${f.d.value}\nHeure : ${f.t.value}\nPersonnes : ${f.p.value}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,'_blank');
  });
}

// Animations : entrée des articles et des blocs
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rise=(el,delay=0)=>calm||el.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:500,delay,easing:'ease-out',fill:'backwards'});
const enter=()=>$('items')&&[...$('items').children].forEach((li,i)=>rise(li,i*40));
enter();
document.addEventListener('click',e=>{if(e.target.closest('[data-c]'))enter()});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){rise(x.target);io.unobserve(x.target)}}));
document.querySelectorAll('.cols>div,iframe,.gal img').forEach(el=>io.observe(el));
