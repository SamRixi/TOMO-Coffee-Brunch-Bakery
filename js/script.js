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
Apple pie brioche|2000|Brioche perdue, pommes caramélisées, caramel beurre salé, noix, glace vanille
Tiramisu brioche|2000|Brioche fourrée au chocolat, crème mascarpone, crème au café
Strawberry cream brioche|2000|Brioche perdue, fraises, mascarpone, coulis de fraises
Pavlova mangue passion|1800|Meringue, crème à la mascarpone, fourrage mangue, coulis passion
Strawberry lemon pancake|1700|Pancakes parfumés au citron, compote de fraise, crème chantilly artisanale
Crumble aux pommes|1600|Crumble, pommes caramélisées, caramel beurre salé, glace vanille
Smores pan|1800|Cookie dough, marshmallow, crackers, chocolat
Crêpe chocolat|1200|Au choix : fraise, banane
Crêpe apple pie|1500|Pommes caramélisées, chantilly artisanale, amandes effilées
Strawberry pistachio croissant|1700|Croissant au beurre, crème pâtissière, fraises, pistaches`],
[["Brunch salé","Savoury brunch","برانش مالح"],`
Avocado toast|1800|Sourdough bread, cream cheese, avocat, œuf poché
Burrata Caprese|2000|Roquette, tomates cerises, burrata, pesto
Burrata sweet|2000|Salade frisée, burrata, pistaches, fraises marinées
Benedict brioche|2200|Brioche perdue, saumon, avocat, œuf poché, sauce hollandaise
Croissant brunch|1700|Croissant, fromage, jambon, œuf au plat
Potato fritter|1600|Galette de pomme de terre, roquette, saumon, œuf, feta
Toasted butter brioche|1700|Brioche toastée, roquette, œuf au plat, oignons caramélisés, viande séchée, fromage
Cheesy pancakes|1600|Pancakes fourrés au fromage, sauce crémeuse, champignons, parmesan
The Clean Brunch|1500|Œufs au plat, tomates cerises, avocat, hash browns, champignons, fromage`],
[["Healthy","Healthy","صحي"],`
Banana chocolate porridge|1200|Flocons d’avoine, banane caramélisée, chocolat, noix
Granola bowl|1400|Yaourt grec, granola maison, fruits
Coconut chia pudding|1200|Graines de chia, noix de coco, granola maison, kiwi, fraises, bananes`]];
const PHOTO={"Matcha latte":"images/matcha.jpg","Crêpe chocolat":"images/crepe.jpg"};
const C=MENU.map(x=>x[0]);
const M=MENU.flatMap((x,c)=>x[1].trim().split('\n').map(l=>{const [n,p,d]=l.split('|');return [c,n,p,d||'',PHOTO[n]]}));
// Traductions : nom|EN (vide = identique)|AR|ingrédients EN|ingrédients AR
const TR={};`
Espresso||إسبريسو
Espresso lungo||إسبريسو لونغو
Double espresso||إسبريسو مزدوج
Café capsule|Capsule coffee|قهوة كبسولة
Americano||أمريكانو
Cappuccino||كابتشينو
Cortado||كورتادو
Mochaccino||موكاتشينو
Tomo latte||لاتيه تومو|Latte macchiato, with or without our syrups|لاتيه ماكياتو، مع أو بدون شرابنا المنكّه
Tomo pistachio latte||لاتيه تومو بالفستق
Vanilla & cream latte||لاتيه بالفانيليا والكريمة
Caramel & cream latte||لاتيه بالكراميل والكريمة
Tiramisu latte||لاتيه تيراميسو
Tomo coconut latte||لاتيه تومو بجوز الهند
Spanish latte||لاتيه إسباني
Tomo Bueno latte||لاتيه تومو بوينو
Peanut butter latte||لاتيه بزبدة الفول السوداني
Biscoff latte||لاتيه لوتس
Chocolat chaud|Hot chocolate|شوكولاتة ساخنة
Thé infusion|Herbal tea|شاي أعشاب
Hot milk||حليب ساخن
Iced Americano||أمريكانو مثلج
Iced chocolate viennois|Iced Viennese chocolate|شوكولاتة فيينية مثلجة
Iced Tomo latte||لاتيه تومو مثلج
Iced pistachio latte||لاتيه مثلج بالفستق
Iced vanilla & cream latte||لاتيه مثلج بالفانيليا والكريمة
Iced caramel & cream latte||لاتيه مثلج بالكراميل والكريمة
Iced tiramisu latte||لاتيه تيراميسو مثلج
Iced coconut latte||لاتيه مثلج بجوز الهند
Iced Spanish latte||لاتيه إسباني مثلج
Iced Tomo Bueno latte||لاتيه تومو بوينو مثلج
Iced peanut butter latte||لاتيه مثلج بزبدة الفول السوداني
Iced Biscoff latte||لاتيه لوتس مثلج
Cold brew coffee||قهوة كولد برو|Homemade|محضّرة في المحل
Mont Blanc coffee||قهوة مون بلان
Cold milk||حليب بارد
Matcha latte||ماتشا لاتيه|With vanilla syrup|بشراب الفانيليا
Cloud matcha latte||كلاود ماتشا لاتيه|Topped with homemade whipped cream|مع كريمة مخفوقة محضّرة في المحل
Strawberry matcha latte||ماتشا لاتيه بالفراولة
Coconut matcha latte||ماتشا لاتيه بجوز الهند
Mango matcha latte||ماتشا لاتيه بالمانجو
Sunrise matcha||ماتشا سانرايز|Orange juice, strawberry purée, matcha|عصير برتقال، مهروس الفراولة، ماتشا
Salted honey matcha latte||ماتشا لاتيه بالعسل المملح
Mojito classique|Classic mojito|موهيتو كلاسيكي
Mojito fraise|Strawberry mojito|موهيتو بالفراولة
Sunrise||سانرايز
Pink lemonade||ليموناضة وردية
Watermelon lemonade||ليموناضة بالبطيخ الأحمر
Yuzu passion lemonade||ليموناضة باليوزو والباشن فروت
Tropical lemonade||ليموناضة استوائية
Iced tea pêche|Peach iced tea|شاي مثلج بالخوخ
Berry iced tea||شاي مثلج بالتوت
Lattea pêche|Peach lattea|لاتيا بالخوخ|Iced tea, vanilla whipped cream|شاي مثلج وكريمة مخفوقة بالفانيليا
Lattea berry||لاتيا بالتوت
Jus d’orange|Orange juice|عصير برتقال
Jus de fruits de saison|Seasonal fruit juice|عصير فواكه الموسم
Eau pétillante|Sparkling water|ماء غازي
Eau|Water|ماء
Milkshake banane|Banana milkshake|ميلك شيك بالموز
Milkshake fraise|Strawberry milkshake|ميلك شيك بالفراولة
Milkshake chocolat|Chocolate milkshake|ميلك شيك بالشوكولاتة
Milkshake Oreo|Oreo milkshake|ميلك شيك أوريو
Milkshake cheesecake fraise|Strawberry cheesecake milkshake|ميلك شيك تشيز كيك بالفراولة
Healthy milkshake||ميلك شيك صحي
Apple pie brioche||بريوش فطيرة التفاح|French toast brioche, caramelised apples, salted butter caramel, walnuts, vanilla ice cream|بريوش محمّص بالبيض، تفاح مكرمل، كراميل بالزبدة المملحة، جوز، آيس كريم فانيليا
Tiramisu brioche||بريوش تيراميسو|Chocolate-filled brioche, mascarpone cream, coffee cream|بريوش محشو بالشوكولاتة، كريمة الماسكربوني، كريمة القهوة
Strawberry cream brioche||بريوش بالفراولة والكريمة|French toast brioche, strawberries, mascarpone, strawberry coulis|بريوش محمّص بالبيض، فراولة، ماسكربوني، صلصة الفراولة
Pavlova mangue passion|Mango passion pavlova|بافلوفا بالمانجو والباشن فروت|Meringue, mascarpone cream, mango filling, passion fruit coulis|مرينغ، كريمة الماسكربوني، حشوة المانجو، صلصة الباشن فروت
Strawberry lemon pancake||بانكيك بالفراولة والليمون|Lemon pancakes, strawberry compote, homemade whipped cream|بانكيك بنكهة الليمون، كومبوت الفراولة، كريمة مخفوقة محضّرة في المحل
Crumble aux pommes|Apple crumble|كرامبل التفاح|Crumble, caramelised apples, salted butter caramel, vanilla ice cream|كرامبل، تفاح مكرمل، كراميل بالزبدة المملحة، آيس كريم فانيليا
Smores pan||سمورز بان|Cookie dough, marshmallow, crackers, chocolate|عجينة كوكيز، مارشميلو، بسكويت، شوكولاتة
Crêpe chocolat|Chocolate crêpe|كريب بالشوكولاتة|Your choice: strawberry or banana|حسب اختيارك: فراولة أو موز
Crêpe apple pie|Apple pie crêpe|كريب فطيرة التفاح|Caramelised apples, homemade whipped cream, flaked almonds|تفاح مكرمل، كريمة مخفوقة محضّرة في المحل، رقائق اللوز
Strawberry pistachio croissant||كرواسون بالفراولة والفستق|Butter croissant, pastry cream, strawberries, pistachios|كرواسون بالزبدة، كريمة الحلواني، فراولة، فستق
Avocado toast||توست الأفوكادو|Sourdough bread, cream cheese, avocado, poached egg|خبز العجين المخمر، جبن كريمي، أفوكادو، بيض مسلوق دون قشرة
Burrata Caprese||بوراتا كابريزي|Rocket, cherry tomatoes, burrata, pesto|جرجير، طماطم كرزية، بوراتا، بيستو
Burrata sweet||بوراتا سويت|Frisée salad, burrata, pistachios, marinated strawberries|خس مجعد، بوراتا، فستق، فراولة متبلة
Benedict brioche||بريوش بينيديكت|French toast brioche, salmon, avocado, poached egg, hollandaise sauce|بريوش محمّص بالبيض، سلمون، أفوكادو، بيض مسلوق دون قشرة، صلصة هولنديز
Croissant brunch||كرواسون برانش|Croissant, cheese, ham, fried egg|كرواسون، جبن، جامبون، بيض مقلي
Potato fritter||فطيرة البطاطا|Potato cake, rocket, salmon, egg, feta|قرص بطاطا، جرجير، سلمون، بيض، جبن فيتا
Toasted butter brioche||بريوش محمّص بالزبدة|Toasted brioche, rocket, fried egg, caramelised onions, cured meat, cheese|بريوش محمّص، جرجير، بيض مقلي، بصل مكرمل، لحم مجفف، جبن
Cheesy pancakes||بانكيك بالجبن|Cheese-filled pancakes, creamy sauce, mushrooms, parmesan|بانكيك محشو بالجبن، صلصة كريمية، فطر، بارميزان
The Clean Brunch||كلين برانش|Fried eggs, cherry tomatoes, avocado, hash browns, mushrooms, cheese|بيض مقلي، طماطم كرزية، أفوكادو، هاش براون، فطر، جبن
Banana chocolate porridge||عصيدة الشوفان بالموز والشوكولاتة|Oats, caramelised banana, chocolate, walnuts|رقائق الشوفان، موز مكرمل، شوكولاتة، جوز
Granola bowl||وعاء الغرانولا|Greek yoghurt, homemade granola, fruit|زبادي يوناني، غرانولا محضّرة في المحل، فواكه
Coconut chia pudding||بودينغ الشيا بجوز الهند|Chia seeds, coconut, homemade granola, kiwi, strawberries, banana|بذور الشيا، جوز الهند، غرانولا محضّرة في المحل، كيوي، فراولة، موز`.split('\n').forEach(l=>{const [n,en,ar,de,da]=l.split('|');if(n)TR[n]=[null,[en||n,de],[ar||n,da]]});
const tx=i=>{const [,n,,d]=M[i],t=TR[n];return L&&t?[t[L][0],t[L][1]||d]:[n,d]};
let L=0,cat=0,S={};
try{S=JSON.parse(localStorage.getItem('sel3'))||{}}catch(e){}
try{L=+localStorage.getItem('lang')||0}catch(e){}
const $=id=>document.getElementById(id);
let find='';
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/’/g,"'");
// Photo d’un article : images/menu/nom-de-l-article.jpg
const slug=n=>n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function row(i,q){const p=M[i][2],[n,d]=tx(i),price=`<em dir="ltr">${p.replace('/',' / ')} ${L==2?'دج':'DA'}</em>`,add=`<button class="add" data-a="${i}" aria-label="+ ${n}">+</button>`;
if(q)return `<li><span dir="auto">${n}</span>${price}<button class="add" data-d="${i}" aria-label="−">−</button><b>${q}</b>${add}</li>`;
return `<li class="card"><div class="pic"><img src="images/menu/${slug(M[i][1])}.jpg" alt="${n}" loading="lazy" onerror="this.remove()"></div><span dir="auto">${n}${d?`<small>${d}</small>`:''}</span><div class="foot">${price}${add}</div></li>`}
// 3D et réalité augmentée : le bouton apparaît si models/nom-de-l-article.glb existe
const TEST3D=location.search.includes('test3d');
const model=i=>TEST3D&&M[i][1]=='Crêpe chocolat'?'models/test.glb':`models/${slug(M[i][1])}.glb`;
function add3d(){document.querySelectorAll('#items .card').forEach(li=>{if(li.querySelector('.see3d'))return;const i=li.querySelector('[data-a]').dataset.a;
li.querySelector('.pic').insertAdjacentHTML('beforeend',`<button class="see3d" data-m="${i}">${['Voir en 3D','View in 3D','عرض ثلاثي الأبعاد'][L]}</button>`)})}
async function open3d(i){let box=$('d3');
if(!box){document.body.insertAdjacentHTML('beforeend','<dialog id="d3"><button type="button" class="x" aria-label="Fermer">✕</button><h3></h3><div></div></dialog>');
box=$('d3');box.querySelector('.x').onclick=()=>box.close();
const s=document.createElement('script');s.type='module';s.src='https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js';document.head.appendChild(s)}
const [n]=tx(i);box.querySelector('h3').textContent=n;
const view=box.querySelector('div');view.innerHTML='';box.showModal();
const ok=await fetch(model(i),{method:'HEAD'}).then(r=>r.ok).catch(()=>false);
view.innerHTML=!ok?`<p style="padding:48px 0;text-align:center">${['Le modèle 3D de ce plat arrive bientôt.','The 3D model of this item is coming soon.','المجسم ثلاثي الأبعاد لهذا الصنف قريباً.'][L]}</p>`:`<model-viewer src="${model(i)}" alt="${n}" camera-controls auto-rotate shadow-intensity="1" ar ar-modes="scene-viewer webxr quick-look"><button slot="ar-button" class="btn full arb">${['Voir sur ma table','See it on my table','شاهده على طاولتي'][L]}</button></model-viewer>`}
document.head.insertAdjacentHTML('beforeend',`<style>.see3d{position:absolute;inset-inline-start:8px;bottom:8px;padding:6px 12px;border-radius:20px;background:var(--ink);color:var(--bg);font-size:.78rem;font-weight:600}
#d3{padding:18px;width:min(560px,calc(100% - 24px))}#d3 .x{float:inline-end}#d3 model-viewer{width:100%;height:min(60vh,440px);margin-top:10px;border-radius:18px;background:var(--card)}
#d3 .arb{position:absolute;bottom:14px;left:50%;translate:-50% 0;white-space:nowrap}</style>`);
function draw(){
document.documentElement.lang=['fr','en','ar'][L];document.documentElement.dir=L==2?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t][L]);
document.querySelectorAll('[data-l]').forEach(e=>e.classList.toggle('on',+e.dataset.l==L));
if($('tabs'))$('tabs').innerHTML=C.map((c,i)=>`<button data-c="${i}" class="${i==cat&&!find?'on':''}">${c[L]}</button>`).join('');
if($('items')){
const w=norm(find.trim()),key=cat+'-'+L+'-'+w,hit=M.map((m,i)=>(w?norm([m[1],m[3],...(TR[m[1]]||[]).flat(),...C[m[0]]].join(' ')).includes(w):m[0]==cat)?i:-1).filter(i=>i>=0);
$('ct').textContent=w?(hit.length?'':T.none[L]):C[cat][L];
if($('items').dataset.k!=key)$('items').dataset.k=key,$('items').innerHTML=hit.map(i=>row(i)).join(''),add3d()}
if($('search'))$('search').placeholder=$('search').ariaLabel=T.search[L];
const k=Object.keys(S).filter(i=>M[i]);$('sel').innerHTML=k.map(i=>row(+i,S[i])).join('');
const count=k.reduce((a,i)=>a+S[i],0);$('n').textContent=count;
document.querySelectorAll('.links [data-open]').forEach(b=>b.dataset.count=count||'');
const t=k.reduce((a,i)=>a+S[i]*parseInt(M[i][2]),0);$('total').textContent=t?`${T.total[L]} : ${t} ${L==2?'دج':'DA'}`:''}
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
if(d.m)open3d(+d.m);if(b.id=='open'||'open' in d)$('dlg').showModal();if('x' in d)$('dlg').close();
try{localStorage.setItem('sel3',JSON.stringify(S));localStorage.setItem('lang',L)}catch(x){}draw();if(d.a)bump()});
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
