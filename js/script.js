// Collez ici les liens de vos réseaux (vide = masqué)
const SOCIAL={Instagram:"https://www.instagram.com/tomo_coffee_brunch_bakery/",TikTok:"https://www.tiktok.com/@tomo.coffee.brunch",Facebook:""};
const T={hrs:["Horaires","Opening hours","أوقات العمل"],book:["Réservation","Reservation","الحجز"],name:["Nom","Name","الاسم"],date:["Date","Date","التاريخ"],time:["Heure","Time","الساعة"],people:["Nombre de personnes","Guests","عدد الأشخاص"],send:["Réserver par WhatsApp","Book on WhatsApp","احجز عبر واتساب"],closed:["Nous sommes fermés à cette heure.","We are closed at that time.","نحن مغلقون في هذا الوقت."],wa:["La réservation est confirmée après notre réponse.","Your booking is confirmed once we reply.","يتأكد الحجز بعد ردنا."],call:["Appeler","Call","اتصل"],contact:["Contact","Contact","التواصل"],place:["Hydra, Alger","Hydra, Algiers","حيدرة، الجزائر"],menu:["La carte","Menu","القائمة"],infos:["Adresse","Address","العنوان"],home:["Accueil","Home","الرئيسية"],mine:["Ma sélection","My list","اختياري"],spot:["Le lieu","The space","المكان"],route:["Itinéraire","Directions","الاتجاهات"],show:["Montrez cette liste au serveur.","Show this list to your server.","أرِ هذه القائمة للنادل."],back:["Fermer","Close","إغلاق"],total:["Total indicatif","Estimated total","المجموع التقريبي"],
hours:["Samedi à jeudi : 8h à 21h\nVendredi : 15h à 21h","Saturday to Thursday: 8am to 9pm\nFriday: 3pm to 9pm","السبت إلى الخميس: 8:00 – 21:00\nالجمعة: 15:00 – 21:00"]};
const C=[["Café","Coffee","القهوة"],["Matcha, glacés et jus","Matcha, iced & juices","ماتشا ومثلجات وعصائر"],["Bakery","Bakery","المخبوزات"]];
// [catégorie, FR, EN, AR, prix en DA ou 0, photo]
const M=[[0,"Espresso","Espresso","إسبريسو",0],
[0,"Double espresso","Double espresso","إسبريسو مزدوج",0],
[0,"Americano","Americano","أمريكانو",0],
[0,"Cappuccino","Cappuccino","كابتشينو",0],
[0,"Vanilla latte","Vanilla latte","لاتيه بالفانيليا",0],
[0,"Caramel macchiato","Caramel macchiato","كراميل ماكياتو",0],
[0,"Chocolat chaud","Hot chocolate","شوكولاتة ساخنة",0],
[1,"Matcha latte","Matcha latte","ماتشا لاتيه",0,"images/matcha.jpg"],
[1,"Boisson glacée au chocolat","Iced chocolate","شوكولاتة مثلجة",0,"images/choco.jpg"],
[1,"Tomo latte","Tomo latte","تومو لاتيه",0],
[1,"Thé glacé","Iced tea","شاي مثلج",0],
[2,"Cookie en poêlon, boule de glace","Skillet cookie with ice cream","كوكيز بالمقلاة مع الآيس كريم",0,"images/cookie.jpg"],
[2,"Crêpe chocolat et amandes","Chocolate almond crêpe","كريب بالشوكولاتة واللوز",0,"images/crepe.jpg"],
[2,"Croissant au chocolat","Chocolate croissant","كرواسون بالشوكولاتة",0],
[2,"Croissant brunch","Brunch croissant","كرواسون برانش",0],
[0,"Thé chaud","Hot tea","شاي ساخن",0],
[1,"Mojito","Mojito","موهيتو",0],
[1,"Jus d’orange","Orange juice","عصير برتقال",0],
[1,"Cocktail de jus","Cocktail juice","كوكتيل عصائر",0]];
let L=0,cat=0,S={};
try{S=JSON.parse(localStorage.getItem('sel'))||{}}catch(e){}
try{L=+localStorage.getItem('lang')||0}catch(e){}
const $=id=>document.getElementById(id);
function row(i,q){const m=M[i];return `<li>${!q&&m[5]?`<img src="${m[5]}" alt="">`:''}<span>${m[L+1]}${m[4]?`<br><small>${m[4]} DA</small>`:''}</span>${q?`<b>× ${q}</b><button class="add" data-d="${i}" aria-label="−">−</button>`:''}<button class="add" data-a="${i}" aria-label="+ ${m[L+1]}">+</button></li>`}
function draw(){
document.documentElement.lang=['fr','en','ar'][L];document.documentElement.dir=L==2?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t][L]);
document.querySelectorAll('[data-l]').forEach(e=>e.classList.toggle('on',+e.dataset.l==L));
if($('tabs'))$('tabs').innerHTML=C.map((c,i)=>`<button data-c="${i}" class="${i==cat?'on':''}">${c[L]}</button>`).join('');
if($('items'))$('items').innerHTML=M.map((m,i)=>m[0]==cat?row(i):'').join('');
const k=Object.keys(S).filter(i=>M[i]);$('sel').innerHTML=k.map(i=>row(+i,S[i])).join('');
$('n').textContent=k.reduce((a,i)=>a+S[i],0);
const t=k.reduce((a,i)=>a+S[i]*M[i][4],0);$('total').textContent=t?`${T.total[L]} : ${t} DA`:''}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.l)L=+d.l;if(d.c)cat=+d.c;if(d.a)S[d.a]=(S[d.a]||0)+1;if(d.d&&!--S[d.d])delete S[d.d];
if(b.id=='open'||'open' in d)$('dlg').showModal();if('x' in d)$('dlg').close();
try{localStorage.setItem('sel',JSON.stringify(S));localStorage.setItem('lang',L)}catch(x){}draw()});
draw();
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

// Petite animation au changement de catégorie
document.addEventListener('click',e=>{if(e.target.closest('[data-c]')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('items').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'})});
